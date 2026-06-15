import { useEffect, useRef, useState } from 'react'
import styles from './AuditSection.module.css'

export default function AuditSection({ label, children, index = 0, highlight = false }) {
  const [visible, setVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const delay = 100 + index * 80
    const t = setTimeout(() => setVisible(true), delay)
    return () => clearTimeout(t)
  }, [index])

  return (
    <section
      ref={ref}
      className={`${styles.section} ${visible ? styles.visible : ''} ${highlight ? styles.highlight : ''}`}
    >
      <div className={styles.sectionLabel}>{label}</div>
      <div className={styles.sectionBody}>
        {children}
      </div>
    </section>
  )
}
