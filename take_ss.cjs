const puppeteer = require('puppeteer');

(async () => {
  console.log('Launching browser...');
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800 });
  
  console.log('Navigating to urbanholidayhomes.com...');
  await page.goto('https://www.urbanholidayhomes.com/', { waitUntil: 'networkidle2', timeout: 60000 });
  
  // Wait a bit for images/animations to settle
  await new Promise(r => setTimeout(r, 5000));
  
  console.log('Taking screenshot 1...');
  await page.screenshot({ path: 'd:\\Kunal\\work\\klyra World\\public\\urban-1.jpg', type: 'jpeg', quality: 85 });
  
  console.log('Scrolling down...');
  await page.evaluate(() => window.scrollBy(0, 800));
  await new Promise(r => setTimeout(r, 2000));
  console.log('Taking screenshot 2...');
  await page.screenshot({ path: 'd:\\Kunal\\work\\klyra World\\public\\urban-2.jpg', type: 'jpeg', quality: 85 });

  console.log('Scrolling down more...');
  await page.evaluate(() => window.scrollBy(0, 800));
  await new Promise(r => setTimeout(r, 2000));
  console.log('Taking screenshot 3...');
  await page.screenshot({ path: 'd:\\Kunal\\work\\klyra World\\public\\urban-3.jpg', type: 'jpeg', quality: 85 });
  
  await browser.close();
  console.log('Done!');
})();
