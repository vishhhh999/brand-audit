import { useEffect, useState } from 'react'
import AuditSection from './AuditSection'
import styles from './AuditCard.module.css'

export default function AuditCard({ audit }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 50)
    return () => clearTimeout(t)
  }, [])

  if (!audit) return null

  const conformity = audit.industryFit?.conformityScore ?? 50

  return (
    <div className={`${styles.card} ${visible ? styles.visible : ''}`}>

      {/* Card header */}
      <div className={styles.cardHeader}>
        <div className={styles.brandMeta}>
          <span className={styles.cardLabel}>Brand Audit</span>
          <h2 className={styles.brandName}>{audit.brandName}</h2>
          <p className={styles.oneLiner}>{audit.oneLiner}</p>
        </div>
        <div className={styles.conformityBlock}>
          <span className={styles.conformityLabel}>Category distinctiveness</span>
          <div className={styles.conformityTrack}>
            <div
              className={styles.conformityFill}
              style={{ width: `${conformity}%` }}
            />
          </div>
          <div className={styles.conformityValues}>
            <span className={styles.conformityMin}>Generic</span>
            <span className={styles.conformityScore}>{conformity}/100</span>
            <span className={styles.conformityMax}>Distinctive</span>
          </div>
        </div>
      </div>

      <div className={styles.divider} />

      {/* Visual tone */}
      <AuditSection
        label="Visual tone"
        index={0}
        grid={false}
      >
        <p className={styles.bodyText}>{audit.visualTone?.summary}</p>
        {audit.visualTone?.keywords?.length > 0 && (
          <div className={styles.keywords}>
            {audit.visualTone.keywords.map((kw, i) => (
              <span key={i} className={styles.keyword}>{kw}</span>
            ))}
          </div>
        )}
        <div className={styles.toneGrid}>
          {audit.visualTone?.colorReading && (
            <div className={styles.toneField}>
              <span className={styles.toneFieldLabel}>Color</span>
              <p className={styles.toneFieldText}>{audit.visualTone.colorReading}</p>
            </div>
          )}
          {audit.visualTone?.typographyReading && (
            <div className={styles.toneField}>
              <span className={styles.toneFieldLabel}>Typography</span>
              <p className={styles.toneFieldText}>{audit.visualTone.typographyReading}</p>
            </div>
          )}
        </div>
      </AuditSection>

      <div className={styles.divider} />

      {/* Perceived audience */}
      <AuditSection label="Perceived audience" index={1}>
        <div className={styles.audienceGrid}>
          <div className={styles.audienceField}>
            <span className={styles.toneFieldLabel}>Primary target</span>
            <p className={styles.bodyText}>{audit.perceivedAudience?.primary}</p>
          </div>
          <div className={styles.audienceField}>
            <span className={styles.toneFieldLabel}>Secondary target</span>
            <p className={styles.bodyText}>{audit.perceivedAudience?.secondary}</p>
          </div>
        </div>
        {audit.perceivedAudience?.gap && (
          <div className={styles.gapBlock}>
            <span className={styles.gapLabel}>Audience gap</span>
            <p className={styles.gapText}>{audit.perceivedAudience.gap}</p>
          </div>
        )}
      </AuditSection>

      <div className={styles.divider} />

      {/* Industry fit */}
      <AuditSection label="Industry fit" index={2}>
        <div className={styles.industryMeta}>
          <span className={styles.industryCategory}>{audit.industryFit?.category}</span>
        </div>
        <p className={styles.bodyText}>{audit.industryFit?.conformityReading}</p>
        {audit.industryFit?.categoryConventions && (
          <div className={styles.conventionsBlock}>
            <span className={styles.toneFieldLabel}>Category conventions</span>
            <p className={styles.monoText}>{audit.industryFit.categoryConventions}</p>
          </div>
        )}
      </AuditSection>

      <div className={styles.divider} />

      {/* Signal vs Intent — the key section */}
      <AuditSection label="Signal vs. Intent" index={3} highlight>
        <div className={styles.signalGrid}>
          <div className={styles.signalField}>
            <span className={styles.toneFieldLabel}>What it signals</span>
            <p className={styles.bodyText}>{audit.signalVsIntent?.whatItSignals}</p>
          </div>
          <div className={styles.signalField}>
            <span className={styles.toneFieldLabel}>What it intends</span>
            <p className={styles.bodyText}>{audit.signalVsIntent?.whatItProbablyIntends}</p>
          </div>
        </div>
        {audit.signalVsIntent?.theDelta && (
          <div className={styles.deltaBlock}>
            <span className={styles.deltaLabel}>The gap</span>
            <p className={styles.deltaText}>{audit.signalVsIntent.theDelta}</p>
          </div>
        )}
      </AuditSection>

      <div className={styles.divider} />

      {/* Weaknesses */}
      <AuditSection label="Weaknesses" index={4}>
        {audit.coreWeaknesses?.length > 0 && (
          <ul className={styles.weaknessList}>
            {audit.coreWeaknesses.map((w, i) => (
              <li key={i} className={styles.weaknessItem}>
                <span className={styles.weaknessIndex}>{String(i + 1).padStart(2, '0')}</span>
                <p className={styles.weaknessText}>{w}</p>
              </li>
            ))}
          </ul>
        )}
      </AuditSection>

      <div className={styles.divider} />

      {/* One thing to fix */}
      <AuditSection label="Primary lever" index={5}>
        <div className={styles.leverBlock}>
          <p className={styles.leverText}>{audit.oneThingToFix}</p>
        </div>
      </AuditSection>

      {/* Reference points */}
      {audit.referencePoints?.length > 0 && (
        <>
          <div className={styles.divider} />
          <AuditSection label="Visual references" index={6}>
            <div className={styles.references}>
              {audit.referencePoints.map((ref, i) => (
                <span key={i} className={styles.reference}>{ref}</span>
              ))}
            </div>
          </AuditSection>
        </>
      )}

      {/* Footer */}
      <div className={styles.cardFooter}>
        <span className={styles.footerMono}>Generated by AUDIT</span>
        <span className={styles.footerTimestamp}>
          {new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
        </span>
      </div>
    </div>
  )
}
