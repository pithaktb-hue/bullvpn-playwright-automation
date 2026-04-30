import { test, expect } from '@playwright/test';
import { OrderPage } from '../pages/order.page';

test.describe('BullVPN Order Flow (FINAL VERIFIED)', () => {

  test('TC-AUTO-001 Verify pricing logic (real calculation)', async ({ page }, testInfo) => {

    const order = new OrderPage(page);

    await order.goto();
    await order.selectPlan();
    await order.selectPayment();

    const totals = [];

    // Step 1
    const t1 = await order.getTotal();
    totals.push(t1);

    // Step 2-4
    for (let i = 0; i < 3; i++) {
      await order.addDevice();

      // รอ UI update
      await page.waitForTimeout(700);

      const t = await order.getTotal();

      if (!totals.includes(t)) {
        totals.push(t);
      }
    }

    // validation
    expect(totals.length).toBeGreaterThan(1);

    const diffs = [];
    for (let i = 1; i < totals.length; i++) {
      diffs.push(totals[i] - totals[i - 1]);
    }

    const base = diffs[0];

    diffs.forEach(d => {
      const delta = Math.abs(d - base);
      expect(delta).toBeLessThanOrEqual(1);
    });

    // ==============================
    // 🔥 LOG (แยก browser / run)
    // ==============================
    console.log('\n==============================');
    console.log('TEST SUMMARY');
    console.log('==============================');

    console.log('Browser:', testInfo.project.name);
    console.log('Test:', testInfo.title);
    console.log('Worker:', testInfo.workerIndex);

    console.log('------------------------------');
    console.log('Plan: 2 Years');
    console.log('Payment: Credit/Debit');

    console.log('------------------------------');

    totals.forEach((t, i) => {
      console.log(`Total Step ${i + 1}:`, t);
    });

    console.log('------------------------------');
    console.log('Diffs:', diffs);
    console.log('Price/Device:', base);

    console.log('------------------------------');
    console.log('RESULT: PASS ✅');
    console.log('==============================\n');

  });

});