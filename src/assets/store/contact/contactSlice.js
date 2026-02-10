import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";


const initialState = {
  data: null,
  user: null,
};

export const getUsersInfo = createAsyncThunk(
  "contactSlice/getUsersInfo",
  async (login) => {
    const { data } = await axios.get(
      `https://api.github.com/search/users?q=${login}`,
    );
    return data;
  }
);

export const getUserByLogin = createAsyncThunk(
  "contactSlice/getUserByLogin",
  async (login) => {
    const { data } = await axios.get(
      `https://api.github.com/users/${login}`,
      {
        headers: {
          Authorization: `Bearer ${key}`,
          Accept: "application/vnd.github+json",
        },
      }
    )
    return data
  }
)

export const getUserRepos = createAsyncThunk(
  'contactSlice/getUserRepos',
  async (login) => {
    const { data } = await axios.get(
      `https://api.github.com/users/${login}/repos`,
      {
        headers: {
          Authorization: `Bearer ${key}`,
          Accept: 'application/vnd.github+json',
        },
      }
    )
    return data;
  }
)

export const contactSlice = createSlice({
  name: "contactSlice",
  initialState,
  reducers: {
    clearData: (state) => {
      state.data = null;
    }
  },
  extraReducers: (builder) => {
    builder.addCase(getUsersInfo.fulfilled, (state, action) => {
      state.data = action.payload    
    })
    builder.addCase(getUserByLogin.fulfilled, (state, action) => {
  state.user = action.payload
    })
    builder.addCase(getUserRepos.fulfilled, (state, action) => {
  state.repos = action.payload
})
  }
});

export const { clearData } = contactSlice.actions;

export default contactSlice.reducer;

export const loginSelector = (state) => state.users;


