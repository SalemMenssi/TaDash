import React, { useState } from 'react';
import styles from './Builder.module.css';
import TextInput from '../../../components/Inputs/TextInput.jsx';
import ColorPicker from '../../../components/ColorPicker/ColorPicker.jsx';

export default function HomeworkBuilder({ value, onChange }){
  const [items, setItems] = useState(value?.exercises || []);
  const [theme, setTheme] = useState({ primary: '#5b8cff', background: '#ffffff' });

  function update(index, changes){
    const next = items.slice();
    next[index] = { ...next[index], ...changes };
    setItems(next);
    onChange?.({ ...value, exercises: next, theme });
  }

  function addQuiz(){
    setItems((prev) => {
      const next = [...prev, { type: 'quiz', question: '', options: ['', '', '', ''], correctAnswer: '' }];
      onChange?.({ ...value, exercises: next, theme });
      return next;
    });
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.sidebar}>
        {items.map((it, i) => (
          <div key={i} className={`${styles.item} smooth`}>
            <span className={styles.badge}>Quiz</span>
            <strong>Exercise {i+1}</strong>
          </div>
        ))}
        <div style={{ height: 8 }} />
        <button className="btn" onClick={addQuiz}>Add Quiz</button>
      </div>
      <div className={styles.main}>
        <div className={styles.editor}>
          <div className={styles.question}>
            <TextInput label="Question…" value={items[0]?.question || ''} onChange={(e)=>update(0, { question: e.target.value })} />
          </div>
          <div className={styles.answers}>
            {[0,1,2,3].map((idx) => (
              <div key={idx} className={styles.answer}>
                <TextInput label={`Answer ${idx+1}`} value={items[0]?.options?.[idx] || ''} onChange={(e)=>{
                  const options = items[0]?.options ? items[0].options.slice() : ['', '', '', ''];
                  options[idx] = e.target.value;
                  update(0, { options });
                }} />
              </div>
            ))}
          </div>
        </div>
        <div className={styles.bottom}>
          <div style={{ display:'flex', alignItems:'center', gap:12 }}>
            <span style={{ color:'var(--color-muted)' }}>Primary</span>
            <ColorPicker value={theme.primary} onChange={(c)=>{ const t = { ...theme, primary: c }; setTheme(t); onChange?.({ ...value, exercises: items, theme: t }); }} />
            <span style={{ color:'var(--color-muted)' }}>Background</span>
            <ColorPicker value={theme.background} onChange={(c)=>{ const t = { ...theme, background: c }; setTheme(t); onChange?.({ ...value, exercises: items, theme: t }); }} />
          </div>
          <div className={styles.bgPreview} style={{ background: theme.background, border: '1px solid rgba(0,0,0,.06)' }} />
        </div>
      </div>
    </div>
  );
}
