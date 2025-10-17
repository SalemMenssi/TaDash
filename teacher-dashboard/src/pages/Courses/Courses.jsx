import React, { useEffect, useState } from 'react';
import styles from './Courses.module.css';
import { useDispatch, useSelector } from 'react-redux';
import { addCourse, fetchCourses } from '../../features/courses/coursesSlice.js';
import Modal from '../../components/Modal/Modal.jsx';
import TextInput from '../../components/Inputs/TextInput.jsx';

export default function Courses(){
  const dispatch = useDispatch();
  const courses = useSelector(s => s.courses.items);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ title: '', description: '', category: '', level: 'beginner', price: 0 });
  const [errors, setErrors] = useState({});

  useEffect(()=>{ dispatch(fetchCourses()); }, [dispatch]);

  function validate(){
    const e = {};
    if(!form.title) e.title = 'Title is required';
    if(!form.description) e.description = 'Description is required';
    return e;
  }

  async function submit(){
    const e = validate();
    setErrors(e);
    if(Object.keys(e).length) return;
    try{
      await dispatch(addCourse(form)).unwrap();
      setOpen(false);
      setForm({ title:'', description:'', category:'', level:'beginner', price:0 });
    }catch(err){
      // handle error
    }
  }

  return (
    <div>
      <div className={styles.toolbar}>
        <button className="btn" onClick={()=>setOpen(true)}>New Course</button>
      </div>
      <div className={styles.grid}>
        {courses.map((c)=> (
          <div key={c.id} className={styles.card}>
            <div className={styles.thumb} />
            <div className={styles.title}>{c.title}</div>
            <div style={{ color:'var(--color-muted)' }}>{c.category || 'General'} • {c.level || 'beginner'}</div>
          </div>
        ))}
      </div>

      <Modal open={open} onClose={()=>setOpen(false)} title="Create Course" footer={[
        <button key="cancel" className="btn ghost" onClick={()=>setOpen(false)}>Cancel</button>,
        <button key="save" className="btn" onClick={submit}>Save</button>
      ]}>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16, padding:20 }}>
          <TextInput label="Title" value={form.title} error={errors.title} onChange={(e)=>setForm({...form, title:e.target.value})} />
          <TextInput label="Category" value={form.category} onChange={(e)=>setForm({...form, category:e.target.value})} />
          <TextInput label="Level" value={form.level} onChange={(e)=>setForm({...form, level:e.target.value})} />
          <TextInput label="Price" type="number" value={form.price} onChange={(e)=>setForm({...form, price:Number(e.target.value)})} />
          <div style={{ gridColumn:'1 / -1' }}>
            <TextInput label="Description" value={form.description} error={errors.description} onChange={(e)=>setForm({...form, description:e.target.value})} />
          </div>
        </div>
      </Modal>
    </div>
  );
}
