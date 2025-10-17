import React, { useEffect, useState } from 'react';
import styles from './Lessons.module.css';
import { useDispatch, useSelector } from 'react-redux';
import { addLesson, fetchLessons } from '../../features/lessons/lessonsSlice.js';
import LessonModal from '../../features/lessons/LessonModal/LessonModal.jsx';

export default function Lessons(){
  const dispatch = useDispatch();
  const lessons = useSelector(s => s.lessons.items);
  const [open, setOpen] = useState(false);

  useEffect(()=>{ dispatch(fetchLessons()); }, [dispatch]);

  async function saveLesson(data){
    await dispatch(addLesson(data));
    setOpen(false);
  }

  return (
    <div>
      <div className={styles.toolbar}>
        <button className="btn" onClick={()=>setOpen(true)}>Add Lesson</button>
      </div>
      <div className={styles.list}>
        {lessons.map((l) => (
          <div key={l.id} className={styles.card}>
            <strong>{l.title}</strong>
            <div className={styles.type}>{l.lessonType}</div>
            {l.lessonType==='online' && <div style={{ color:'var(--color-muted)' }}>{new Date(l.date).toLocaleString()}</div>}
          </div>
        ))}
      </div>
      <LessonModal open={open} onClose={()=>setOpen(false)} onSave={saveLesson} />
    </div>
  );
}
