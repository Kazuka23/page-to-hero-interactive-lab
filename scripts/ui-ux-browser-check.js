async page => {
  const base = 'http://127.0.0.1:5173';
  const results = [];
  const pageErrors = [];
  page.on('pageerror', error => pageErrors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') pageErrors.push(message.text()); });
  for (const width of [360, 390, 768, 1024, 1366, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(base + '/');
    await page.getByRole('heading', { level: 1, name: /Satu perjalanan/ }).waitFor();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    if (overflow) throw Error('Horizontal overflow at ' + width);
    if (width >= 900) {
      const centered = await page.locator('.primary-nav').evaluate(node => {
        const r = node.getBoundingClientRect();
        return Math.abs((r.left + r.right) / 2 - window.innerWidth / 2) < 4;
      });
      if (!centered) throw Error('Header navigation is not centered at ' + width);
    }
    results.push('viewport ' + width + ': pass');
  }
  for (const width of [320, 360, 390, 430]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto(base + '/learn/01/1.1');
    const measure = await page.evaluate(() => ({
      documentOverflow: document.documentElement.scrollWidth > innerWidth,
      cardOverflow: [...document.querySelectorAll('.concept-item')].some(card => card.scrollWidth > card.clientWidth + 1),
      duplicateIcon: document.querySelectorAll('.mobile-nav-toggle .two-line-icon').length > 0,
      toolbarWidth: document.querySelector('.sidebar-region')?.getBoundingClientRect().width ?? innerWidth,
    }));
    if (measure.documentOverflow || measure.cardOverflow) throw Error('Lesson card overflow at ' + width + ': ' + JSON.stringify(measure));
    if (measure.duplicateIcon || measure.toolbarWidth > 60) throw Error('Mobile menu controls are not distinct/compact at ' + width);
  }
  results.push('320–430px lesson cards and distinct menu controls: pass');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(base + '/learn/01/1.2');
  const toggle = page.locator('.toggle');
  const globalToggle = page.getByRole('button', { name: 'Buka menu utama' });
  await globalToggle.click();
  const globalDialog = page.getByRole('dialog', { name: 'Menu utama' });
  await globalDialog.waitFor();
  if (await toggle.getAttribute('aria-expanded') !== 'false') throw Error('Global menu opened curriculum');
  if (await page.evaluate(() => document.body.style.overflow) !== 'hidden') throw Error('Global menu did not lock page scroll');
  await globalDialog.getByRole('button', { name: 'Tutup menu utama' }).focus();
  await page.keyboard.press('Shift+Tab');
  if (!await globalDialog.getByRole('link', { name: 'Referensi' }).evaluate(node => node === document.activeElement)) throw Error('Global menu focus trap failed');
  const lockedScroll = await page.evaluate(() => scrollY);
  await page.mouse.wheel(0, 500);
  await page.waitForTimeout(100);
  if (await page.evaluate(() => scrollY) !== lockedScroll) throw Error('Global menu allowed page scroll');
  await page.keyboard.press('Escape');
  if (!await globalToggle.evaluate(node => node === document.activeElement)) throw Error('Global menu focus did not return');
  await toggle.click();
  const curriculumDialog = page.getByRole('dialog', { name: 'Kurikulum' });
  await curriculumDialog.waitFor();
  if (await toggle.getAttribute('aria-expanded') !== 'true') throw Error('Drawer state missing');
  if (await page.evaluate(() => document.body.style.overflow) !== 'hidden') throw Error('Curriculum drawer did not lock page scroll');
  await curriculumDialog.getByRole('button', { name: 'Tutup kurikulum' }).focus();
  await page.keyboard.press('Shift+Tab');
  if (!await curriculumDialog.getByRole('link', { name: /5.5 Final Project Handover/ }).evaluate(node => node === document.activeElement)) throw Error('Curriculum focus trap failed');
  await page.keyboard.press('Escape');
  if (await toggle.getAttribute('aria-expanded') !== 'false') throw Error('Escape did not close drawer');
  if (!await toggle.evaluate(node => node === document.activeElement)) throw Error('Drawer focus did not return');
  await toggle.click();
  await page.locator('.drawer-backdrop').click({ position: { x: 380, y: 400 } });
  if (await toggle.getAttribute('aria-expanded') !== 'false') throw Error('Backdrop did not close drawer');
  results.push('independent mobile menus, Escape/backdrop/focus/scroll lock: pass');
  await page.getByRole('button', { name: 'Buka menu utama' }).click();
  await page.getByRole('dialog', { name: 'Menu utama' }).getByRole('link', { name: 'Referensi' }).click();
  await page.getByRole('heading', { level: 1, name: 'Referensi' }).waitFor();
  results.push('mobile primary navigation: pass');
  await page.setViewportSize({ width: 1366, height: 900 });
  await page.goto(base + '/curriculum');
  await page.locator('.reveal-word').first().waitFor();
  await page.waitForFunction(() => document.documentElement.classList.contains('lenis'));
  const firstWord = page.locator('.reveal-word').first();
  const beforeReveal = await firstWord.evaluate(node => Number(getComputedStyle(node).opacity));
  if (beforeReveal > .05) throw Error('Scroll heading revealed before entering viewport');
  await page.mouse.wheel(0, 450);
  await page.waitForFunction(() => {
    const word = document.querySelector('.reveal-word');
    return word && Number(getComputedStyle(word).opacity) > .98;
  });
  results.push('GSAP scroll reveal and eligible desktop Lenis: pass');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.waitForFunction(() => !document.querySelector('.reveal-word') && !document.documentElement.classList.contains('lenis'));
  if (!await page.getByRole('heading', { name: 'Daftar seluruh unit' }).isVisible()) throw Error('Reduced motion hid heading');
  await page.goto(base + '/curriculum');
  if (await page.locator('[data-word-reveal] .reveal-word').count()) throw Error('Reduced motion still split headings');
  results.push('live reduced-motion switch: pass');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto(base + '/');
  const card = page.locator('.module-card').first();
  await card.scrollIntoViewIfNeeded();
  await page.waitForTimeout(350);
  const cardTop = await card.evaluate(node => node.getBoundingClientRect().top);
  await card.hover();
  await page.waitForTimeout(170);
  const hoverTop = await card.evaluate(node => node.getBoundingClientRect().top);
  if (hoverTop >= cardTop - 1) throw Error('Motion card hover did not move');
  const positions = await page.evaluate(async () => {
    const samples = [];
    document.querySelector('.primary-nav a[href="/curriculum"]')?.click();
    for (let i = 0; i < 28; i++) {
      await new Promise(resolve => requestAnimationFrame(resolve));
      samples.push(Math.round(document.querySelector('.nav-pill')?.getBoundingClientRect().left ?? 0));
    }
    return samples;
  });
  if (new Set(positions).size < 4) throw Error('Navbar pill did not slide: ' + positions.join(','));
  results.push('Motion card hover and shared navbar pill: pass');
  await page.goto(base + '/learn/01/1.2');
  await page.reload();
  if (await page.locator('.primary-nav a[href="/curriculum"]').getAttribute('aria-current') !== 'page') throw Error('Course route nav state missing');
  const desktopToggle = page.locator('.toggle');
  await desktopToggle.click();
  if (await desktopToggle.getAttribute('aria-expanded') !== 'false') throw Error('Desktop sidebar did not collapse');
  await desktopToggle.click();
  if (await desktopToggle.getAttribute('aria-expanded') !== 'true') throw Error('Desktop sidebar did not reopen');
  if (await page.locator('aside a[href="/learn/01/1.2"]').getAttribute('aria-current') !== 'page') throw Error('Active lesson missing in sidebar');
  results.push('desktop sidebar collapse/reveal and active unit: pass');
  await page.getByRole('tab', { name: 'Latihan' }).click();
  await page.getByRole('textbox', { name: 'Editor HTML' }).fill('<h1>Uji</h1><p>Baru.</p>');
  await page.getByRole('button', { name: 'Periksa jawaban' }).click();
  if (!await page.getByRole('status').innerText().then(text => text.includes('Latihan lolos'))) throw Error('Playground validation failed');
  const sandbox = await page.locator('.playground-preview iframe').getAttribute('sandbox');
  if (sandbox !== '') throw Error('Preview sandbox changed');
  await page.getByRole('tab', { name: 'Tantangan' }).click();
  await page.getByRole('tab', { name: 'Latihan' }).click();
  if (!await page.getByRole('textbox', { name: 'Editor HTML' }).innerText().then(text => text.includes('Uji'))) throw Error('Draft lost after tab switch');
  await page.getByRole('button', { name: 'Atur ulang latihan' }).click();
  if (!await page.getByRole('textbox', { name: 'Editor HTML' }).innerText().then(text => text.includes('Judul awal'))) throw Error('Reset failed');
  results.push('deep route, playground, draft, reset, sandbox: pass');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button', { name: 'Pratinjau' }).click();
  if (!await page.locator('.playground-preview iframe').isVisible()) throw Error('Mobile preview not visible');
  await page.getByRole('button', { name: 'Kode' }).click();
  if (!await page.getByRole('textbox', { name: 'Editor HTML' }).isVisible()) throw Error('Mobile editor not visible after switching back');
  results.push('mobile code/preview switching: pass');
  await page.setViewportSize({ width: 683, height: 450 });
  if (await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)) throw Error('Horizontal overflow at 200% zoom-equivalent viewport');
  results.push('200% zoom-equivalent reflow: pass');
  if (pageErrors.length) throw Error('Browser console/page errors: ' + pageErrors.join(' | '));
  return results;
}
