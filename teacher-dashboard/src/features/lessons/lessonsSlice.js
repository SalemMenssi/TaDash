import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import client from '../../api/client.js';

export const fetchLessons = createAsyncThunk('lessons/fetch', async () => {
  const res = await client.get('/lessons');
  return res.data;
});

export const addLesson = createAsyncThunk('lessons/add', async (data) => {
  const res = await client.post('/lessons', data);
  return res.data;
});

export const updateLesson = createAsyncThunk('lessons/update', async ({ id, changes }) => {
  const res = await client.put(`/lessons/${id}`, changes);
  return res.data;
});

export const deleteLesson = createAsyncThunk('lessons/delete', async (id) => {
  await client.delete(`/lessons/${id}`);
  return id;
});

const lessonsSlice = createSlice({
  name: 'lessons',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {
    toggleAllForClass(state, action){
      const { classId, active } = action.payload;
      state.items = state.items.map(l => l.classId === classId ? { ...l, isActive: active } : l);
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchLessons.fulfilled, (state, action) => { state.items = action.payload; state.status = 'succeeded'; })
      .addCase(addLesson.fulfilled, (state, action) => { state.items.unshift(action.payload); })
      .addCase(updateLesson.fulfilled, (state, action) => {
        const idx = state.items.findIndex(l => l.id === action.payload.id);
        if (idx !== -1) state.items[idx] = action.payload;
      })
      .addCase(deleteLesson.fulfilled, (state, action) => {
        state.items = state.items.filter(l => l.id !== action.payload);
      });
  }
});

export const { toggleAllForClass } = lessonsSlice.actions;
export default lessonsSlice.reducer;
