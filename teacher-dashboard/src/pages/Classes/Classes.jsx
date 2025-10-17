import React, { useEffect, useMemo, useState } from 'react';
import styles from './Classes.module.css';
import { useDispatch, useSelector } from 'react-redux';
import { addClass, fetchClasses, reorderLessons, updateClass } from '../../features/classes/classesSlice.js';
import { fetchLessons, updateLesson, toggleAllForClass } from '../../features/lessons/lessonsSlice.js';

export default function Classes(){
  const dispatch = useDispatch();
  const classes = useSelector(s => s.classes.items);
  const lessons = useSelector(s => s.lessons.items);
  const [activeAll, setActiveAll] = useState({});

  useEffect(()=>{ dispatch(fetchClasses()); dispatch(fetchLessons()); }, [dispatch]);

  const classLessons = useMemo(()=>{
    const map = {};
    classes.forEach((c) => { map[c.id] = lessons.filter(l => l.classId === c.id).sort((a,b)=> (a.order ?? 0) - (b.order ?? 0)); });
    return map;
  }, [classes, lessons]);

  function toggleClassAll(classId, value){
    setActiveAll(prev => ({...prev, [classId]: value}));
    dispatch(toggleAllForClass({ classId, active: value }));
  }

  function onDragEnd(classId, fromIdx, toIdx){
    const list = classLessons[classId] || [];
    const items = list.slice();
    const [moved] = items.splice(fromIdx, 1);
    items.splice(toIdx, 0, moved);
    const ordered = items.map((l, idx) => ({ ...l, order: idx }));
    dispatch(reorderLessons({ classId, lessonIds: ordered.map(l=>l.id) }));
    ordered.forEach(l => dispatch(updateLesson({ id: l.id, changes: { order: l.order } })));
  }

  return (
    <div className={styles.list}>
      {classes.map((c) => (
        <div key={c.id}>
          <div className={styles.row}>
            <div style={{ display:'flex', alignItems:'center', gap:12 }}>
              <strong>{c.name || 'Class'}</strong>
              <span className={styles.badge}>{(classLessons[c.id]||[]).length} lessons</span>
            </div>
            <div style={{ display:'flex', gap:12 }}>
              <button className="btn ghost" onClick={()=>toggleClassAll(c.id, true)}>Activate all</button>
              <button className="btn ghost" onClick={()=>toggleClassAll(c.id, false)}>Hide all</button>
            </div>
          </div>
          <div style={{ height:12 }} />
          <div className={styles.list}>
            {(classLessons[c.id]||[]).map((l, idx) => (
              <div key={l.id} className={styles.lesson} draggable onDragStart={(e)=>{e.dataTransfer.setData('text/plain', idx)}} onDragOver={(e)=>e.preventDefault()} onDrop={(e)=>{ const from = Number(e.dataTransfer.getData('text/plain')); onDragEnd(c.id, from, idx); }}>
                <span className={styles.drag}>⋮⋮</span>
                <span>{l.title}</span>
                <span className={styles.badge}>{l.lessonType}</span>
                <div style={{ marginLeft:'auto' }}>
                  <label style={{ display:'flex', alignItems:'center', gap:8 }}>
                    <input type="checkbox" checked={!!l.isActive} onChange={(e)=> dispatch(updateLesson({ id: l.id, changes: { isActive: e.target.checked } })) }/>
                    Active
                  </label>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
