# CD Borrowing Manager

React Native (Expo) app for managing CD borrowing and returns. Tracks inventory, borrowed CDs with due dates, overdue penalties (PHP 2/day), and persists all data with AsyncStorage.

## Features

- **Home Screen**: Available CDs (title, artist, copies), Borrowed CDs (title, borrower, borrow/due dates, penalty), Total income and total borrowed count
- **Borrow a CD**: Select CD, enter borrower name; reduces available copies, sets due date 7 days later; shows "CD not available" when no copies
- **Return a CD**: Select borrowed CD to return; increases copies, computes penalty if overdue, removes from borrowed list
- **Data persistence**: All inventory, borrowed records, total income, and total borrowed count saved locally (AsyncStorage) and restored on app restart

## Setup

```bash
npm install
npx expo start
```

Then run on Android/iOS simulator or device (Expo Go app).

**"There was a problem running the requested app" on phone:**
1. **Use tunnel (recommended):** `npm run tunnel` or `npx expo start --tunnel` — then scan the QR code. Tunnel works when phone and PC are on different networks or firewall blocks LAN.
2. **Same Wi‑Fi:** If using LAN (default), phone and PC must be on the same Wi‑Fi.
3. **Update Expo Go** on your phone (Play Store / App Store) so it supports SDK 50.
4. **Clear cache:** `npx expo start --clear` or delete the `.expo` folder, then start again.
5. **Fix deps:** `npx expo install --fix` then `npm start`.

## Grading Rubric Coverage

| Criterion | Implementation |
|----------|----------------|
| Initialize CD Inventory | `CDContext.js`: `initialInventory` with title, artist, totalCopies, availableCopies |
| Home – Available CDs | `HomeScreen.js`: Section "Available CDs" with title, artist, copies |
| Home – Borrowed CDs | `HomeScreen.js`: Section "Borrowed CDs" with title, borrower, borrow date, due date, penalty |
| Home – Total Income & Borrowed | `HomeScreen.js`: Summary card with Total Income (PHP) and Total Borrowed (all time) |
| Borrow CD | `BorrowScreen.js` + `borrowCD()`: Updates copies, sets borrow/due dates, prevents when none available |
| Return CD | `ReturnScreen.js` + `returnCD()`: Updates copies, penalty PHP 2/day, removes from borrowed |
| Data Persistence | `CDContext.js`: AsyncStorage save/load for inventory, borrowed, totalIncome, totalBorrowedCount |
| UI/UX | Dark theme; green for available, yellow/red for borrowed/overdue; clear sections and buttons |
