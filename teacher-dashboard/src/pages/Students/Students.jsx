import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchStudents } from '../../features/students/studentsSlice.js';

export default function Students(){
  const dispatch = useDispatch();
  const students = useSelector(s => s.students.items);
  useEffect(()=>{ dispatch(fetchStudents()); }, [dispatch]);
  return (
    <div>
      <h2>Students</h2>
      <ul>
        {students.map(s => <li key={s.id}>{s.firstName} {s.lastName}</li>)}
      </ul>
    </div>
  );
}
