import { createSlice } from "@reduxjs/toolkit";

const expensesSlice = createSlice({
  name: "expenses",
  initialState: {
    expenses: [],
  },
  reducers: {
    addExpense: (state, action) => {
      const id = new Date().toISOString() + Math.random().toString();
      state.expenses.push({ id, ...action.payload });
    },
    setExpenses: (state, action) => {
      state.expenses = action.payload.reverse();
    },
    updateExpense: (state, action) => {
      const index = state.expenses.findIndex(
        (expense) => expense.id === action.payload.id
      );
      if (index !== -1) {
        state.expenses[index] = {
          id: action.payload.id,
          ...action.payload,
        };
      }
    },
    removeExpense: (state, action) => {
      const index = state.expenses.findIndex(
        (expense) => expense.id === action.payload.id
      );
      if (index !== -1) {
        state.expenses.splice(index, 1);
      }
    },
  },
});

export const addExpense = expensesSlice.actions.addExpense;
export const setExpenses = expensesSlice.actions.setExpenses;
export const updateExpense = expensesSlice.actions.updateExpense;
export const removeExpense = expensesSlice.actions.removeExpense;
export default expensesSlice.reducer;
