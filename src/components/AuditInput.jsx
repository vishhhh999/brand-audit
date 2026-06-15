import { useState } from 'react'
import styles from './AuditInput.module.css'

export default function AuditInput({ onSubmit }) {
  const [brandName, setBrandName] = useState('')
  const [hexCodes, setHexCodes] = useState('')
  const [descriptor, setDescriptor] = useState('')
  const [showOptional, setShowOptional] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    if (!brandName.trim()) return
    onSubmit({ brandName: brandName.trim(), hexCodes: hexCodes.trim(), descriptor: descriptor.trim() })
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.primaryField}>
        <label className={styles.label} htmlFor="brandName">
          Brand name
        </label>
        <input
          id="brandName"
          type="text"
          className={styles.input}
          placeholder="e.g. Apple, Zara, Notion"
          value={brandName}
          onChange={e => setBrandName(e.target.value)}
          autoFocus
          autoComplete="off"
          spellCheck={false}
        />
      </div>

      <button
        type="button"
        className={styles.optionalToggle}
        onClick={() => setShowOptional(v => !v)}
      >
        <span className={styles.optionalIcon}>{showOptional ? '−' : '+'}</span>
        Add context{showOptional ? '' : ' (optional)'}
      </button>

      {showOptional && (
        <div className={styles.optionalFields}>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="hexCodes">
              Brand hex codes
            </label>
            <input
              id="hexCodes"
              type="text"
              className={styles.input}
              placeholder="#1A1A2E, #E94560"
              value={hexCodes}
              onChange={e => setHexCodes(e.target.value)}
              autoComplete="off"
            />
            <span className={styles.fieldHint}>Comma-separated. Forces color analysis to be precise.</span>
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="descriptor">
              Context
            </label>
            <textarea
              id="descriptor"
              className={styles.textarea}
              placeholder="Target market, recent rebrand, what you're trying to understand..."
              value={descriptor}
              onChange={e => setDescriptor(e.target.value)}
              rows={3}
            />
          </div>
        </div>
      )}

      <button
        type="submit"
        className={styles.submitBtn}
        disabled={!brandName.trim()}
      >
        Run audit
        <span className={styles.submitArrow}>→</span>
      </button>
    </form>
  )
}
