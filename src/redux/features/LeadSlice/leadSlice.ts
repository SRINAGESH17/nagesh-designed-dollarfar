import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// Define the state type
interface LeadState {
  isLead: boolean;
}

// Initial state
const initialState: LeadState = {
  isLead: false,
};

// Create the slice
const leadSlice = createSlice({
  name: "lead",
  initialState,
  reducers: {
    setIsLead(state, _action: PayloadAction<boolean>) {
      state.isLead = true;
    },
  },
});

// Export actions and reducer
export const { setIsLead } = leadSlice.actions;

export default leadSlice.reducer;
