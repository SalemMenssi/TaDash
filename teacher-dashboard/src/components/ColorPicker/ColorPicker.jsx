import React from 'react';
import styles from './ColorPicker.module.css';

const PRESET = ['#5b8cff','#ffd54a','#3ac17e','#ff6b6b','#9b6bff','#00c2ff'];

export default function ColorPicker({ value, onChange }){
  return (
    <div className={styles.wrap}>
      {PRESET.map((c)=> (
        <button key={c} type="button" aria-label={c} className={styles.swatch} style={{ background:c }} onClick={()=>onChange?.(c)} />
      ))}
      <input type="color" value={value} onChange={(e)=>onChange?.(e.target.value)} />
    </div>
  );
}
