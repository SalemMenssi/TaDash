import React from 'react';
import styles from './TextInput.module.css';

export default function TextInput({ label, error, ...props }){
  return (
    <div className={styles.field}>
      {label ? <label className={styles.label}>{label}</label> : null}
      <input className={styles.input} {...props} />
      {error ? <span className={styles.error}>{error}</span> : null}
    </div>
  );
}
