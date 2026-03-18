import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  users: [],
  selectedUser: null,
  keyword: ""
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    addUser: (state, action) => {
      state.users.push(action.payload);
    },
    deleteUser: (state, action) => {
      state.users = state.users.filter(u => u.id !== action.payload);
    },
    selectUser: (state, action) => {
      state.selectedUser = action.payload;
    },
    updateUser: (state, action) => {
      const index = state.users.findIndex(u => u.id === action.payload.id);
      if (index !== -1) {
        state.users[index] = action.payload;
      }
      state.selectedUser = null;
    },
    searchUser: (state, action) => {
      state.keyword = action.payload;
    },
    resetSelectedUser: (state) => {
      state.selectedUser = null;
    }
  }
});

export const {
  addUser,
  deleteUser,
  selectUser,
  updateUser,
  searchUser,
  resetSelectedUser
} = userSlice.actions;

export default userSlice.reducer;