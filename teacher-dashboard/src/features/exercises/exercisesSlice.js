import { createSlice, createAsyncThunk, nanoid } from '@reduxjs/toolkit';
import client from '../../api/client.js';

export const fetchExercises = createAsyncThunk('exercises/fetch', async () => {
  const res = await client.get('/exercises');
  return res.data;
});

export const addExercise = createAsyncThunk('exercises/add', async (data) => {
  const res = await client.post('/exercises', data);
  return res.data;
});

export const updateExercise = createAsyncThunk('exercises/update', async ({ id, changes }) => {
  const res = await client.put(`/exercises/${id}`, changes);
  return res.data;
});

const exercisesSlice = createSlice({
  name: 'exercises',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {
    addExerciseOptimistic: {
      reducer(state, action){ state.items.unshift(action.payload); },
      prepare(partial){ return { payload: { id: nanoid(), status: 'active', ...partial } }; }
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchExercises.fulfilled, (state, action) => { state.items = action.payload; state.status = 'succeeded'; })
      .addCase(addExercise.fulfilled, (state, action) => { state.items.unshift(action.payload); })
      .addCase(updateExercise.fulfilled, (state, action) => {
        const idx = state.items.findIndex(e => e.id === action.payload.id);
        if (idx !== -1) state.items[idx] = action.payload;
      });
  }
});

export const { addExerciseOptimistic } = exercisesSlice.actions;
export default exercisesSlice.reducer;
