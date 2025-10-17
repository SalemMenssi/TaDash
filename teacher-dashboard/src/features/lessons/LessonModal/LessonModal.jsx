import React, { useState } from 'react';
import styles from './LessonModal.module.css';
import Modal from '../../../components/Modal/Modal.jsx';
import TextInput from '../../../components/Inputs/TextInput.jsx';
import HomeworkBuilder from '../../homework/Builder/Builder.jsx';

export default function LessonModal({ open, onClose, onSave }){
  const [type, setType] = useState('online');
  const [form, setForm] = useState({ title:'', description:'', lessonType:'online', date:'', meetingLink:'', files:[], videos:[], exercises:[] });
  const [errors, setErrors] = useState({});

  function validate(){
    const e = {};
    if(!form.title) e.title = 'Title required';
    if(type === 'online'){
      if(!form.date) e.date = 'Date required';
      if(!/^https?:\/\//.test(form.meetingLink||'')) e.meetingLink = 'Valid meeting URL required';
    }
    if(type === 'homework'){
      if(!form.exercises?.length) e.exercises = 'Add at least one exercise';
      const first = form.exercises?.[0];
      if(first?.type === 'quiz'){
        if(!first.question) e.exercises = 'Quiz question required';
      }
    }
    return e;
  }

  function save(){
    const e = validate();
    setErrors(e);
    if(Object.keys(e).length) return;
    onSave?.({ ...form, lessonType: type });
  }

  return (
    <Modal open={open} onClose={onClose} title="Create Lesson" footer={[
      <button key="cancel" className="btn ghost" onClick={onClose}>Cancel</button>,
      <button key="save" className="btn" onClick={save}>Save Lesson</button>
    ]}>
      <div className={styles.grid}>
        <div className={styles.full}>
          <div className={styles.typeTabs}>
            {['online','homework','resources'].map((t) => (
              <button key={t} type="button" className={`smooth ${styles.tab} ${type===t?styles['tab']+' '+styles.active:''}`} onClick={()=>{ setType(t); setForm((f)=>({ ...f, lessonType: t })); }}>{t}</button>
            ))}
          </div>
        </div>
        <TextInput label="Lesson title" value={form.title} error={errors.title} onChange={(e)=>setForm({...form, title:e.target.value})} />
        <TextInput label="Description" value={form.description} onChange={(e)=>setForm({...form, description:e.target.value})} />
        {type==='online' && (
          <>
            <TextInput label="Date" type="datetime-local" value={form.date} error={errors.date} onChange={(e)=>setForm({...form, date:e.target.value})} />
            <TextInput label="Meeting URL" value={form.meetingLink} error={errors.meetingLink} onChange={(e)=>setForm({...form, meetingLink:e.target.value})} />
          </>
        )}
        {type==='resources' && (
          <>
            <TextInput label="File URL" value={form.files?.[0]||''} onChange={(e)=>setForm({...form, files:[e.target.value]})} />
            <TextInput label="Video URL" value={form.videos?.[0]||''} onChange={(e)=>setForm({...form, videos:[e.target.value]})} />
          </>
        )}
        {type==='homework' && (
          <div className={styles.full}>
            <HomeworkBuilder value={{ exercises: form.exercises }} onChange={(v)=>setForm({...form, ...v})} />
            {errors.exercises ? <div style={{ color:'var(--color-danger)', marginTop:8 }}>{errors.exercises}</div> : null}
          </div>
        )}
      </div>
    </Modal>
  );
}
