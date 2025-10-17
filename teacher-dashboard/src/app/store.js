import { configureStore } from '@reduxjs/toolkit';
import coursesReducer from '../features/courses/coursesSlice.js';
import lessonsReducer from '../features/lessons/lessonsSlice.js';
import classesReducer from '../features/classes/classesSlice.js';
import exercisesReducer from '../features/exercises/exercisesSlice.js';
import studentsReducer from '../features/students/studentsSlice.js';

export const store = configureStore({
  reducer: {
    courses: coursesReducer,
    lessons: lessonsReducer,
    classes: classesReducer,
    exercises: exercisesReducer,
    students: studentsReducer,
  },
});

export default store;
