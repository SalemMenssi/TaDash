import React from 'react';
import styles from './Dashboard.module.css';
import { ProgressBar, ProgressCircle } from '../../components/Progress/Progress.jsx';

export default function Dashboard(){
  return (
    <div className={styles.grid}>
      <div className={styles.card}>
        <div className="kpi">Courses</div>
        <ProgressBar value={60} />
      </div>
      <div className={styles.card}>
        <div className="kpi">Students</div>
        <ProgressCircle value={72} />
      </div>
      <div className={styles.card}>
        <div className="kpi">Lessons</div>
        <ProgressBar value={35} />
      </div>
    </div>
  );
}
