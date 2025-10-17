import React from 'react';
import styles from './Progress.module.css';

export function ProgressBar({ value=0 }){
  return (
    <div className={styles.bar}>
      <div className={styles.fill} style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  );
}

export function ProgressCircle({ value=0 }){
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className={styles.circle} style={{ ['--p']: clamped }}>
      <div className={styles.circleInner}><strong>{clamped}%</strong></div>
    </div>
  );
}
