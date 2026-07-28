const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800 });
  
  await page.goto('https://crestpulse.in/case-study', { waitUntil: 'networkidle0', timeout: 60000 });
  await new Promise(r => setTimeout(r, 3000));
  
  await page.screenshot({ path: 'd:\\Kunal\\work\\klyra World\\public\\crestpulse.jpg', type: 'jpeg', quality: 80, fullPage: true });
  
  await browser.close();
  console.log('Done!');
})();
