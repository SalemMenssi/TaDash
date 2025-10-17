import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import client from '../../api/client.js';

export const fetchClasses = createAsyncThunk('classes/fetch', async () => {
  const res = await client.get('/classes');
  return res.data;
});

export const addClass = createAsyncThunk('classes/add', async (data) => {
  const res = await client.post('/classes', data);
  return res.data;
});

export const updateClass = createAsyncThunk('classes/update', async ({ id, changes }) => {
  const res = await client.put(`/classes/${id}`, changes);
  return res.data;
});

const classesSlice = createSlice({
  name: 'classes',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {
    reorderLessons(state, action){
      const { classId, lessonIds } = action.payload;
      const klass = state.items.find(c => c.id === classId);
      if (klass) klass.lessons = lessonIds;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchClasses.fulfilled, (state, action) => { state.items = action.payload; state.status = 'succeeded'; })
      .addCase(addClass.fulfilled, (state, action) => { state.items.unshift(action.payload); })
      .addCase(updateClass.fulfilled, (state, action) => {
        const idx = state.items.findIndex(c => c.id === action.payload.id);
        if (idx !== -1) state.items[idx] = action.payload;
      });
  }
});

export const { reorderLessons } = classesSlice.actions;
export default classesSlice.reducer;
