const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 } });
  const page = await ctx.newPage();
  await page.goto('file:///C:/Users/汪凤琴/OneDrive/桌面/ai-sports-ppt/index.html', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
  
  const slides = [1,2,3,4,5,8,9,11];
  for (const i of slides) {
    await page.screenshot({ path: `slide-${i}.png` });
    if (i < 11) await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(1000);
  }
  
  await browser.close();
  console.log('Done');
})();
