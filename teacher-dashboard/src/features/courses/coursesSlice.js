import { createSlice, createAsyncThunk, nanoid } from '@reduxjs/toolkit';
import client from '../../api/client.js';

export const fetchCourses = createAsyncThunk('courses/fetch', async () => {
  const res = await client.get('/courses');
  return res.data;
});

export const addCourse = createAsyncThunk('courses/add', async (data) => {
  const res = await client.post('/courses', data);
  return res.data;
});

export const updateCourse = createAsyncThunk('courses/update', async ({ id, changes }) => {
  const res = await client.put(`/courses/${id}`, changes);
  return res.data;
});

export const deleteCourse = createAsyncThunk('courses/delete', async (id) => {
  await client.delete(`/courses/${id}`);
  return id;
});

const coursesSlice = createSlice({
  name: 'courses',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {
    addCourseOptimistic: {
      reducer(state, action){
        state.items.unshift(action.payload);
      },
      prepare(partial){
        return { payload: { id: nanoid(), ...partial } };
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCourses.pending, (state) => { state.status = 'loading'; })
      .addCase(fetchCourses.fulfilled, (state, action) => { state.items = action.payload; state.status = 'succeeded'; })
      .addCase(fetchCourses.rejected, (state, action) => { state.status = 'failed'; state.error = action.error.message; })
      .addCase(addCourse.fulfilled, (state, action) => { state.items.unshift(action.payload); })
      .addCase(updateCourse.fulfilled, (state, action) => {
        const idx = state.items.findIndex(c => c.id === action.payload.id);
        if (idx !== -1) state.items[idx] = action.payload;
      })
      .addCase(deleteCourse.fulfilled, (state, action) => {
        state.items = state.items.filter(c => c.id !== action.payload);
      });
  }
});

export const { addCourseOptimistic } = coursesSlice.actions;
export default coursesSlice.reducer;
