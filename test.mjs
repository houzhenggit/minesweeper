import { chromium } from 'playwright';

const browser = await chromium.launch();
const page = await browser.newPage();

const errors = [];
page.on('pageerror', err => errors.push(err.message));
page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });

await page.goto('file:///c:/houzhenggit/minesweeper/index.html');
await page.waitForTimeout(1500);

const cells = await page.locator('.cell').count();
console.log('Cells rendered:', cells);

const resetBtn = await page.locator('#resetBtn').textContent();
console.log('Reset button:', resetBtn);

const mineCounter = await page.locator('#mineCounter').textContent();
console.log('Mine counter:', mineCounter);

const timer = await page.locator('#timer').textContent();
console.log('Timer:', timer);

// Click a cell to test interaction
await page.locator('.cell').first().click();
await page.waitForTimeout(500);

const revealedCells = await page.locator('.cell.revealed').count();
console.log('Revealed cells after click:', revealedCells);

if (errors.length > 0) {
  console.log('ERRORS:', errors);
  process.exit(1);
} else {
  console.log('No console errors - PASS');
}

await browser.close();
