// TrendingSection.jsx
// ─────────────────────────────────────────────────────────────────────────────
// The "Trending on Campus" section.
// Shows exactly 3 cards — always. No "View all" needed.
// Layout: one large featured card on the left, two smaller cards stacked right.
//
// WHY NO PROPS:
// This section pulls directly from seedData because the trending events
// are curated/hardcoded (most RSVP'd). When you connect a backend,
// you'd fetch the top 3 events by RSVP count and pass them as props instead.
// For now, direct import keeps it simple.
// ─────────────────────────────────────────────────────────────────────────────

import { Users } from 'lucide-react'
import { FEATURED_EVENT, TRENDING_SIDE } from '../data/seedData'

export default function TrendingSection() {
  return (
    <div style={{ padding: '0 2rem 2rem' }}>

      {/* ── Section header ── */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'baseline',
        marginBottom: 4,
      }}>
        <div>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#1A1635' }}>
            Trending on Campus
          </h2>
          <p style={{ fontSize: '0.78rem', color: '#7C7A9A', marginTop: 2 }}>
            Don't miss what everyone's talking about
          </p>
        </div>
        {/* Explore all — right aligned */}
        <button style={{
          background: 'none',
          border: 'none',
          color: '#6B57FF',
          fontSize: '0.82rem',
          fontWeight: 700,
          cursor: 'pointer',
          fontFamily: 'Plus Jakarta Sans, sans-serif',
        }}>
          Explore all →
        </button>
      </div>

      {/*
        CSS Grid layout.
        Two columns: featured card takes 1.4x the space of the side column.
        This gives the featured card visual dominance — it's the hero event.

        grid-template-columns: '1.4fr 1fr'
          fr = "fraction unit" — divides available space proportionally.
          1.4fr means the left column gets 1.4 parts.
          1fr means the right column gets 1 part.
          Total = 2.4 parts. Left = 58%, Right = 42%.
      */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1.4fr 1fr',
        gap: '0.75rem',
        maxWidth: 1000,
      }}>

        {/* ── Featured (large) card ── */}
        <div
          style={{
            borderRadius: '1rem',
            minHeight: 260,
            position: 'relative',
            overflow: 'hidden',
            cursor: 'pointer',
            boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
            // Real photo as background with dark overlay for text readability
            backgroundImage: `
              linear-gradient(
                to bottom,
                rgba(0,0,0,0.05) 0%,
                rgba(0,0,0,0.2) 40%,
                rgba(0,0,0,0.82) 100%
              ),
              url(${FEATURED_EVENT.image})
            `,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.boxShadow = '0 8px 32px rgba(0,0,0,0.25)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.15)'
          }}
        >
          {/* Featured badge — top left */}
          <div style={{ position: 'absolute', top: 14, left: 14 }}>
            <span style={{
              background: 'rgba(255,255,255,0.18)',
              backdropFilter: 'blur(8px)',
              color: '#fff',
              fontSize: '0.65rem',
              fontWeight: 700,
              padding: '3px 9px',
              borderRadius: 999,
            }}>
              ⭐ Featured
            </span>
          </div>

          {/* Category badge — top right */}
          <div style={{ position: 'absolute', top: 14, right: 14 }}>
            <span style={{
              background: 'rgba(255,255,255,0.18)',
              backdropFilter: 'blur(8px)',
              color: '#fff',
              fontSize: '0.65rem',
              fontWeight: 700,
              padding: '3px 9px',
              borderRadius: 999,
            }}>
              {FEATURED_EVENT.category}
            </span>
          </div>

          {/* Bottom content */}
          <div style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            padding: '1.25rem',
          }}>
            <h3 style={{
              color: '#fff',
              fontWeight: 800,
              fontSize: '1.2rem',
              lineHeight: 1.2,
              marginBottom: '0.4rem',
            }}>
              {FEATURED_EVENT.title}
            </h3>

            <p style={{
              color: 'rgba(255,255,255,0.75)',
              fontSize: '0.72rem',
              lineHeight: 1.5,
              marginBottom: '0.75rem',
            }}>
              {FEATURED_EVENT.description}
            </p>

            {/* Date and location */}
            <p style={{
              color: 'rgba(255,255,255,0.65)',
              fontSize: '0.68rem',
              marginBottom: '1rem',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}>
              <span>📅 {FEATURED_EVENT.date} · {FEATURED_EVENT.time}</span>
              <span>📍 {FEATURED_EVENT.location}</span>
            </p>

            {/* RSVP button */}
            <button style={{
              background: 'rgba(255,255,255,0.15)',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(255,255,255,0.35)',
              color: '#fff',
              padding: '8px 18px',
              borderRadius: 999,
              fontSize: '0.78rem',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              fontFamily: 'Plus Jakarta Sans, sans-serif',
            }}>
              <Users size={13} />
              RSVP · {FEATURED_EVENT.going} going
            </button>
          </div>
        </div>

        {/* ── Right column: two smaller cards stacked ── */}
        {/*
          flexDirection: 'column' stacks the two cards vertically.
          Each card has flex: 1 so they share the height equally.
        */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>

          {/*
            .map() over TRENDING_SIDE to render both smaller cards.
            We don't hardcode two separate divs — we map over the array.
            This means if you add a third item to TRENDING_SIDE later,
            it automatically renders without changing this component.
          */}
          {TRENDING_SIDE.map((item) => (
            <div
              key={item.id}
              style={{
                borderRadius: '1rem',
                flex: 1,               // each card takes equal height
                position: 'relative',
                overflow: 'hidden',
                cursor: 'pointer',
                boxShadow: '0 4px 16px rgba(0,0,0,0.12)',
                minHeight: 118,
                backgroundImage: `
                  linear-gradient(
                    to bottom,
                    rgba(0,0,0,0.05) 0%,
                    rgba(0,0,0,0.65) 100%
                  ),
                  url(${item.image})
                `,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.2)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.12)'
              }}
            >
              {/* LIVE badge — only shows if item.live is true */}
              {item.live && (
                <span style={{
                  position: 'absolute',
                  top: 10,
                  left: 10,
                  background: '#FF4444',
                  color: '#fff',
                  fontSize: '0.58rem',
                  fontWeight: 800,
                  padding: '2px 7px',
                  borderRadius: 999,
                  letterSpacing: '0.06em',
                }}>
                  ● LIVE
                </span>
              )}

              {/* Category badge */}
              <span style={{
                position: 'absolute',
                top: 10,
                right: 10,
                background: 'rgba(255,255,255,0.18)',
                backdropFilter: 'blur(8px)',
                color: '#fff',
                fontSize: '0.58rem',
                fontWeight: 700,
                padding: '2px 7px',
                borderRadius: 999,
              }}>
                {item.category}
              </span>

              {/* Bottom text */}
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                padding: '10px 12px',
              }}>
                <h3 style={{
                  color: '#fff',
                  fontWeight: 800,
                  fontSize: '0.88rem',
                  lineHeight: 1.2,
                  marginBottom: 3,
                }}>
                  {item.title}
                </h3>
                <p style={{
                  color: 'rgba(255,255,255,0.7)',
                  fontSize: '0.65rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                }}>
                  <span>{item.date} · {item.time}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                    <Users size={9} /> {item.going} going
                  </span>
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}