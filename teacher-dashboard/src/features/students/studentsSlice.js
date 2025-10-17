import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import client from '../../api/client.js';

export const fetchStudents = createAsyncThunk('students/fetch', async () => {
  const res = await client.get('/students');
  return res.data;
});

const studentsSlice = createSlice({
  name: 'students',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchStudents.fulfilled, (state, action) => { state.items = action.payload; state.status = 'succeeded'; });
  }
});

export default studentsSlice.reducer;
