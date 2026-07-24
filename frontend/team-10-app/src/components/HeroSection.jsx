// HeroSection.jsx
// ─────────────────────────────────────────────────────────────────────────────
// The top section of the home page.
// Shows:
//   - University label
//   - Personalized greeting ("Good morning, Misbah!")
//   - Subtext with event count and connection count
//   - Category filter chips (All, Social, Sports, etc.)
//
// PROPS:
//   onFilterChange — a function passed down from HomePage.
//                    Called whenever the user clicks a filter chip.
//                    The parent uses this to filter the event list below.
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from 'react'
import { DEMO_USER, FILTER_TABS } from '../data/seedData'

export default function HeroSection({ onFilterChange }) {

  // ── State ──────────────────────────────────────────────────────────────────
  // activeFilter tracks which chip is currently selected.
  // It starts as 'all' — meaning show every event.
  //
  // WHY useState HERE:
  // This value changes when the user clicks a chip.
  // When it changes, React re-renders this component so the
  // selected chip visually updates. That's exactly what useState is for.
  const [activeFilter, setActiveFilter] = useState('all')

  // ── Handler ────────────────────────────────────────────────────────────────
  // Called when a chip is clicked.
  // Does two things:
  //   1. Updates local state so the chip highlights
  //   2. Tells the parent (via the onFilterChange prop) so the event list filters
  const handleFilterClick = (filterId) => {
    setActiveFilter(filterId)
    onFilterChange(filterId)
  }

  // ── Dynamic greeting ───────────────────────────────────────────────────────
  // new Date().getHours() returns the current hour (0–23).
  // We use that to show the right greeting for the time of day.
  const hour = new Date().getHours()
  const greeting =
    hour < 12 ? 'Good morning' :
    hour < 17 ? 'Good afternoon' :
    'Good evening'

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <div style={{ padding: '2rem 2rem 1.5rem' }}>

      {/* University label */}
      <p style={{
        fontSize: '0.78rem',
        color: '#6B57FF',
        fontWeight: 700,
        marginBottom: '0.75rem',
        display: 'flex',
        alignItems: 'center',
        gap: '4px',
      }}>
        • {DEMO_USER.university}
      </p>

      {/* 
        Greeting headline.
        
        TEMPLATE LITERALS: The backtick string `${greeting}, ` lets us
        embed a JavaScript variable directly inside a string.
        
        We split the name into its own <span> so we can color it violet
        without affecting the rest of the heading's color.
      */}
      <h1 style={{
        fontSize: '2.2rem',
        fontWeight: 800,
        color: '#1A1635',
        lineHeight: 1.15,
        marginBottom: '0.5rem',
      }}>
        {greeting},{' '}
        {/* {' '} adds a space — JSX collapses whitespace so we need this */}
        <span style={{ color: '#6B57FF' }}>
          {DEMO_USER.name}!
        </span>
      </h1>

      {/* Subtext */}
      <p style={{
        fontSize: '0.9rem',
        color: '#7C7A9A',
        marginBottom: '1.75rem',
        lineHeight: 1.5,
      }}>
        You have{' '}
        {/* Bold the numbers to make them stand out */}
        <strong style={{ color: '#1A1635' }}>
          {DEMO_USER.eventsThisWeek} events
        </strong>
        {' '}this week and{' '}
        <strong style={{ color: '#6B57FF' }}>
          {DEMO_USER.connections} campus connections
        </strong>.
      </p>

      {/* 
        Category filter chips.
        
        HOW .map() WORKS HERE:
        FILTER_TABS is an array of objects: [{ id: 'all', label: 'All' }, ...]
        .map() loops over every object and returns a <button> for each one.
        React takes that array of buttons and renders them all.
        
        The result is the same as writing:
          <button>All</button>
          <button>Social</button>
          <button>Sports</button>
          ... (but we don't repeat ourselves)
        
        KEY PROP:
        React requires a unique 'key' on each item in a list.
        It uses this internally to track which item is which
        when the list re-renders. Always use a stable unique ID — never
        use the array index (e.g. key={0}) because that breaks when
        items are reordered or removed.
      */}
      <div style={{
        display: 'flex',
        gap: '0.5rem',
        flexWrap: 'wrap',   // wraps to next line on smaller screens
      }}>
        {FILTER_TABS.map((tab) => {
          // Is this the currently selected chip?
          const isActive = tab.id === activeFilter

          return (
            <button
              key={tab.id}
              onClick={() => handleFilterClick(tab.id)}
              style={{
                padding: '0.4rem 1.1rem',
                borderRadius: '999px',    // pill shape
                fontSize: '0.82rem',
                fontWeight: 700,
                cursor: 'pointer',
                fontFamily: 'Plus Jakarta Sans, sans-serif',
                transition: 'all 0.15s ease',

                // CONDITIONAL STYLING:
                // If this chip is active, use the violet gradient + white text.
                // If not, use a white background + border + grey text.
                // The ternary operator (condition ? a : b) switches between them.
                background: isActive
                  ? 'linear-gradient(135deg, #6B57FF, #C850C0)'
                  : '#fff',
                color: isActive ? '#fff' : '#7C7A9A',
                border: isActive ? 'none' : '1px solid #E5E3F5',
              }}
            >
              {tab.label}
            </button>
          )
        })}
      </div>

    </div>
  )
}