async page => {
  const base = 'http://127.0.0.1:4173';
  const inventory = [
    ['01', '1.1', 'Website & Browser'], ['01', '1.2', 'HTML Basics'], ['01', '1.3', 'CSS Basics'],
    ['01', '1.4', 'JavaScript Introduction'], ['01', '1.5', 'Portfolio Anatomy'],
    ['02', '2.1', 'Code Editor'], ['02', '2.2', 'Project Structure'], ['02', '2.3', 'Local Preview'],
    ['02', '2.4', 'AI Coding Assistant'], ['02', '2.5', 'Development Workflow'],
    ['03', '3.1', 'Portfolio Planning'], ['03', '3.2', 'Landing Page Anatomy'],
    ['03', '3.3', 'UI Design Fundamentals'], ['03', '3.4', 'Prompting Fundamentals'],
    ['03', '3.5', 'AI-Assisted Implementation'], ['03', '3.6', 'Iteration & Review'],
    ['04', '4.1', 'Code Navigation'], ['04', '4.2', 'Content Editing'],
    ['04', '4.3', 'Image Management'], ['04', '4.4', 'CSS Customization'],
    ['04', '4.5', 'Links & Navigation'], ['04', '4.6', 'Basic Troubleshooting'],
    ['05', '5.1', 'Website Testing'], ['05', '5.2', 'Git & GitHub Basics'],
    ['05', '5.3', 'Website Deployment'], ['05', '5.4', 'Website Updates'],
    ['05', '5.5', 'Final Project Handover'],
  ];
  const checked = [];
  for (const [moduleId, unitId, title] of inventory) {
    const path = `/learn/${moduleId}/${unitId}`;
    const response = await page.goto(base + path);
    if (!response || (!response.ok() && response.status() !== 304)) throw Error(`HTTP failure: ${path}`);
    if (await page.getByRole('heading', { level: 1 }).innerText() !== title) throw Error(`Title mismatch: ${path}`);
    if (await page.getByRole('tabpanel').count() !== 1) throw Error(`Missing lesson: ${path}`);
    if (await page.getByText('Materi belum tersedia').count()) throw Error(`Placeholder: ${path}`);
    if (await page.locator(`aside a[href="${path}"]`).getAttribute('aria-current') !== 'page') throw Error(`Inactive navigation: ${path}`);
    checked.push(unitId);
  }
  for (const [moduleId, competency] of [['01','C1'], ['02','C2'], ['03','C3'], ['04','C4'], ['05','C5']]) {
    await page.goto(`${base}/modules/${moduleId}`);
    await page.getByRole('heading', { name: new RegExp(`Checkpoint ${competency}`) }).waitFor();
    const count = await page.locator('.checkpoint-criteria li').count();
    if (count < 4) throw Error(`Missing criteria: ${competency}`);
  }
  for (const path of ['/missing', '/modules/99', '/learn/01/9.9', '/learn/02/1.2']) {
    await page.goto(base + path);
    await page.getByRole('heading', { name: 'Alamat ini tidak tersedia' }).waitFor();
    await page.getByRole('link', { name: 'Buka kurikulum' }).waitFor();
  }
  await page.goto(`${base}/learn/01/1.2`);
  await page.reload();
  await page.getByRole('heading', { name: 'HTML Basics' }).waitFor();
  await page.getByRole('link', { name: /Berikutnya: 1.3/ }).click();
  await page.getByRole('heading', { name: 'CSS Basics' }).waitFor();
  await page.goBack();
  await page.getByRole('heading', { name: 'HTML Basics' }).waitFor();
  await page.goForward();
  await page.getByRole('heading', { name: 'CSS Basics' }).waitFor();

  await page.goto(`${base}/learn/03/3.1`);
  await page.getByRole('tab', { name: 'Latihan' }).click();
  await page.getByLabel(/Tujuan portfolio/).fill('Menampilkan karya nyata');
  await page.getByRole('link', { name: 'Portfolio', exact: true }).click();
  if (await page.getByLabel(/Tujuan portfolio/).inputValue() !== 'Menampilkan karya nyata') throw Error('Brief lost during navigation');
  await page.getByRole('button', { name: 'Salin Portfolio Brief' }).click();
  await page.getByRole('status').filter({ hasText: /Brief tersalin|Belum dapat menyalin/ }).waitFor();
  await page.reload();
  if (await page.getByLabel(/Tujuan portfolio/).inputValue()) throw Error('Brief unexpectedly persisted after reload');
  await page.goto(`${base}/learn/02/2.2`);
  await page.getByRole('tab', { name: 'Latihan' }).click();
  await page.getByRole('checkbox').first().check();
  if (!await page.getByRole('checkbox').first().isChecked()) throw Error('Checklist toggle failed');
  if (await page.getByText(/Tutor memeriksa struktur folder lokal/).count() === 0) throw Error('Tutor evidence missing');

  await page.goto(`${base}/learn/01/1.2`);
  await page.getByRole('tab', { name: 'Latihan' }).click();
  await page.getByRole('textbox', { name: 'Editor HTML' }).fill('<h1>Uji</h1><p>Baru.</p>');
  await page.getByRole('button', { name: 'Periksa jawaban' }).click();
  if (!await page.getByRole('status').innerText().then(text => text.includes('Latihan lolos'))) throw Error('HTML validation failed');
  await page.getByRole('tab', { name: 'Tantangan' }).click();
  await page.getByRole('tab', { name: 'Latihan' }).click();
  if (!await page.getByRole('textbox', { name: 'Editor HTML' }).innerText().then(text => text.includes('Uji'))) throw Error('Draft lost on tab switch');
  await page.getByRole('link', { name: 'Kurikulum', exact: true }).click();
  await page.getByRole('main').getByRole('link', { name: '1.2 · HTML Basics' }).click();
  await page.getByRole('tab', { name: 'Latihan' }).click();
  if (!await page.getByRole('textbox', { name: 'Editor HTML' }).innerText().then(text => text.includes('Uji'))) throw Error('Draft lost on route navigation');
  await page.getByRole('button', { name: 'Atur ulang latihan' }).click();
  if (!await page.getByRole('textbox', { name: 'Editor HTML' }).innerText().then(text => text.includes('Judul awal'))) throw Error('Reset failed');
  await page.getByRole('textbox', { name: 'Editor HTML' }).fill('<h1>Sementara</h1><p>Tes.</p>');
  await page.reload();
  await page.getByRole('tab', { name: 'Latihan' }).click();
  if (!await page.getByRole('textbox', { name: 'Editor HTML' }).innerText().then(text => text.includes('Judul awal'))) throw Error('Draft unexpectedly survived reload');

  await page.goto(`${base}/learn/01/1.3`);
  await page.getByRole('tab', { name: 'Latihan' }).click();
  await page.getByRole('textbox', { name: 'Editor CSS' }).fill('@media print { h1 { color: red; } }');
  await page.getByRole('button', { name: 'Periksa jawaban' }).click();
  if (!await page.getByRole('status').innerText().then(text => text.includes('Perlu diperbaiki'))) throw Error('Hidden CSS rule incorrectly passed');
  await page.getByRole('textbox', { name: 'Editor CSS' }).fill('h1 { color: red; }');
  await page.getByRole('button', { name: 'Periksa jawaban' }).click();
  if (!await page.getByRole('status').innerText().then(text => text.includes('Latihan lolos'))) throw Error('Visible CSS rule failed');

  for (const width of [375, 768, 1366]) {
    await page.setViewportSize({ width, height: 800 });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    if (overflow > 1) throw Error(`Horizontal overflow at ${width}px: ${overflow}px`);
  }
  await page.setViewportSize({ width: 375, height: 800 });
  await page.getByRole('button', { name: 'Pratinjau', exact: true }).click();
  if (!await page.locator('iframe[title^="Pratinjau"]').isVisible() || await page.getByRole('textbox', { name: 'Editor CSS' }).isVisible()) throw Error('Mobile Code/Preview switch failed');
  return { units: checked.length, checkpoints: 5, invalidRoutes: 4, directRefresh: true, backForward: true, worksheet: true, checklist: true, htmlCssExercises: true, responsiveWidths: [375,768,1366] };
}
