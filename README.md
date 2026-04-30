# 🧪 BullVPN Playwright Automation

Automation Testing Project สำหรับทดสอบ Order Flow ของระบบ BullVPN โดยใช้ **Playwright** พร้อมรองรับ **Cross-browser (Chromium, Firefox, WebKit)** และออกแบบด้วย **Page Object Model (POM)**

---

## 📌 Objective

ทดสอบ Flow การสั่งซื้อ:

```
Order Page → เลือก Package → เลือก Payment → ตรวจสอบราคา
```

เพื่อยืนยันว่า:

* ราคาที่แสดงถูกต้องตามจำนวนอุปกรณ์ (Device)
* ระบบคำนวณราคาได้ถูกต้องทุกขั้นตอน

---

## 🏗️ Project Structure

```
.
├── pages/
│   └── order.page.js        # Page Object (จัดการ locator + action)
│
├── tests/
│   └── order.spec.js        # Test Case หลัก
│
├── playwright.config.js     # Config สำหรับ test run
├── package.json
└── .gitignore
```

---

## ⚙️ Tech Stack

* Playwright
* JavaScript (Node.js)
* Page Object Model (POM)

---

## 🚀 Installation

```bash
npm install
npx playwright install
```

---

## ▶️ Run Test

```bash
npx playwright test
```

Run แบบเห็น browser:

```bash
npx playwright test --headed
```

---

## 🌐 Cross-Browser Support

Test จะรันบน:

* Chromium
* Firefox
* WebKit

ตั้งค่าใน `playwright.config.js` 

---

## 🧠 Test Logic

Test จะทำตามขั้นตอน:

1. เข้า Order Page
2. เลือก Package (เช่น 2 Years)
3. เลือก Payment (Credit/Debit)
4. เพิ่มจำนวน Device
5. ดึงราคาทุก Step
6. คำนวณผลต่างราคา (Diff)
7. Validate:

```js
ราคาเพิ่มต่อเครื่อง ≈ คงที่ (allow tolerance ±1)
```

---

## 📊 Example Output

```
==============================
TEST SUMMARY
==============================
Plan: 2 Years
Payment: Credit/Debit
------------------------------
Total Step 1: 1149
Total Step 2: 1724
Total Step 3: 2298
------------------------------
Diffs: [ 575, 574 ]
Price/Device: 575
------------------------------
RESULT: PASS ✅
==============================
```

---

## ✅ Key Features

* ✅ Cross-browser testing
* ✅ Page Object Model (POM)
* ✅ Real calculation validation
* ✅ Handling floating price (±1 tolerance)
* ✅ Clean log summary

---

## ⚠️ Notes

* `.gitignore` ถูกตั้งค่าให้ไม่ push:

  * node_modules
  * test-results
  * playwright-report

* ไม่จำเป็นต้องใช้ `.env` (โปรเจคนี้รันได้ทันที)

---

## 👨‍💻 Author

* Name: Pithak Thongbai
* Project: Order Page BullVPN Automation Testing 

---

## 📎 How to Use (for reviewer)

```bash
git clone <repo-url>
cd bullvpn-playwright-automation
npm install
npx playwright test
```
