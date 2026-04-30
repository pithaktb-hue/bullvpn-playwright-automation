export class OrderPage {
  constructor(page) {
    this.page = page;

    this.plan = page.locator('#price-item-2 .cover').first();

    this.paymentCredit = page
      .getByRole('img', { name: 'Credit Card/Debit Card' })
      .first();

    this.addBtn = page.getByRole('button', { name: '+' });
  }

  async goto() {
    await this.page.goto('https://www.bullvpn.com/order');
    await this.page.waitForLoadState('domcontentloaded');
  }

  async selectPlan() {
    await this.plan.click({ force: true });
  }

  async selectPayment() {
    await this.paymentCredit.scrollIntoViewIfNeeded();
    await this.paymentCredit.click({ force: true });
  }

  async addDevice() {
    await this.addBtn.click({ force: true });
  }

  // 🔥 ดึง total แบบ stable จริง
  async getTotal() {
    const value = await this.page.$$eval('.summary-total', els => {
      const visible = els.find(e => {
        const style = window.getComputedStyle(e);
        return style.display !== 'none' && style.visibility !== 'hidden';
      });

      if (!visible) return null;

      return visible.innerText;
    });

    if (!value) throw new Error('❌ Total not found');

    return parseInt(value.replace(/[^0-9]/g, ''));
  }
}