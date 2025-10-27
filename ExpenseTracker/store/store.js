import { configureStore } from '@reduxjs/toolkit';

import expensesReducer from "./expenses";

export const store = configureStore({
  reducer: {
    expenses: expensesReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // 직렬화 검사를 완전히 비활성화하거나 더 포괄적으로 설정
        ignoredActions: [
          'persist/PERSIST', 
          'persist/REHYDRATE',
          'expenses/addExpense',
          'expenses/setExpenses',
          'expenses/updateExpense',
          'expenses/removeExpense'
        ],
        ignoredActionsPaths: [
          'meta.arg', 
          'payload.timestamp', 
          'payload.date',
          'payload',
          'payload.*.date'
        ],
        ignoredPaths: [
          'expenses.expenses.*.date',
          'expenses.expenses'
        ],
      },
    }),
});