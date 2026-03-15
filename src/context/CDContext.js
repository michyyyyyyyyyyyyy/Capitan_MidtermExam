import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEYS = {
  INVENTORY: '@cd_inventory',
  BORROWED: '@cd_borrowed',
  TOTAL_INCOME: '@cd_total_income',
  TOTAL_BORROWED_COUNT: '@cd_total_borrowed_count',
};

const PENALTY_PER_DAY = 2; // PHP per day overdue
const BORROW_DAYS = 7;

const initialInventory = [
  { id: '1', title: 'Thriller', artist: 'Michael Jackson', totalCopies: 3, availableCopies: 3 },
  { id: '2', title: 'Back in Black', artist: 'AC/DC', totalCopies: 2, availableCopies: 2 },
  { id: '3', title: 'The Dark Side of the Moon', artist: 'Pink Floyd', totalCopies: 2, availableCopies: 2 },
  { id: '4', title: 'Rumours', artist: 'Fleetwood Mac', totalCopies: 1, availableCopies: 1 },
  { id: '5', title: '21', artist: 'Adele', totalCopies: 2, availableCopies: 2 },
];

const CDContext = createContext(null);

export function CDProvider({ children }) {
  const [inventory, setInventory] = useState(initialInventory);
  const [borrowed, setBorrowed] = useState([]);
  const [totalIncome, setTotalIncome] = useState(0);
  const [totalBorrowedCount, setTotalBorrowedCount] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    loadFromStorage();
  }, []);

  useEffect(() => {
    if (loaded) {
      saveToStorage();
    }
  }, [inventory, borrowed, totalIncome, totalBorrowedCount, loaded]);

  const loadFromStorage = async () => {
    try {
      const [inv, bor, income, count] = await Promise.all([
        AsyncStorage.getItem(STORAGE_KEYS.INVENTORY),
        AsyncStorage.getItem(STORAGE_KEYS.BORROWED),
        AsyncStorage.getItem(STORAGE_KEYS.TOTAL_INCOME),
        AsyncStorage.getItem(STORAGE_KEYS.TOTAL_BORROWED_COUNT),
      ]);
      if (inv) setInventory(JSON.parse(inv));
      if (bor) setBorrowed(JSON.parse(bor));
      if (income != null) setTotalIncome(Number(income));
      if (count != null) setTotalBorrowedCount(Number(count));
    } catch (e) {
      console.warn('Load from storage failed', e);
    }
    setLoaded(true);
  };

  const saveToStorage = async () => {
    try {
      await Promise.all([
        AsyncStorage.setItem(STORAGE_KEYS.INVENTORY, JSON.stringify(inventory)),
        AsyncStorage.setItem(STORAGE_KEYS.BORROWED, JSON.stringify(borrowed)),
        AsyncStorage.setItem(STORAGE_KEYS.TOTAL_INCOME, String(totalIncome)),
        AsyncStorage.setItem(STORAGE_KEYS.TOTAL_BORROWED_COUNT, String(totalBorrowedCount)),
      ]);
    } catch (e) {
      console.warn('Save to storage failed', e);
    }
  };

  const getPenaltyForBorrowed = (dueDate) => {
    const due = new Date(dueDate);
    const now = new Date();
    if (now <= due) return 0;
    const diffTime = now - due;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays * PENALTY_PER_DAY;
  };

  const borrowCD = (cdId, borrowerName) => {
    const cd = inventory.find((c) => c.id === cdId);
    if (!cd || cd.availableCopies < 1) return { success: false, message: 'CD not available.' };

    const borrowDate = new Date();
    const dueDate = new Date(borrowDate);
    dueDate.setDate(dueDate.getDate() + BORROW_DAYS);

    const borrowedRecord = {
      id: `${cdId}-${Date.now()}`,
      cdId,
      title: cd.title,
      artist: cd.artist,
      borrowerName,
      borrowDate: borrowDate.toISOString(),
      dueDate: dueDate.toISOString(),
    };

    setInventory((prev) =>
      prev.map((c) =>
        c.id === cdId ? { ...c, availableCopies: c.availableCopies - 1 } : c
      )
    );
    setBorrowed((prev) => [...prev, borrowedRecord]);
    setTotalBorrowedCount((prev) => prev + 1);
    return { success: true };
  };

  const returnCD = (borrowedId) => {
    const record = borrowed.find((b) => b.id === borrowedId);
    if (!record) return { success: false };

    const penalty = getPenaltyForBorrowed(record.dueDate);
    setTotalIncome((prev) => prev + penalty);

    setInventory((prev) =>
      prev.map((c) =>
        c.id === record.cdId ? { ...c, availableCopies: c.availableCopies + 1 } : c
      )
    );
    setBorrowed((prev) => prev.filter((b) => b.id !== borrowedId));
    return { success: true, penalty };
  };

  const value = {
    inventory,
    borrowed,
    totalIncome,
    totalBorrowedCount,
    PENALTY_PER_DAY,
    getPenaltyForBorrowed,
    borrowCD,
    returnCD,
  };

  return <CDContext.Provider value={value}>{children}</CDContext.Provider>;
}

export function useCD() {
  const ctx = useContext(CDContext);
  if (!ctx) throw new Error('useCD must be used within CDProvider');
  return ctx;
}
