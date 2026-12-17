import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import * as api from "../../services/corporatorHomeService";
import { logout } from "./authSlice";

export const fetchMeetings = createAsyncThunk("corporatorHome/meetings", (_, { rejectWithValue }) =>
  api.getMeetings().catch((err) => rejectWithValue(err.response?.status || 0)));

export const fetchAgendaSizes = createAsyncThunk("corporatorHome/agendaSizes", (id) => api.getAgendaSizes(id));

const initialState = { meetings: [], status: "loading", errorCode: null, category: "all", selectedId: null, sizes: {} };

const slice = createSlice({
  name: "corporatorHome",
  initialState,
  reducers: {
    setCategory: (state, { payload }) => { state.category = payload; },
    selectMeeting: (state, { payload }) => { state.selectedId = payload; },
  },
  extraReducers: (builder) => builder
    .addCase(fetchMeetings.pending, (state) => { state.status = "loading"; state.errorCode = null; })
    .addCase(fetchMeetings.fulfilled, (state, { payload }) => { state.status = "ready"; state.meetings = payload; })
    .addCase(fetchMeetings.rejected, (state, { payload }) => { state.status = "failed"; state.errorCode = payload; })
    .addCase(fetchAgendaSizes.fulfilled, (state, { payload, meta }) => { state.sizes[meta.arg] = payload; })
    .addCase(logout, () => initialState),
});

export const { setCategory, selectMeeting } = slice.actions;
export default slice.reducer;
