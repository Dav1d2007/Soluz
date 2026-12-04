// SOLUZ FRAME visual QA — browser tests for the protected redesign branch.
const { test, expect } = require('@playwright/test');
const fs = require('node:fs');
const path = require('node:path');

function savePath(testInfo, filename) {
  const p = testInfo.outputPath(filename);
  fs.mkdirSync(path.dirname(p), {recursive:true});
  return p;
}

async function enter(page) {
  await page.goto('/', {waitUntil:'domcontentloaded'});
  await expect(page.locator('#introOverlay')).toBeVisible();
  await page.locator('#enterSoluz').click();
  await expect(page.locator('#inicio')).toHaveClass(/active/);
  await expect(page.locator('#introOverlay')).toBeHidden();
}

test('Portada y nueve capítulos: navegación, capas y escritorio', async ({page}, testInfo) => {
  const errors=[];
  page.on('pageerror', e=>errors.push(String(e)));
  await page.setViewportSize({width:1440,height:900});
  await page.goto('/');
  await expect(page.locator('#enterSoluz')).toHaveCount(1);
  await expect(page.locator('#introOverlay')).toBeVisible();
  await page.screenshot({path:savePath(testInfo,'01-cover-desktop.png')});
  await page.locator('#enterSoluz').click();
  await expect(page.locator('#inicio')).toHaveClass(/active/);
  await expect(page.locator('#introOverlay')).toBeHidden();
  const modules=['inicio','recursos','generacion','transmision','distribucion','datos','solar','aula','cotizador'];
  for (const module of modules) {
    await page.locator('.nav[data-view="'+module+'"]').click();
    await expect(page.locator('#'+module)).toHaveClass(/active/);
    const hero = page.locator('#'+module+' .hero');
    if (await hero.count()) {
      await expect(hero).toBeVisible();
      await expect(hero.locator('.frame-scene')).toHaveCount(1);
    } else {
      // Five chapters use the original compact editorial heading, not a hero.
      await expect(page.locator('#'+module+' .page-title').first()).toBeVisible();
    }
    await page.waitForTimeout(1100);
    await page.screenshot({path:savePath(testInfo,'desktop-'+module+'.png'),animations:'disabled'});
  }
  await page.locator('#brandHome').click();
  await expect(page.locator('#introOverlay')).toBeVisible();
  await page.locator('#enterSoluz').click();
  await expect(page.locator('#inicio')).toHaveClass(/active/);
  expect(errors).toEqual([]);
});

test('Página móvil: portada, navegación y sin desbordamiento externo', async ({page}, testInfo) => {
  await page.setViewportSize({width:390,height:844});
  const errors=[];
  page.on('pageerror', e=>errors.push(String(e)));
  await page.goto('/');
  await expect(page.locator('#introOverlay')).toBeVisible();
  await page.screenshot({path:savePath(testInfo,'01-cover-mobile.png')});
  await page.locator('#enterSoluz').click();
  await expect(page.locator('#inicio')).toHaveClass(/active/);
  await page.waitForTimeout(1100);
  await page.screenshot({path:savePath(testInfo,'02-home-mobile.png'),animations:'disabled'});
  await page.locator('.nav[data-view="solar"]').click();
  await expect(page.locator('#solar')).toHaveClass(/active/);
  await page.waitForTimeout(1100);
  await page.screenshot({path:savePath(testInfo,'03-solar-mobile.png'),animations:'disabled'});
  await page.locator('.nav[data-view="aula"]').click();
  await expect(page.locator('#aula')).toHaveClass(/active/);
  await page.waitForTimeout(1100);
  await page.screenshot({path:savePath(testInfo,'04-aula-mobile.png'),animations:'disabled'});
  await expect(page.locator('#aula .page-title').first()).toHaveCSS('flex-direction','column');
  await expect(page.locator('#solar .page-title').first()).toHaveCSS('flex-direction','column');
  const dimensions=await page.evaluate(()=>({
    outer:document.documentElement.scrollWidth,
    viewport:document.documentElement.clientWidth
  }));
  expect(dimensions.outer-dimensions.viewport).toBeLessThanOrEqual(8);
  expect(errors).toEqual([]);
});

test('Laboratorio solar y cotizador: los controles siguen calculando', async ({page}) => {
  await enter(page);
  await page.locator('.nav[data-view="solar"]').click();
  const capture=page.locator('#solarCapture');
  const initial=await capture.innerText();
  await page.locator('#solarShade').evaluate(el=>{
    el.value='70';el.dispatchEvent(new Event('input',{bubbles:true}));
  });
  await expect.poll(()=>capture.innerText()).not.toBe(initial);
  await page.locator('#solarAlign').click();
  await expect(page.locator('#solarCapture')).not.toBeEmpty();

  await page.locator('.nav[data-view="cotizador"]').click();
  const initialQuote=await page.locator('#quoteTotal').innerText();
  await page.locator('#quoteKit').selectOption('link10');
  await expect.poll(()=>page.locator('#quoteTotal').innerText()).not.toBe(initialQuote);
  await expect(page.locator('#quoteKitDetails')).toContainText('AFORE');
});

test('Aula y PDF: inventario editable, presupuesto y vista de impresión', async ({page},testInfo) => {
  await enter(page);
  await page.locator('.nav[data-view="aula"]').click();
  await expect(page.locator('#aulaRuntimeWarning')).toBeHidden();
  await expect(page.locator('#aulaRows tr')).toHaveCount(6);
  await expect(page.locator('#aulaPeak')).toContainText('2,731');
  await expect(page.locator('#aulaCostTotal')).toContainText('92,472');
  await page.locator('#aulaAdd').click();
  await expect(page.locator('#aulaRows tr')).toHaveCount(7);
  await page.locator('#aulaReset').click();
  await expect(page.locator('#aulaRows tr')).toHaveCount(6);
  await page.evaluate(()=>{window.__printed=false;window.print=()=>{window.__printed=true}});
  await page.locator('#aulaPrint').click();
  await expect.poll(()=>page.evaluate(()=>window.__printed)).toBe(true);
  await expect(page.locator('#aulaPrintContainer')).toContainText('SOLUZ');
  await expect(page.locator('#aulaPrintContainer')).toContainText('A01744540');
  const pdf=await page.pdf({format:'A4',printBackground:true,margin:{top:'13mm',right:'12mm',bottom:'13mm',left:'12mm'}});
  expect(pdf.subarray(0,4).toString()).toBe('%PDF');
  fs.writeFileSync(savePath(testInfo,'soluz-propuesta-regresion.pdf'),pdf);
});

test('Accesibilidad y recursos locales: animación reducida y assets presentes', async ({page}) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  await enter(page);
  const style=await page.locator('#inicio').evaluate(el=>({
    animation:getComputedStyle(el).animationDuration,
    scene:el.querySelector('.frame-scene')?.getAttribute('aria-hidden')
  }));
  expect(style.scene).toBe('true');
  const urls=[
    '/styles/frame-v3.css',
    '/styles/frame-v3-scenes.css',
    '/scripts/frame-v3-motion.js',
    '/scripts/frame-v3-scenes.js',
    '/assets/soluz-atmosphere.svg',
    '/assets/soluz-mesh.svg'
  ];
  for (const url of urls) {
    const result=await page.request.get(url);
    expect(result.ok(),url).toBe(true);
  }
  expect(await page.locator('#enterSoluz').count()).toBe(1);
});


test('Fondo solar en bucle: video ligero, reproducción condicional y fallback', async ({page}) => {
  await page.setViewportSize({width:1440,height:900});
  await page.goto('/',{waitUntil:'domcontentloaded'});
  const video=page.locator('#frameSolarLoop');
  await expect(video).toHaveCount(1);
  await expect(page.locator('#introOverlay')).toBeVisible();
  await expect.poll(()=>video.evaluate(el=>el.readyState),{timeout:15000}).toBeGreaterThanOrEqual(2);
  const properties=await video.evaluate(el=>({
    width:el.videoWidth,height:el.videoHeight,
    muted:el.muted,loop:el.loop,hasAudio:el.mozHasAudio || false,
    paused:el.paused
  }));
  expect(properties.width).toBe(960);
  expect(properties.height).toBe(540);
  expect(properties.muted).toBe(true);
  expect(properties.loop).toBe(true);
  expect(properties.paused).toBe(false);
  await page.locator('#enterSoluz').click();
  await expect.poll(()=>video.evaluate(el=>el.paused)).toBe(true);
  await expect(page.locator('#inicio')).toHaveClass(/active/);

  const file=await page.request.get('/assets/soluz-solar-loop.mp4');
  const poster=await page.request.get('/assets/soluz-solar-poster.webp');
  expect(file.ok()).toBe(true);
  expect(poster.ok()).toBe(true);
  expect((await file.body()).length).toBeLessThan(5000000);

  await page.setViewportSize({width:390,height:844});
  await page.goto('/');
  await expect(page.locator('#introOverlay')).toBeVisible();
  expect(await page.locator('#frameSolarLoop').evaluate(el=>el.hasAttribute('src'))).toBe(false);

  await page.setViewportSize({width:1440,height:900});
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/');
  await expect(page.locator('#introOverlay')).toBeVisible();
  expect(await page.locator('#frameSolarLoop').evaluate(el=>el.hasAttribute('src'))).toBe(false);
});


test('Entrega TE1020: verificar fórmulas independientemente y coherencia del PDF', async ({page}) => {
  await enter(page);
  await page.locator('.nav[data-view="aula"]').click();
  const number=async id=>Number((await page.locator('#'+id).innerText()).replace(/[^0-9.,-]/g,'').replace(/,/g,''));
  const loads=[
    [12,18,7],[2,75,6],[1,250,4],[10,60,5],[1,1500,6],[1,15,8]
  ];
  const peak=loads.reduce((s,[q,w])=>s+q*w,0);
  const daily=loads.reduce((s,[q,w,hr])=>s+q*w*hr/1000,0);
  const pvPower=9*550,pvDaily=pvPower/1000*5.5*.8;
  const vmp=3*42.2,imp=3*13.04;
  const coldVoc=3*49.8*(1-.00275*(0-25));
  const budget=9*1740+15519.52+2*21146.32+14500+4500;
  expect(peak).toBe(2731);
  expect(daily).toBeCloseTo(15.532,3);
  expect(await number('aulaPeak')).toBe(peak);
  expect(await number('aulaDaily')).toBeCloseTo(daily,2);
  expect(await number('aulaPvKw')).toBeCloseTo(pvPower/1000,2);
  expect(await number('aulaVmp')).toBeCloseTo(vmp,1);
  expect(await number('aulaImp')).toBeCloseTo(imp,2);
  expect(await number('aulaVocCold')).toBeCloseTo(coldVoc,1);
  expect(await number('aulaProduction')).toBeCloseTo(pvDaily,2);
  expect(await number('aulaCostTotal')).toBeCloseTo(budget,2);
  await expect(page.locator('#aulaVerdict')).toContainText('SIN CONTRADICCIONES NUMÉRICAS');
  await expect(page.locator('#aulaVerdict')).toContainText('verificaciones abiertas');
  await expect(page.locator('#aula')).toContainText('Matriz de trazabilidad técnico-comercial');

  await page.locator('#aulaEnergyPrice').fill('3');
  const revisedMonthly=Math.min(daily,pvDaily)*30*3;
  expect(await number('aulaSavings')).toBeCloseTo(revisedMonthly,2);
  await page.locator('#aulaShowReport').click();
  await expect(page.locator('#aulaReport')).toContainText('A01744540');
  await expect(page.locator('#aulaReport')).toContainText('Dictamen académico de compatibilidad');
  await expect(page.locator('#aulaReport')).toContainText('04/12/2026');
  await expect(page.locator('#aulaReport')).toContainText('1,397.88');

  // Invalid configuration must immediately trigger a visible warning.
  await page.locator('#aulaSeries').fill('6');
  await expect(page.locator('#aulaVerdict')).toContainText('NO APTO');
  await expect(page.locator('#aulaReport')).toContainText('NO APTO');
  await page.locator('#aulaSeries').fill('3');
  await expect(page.locator('#aulaVerdict')).toContainText('SIN CONTRADICCIONES NUMÉRICAS');
});
