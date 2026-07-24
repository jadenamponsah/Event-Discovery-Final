// UpcomingEvents.jsx
// ─────────────────────────────────────────────────────────────────────────────
// The "What's The Word On Campus" section.
// Contains a horizontally scrollable row of event cards.
//
// This file has TWO components:
//
//   EventCard     — renders a single event card (used only here)
//   UpcomingEvents — renders the full section with header + scrollable row
//
// WHY TWO COMPONENTS IN ONE FILE:
// EventCard is a "private" helper — it's only used by UpcomingEvents and
// nowhere else in the app. Keeping them together avoids creating a file
// that only exists to serve one other file.
//
// PROPS (UpcomingEvents):
//   events      — array of event objects to display (filtered by parent)
//   onViewAll   — function called when "View all" is clicked
//   onCardClick — function called when a card is clicked (opens deck/detail)
// ─────────────────────────────────────────────────────────────────────────────

import { Users, UserPlus, Flame, ChevronLeft, ChevronRight } from 'lucide-react'
import { useRef } from 'react'

// ── EventCard ─────────────────────────────────────────────────────────────────
// Renders one single event card.
// Accepts an event object and an onClick handler as props.
//
// BACKGROUND LOGIC:
// Each event has either an 'image' URL or a 'gradient' CSS string.
// - If image exists: use it as a CSS background-image (photo)
// - If no image: fall back to the gradient
// This matches what real users will do: upload a photo OR pick a gradient
// when creating an event.

function EventCard({ event, onClick }) {

  // Build the background style based on whether this event has a photo
  const backgroundStyle = event.image
    ? {
        // CSS background-image with a dark overlay on top for text readability.
        // The linear-gradient sits ON TOP of the image (listed first).
        // Multiple backgrounds in CSS are layered front-to-back.
        backgroundImage: `
          linear-gradient(
            to bottom,
            rgba(0,0,0,0.05) 0%,
            rgba(0,0,0,0.15) 30%,
            rgba(0,0,0,0.75) 100%
          ),
          url(${event.image})
        `,
        backgroundSize: 'cover',       // scales image to fill the card
        backgroundPosition: 'center',  // centers the image in the card
      }
    : {
        // No image — use the gradient instead
        background: event.gradient,
      }

  return (
    <div
      onClick={onClick}
      style={{
        width: 210,
        height: 165,
        borderRadius: '1rem',
        flexShrink: 0,        // IMPORTANT: prevents cards from shrinking in flex row
        cursor: 'pointer',
        position: 'relative',
        overflow: 'hidden',   // clips the image/gradient to the rounded corners
        boxShadow: '0 4px 16px rgba(0,0,0,0.12)',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        ...backgroundStyle,   // spread the background style in
      }}
      // Hover effect: card lifts up slightly
      // We do this with onMouseEnter/Leave because CSS :hover doesn't work
      // easily with inline styles in React
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)'
        e.currentTarget.style.boxShadow = '0 10px 28px rgba(0,0,0,0.2)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)'
        e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.12)'
      }}
    >
      {/*
        Dark overlay for gradient cards (image cards already have their overlay
        baked into the backgroundImage above).
        Only renders if there's NO image.
      */}
      {!event.image && (
        <div style={{
          position: 'absolute',
          inset: 0,   // shorthand for top:0, right:0, bottom:0, left:0
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.7) 100%)',
        }} />
      )}

      {/* ── Top badges row ── */}
      <div style={{
        position: 'absolute',
        top: 10,
        left: 10,
        right: 10,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
      }}>

        {/* Left side: Hot badge + category */}
        <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>

          {/*
            SHORT-CIRCUIT RENDERING:
            {event.hot && <span>...</span>}
            means: "only render this span IF event.hot is true"
            If event.hot is false, nothing renders here.
            This is the React equivalent of an if-statement inside JSX.
          */}
          {event.hot && (
            <span style={{
              background: 'rgba(255,107,71,0.92)',
              color: '#fff',
              fontSize: '0.6rem',
              fontWeight: 800,
              padding: '2px 7px',
              borderRadius: 999,
              display: 'flex',
              alignItems: 'center',
              gap: 3,
            }}>
              {/* Flame icon from lucide-react */}
              <Flame size={9} /> Hot
            </span>
          )}

          {/* Category badge */}
          <span style={{
            background: 'rgba(255,255,255,0.18)',
            backdropFilter: 'blur(8px)',
            color: '#fff',
            fontSize: '0.6rem',
            fontWeight: 700,
            padding: '2px 7px',
            borderRadius: 999,
            textTransform: 'capitalize',
          }}>
            {event.category}
          </span>

        </div>

        {/*
          Right side: event type badge
          TERNARY RENDERING:
          condition ? <if true> : <if false>
          
          'open' events show a green "Open Group" badge
          'buddy' events show a violet "Buddy Request" badge
        */}
        {event.eventType === 'buddy' ? (
          <span style={{
            background: 'rgba(107,87,255,0.88)',
            color: '#fff',
            fontSize: '0.6rem',
            fontWeight: 800,
            padding: '2px 7px',
            borderRadius: 999,
            display: 'flex',
            alignItems: 'center',
            gap: 3,
          }}>
            <UserPlus size={9} /> Buddy
          </span>
        ) : (
          <span style={{
            background: 'rgba(11,171,100,0.88)',
            color: '#fff',
            fontSize: '0.6rem',
            fontWeight: 800,
            padding: '2px 7px',
            borderRadius: 999,
            display: 'flex',
            alignItems: 'center',
            gap: 3,
          }}>
            <Users size={9} /> Open
          </span>
        )}

      </div>

      {/* ── Bottom info bar ── */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: '10px 12px',
      }}>
        {/* Event title */}
        <p style={{
          color: '#fff',
          fontWeight: 800,
          fontSize: '0.82rem',
          lineHeight: 1.25,
          marginBottom: 3,
        }}>
          {event.title}
        </p>

        {/* Organizer */}
        <p style={{
          color: 'rgba(255,255,255,0.65)',
          fontSize: '0.63rem',
          marginBottom: 6,
        }}>
          {event.organizer}
        </p>

        {/* Date/time and going count on same row */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.63rem' }}>
            {event.date} · {event.time}
          </p>
          <span style={{
            background: 'rgba(255,255,255,0.18)',
            backdropFilter: 'blur(8px)',
            color: '#fff',
            fontSize: '0.63rem',
            fontWeight: 700,
            padding: '2px 7px',
            borderRadius: 999,
            display: 'flex',
            alignItems: 'center',
            gap: 3,
          }}>
            <Users size={9} /> {event.going}
          </span>
        </div>
      </div>

    </div>
  )
}

// ── UpcomingEvents ─────────────────────────────────────────────────────────────
// The full section: header + arrow buttons + scrollable card row.
//
// useRef:
// We use a ref to get a direct reference to the scrollable div.
// This lets us programmatically scroll it left or right when the
// arrow buttons are clicked — something you can't do with just state.
//
// Think of useRef as a sticky note you attach to a real DOM element.
// After attaching, scrollRef.current is that element, and you can
// call scrollRef.current.scrollBy() on it directly.

export default function UpcomingEvents({ events, onViewAll, onCardClick }) {

  // scrollRef: attached to the scrollable row div below
  const scrollRef = useRef(null)

  // Scroll the row left or right by 240px when arrow is clicked
  const scroll = (direction) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -240 : 240,
        behavior: 'smooth',   // animated scroll, not instant jump
      })
    }
  }

  return (
    <div style={{ padding: '0 2rem 2rem' }}>

      {/* ── Section header ── */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4,
      }}>
        <div>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#1A1635' }}>
            What's The Word On Campus
          </h2>
          <p style={{ fontSize: '0.78rem', color: '#7C7A9A', marginTop: 2 }}>
            What's happening on campus this week
          </p>
        </div>

        {/* Right side: arrow buttons + View all link */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>

          {/* Left arrow */}
          <button
            onClick={() => scroll('left')}
            style={{
              width: 28,
              height: 28,
              borderRadius: '50%',
              border: '1px solid #E5E3F5',
              background: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <ChevronLeft size={14} color="#7C7A9A" />
          </button>

          {/* Right arrow */}
          <button
            onClick={() => scroll('right')}
            style={{
              width: 28,
              height: 28,
              borderRadius: '50%',
              border: '1px solid #E5E3F5',
              background: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <ChevronRight size={14} color="#7C7A9A" />
          </button>

          {/* View all link */}
          <button
            onClick={onViewAll}
            style={{
              background: 'none',
              border: 'none',
              color: '#6B57FF',
              fontSize: '0.82rem',
              fontWeight: 700,
              cursor: 'pointer',
              fontFamily: 'Plus Jakarta Sans, sans-serif',
              display: 'flex',
              alignItems: 'center',
              gap: 3,
            }}
          >
            View all →
          </button>

        </div>
      </div>

      {/*
        Scrollable card row.

        HOW HORIZONTAL SCROLL WORKS:
        display: flex        → puts all cards in a single row
        overflowX: auto      → enables horizontal scrolling when cards overflow
        flexWrap: nowrap     → prevents cards from wrapping to a second line
        Each card has flexShrink: 0 (set inside EventCard) so cards
        don't compress to fit — they maintain their width and trigger scroll.

        ref={scrollRef}      → attaches our ref so scroll() can control it
      */}
      <div
        ref={scrollRef}
        style={{
          display: 'flex',
          gap: '1rem',
          overflowX: 'auto',
          paddingBottom: '0.75rem',
          paddingTop: '1rem',
          // Negative margin trick: extends the scroll area to the screen edge
          // while keeping the section padding intact
          marginLeft: '-0.5rem',
          paddingLeft: '0.5rem',
        }}
      >
        {/*
          .map() turns the events array into EventCard components.
          For each event object in the array, we return one <EventCard />.
          We pass the event data in as the 'event' prop,
          and wrap onCardClick in an arrow function so we can pass
          the specific event object when this card is clicked.
        */}
        {events.map((event) => (
          <EventCard
            key={event.id}
            event={event}
            onClick={() => onCardClick(event)}
          />
        ))}

        {/*
          EMPTY STATE:
          If events is an empty array (e.g. a filter returns no matches),
          show a friendly message instead of a blank row.
          events.length === 0 is the check. Short-circuit renders the message.
        */}
        {events.length === 0 && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '100%',
            padding: '2rem',
            color: '#7C7A9A',
            fontSize: '0.9rem',
            fontWeight: 600,
          }}>
            No events found in this category yet.
          </div>
        )}

      </div>

    </div>
  )
}