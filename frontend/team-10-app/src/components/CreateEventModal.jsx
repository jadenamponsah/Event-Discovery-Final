// CreateEventModal.jsx
// ─────────────────────────────────────────────────────────────────────────────
// The "Create Event" modal form.
// Slides up from the bottom when the user clicks "+ Create Event" in the navbar.
//
// 
//
// BACKEND NOTE:
// When the backend is connected, the handleSubmit function will send a
// POST request to the API instead of calling onEventCreated directly.
// The form fields map directly to your database columns.
// ─────────────────────────────────────────────────────────────────────────────

import { useState, useEffect } from 'react'
import { X, Upload, Image, Calendar, Clock, MapPin, Users, UserPlus, Tag } from 'lucide-react'

// ── Preset gradients the user can choose from ─────────────────────────────────
// Each has an id (used as a key), a label, and the actual CSS gradient string.
// When a user picks one, we store the gradient string on the event object.
const PRESET_GRADIENTS = [
  { id: 'g1', label: 'Sunset',    value: 'linear-gradient(145deg, #FF6B6B 0%, #FF8E53 60%, #FFBA5A 100%)' },
  { id: 'g2', label: 'Ocean',     value: 'linear-gradient(145deg, #4158D0 0%, #9B59B6 50%, #C850C0 100%)' },
  { id: 'g3', label: 'Forest',    value: 'linear-gradient(145deg, #0BAB64 0%, #11998e 50%, #38ef7d 100%)' },
  { id: 'g4', label: 'Night',     value: 'linear-gradient(145deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)' },
  { id: 'g5', label: 'Violet',    value: 'linear-gradient(145deg, #4e54c8 0%, #6B57FF 50%, #8f94fb 100%)' },
  { id: 'g6', label: 'Gold',      value: 'linear-gradient(145deg, #f7971e 0%, #f9c23a 50%, #ffd200 100%)' },
  { id: 'g7', label: 'Rose',      value: 'linear-gradient(145deg, #f093fb 0%, #C850C0 50%, #f5576c 100%)' },
  { id: 'g8', label: 'Midnight',  value: 'linear-gradient(145deg, #232526 0%, #414345 100%)' },
]

// ── Category options — must match BROWSE_CATEGORIES in seedData.js ────────────
const CATEGORIES = [
  { value: '',         label: 'Select a category...' },
  { value: 'social',   label: 'Social' },
  { value: 'sports',   label: 'Sports' },
  { value: 'academic', label: 'Academic' },
  { value: 'arts',     label: 'Arts' },
  { value: 'music',    label: 'Music' },
  { value: 'outdoors', label: 'Outdoors' },
  { value: 'gaming',   label: 'Gaming' },
  { value: 'food',     label: 'Food & Drink' },
]

// ── Initial form state ─────────────────────────────────────────────────────────
// All form fields in one object.
// WHY ONE OBJECT instead of separate useState for each field:
// With 10+ fields, having 10+ useState calls is messy.
// One object keeps everything together and makes it easy to reset the form
// (just set state back to this object) and to send to the backend
// (just pass the whole object to your POST request).
const INITIAL_FORM = {
  title: '',
  description: '',
  date: '',
  time: '',
  location: '',
  category: '',
  eventType: 'open',       // 'open' or 'buddy' — defaults to open group
  capacity: '',            // empty string = no limit (null in the backend)
  coverType: 'gradient',   // 'gradient' or 'image' — which tab is active
  selectedGradient: PRESET_GRADIENTS[0].value,  // default gradient
  imageUrl: '',            // URL of uploaded image (will be a real upload later)
  imageFile: null,         // the actual File object from the file input
  imagePreview: null,      // local object URL for previewing before upload
}

export default function CreateEventModal({ isOpen, onClose, onEventCreated }) {

  // ── Form state ───────────────────────────────────────────────────────────────
  // One useState for the entire form.
  // We update individual fields using the spread operator:
  //   setForm(prev => ({ ...prev, title: 'New Title' }))
  //   { ...prev } copies all existing fields, then title: 'New Title' overrides just that one.
  const [form, setForm] = useState(INITIAL_FORM)

  // Which step of the form the user is on (1 = details, 2 = cover)
  // We use a two-step form to avoid overwhelming the user with 10 fields at once.
  const [step, setStep] = useState(1)

  // Whether the form is currently submitting (disables the button to prevent double-submit)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Validation errors — object where key = field name, value = error message
  const [errors, setErrors] = useState({})

  // ── Side effects ─────────────────────────────────────────────────────────────
  // useEffect runs code in response to something changing.
  // Here: when the modal closes, reset the form back to its initial state.
  // This way, reopening the modal always shows a fresh empty form.
  //
  // The dependency array [isOpen] means: run this effect whenever isOpen changes.
  // When isOpen goes from true → false (modal closing), reset everything.
  useEffect(() => {
    if (!isOpen) {
      setForm(INITIAL_FORM)
      setStep(1)
      setErrors({})
    }
  }, [isOpen])

  // ── Prevent body scroll when modal is open ───────────────────────────────────
  // When the modal is open, we don't want the page behind it to scroll.
  // We do this by adding/removing overflow: hidden to document.body.
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    // Cleanup function: runs when the component unmounts or before the next effect.
    // Ensures we always restore scrolling even if the component is removed from the DOM.
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  // ── Field update helper ───────────────────────────────────────────────────────
  // A reusable function for updating any single field in the form object.
  // Usage: updateField('title', 'My Event Name')
  // This avoids repeating { ...prev, fieldName: value } everywhere.
  const updateField = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }))
    // Clear the error for this field when the user starts fixing it
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }))
    }
  }

  // ── Image file selection ──────────────────────────────────────────────────────
  // When the user selects a file, we:
  //   1. Store the File object (for uploading to the backend later)
  //   2. Create a temporary local URL (URL.createObjectURL) to preview it
  //      without uploading. This URL only works in the current browser session.
  const handleImageSelect = (e) => {
    const file = e.target.files[0]
    if (!file) return

    // Clean up previous preview URL to avoid memory leaks
    if (form.imagePreview) {
      URL.revokeObjectURL(form.imagePreview)
    }

    const preview = URL.createObjectURL(file)
    setForm(prev => ({
      ...prev,
      imageFile: file,
      imagePreview: preview,
    }))
  }

  // ── Validation ────────────────────────────────────────────────────────────────
  // Checks that required fields are filled before allowing submission.
  // Returns true if valid, false if there are errors.
  // Sets the errors state so the UI can show which fields need attention.
  const validate = () => {
    const newErrors = {}

    if (!form.title.trim()) newErrors.title = 'Event title is required'
    if (!form.description.trim()) newErrors.description = 'Description is required'
    if (!form.date) newErrors.date = 'Date is required'
    if (!form.time) newErrors.time = 'Start time is required'
    if (!form.location.trim()) newErrors.location = 'Location is required'
    if (!form.category) newErrors.category = 'Please select a category'

    // Cover: must have either a gradient selected or an image uploaded
    if (form.coverType === 'image' && !form.imagePreview) {
      newErrors.cover = 'Please upload a cover image or switch to gradient'
    }

    setErrors(newErrors)
    // If newErrors has any keys, validation failed
    return Object.keys(newErrors).length === 0
  }

  // ── Submit ────────────────────────────────────────────────────────────────────
  // Builds the event object and passes it to the parent (App.jsx).
  //
  // BACKEND NOTE:
  // Right now this creates a local event object and calls onEventCreated.
  // When the backend is ready, replace this with:
  //   const response = await fetch('/api/events', {
  //     method: 'POST',
  //     body: formData,  // FormData handles both text fields and file uploads
  //   })
  //   const savedEvent = await response.json()
  //   onEventCreated(savedEvent)
  const handleSubmit = async () => {
    if (!validate()) return    // stop if validation fails
    if (isSubmitting) return   // prevent double-submit

    setIsSubmitting(true)

    // Simulate a brief loading state (remove when real API call is added)
    await new Promise(resolve => setTimeout(resolve, 600))

    // Build the event object that matches the shape in seedData.js
    // This is what gets prepended to the events array in App.jsx
    const newEvent = {
      // Temporary ID — the real backend will assign a proper database ID
      id: Date.now(),
      title: form.title.trim(),
      description: form.description.trim(),
      organizer: 'Misbah',          // hardcoded for now — comes from auth later
      organizerInitials: 'MB',      // hardcoded for now — comes from auth later
      date: formatDate(form.date),  // convert from YYYY-MM-DD to "Mon, Jun 28"
      time: formatTime(form.time),  // convert from 14:30 to "2:30 PM"
      location: form.location.trim(),
      locationDetail: form.location.trim(),  // same for now, can be expanded later
      category: form.category,
      eventType: form.eventType,
      going: 0,                     // starts at 0 — no one has RSVP'd yet
      // Capacity: convert empty string to null (null = unlimited in the backend)
      capacity: form.capacity === '' ? null : parseInt(form.capacity, 10),
      hot: false,                   // new events start as not hot
      // Cover: use image preview URL if uploaded, otherwise use selected gradient
      image: form.coverType === 'image' ? form.imagePreview : null,
      gradient: form.coverType === 'gradient' ? form.selectedGradient : null,
    }

    onEventCreated(newEvent)   // tell App.jsx to add this to the feed
    setIsSubmitting(false)
    onClose()                  // close the modal
  }

  // ── Date/time formatting helpers ──────────────────────────────────────────────
  // HTML date inputs give us 'YYYY-MM-DD' format.
  // We want to display 'Mon, Jun 28' on the card.
  const formatDate = (dateStr) => {
    if (!dateStr) return ''
    const date = new Date(dateStr + 'T00:00:00') // T00:00:00 prevents timezone offset issues
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
  }

  // HTML time inputs give us '14:30' format.
  // We want to display '2:30 PM' on the card.
  const formatTime = (timeStr) => {
    if (!timeStr) return ''
    const [hours, minutes] = timeStr.split(':').map(Number)
    const period = hours >= 12 ? 'PM' : 'AM'
    const h = hours % 12 || 12
    return `${h}:${minutes.toString().padStart(2, '0')} ${period}`
  }

  // ── Cover preview (shown in the form) ────────────────────────────────────────
  // A small preview card so the user can see how their cover will look
  const coverPreviewStyle = form.coverType === 'image' && form.imagePreview
    ? {
        backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.5)), url(${form.imagePreview})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }
    : {
        background: form.selectedGradient,
      }

  // ── Don't render anything if the modal is closed ──────────────────────────────
  // This is more efficient than hiding it with CSS because the DOM elements
  // don't exist at all when the modal is closed.
  if (!isOpen) return null

  // ── Shared input styles ───────────────────────────────────────────────────────
  // Defined once here and reused across all inputs
  const inputStyle = {
    width: '100%',
    padding: '0.7rem 0.9rem',
    borderRadius: '0.6rem',
    border: '1px solid #E5E3F5',
    background: '#FAFAFE',
    fontSize: '0.88rem',
    color: '#1A1635',
    fontFamily: 'Plus Jakarta Sans, sans-serif',
    outline: 'none',
    transition: 'border-color 0.15s ease',
  }

  const labelStyle = {
    display: 'block',
    fontSize: '0.8rem',
    fontWeight: 700,
    color: '#1A1635',
    marginBottom: '0.4rem',
  }

  const errorStyle = {
    fontSize: '0.72rem',
    color: '#FF4444',
    marginTop: '0.3rem',
    fontWeight: 600,
  }

  // ── Render ────────────────────────────────────────────────────────────────────
  return (
    <>
      {/* ── Backdrop overlay ── */}
      {/* Clicking the backdrop closes the modal */}
      <div
        onClick={onClose}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(26,22,53,0.55)',
          backdropFilter: 'blur(4px)',
          zIndex: 100,
          animation: 'fadeUp 0.2s ease both',
        }}
      />

      {/* ── Modal panel ── */}
      {/* stopPropagation prevents clicks inside the panel from closing the modal */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          position: 'fixed',
          bottom: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '100%',
          maxWidth: 620,
          maxHeight: '92vh',
          background: '#fff',
          borderRadius: '1.5rem 1.5rem 0 0',
          zIndex: 101,
          display: 'flex',
          flexDirection: 'column',
          // Slide up animation
          animation: 'slideUp 0.35s cubic-bezier(0.34,1.56,0.64,1) both',
          boxShadow: '0 -8px 40px rgba(107,87,255,0.18)',
        }}
      >

        {/* ── Modal header (fixed at top, doesn't scroll) ── */}
        <div style={{
          padding: '1.25rem 1.5rem 1rem',
          borderBottom: '1px solid #F0EFF8',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexShrink: 0,   // prevents this from shrinking when content overflows
        }}>
          <div>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#1A1635' }}>
              Create Event
            </h2>
            {/* Step indicator */}
            <p style={{ fontSize: '0.72rem', color: '#7C7A9A', marginTop: 2 }}>
              Step {step} of 2 — {step === 1 ? 'Event Details' : 'Cover & Publish'}
            </p>
          </div>

          {/* Close button */}
          <button
            onClick={onClose}
            style={{
              width: 34,
              height: 34,
              borderRadius: '50%',
              border: '1px solid #E5E3F5',
              background: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <X size={16} color="#7C7A9A" />
          </button>
        </div>

        {/* ── Step progress bar ── */}
        <div style={{ padding: '0 1.5rem', flexShrink: 0 }}>
          <div style={{
            height: 3,
            background: '#EEEDF8',
            borderRadius: 999,
            marginTop: '0.75rem',
          }}>
            <div style={{
              height: '100%',
              borderRadius: 999,
              background: 'linear-gradient(135deg, #6B57FF, #C850C0)',
              // Width is 50% on step 1, 100% on step 2
              // This creates the animated progress bar effect
              width: step === 1 ? '50%' : '100%',
              transition: 'width 0.35s ease',
            }} />
          </div>
        </div>

        {/* ── Scrollable form content ── */}
        {/* This div scrolls independently — the header stays fixed above it */}
        <div style={{
          overflowY: 'auto',
          flex: 1,
          padding: '1.25rem 1.5rem',
        }}>

          {/* ════════════════════════════════════════════════════════════════ */}
          {/* STEP 1: Event Details */}
          {/* ════════════════════════════════════════════════════════════════ */}
          {step === 1 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>

              {/* Event Title */}
              <div>
                <label style={labelStyle}>
                  Event Title *
                </label>
                <input
                  type="text"
                  placeholder="Give your event a catchy name..."
                  value={form.title}
                  // onChange fires every time the user types a character.
                  // e.target.value is the current text in the input.
                  // updateField updates just the 'title' field in the form object.
                  onChange={(e) => updateField('title', e.target.value)}
                  maxLength={80}
                  style={{
                    ...inputStyle,
                    border: errors.title ? '1px solid #FF4444' : '1px solid #E5E3F5',
                  }}
                />
                {/* Character count */}
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
                  {errors.title && <span style={errorStyle}>{errors.title}</span>}
                  <span style={{ fontSize: '0.68rem', color: '#7C7A9A', marginLeft: 'auto' }}>
                    {form.title.length}/80
                  </span>
                </div>
              </div>

              {/* Description */}
              <div>
                <label style={labelStyle}>
                  Description *
                </label>
                <p style={{ fontSize: '0.72rem', color: '#7C7A9A', marginBottom: '0.4rem' }}>
                  This appears on the back of the event card when flipped.
                </p>
                <textarea
                  placeholder="Tell people what this event is about, what to bring, what to expect..."
                  value={form.description}
                  onChange={(e) => updateField('description', e.target.value)}
                  maxLength={300}
                  rows={4}
                  style={{
                    ...inputStyle,
                    resize: 'vertical',  // allow vertical resize only
                    lineHeight: 1.6,
                    border: errors.description ? '1px solid #FF4444' : '1px solid #E5E3F5',
                  }}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
                  {errors.description && <span style={errorStyle}>{errors.description}</span>}
                  <span style={{ fontSize: '0.68rem', color: '#7C7A9A', marginLeft: 'auto' }}>
                    {form.description.length}/300
                  </span>
                </div>
              </div>

              {/* Date and Time — side by side */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>

                {/* Date */}
                <div>
                  <label style={labelStyle}>
                    <Calendar size={13} style={{ display: 'inline', verticalAlign: -2, marginRight: 4 }} />
                    Date *
                  </label>
                  <input
                    type="date"
                    value={form.date}
                    onChange={(e) => updateField('date', e.target.value)}
                    // min prevents selecting dates in the past
                    min={new Date().toISOString().split('T')[0]}
                    style={{
                      ...inputStyle,
                      border: errors.date ? '1px solid #FF4444' : '1px solid #E5E3F5',
                    }}
                  />
                  {errors.date && <span style={errorStyle}>{errors.date}</span>}
                </div>

                {/* Time */}
                <div>
                  <label style={labelStyle}>
                    <Clock size={13} style={{ display: 'inline', verticalAlign: -2, marginRight: 4 }} />
                    Start Time *
                  </label>
                  <input
                    type="time"
                    value={form.time}
                    onChange={(e) => updateField('time', e.target.value)}
                    style={{
                      ...inputStyle,
                      border: errors.time ? '1px solid #FF4444' : '1px solid #E5E3F5',
                    }}
                  />
                  {errors.time && <span style={errorStyle}>{errors.time}</span>}
                </div>

              </div>

              {/* Location */}
              <div>
                <label style={labelStyle}>
                  <MapPin size={13} style={{ display: 'inline', verticalAlign: -2, marginRight: 4 }} />
                  Location *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Rec Center, Court 2 — or a specific address"
                  value={form.location}
                  onChange={(e) => updateField('location', e.target.value)}
                  style={{
                    ...inputStyle,
                    border: errors.location ? '1px solid #FF4444' : '1px solid #E5E3F5',
                  }}
                />
                {errors.location && <span style={errorStyle}>{errors.location}</span>}
              </div>

              {/* Category */}
              <div>
                <label style={labelStyle}>
                  <Tag size={13} style={{ display: 'inline', verticalAlign: -2, marginRight: 4 }} />
                  Category *
                </label>
                <select
                  value={form.category}
                  onChange={(e) => updateField('category', e.target.value)}
                  style={{
                    ...inputStyle,
                    cursor: 'pointer',
                    appearance: 'none',  // removes default browser arrow
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%237C7A9A' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'right 12px center',
                    paddingRight: '2rem',
                    border: errors.category ? '1px solid #FF4444' : '1px solid #E5E3F5',
                  }}
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat.value} value={cat.value} disabled={cat.value === ''}>
                      {cat.label}
                    </option>
                  ))}
                </select>
                {errors.category && <span style={errorStyle}>{errors.category}</span>}
              </div>

              {/* Event Type */}
              <div>
                <label style={labelStyle}>Event Type *</label>
                <p style={{ fontSize: '0.72rem', color: '#7C7A9A', marginBottom: '0.6rem' }}>
                  Open Group = anyone can RSVP instantly. Buddy Request = you choose one person.
                </p>

                {/* Two toggle cards side by side */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem' }}>

                  {/* Open Group option */}
                  <div
                    onClick={() => updateField('eventType', 'open')}
                    style={{
                      padding: '0.85rem',
                      borderRadius: '0.75rem',
                      border: form.eventType === 'open'
                        ? '2px solid #6B57FF'
                        : '1px solid #E5E3F5',
                      background: form.eventType === 'open' ? '#F2F0FF' : '#fff',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                      <Users size={16} color={form.eventType === 'open' ? '#6B57FF' : '#7C7A9A'} />
                      <span style={{
                        fontWeight: 700,
                        fontSize: '0.82rem',
                        color: form.eventType === 'open' ? '#6B57FF' : '#1A1635',
                      }}>
                        Open Group
                      </span>
                    </div>
                    <p style={{ fontSize: '0.68rem', color: '#7C7A9A', lineHeight: 1.4 }}>
                      Anyone can join. Great for group activities.
                    </p>
                  </div>

                  {/* Buddy Request option */}
                  <div
                    onClick={() => updateField('eventType', 'buddy')}
                    style={{
                      padding: '0.85rem',
                      borderRadius: '0.75rem',
                      border: form.eventType === 'buddy'
                        ? '2px solid #C850C0'
                        : '1px solid #E5E3F5',
                      background: form.eventType === 'buddy' ? '#FEF0FF' : '#fff',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                      <UserPlus size={16} color={form.eventType === 'buddy' ? '#C850C0' : '#7C7A9A'} />
                      <span style={{
                        fontWeight: 700,
                        fontSize: '0.82rem',
                        color: form.eventType === 'buddy' ? '#C850C0' : '#1A1635',
                      }}>
                        Buddy Request
                      </span>
                    </div>
                    <p style={{ fontSize: '0.68rem', color: '#7C7A9A', lineHeight: 1.4 }}>
                      You choose one buddy. Perfect for 1-on-1 plans.
                    </p>
                  </div>

                </div>
              </div>

              {/* Capacity — optional for both event types */}
              <div>
                <label style={labelStyle}>
                  Capacity
                  <span style={{ fontWeight: 500, color: '#7C7A9A', marginLeft: 6 }}>
                    (optional — leave blank for unlimited)
                  </span>
                </label>
                <input
                  type="number"
                  placeholder="Max attendees, e.g. 20"
                  value={form.capacity}
                  onChange={(e) => updateField('capacity', e.target.value)}
                  min={1}
                  max={500}
                  style={inputStyle}
                />
                <p style={{ fontSize: '0.68rem', color: '#7C7A9A', marginTop: 4 }}>
                  {form.eventType === 'buddy'
                    ? 'For buddy events, capacity refers to the waitlist size (you still only accept one person).'
                    : 'RSVP will close automatically when capacity is reached.'}
                </p>
              </div>

            </div>
          )}

          {/* ════════════════════════════════════════════════════════════════ */}
          {/* STEP 2: Cover Image */}
          {/* ════════════════════════════════════════════════════════════════ */}
          {step === 2 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

              {/* Cover preview */}
              <div>
                <label style={labelStyle}>Cover Preview</label>
                <div style={{
                  width: '100%',
                  height: 160,
                  borderRadius: '1rem',
                  ...coverPreviewStyle,
                  display: 'flex',
                  alignItems: 'flex-end',
                  padding: '1rem',
                  position: 'relative',
                  overflow: 'hidden',
                }}>
                  {/* Preview of event title over cover */}
                  <div style={{ position: 'relative', zIndex: 1 }}>
                    <p style={{ color: '#fff', fontWeight: 800, fontSize: '1rem' }}>
                      {form.title || 'Your event title'}
                    </p>
                    <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.72rem', marginTop: 2 }}>
                      {formatDate(form.date) || 'Date'} · {formatTime(form.time) || 'Time'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Tab switcher: Upload Photo vs Choose Gradient */}
              <div>
                <div style={{
                  display: 'flex',
                  background: '#EEEDF8',
                  borderRadius: '0.6rem',
                  padding: 4,
                  marginBottom: '1rem',
                }}>
                  {/* Upload Photo tab */}
                  <button
                    onClick={() => updateField('coverType', 'image')}
                    style={{
                      flex: 1,
                      padding: '0.5rem',
                      borderRadius: '0.45rem',
                      border: 'none',
                      background: form.coverType === 'image' ? '#fff' : 'transparent',
                      color: form.coverType === 'image' ? '#1A1635' : '#7C7A9A',
                      fontSize: '0.82rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      fontFamily: 'Plus Jakarta Sans, sans-serif',
                      boxShadow: form.coverType === 'image' ? '0 2px 8px rgba(0,0,0,0.08)' : 'none',
                      transition: 'all 0.15s ease',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 6,
                    }}
                  >
                    <Upload size={14} /> Upload Photo
                  </button>

                  {/* Choose Gradient tab */}
                  <button
                    onClick={() => updateField('coverType', 'gradient')}
                    style={{
                      flex: 1,
                      padding: '0.5rem',
                      borderRadius: '0.45rem',
                      border: 'none',
                      background: form.coverType === 'gradient' ? '#fff' : 'transparent',
                      color: form.coverType === 'gradient' ? '#1A1635' : '#7C7A9A',
                      fontSize: '0.82rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      fontFamily: 'Plus Jakarta Sans, sans-serif',
                      boxShadow: form.coverType === 'gradient' ? '0 2px 8px rgba(0,0,0,0.08)' : 'none',
                      transition: 'all 0.15s ease',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 6,
                    }}
                  >
                    <Image size={14} /> Choose Gradient
                  </button>
                </div>

                {/* Upload Photo content */}
                {form.coverType === 'image' && (
                  <div>
                    {/* Hidden file input — triggered by clicking the styled div below */}
                    <input
                      type="file"
                      id="cover-upload"
                      accept="image/*"
                      onChange={handleImageSelect}
                      style={{ display: 'none' }}
                    />
                    <label
                      htmlFor="cover-upload"
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.5rem',
                        padding: '2rem',
                        borderRadius: '0.75rem',
                        border: '2px dashed #D5D2F0',
                        background: '#FAFAFE',
                        cursor: 'pointer',
                        transition: 'border-color 0.15s ease',
                      }}
                    >
                      <Upload size={24} color="#6B57FF" />
                      <p style={{ fontWeight: 700, fontSize: '0.88rem', color: '#1A1635' }}>
                        {form.imageFile ? form.imageFile.name : 'Click to upload a photo'}
                      </p>
                      <p style={{ fontSize: '0.72rem', color: '#7C7A9A' }}>
                        PNG, JPG, WEBP up to 10MB
                      </p>
                    </label>
                    {errors.cover && <span style={{ ...errorStyle, display: 'block', marginTop: 6 }}>{errors.cover}</span>}
                  </div>
                )}

                {/* Choose Gradient content */}
                {form.coverType === 'gradient' && (
                  <div>
                    <p style={{ fontSize: '0.78rem', color: '#7C7A9A', marginBottom: '0.75rem' }}>
                      Pick a gradient for your event card background
                    </p>
                    {/* Grid of gradient swatches */}
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(4, 1fr)',
                      gap: '0.6rem',
                    }}>
                      {PRESET_GRADIENTS.map((g) => (
                        <div
                          key={g.id}
                          onClick={() => updateField('selectedGradient', g.value)}
                          style={{
                            height: 56,
                            borderRadius: '0.6rem',
                            background: g.value,
                            cursor: 'pointer',
                            border: form.selectedGradient === g.value
                              ? '3px solid #1A1635'
                              : '2px solid transparent',
                            transition: 'all 0.15s ease',
                            position: 'relative',
                          }}
                        >
                          {/* Checkmark on selected gradient */}
                          {form.selectedGradient === g.value && (
                            <div style={{
                              position: 'absolute',
                              inset: 0,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}>
                              <span style={{ color: '#fff', fontSize: '1.1rem' }}>✓</span>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                    {/* Gradient name label */}
                    <p style={{ fontSize: '0.72rem', color: '#7C7A9A', marginTop: '0.5rem', textAlign: 'center' }}>
                      Selected: {PRESET_GRADIENTS.find(g => g.value === form.selectedGradient)?.label}
                    </p>
                  </div>
                )}

              </div>

              {/* Summary of what they filled in — so they can review before publishing */}
              <div style={{
                background: '#F8F7FF',
                border: '1px solid #E5E3F5',
                borderRadius: '0.75rem',
                padding: '1rem',
              }}>
                <p style={{ fontSize: '0.8rem', fontWeight: 700, color: '#1A1635', marginBottom: '0.6rem' }}>
                  Review your event
                </p>
                {[
                  { label: 'Title',    value: form.title },
                  { label: 'Date',     value: `${formatDate(form.date)} at ${formatTime(form.time)}` },
                  { label: 'Location', value: form.location },
                  { label: 'Category', value: CATEGORIES.find(c => c.value === form.category)?.label || '—' },
                  { label: 'Type',     value: form.eventType === 'open' ? 'Open Group' : 'Buddy Request' },
                  { label: 'Capacity', value: form.capacity ? `${form.capacity} people` : 'Unlimited' },
                ].map(({ label, value }) => (
                  <div key={label} style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '0.3rem 0',
                    borderBottom: '1px solid #EEEDF8',
                  }}>
                    <span style={{ fontSize: '0.75rem', color: '#7C7A9A', fontWeight: 600 }}>{label}</span>
                    <span style={{ fontSize: '0.75rem', color: '#1A1635', fontWeight: 700, textAlign: 'right', maxWidth: '60%' }}>
                      {value || '—'}
                    </span>
                  </div>
                ))}
              </div>

            </div>
          )}

        </div>

        {/* ── Footer buttons (fixed at bottom, doesn't scroll) ── */}
        <div style={{
          padding: '1rem 1.5rem',
          borderTop: '1px solid #F0EFF8',
          display: 'flex',
          gap: '0.75rem',
          flexShrink: 0,
        }}>

          {/* Back button (only on step 2) */}
          {step === 2 && (
            <button
              onClick={() => setStep(1)}
              style={{
                flex: 1,
                padding: '0.75rem',
                borderRadius: '0.75rem',
                border: '1px solid #E5E3F5',
                background: '#fff',
                color: '#7C7A9A',
                fontWeight: 700,
                fontSize: '0.88rem',
                cursor: 'pointer',
                fontFamily: 'Plus Jakarta Sans, sans-serif',
              }}
            >
              ← Back
            </button>
          )}

          {/* Next / Publish button */}
          <button
            onClick={step === 1 ? () => {
              // On step 1: validate before advancing to step 2
              if (validate()) setStep(2)
            } : handleSubmit}
            disabled={isSubmitting}
            style={{
              flex: 2,
              padding: '0.75rem',
              borderRadius: '0.75rem',
              border: 'none',
              background: isSubmitting
                ? '#EEEDF8'
                : 'linear-gradient(135deg, #6B57FF, #C850C0)',
              color: isSubmitting ? '#7C7A9A' : '#fff',
              fontWeight: 800,
              fontSize: '0.9rem',
              cursor: isSubmitting ? 'not-allowed' : 'pointer',
              fontFamily: 'Plus Jakarta Sans, sans-serif',
              transition: 'all 0.2s ease',
            }}
          >
            {isSubmitting
              ? 'Publishing...'
              : step === 1
              ? 'Next: Choose Cover →'
              : '🎉 Publish Event'}
          </button>

        </div>

      </div>

      {/* Slide up animation keyframe */}
      <style>{`
        @keyframes slideUp {
          from {
            transform: translateX(-50%) translateY(100%);
            opacity: 0;
          }
          to {
            transform: translateX(-50%) translateY(0%);
            opacity: 1;
          }
        }
      `}</style>
    </>
  )
}