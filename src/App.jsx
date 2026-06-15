import { useState } from 'react'
import AuditInput from './components/AuditInput'
import AuditCard from './components/AuditCard'
import styles from './App.module.css'

export default function App() {
  const [audit, setAudit] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [submitted, setSubmitted] = useState(false)

  async function handleSubmit({ brandName, hexCodes, descriptor }) {
    setLoading(true)
    setError(null)
    setSubmitted(true)
    setAudit(null)

    try {
      const res = await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ brandName, hexCodes, descriptor })
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Something went wrong')
      }

      setAudit(data.audit)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  function handleReset() {
    setAudit(null)
    setError(null)
    setSubmitted(false)
    setLoading(false)
  }

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <span className={styles.wordmark}>AUDIT</span>
        <span className={styles.headerMeta}>Brand Analysis Tool</span>
      </header>

      <main className={styles.main}>
        {!submitted ? (
          <div className={styles.inputState}>
            <div className={styles.hero}>
              <h1 className={styles.heroHeadline}>
                Brand critique,<br />
                <span className={styles.heroAccent}>structured.</span>
              </h1>
              <p className={styles.heroSub}>
                Drop a brand name. Get a dense, opinionated audit — visual tone,
                perceived audience, industry fit, and the gap between signal and intent.
              </p>
            </div>
            <AuditInput onSubmit={handleSubmit} />
          </div>
        ) : (
          <div className={styles.auditState}>
            <div className={styles.auditHeader}>
              <button className={styles.resetBtn} onClick={handleReset}>
                ← New audit
              </button>
            </div>
            {loading && <LoadingState />}
            {error && <ErrorState message={error} onRetry={handleReset} />}
            {audit && <AuditCard audit={audit} />}
          </div>
        )}
      </main>

      <footer className={styles.footer}>
        <span>Powered by Claude</span>
        <span className={styles.footerDot} />
        <span>visheshmahendru.com</span>
      </footer>
    </div>
  )
}

function LoadingState() {
  return (
    <div className={styles.loadingState}>
      <div className={styles.loadingSpinner} />
      <p className={styles.loadingText}>Analyzing brand signals...</p>
      <p className={styles.loadingSubtext}>Reading visual tone, audience fit, market position</p>
    </div>
  )
}

function ErrorState({ message, onRetry }) {
  return (
    <div className={styles.errorState}>
      <p className={styles.errorLabel}>Error</p>
      <p className={styles.errorMessage}>{message}</p>
      <button className={styles.retryBtn} onClick={onRetry}>Try again</button>
    </div>
  )
}
