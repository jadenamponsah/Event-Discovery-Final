// BrowseByInterest.jsx
// ─────────────────────────────────────────────────────────────────────────────
// The "Browse by Interest" section at the bottom of the home page.
// Shows a horizontally scrollable row of category tiles.
//
// Each tile has:
//   - A colored circle with an icon inside
//   - The category name
//   - An event count
//
// PROPS:
//   onCategoryClick — called when a tile is clicked, passes the category id
//                     so the parent can filter events by that category
// ─────────────────────────────────────────────────────────────────────────────

import { BROWSE_CATEGORIES } from '../data/seedData'

export default function BrowseByInterest({ onCategoryClick }) {
  return (
    <div style={{ padding: '0 2rem 3rem' }}>

      {/* ── Section header ── */}
      <h2 style={{
        fontSize: '1.15rem',
        fontWeight: 800,
        color: '#1A1635',
        marginBottom: 4,
      }}>
        Browse by Interest
      </h2>
      <p style={{
        fontSize: '0.78rem',
        color: '#7C7A9A',
        marginBottom: '1.25rem',
      }}>
        Find events tailored to your passions
      </p>

      {/*
        Horizontally scrollable row of category tiles.
        Same pattern as UpcomingEvents:
          display: flex + overflowX: auto + flexShrink: 0 on children
          = horizontal scroll when content overflows.
      */}
      <div style={{
        display: 'flex',
        gap: '1rem',
        overflowX: 'auto',
        paddingBottom: '0.5rem',
      }}>
        {BROWSE_CATEGORIES.map((cat) => (
          <div
            key={cat.id}
            onClick={() => onCategoryClick(cat.id)}
            style={{
              flexShrink: 0,          // don't compress — trigger scroll instead
              width: 160,
              background: '#fff',
              border: '1px solid #E5E3F5',
              borderRadius: '1rem',
              padding: '1.25rem 1rem',
              cursor: 'pointer',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease',
              boxShadow: '0 2px 8px rgba(107,87,255,0.06)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-3px)'
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(107,87,255,0.14)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = '0 2px 8px rgba(107,87,255,0.06)'
            }}
          >
            {/*
              Colored icon circle.
              iconBg  = the background color of the circle
              iconColor = the color of the icon inside (not used here since
                          we're using emoji, but kept for future Lucide icons)
            */}
            <div style={{
              width: 48,
              height: 48,
              borderRadius: '50%',
              background: cat.iconBg,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.4rem',
              marginBottom: '0.75rem',
            }}>
              {cat.icon}
            </div>

            {/* Category name */}
            <p style={{
              fontWeight: 800,
              fontSize: '0.88rem',
              color: '#1A1635',
              marginBottom: 3,
            }}>
              {cat.label}
            </p>

            {/* Event count */}
            <p style={{
              fontSize: '0.72rem',
              color: '#7C7A9A',
              fontWeight: 500,
            }}>
              {cat.count} events
            </p>

          </div>
        ))}
      </div>

    </div>
  )
}