async page => {
  const base = 'http://127.0.0.1:5173/learn/01/1.2';
  const results = [];
  for (const width of [1024, 1280, 1366]) {
    await page.setViewportSize({ width, height: 720 });
    await page.goto(base);
    const layout = await page.evaluate(() => {
      const toggle = document.querySelector('.toggle')?.getBoundingClientRect();
      const aside = document.querySelector('#curriculum-nav');
      const list = aside?.querySelector('nav')?.getBoundingClientRect();
      return {
        gap: (list?.top ?? 0) - (toggle?.bottom ?? 0),
        scrollable: Boolean(aside && aside.scrollHeight > aside.clientHeight),
        bottom: aside?.getBoundingClientRect().bottom ?? 0,
        viewport: innerHeight,
      };
    });
    if (layout.gap < 0 || layout.gap > 16 || !layout.scrollable || layout.bottom > layout.viewport + 1) {
      throw Error('Desktop sidebar layout failed at ' + width + ': ' + JSON.stringify(layout));
    }
    const toggle = page.locator('.toggle');
    await toggle.click();
    if (await toggle.getAttribute('aria-expanded') !== 'false') throw Error('Desktop toggle did not collapse at ' + width);
    await toggle.click();
    if (await toggle.getAttribute('aria-expanded') !== 'true') throw Error('Desktop toggle did not expand at ' + width);
    if (await page.locator('aside a[href="/learn/01/1.2"]').getAttribute('aria-current') !== 'page') throw Error('Active unit lost at ' + width);
    results.push('desktop ' + width + ': gap ' + Math.round(layout.gap) + 'px, scroll and toggle pass');
  }
  for (const width of [360, 390, 768]) {
    await page.setViewportSize({ width, height: 720 });
    await page.goto(base);
    const toggle = page.locator('.toggle');
    await toggle.click();
    const dialog = page.getByRole('dialog', { name: 'Kurikulum' });
    await dialog.waitFor();
    const layout = await dialog.evaluate(node => {
      const header = node.querySelector('.drawer-head')?.getBoundingClientRect();
      const list = node.querySelector('nav');
      const listRect = list?.getBoundingClientRect();
      if (list) list.scrollTop = 300;
      return {
        gap: (listRect?.top ?? 0) - (header?.bottom ?? 0),
        headerTop: header?.top ?? 0,
        scrollable: Boolean(list && list.scrollHeight > list.clientHeight),
        scrollTop: list?.scrollTop ?? 0,
      };
    });
    if (layout.gap < 0 || layout.gap > 16 || layout.headerTop !== 16 || !layout.scrollable || layout.scrollTop < 200) {
      throw Error('Mobile sidebar layout failed at ' + width + ': ' + JSON.stringify(layout));
    }
    await page.keyboard.press('Escape');
    if (await toggle.getAttribute('aria-expanded') !== 'false') throw Error('Mobile Escape did not close at ' + width);
    if (!await toggle.evaluate(node => node === document.activeElement)) throw Error('Mobile focus did not return at ' + width);
    results.push('mobile ' + width + ': gap ' + Math.round(layout.gap) + 'px, fixed header and list scroll pass');
  }
  return results;
}
