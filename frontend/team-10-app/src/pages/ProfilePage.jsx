// ProfilePage.jsx
// ─────────────────────────────────────────────────────────────────────────────
// User profile page — view NetID, edit name, major, graduating year, status,
// add/remove classes, save.
// Styling matches the homepage (colors, pills, cards, page-in animation).
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from 'react'
import { Lock, Plus, X } from 'lucide-react'
import { STUDENT_STATUSES } from '../data/seedData'

const GRAD_YEAR_OPTIONS = Array.from({ length: 8 }, (_, i) => 2026 + i)

export default function ProfilePage({ profile, onSave }) {
  const [name, setName] = useState(profile.name)
  const [major, setMajor] = useState(profile.major)
  const [graduatingYear, setGraduatingYear] = useState(profile.graduatingYear ?? '')
  const [status, setStatus] = useState(profile.status ?? '')
  const [classes, setClasses] = useState([...profile.classes])
  const [newClass, setNewClass] = useState('')
  const [savedFlash, setSavedFlash] = useState(false)
  const [saving, setSaving] = useState(false)

  const isDirty =
    name.trim() !== profile.name ||
    major.trim() !== profile.major ||
    Number(graduatingYear) !== Number(profile.graduatingYear) ||
    status !== (profile.status ?? '') ||
    classes.length !== profile.classes.length ||
    classes.some((c, i) => c !== profile.classes[i])

  const handleAddClass = () => {
    const trimmed = newClass.trim().toUpperCase()
    if (!trimmed) return
    if (classes.includes(trimmed)) {
      setNewClass('')
      return
    }
    setClasses((prev) => [...prev, trimmed])
    setNewClass('')
  }

  const handleRemoveClass = (className) => {
    setClasses((prev) => prev.filter((c) => c !== className))
  }

  const handleSave = async () => {
    if (saving) return
    const nextName = name.trim()
    const nextMajor = major.trim()
    setName(nextName)
    setMajor(nextMajor)
    setSaving(true)
    try {
      await onSave({
        ...profile,
        name: nextName,
        major: nextMajor,
        graduatingYear: Number(graduatingYear),
        status,
        classes,
      })
      setSavedFlash(true)
      setTimeout(() => setSavedFlash(false), 2000)
    } catch {
      // Error toast is handled by App; keep form editable
    } finally {
      setSaving(false)
    }
  }

  const fieldLabel = {
    fontSize: '0.78rem',
    fontWeight: 700,
    color: '#7C7A9A',
    marginBottom: '0.5rem',
    display: 'block',
    letterSpacing: '0.02em',
    textTransform: 'uppercase',
  }

  const inputStyle = {
    width: '100%',
    padding: '0.75rem 1rem',
    borderRadius: 12,
    border: '1px solid #E5E3F5',
    background: '#fff',
    fontSize: '0.92rem',
    color: '#1A1635',
    fontFamily: 'Plus Jakarta Sans, sans-serif',
    outline: 'none',
  }

  return (
    <div className="page-in">
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>
        <div style={{ padding: '2rem 2rem 3rem', maxWidth: 640 }}>

          {/* Header */}
          <p style={{
            fontSize: '0.78rem',
            color: '#6B57FF',
            fontWeight: 700,
            marginBottom: '0.75rem',
            display: 'flex',
            alignItems: 'center',
            gap: 4,
          }}>
            • {profile.university}
          </p>

          <h1 style={{
            fontSize: '2.2rem',
            fontWeight: 800,
            color: '#1A1635',
            lineHeight: 1.15,
            marginBottom: '0.5rem',
          }}>
            Your{' '}
            <span style={{ color: '#6B57FF' }}>profile</span>
          </h1>

          <p style={{
            fontSize: '0.9rem',
            color: '#7C7A9A',
            marginBottom: '2rem',
            lineHeight: 1.5,
          }}>
            Update your major, graduating year, status, and classes so we can
            personalize your campus feed.
          </p>

          {/* Avatar + name row */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            marginBottom: '1.75rem',
          }}>
            <div style={{
              width: 64,
              height: 64,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #6B57FF, #C850C0)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontSize: '1.15rem',
              fontWeight: 800,
              flexShrink: 0,
            }}>
              {profile.initials}
            </div>
            <div>
              <p style={{ fontWeight: 800, fontSize: '1.15rem', color: '#1A1635' }}>
                {name || profile.name}
              </p>
              <p style={{ fontSize: '0.82rem', color: '#7C7A9A', marginTop: 2 }}>
                {status || 'Student'} · Class of {graduatingYear || '—'} · {profile.university}
              </p>
            </div>
          </div>

          {/* Form card */}
          <div style={{
            background: '#fff',
            border: '1px solid #E5E3F5',
            borderRadius: '1rem',
            padding: '1.5rem',
            boxShadow: '0 2px 8px rgba(107,87,255,0.06)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.5rem',
          }}>

            {/* Net ID — read only */}
            <div>
              <label style={fieldLabel}>Net ID</label>
              <div style={{
                ...inputStyle,
                background: '#EEEDF8',
                color: '#7C7A9A',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'not-allowed',
              }}>
                <span style={{ fontWeight: 600 }}>{profile.netId}</span>
                <span style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4,
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  color: '#7C7A9A',
                }}>
                  <Lock size={12} /> Locked
                </span>
              </div>
            </div>

            {/* Name — editable */}
            <div>
              <label htmlFor="name" style={fieldLabel}>Name</label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Misbah"
                style={inputStyle}
                onFocus={(e) => { e.target.style.borderColor = '#6B57FF' }}
                onBlur={(e) => { e.target.style.borderColor = '#E5E3F5' }}
              />
            </div>

            {/* Major — editable */}
            <div>
              <label htmlFor="major" style={fieldLabel}>Major</label>
              <input
                id="major"
                type="text"
                value={major}
                onChange={(e) => setMajor(e.target.value)}
                placeholder="e.g. Computer Science"
                style={inputStyle}
                onFocus={(e) => { e.target.style.borderColor = '#6B57FF' }}
                onBlur={(e) => { e.target.style.borderColor = '#E5E3F5' }}
              />
            </div>

            {/* Graduating year + status */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <label htmlFor="graduatingYear" style={fieldLabel}>Graduating year</label>
                <select
                  id="graduatingYear"
                  value={graduatingYear}
                  onChange={(e) => setGraduatingYear(e.target.value)}
                  style={{ ...inputStyle, cursor: 'pointer' }}
                  onFocus={(e) => { e.target.style.borderColor = '#6B57FF' }}
                  onBlur={(e) => { e.target.style.borderColor = '#E5E3F5' }}
                >
                  <option value="" disabled>Select year</option>
                  {GRAD_YEAR_OPTIONS.map((year) => (
                    <option key={year} value={year}>{year}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="status" style={fieldLabel}>Status</label>
                <select
                  id="status"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  style={{ ...inputStyle, cursor: 'pointer' }}
                  onFocus={(e) => { e.target.style.borderColor = '#6B57FF' }}
                  onBlur={(e) => { e.target.style.borderColor = '#E5E3F5' }}
                >
                  <option value="" disabled>Select status</option>
                  {STUDENT_STATUSES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Classes — add / remove */}
            <div>
              <label style={fieldLabel}>Classes</label>

              {classes.length > 0 && (
                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.5rem',
                  marginBottom: '0.75rem',
                }}>
                  {classes.map((className) => (
                    <span
                      key={className}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        padding: '0.4rem 0.75rem 0.4rem 1rem',
                        borderRadius: 999,
                        background: 'linear-gradient(135deg, #6B57FF, #C850C0)',
                        color: '#fff',
                        fontSize: '0.82rem',
                        fontWeight: 700,
                      }}
                    >
                      {className}
                      <button
                        type="button"
                        onClick={() => handleRemoveClass(className)}
                        aria-label={`Remove ${className}`}
                        style={{
                          width: 20,
                          height: 20,
                          borderRadius: '50%',
                          border: 'none',
                          background: 'rgba(255,255,255,0.25)',
                          color: '#fff',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                          padding: 0,
                        }}
                      >
                        <X size={12} />
                      </button>
                    </span>
                  ))}
                </div>
              )}

              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <input
                  type="text"
                  value={newClass}
                  onChange={(e) => setNewClass(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault()
                      handleAddClass()
                    }
                  }}
                  placeholder="Add a class (e.g. CSE 3100)"
                  style={{ ...inputStyle, flex: 1 }}
                  onFocus={(e) => { e.target.style.borderColor = '#6B57FF' }}
                  onBlur={(e) => { e.target.style.borderColor = '#E5E3F5' }}
                />
                <button
                  type="button"
                  onClick={handleAddClass}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    padding: '0 1.1rem',
                    borderRadius: 999,
                    border: '1px solid #E5E3F5',
                    background: '#fff',
                    color: '#6B57FF',
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    fontFamily: 'Plus Jakarta Sans, sans-serif',
                    flexShrink: 0,
                  }}
                >
                  <Plus size={15} /> Add
                </button>
              </div>
            </div>

            {/* Save */}
            <button
              type="button"
              onClick={handleSave}
              disabled={saving || (!isDirty && !savedFlash)}
              style={{
                marginTop: '0.25rem',
                alignSelf: 'flex-start',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                padding: '0.7rem 1.5rem',
                borderRadius: 999,
                border: 'none',
                background: savedFlash
                  ? '#22C55E'
                  : saving || isDirty
                    ? 'linear-gradient(135deg, #6B57FF, #C850C0)'
                    : '#EEEDF8',
                color: savedFlash || saving || isDirty ? '#fff' : '#7C7A9A',
                fontSize: '0.9rem',
                fontWeight: 700,
                cursor: saving ? 'wait' : isDirty ? 'pointer' : 'default',
                fontFamily: 'Plus Jakarta Sans, sans-serif',
                transition: 'all 0.2s ease',
                opacity: !isDirty && !savedFlash && !saving ? 0.7 : 1,
              }}
            >
              {savedFlash ? 'Saved!' : saving ? 'Saving...' : 'Save profile'}
            </button>
          </div>

        </div>
      </div>
    </div>
  )
}
