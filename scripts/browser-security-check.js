async page => {
  const base = 'http://127.0.0.1:4173';
  await page.setViewportSize({ width: 1400, height: 900 });
  await page.goto(`${base}/learn/01/1.2`);
  await page.getByRole('tab', { name: 'Latihan' }).click();
  const requests = [];
  page.on('request', request => { if (request.url().includes('example.invalid')) requests.push(request.url()); });
  await page.evaluate(() => { window.__m03Marker = false; });
  await page.getByRole('textbox', { name: 'Editor HTML' }).fill('<h1>Uji</h1><script>parent.__m03Marker=true</script><img src="https://example.invalid/pixel"><a href="https://example.invalid/" target="_top">Keluar</a><form action="https://example.invalid/post"><button>Kirim</button></form>');
  await page.waitForTimeout(700);
  const frame = page.frameLocator('iframe[title^="Pratinjau"]');
  await frame.getByRole('heading', { name: 'Uji' }).waitFor({ timeout: 5000 });
  const htmlResult = {
    heading: await frame.getByRole('heading', { name: 'Uji' }).count(),
    script: await frame.locator('script').count(),
    image: await frame.locator('img').count(),
    link: await frame.locator('a').count(),
    form: await frame.locator('form').count(),
    sandbox: await page.locator('iframe[title^="Pratinjau"]').getAttribute('sandbox'),
    parentStorageBlocked: await frame.locator('body').evaluate(() => { try { void window.parent.localStorage.length; return false; } catch { return true; } }),
    parentMarker: await page.evaluate(() => window.__m03Marker),
    url: page.url(),
    externalRequests: requests,
  };
  await page.getByRole('button', { name: 'CSS' }).click();
  await page.getByRole('textbox', { name: 'Editor CSS' }).fill('</style><script>parent.__m03Marker=true</script>');
  await page.waitForTimeout(700);
  const cssResult = { script: await frame.locator('script').count(), parentMarker: await page.evaluate(() => window.__m03Marker) };
  await page.getByRole('textbox', { name: 'Editor CSS' }).fill('@import url("https://example.invalid/remote.css"); body { background-image: url("https://example.invalid/image.png"); }');
  await page.waitForTimeout(700);
  cssResult.externalRequests = requests.slice();
  if (htmlResult.heading !== 1 || htmlResult.script || htmlResult.image || htmlResult.link || htmlResult.form || htmlResult.sandbox !== '' || !htmlResult.parentStorageBlocked || htmlResult.parentMarker || htmlResult.externalRequests.length || cssResult.script || cssResult.parentMarker || cssResult.externalRequests.length) throw Error(JSON.stringify({ htmlResult, cssResult }));
  await page.goto(`${base}/learn/01/1.3`);
  await page.getByRole('tab', { name: 'Latihan' }).click();
  await page.getByRole('button', { name: 'CSS' }).click();
  await page.getByRole('textbox', { name: 'Editor CSS' }).fill('h1 { color: red; }');
  await page.getByRole('button', { name: 'Periksa jawaban' }).click();
  const passed = await page.getByRole('status').innerText();
  await page.getByRole('tab', { name: 'Pelajari' }).click();
  await page.getByRole('tab', { name: 'Latihan' }).click();
  await page.getByRole('button', { name: 'CSS' }).click();
  const retained = await page.getByRole('textbox', { name: 'Editor CSS' }).innerText();
  await page.getByRole('button', { name: 'Atur ulang latihan' }).click();
  const reset = await page.getByRole('textbox', { name: 'Editor CSS' }).innerText();
  if (!passed.includes('Latihan lolos') || !retained.includes('color: red') || !reset.includes('background-color: #ffffff')) throw Error(JSON.stringify({ passed, retained, reset }));
  await page.setViewportSize({ width: 375, height: 800 });
  await page.getByRole('button', { name: 'Pratinjau', exact: true }).click();
  const mobilePreviewVisible = await page.locator('iframe[title^="Pratinjau"]').isVisible();
  const mobileEditorVisible = await page.getByRole('textbox', { name: 'Editor CSS' }).isVisible();
  if (!mobilePreviewVisible || mobileEditorVisible) throw Error(JSON.stringify({ mobilePreviewVisible, mobileEditorVisible }));
  return { htmlResult, cssResult, passed, retained, reset, mobilePreviewVisible, mobileEditorVisible };
}
