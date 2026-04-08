import puppeteer from 'puppeteer';

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  
  page.on('console', msg => console.log('PAGE LOG:', msg.text()));
  page.on('pageerror', err => console.log('PAGE ERROR:', err.toString()));
  
  await page.goto('http://localhost:5173');
  await page.waitForSelector('text/Historical Comparison');
  console.log('Found Historical Comparison button');
  
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const btn = buttons.find(b => b.textContent.includes('Historical Comparison'));
    if (btn) btn.click();
  });
  
  await new Promise(r => setTimeout(r, 6000)); // wait for fetch
  console.log('Waited 6s after click');
  
  const hasModal = await page.evaluate(() => {
    return document.body.innerText.includes('30-Day Historical Tectonic Activity');
  });
  console.log('Modal rendered text:', hasModal);
  
  await browser.close();
})();
