import React, { useEffect } from 'react';
import styles from './Modal.module.css';

export default function Modal({ open, title, children, onClose, footer }) {
  useEffect(() => {
    function onKey(e){ if(e.key === 'Escape') onClose?.() }
    if(open){ document.addEventListener('keydown', onKey); return () => document.removeEventListener('keydown', onKey) }
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className={styles.backdrop} onClick={onClose}>
      <div className={styles.dialog} onClick={(e)=>e.stopPropagation()}>
        <div className={styles.header}>
          <h3 style={{margin:0}}>{title}</h3>
          <button className="btn ghost" onClick={onClose}>Close</button>
        </div>
        <div className={styles.body}>{children}</div>
        {footer ? <div className={styles.footer}>{footer}</div> : null}
      </div>
    </div>
  );
}
