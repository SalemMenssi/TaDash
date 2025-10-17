import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import styles from './AppLayout.module.css';

export default function AppLayout(){
  return (
    <div className="app-shell bg-gradient">
      <aside className={`sidebar ${styles.sidebar}`}>
        <div className={`${styles.brand} card-float`}>
          <span style={{ width: 12, height: 12, borderRadius: 999, background: 'var(--color-primary)' }} />
          Teacher Dashboard
        </div>
        <nav className={styles.nav}>
          {[
            ['/', 'Dashboard'],
            ['/courses', 'Courses'],
            ['/classes', 'Classes'],
            ['/students', 'Students'],
            ['/settings', 'Settings'],
          ].map(([to, label]) => (
            <NavLink key={to} to={to} className={({isActive}) => `${styles.link} ${isActive ? styles.active : ''}`}>{label}</NavLink>
          ))}
        </nav>
      </aside>
      <header className={`header ${styles.header}`}>
        <input className={`panel ${styles.search}`} placeholder="Search..." />
        <div style={{ display: 'flex', gap: 12 }}>
          <button className="btn">New</button>
          <button className="btn ghost">Profile</button>
        </div>
      </header>
      <main className={`main ${styles.main}`}>
        <div className={`page ${styles.page}`}>
          <Outlet />
        </div>
      </main>
    </div>
  );
}
