// App.jsx
// ─────────────────────────────────────────────────────────────────────────────
// THE ROOT OF THE ENTIRE APP.
//
// Every other component is a descendant of this one.
// Think of it as the trunk of a tree — all branches (pages, components)
// grow from here.
//
// RESPONSIBILITIES:
//   1. Owns currentPage state — decides which page to show
//   2. Owns the events array — the master list that all pages share
//   3. Owns rsvped/requested sets — tracks user actions across pages
//   4. Renders the Navbar (always visible regardless of page)
//   5. Conditionally renders the correct page based on currentPage
//
// WHY STATE LIVES HERE:
// The events list and user action state (rsvped, requested) need to be
// accessible from multiple pages. The rule in React: put shared state
// in the closest common ancestor. That's App.jsx for this app.
// ─────────────────────────────────────────────────────────────────────────────

import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import './index.css'
import './App.css'


import HomePage from './pages/HomePage'
import Login from './pages/Login'
import ProfilePage from './pages/ProfilePage'
import { SEED_EVENTS } from './data/seedData'
import CreateEventModal from './components/CreateEventModal'
import { saveUser } from './api/userController'
import { ChallengesSection } from './pages/HomePage';


// Icon imports from lucide-react
import {
  Bell,
  MessageCircle,
  Plus,
  Search,
} from 'lucide-react'

// DEMO_USER for the navbar avatar
import { DEMO_USER } from './data/seedData'

// ── Navbar ────────────────────────────────────────────────────────────────────
// Defined here temporarily — we'll move it to its own file later.
// Receives currentPage and navigation functions as props.

function Navbar({ currentPage, onNavigate, onCreateClick, user }) {

  // isActive: returns true if the given nav label matches current page.
  // Used to apply the highlighted style to the active nav link.
  const isActive = (label) => {
    if (label === 'Discover' && currentPage === 'home') return true
    if (label === 'My Events' && currentPage === 'my-events') return true
    if (label === 'TBD' && currentPage === 'tbd') return true
    if (label === 'Challenges' && currentPage === 'challenges') return true
    return false
  }

  return (
    <nav style={{
      position: 'sticky',
      top: 0,
      zIndex: 50,
      background: 'rgba(248,247,255,0.88)',
      backdropFilter: 'blur(20px)',
      borderBottom: '1px solid #E5E3F5',
    }}>
      <div style={{
        maxWidth: 1400,
        margin: '0 auto',
        padding: '0 2rem',
        height: 64,
        display: 'flex',
        alignItems: 'center',
        gap: '1.5rem',
      }}>

        {/* Brand name */}
        <span
          onClick={() => onNavigate('home')}
          style={{
            fontWeight: 800,
            fontSize: '1.05rem',
            color: '#1A1635',
            cursor: 'pointer',
            flexShrink: 0,
          }}
        >
          What's The Word.
        </span>

        {/* Nav links */}
        <div style={{ display: 'flex', gap: '0.25rem' }}>
          {[
            { label: 'Discover',  page: 'home' },
            { label: 'My Events', page: 'my-events' },
            { label: 'Challenges', page: 'challenges' },
            { label: 'TBD', page: 'tbd' },
          ].map(({ label, page }) => (
            <button
              key={label}
              onClick={() => onNavigate(page)}
              style={{
                padding: '6px 16px',
                borderRadius: 999,
                fontSize: '0.85rem',
                fontWeight: 700,
                cursor: 'pointer',
                border: 'none',
                fontFamily: 'Plus Jakarta Sans, sans-serif',
                background: isActive(label)
                  ? 'linear-gradient(135deg, #6B57FF, #C850C0)'
                  : 'transparent',
                color: isActive(label) ? '#fff' : '#7C7A9A',
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Search bar — flex: 1 takes all remaining space */}
        <div style={{ flex: 1, maxWidth: 380 }}>
          <div style={{ position: 'relative' }}>
            <Search
              size={15}
              color="#7C7A9A"
              style={{
                position: 'absolute',
                left: 13,
                top: '50%',
                transform: 'translateY(-50%)',
              }}
            />
            <input
              type="text"
              placeholder="Search events, clubs, people..."
              style={{
                width: '100%',
                paddingLeft: 36,
                paddingRight: 16,
                paddingTop: 9,
                paddingBottom: 9,
                borderRadius: 999,
                border: 'none',
                background: '#EEEDF8',
                fontSize: '0.82rem',
                color: '#1A1635',
                fontFamily: 'Plus Jakarta Sans, sans-serif',
                outline: 'none',
              }}
            />
          </div>
        </div>

        {/* Right side icons — ml-auto pushes to far right */}
        <div style={{
          marginLeft: 'auto',
          display: 'flex',
          alignItems: 'center',
          gap: '0.6rem',
        }}>

          {/* Chat icon */}
          <button style={{
            width: 36,
            height: 36,
            borderRadius: '50%',
            border: 'none',
            background: '#EEEDF8',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}>
            <MessageCircle size={16} color="#7C7A9A" />
          </button>

          {/* Bell icon with red dot */}
          <button style={{
            width: 36,
            height: 36,
            borderRadius: '50%',
            border: 'none',
            background: '#EEEDF8',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            position: 'relative',
          }}>
            <Bell size={16} color="#7C7A9A" />
            {/* Red notification dot */}
            <span style={{
              position: 'absolute',
              top: 7,
              right: 7,
              width: 7,
              height: 7,
              borderRadius: '50%',
              background: '#FF4444',
              border: '1.5px solid #F8F7FF',
            }} />
          </button>

          {/* User avatar — opens profile */}
          <button
            type="button"
            onClick={() => onNavigate('profile')}
            aria-label="Open profile"
            title="Profile"
            style={{
              width: 36,
              height: 36,
              borderRadius: '50%',
              border: currentPage === 'profile' ? '2px solid #6B57FF' : 'none',
              background: 'linear-gradient(135deg, #6B57FF, #C850C0)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontSize: '0.7rem',
              fontWeight: 800,
              cursor: 'pointer',
              flexShrink: 0,
              padding: 0,
            }}
          >
            {user.initials}
          </button>

          {/* Create Event button */}
          <button
            onClick={onCreateClick}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              padding: '8px 18px',
              borderRadius: 999,
              border: 'none',
              background: 'linear-gradient(135deg, #6B57FF, #C850C0)',
              color: '#fff',
              fontSize: '0.85rem',
              fontWeight: 700,
              cursor: 'pointer',
              fontFamily: 'Plus Jakarta Sans, sans-serif',
              flexShrink: 0,
            }}
          >
            <Plus size={15} /> Create Event
          </button>

        </div>
      </div>
    </nav>
  )
}

// ── MainShell (authenticated app content) ─────────────────────────────────────
// Holds navbar + page state for the main app. Login is a separate route.

function MainShell() {

  // Which page is currently showing
  const [currentPage, setCurrentPage] = useState('home')

  // Logged-in user profile (NetID locked; major, year, status & classes editable)
  const [profile, setProfile] = useState(DEMO_USER)

  // The master events list.
  // Starts with seed events.
  // When a user creates a new event, it gets PREPENDED to this array
  // using setEvents(prev => [newEvent, ...prev])
  // The spread operator (...prev) "unpacks" the existing array.
  // [newEvent, ...prev] = [newEvent, event1, event2, ...]
  // This puts the new event at position 0 — the front of the feed.
  const [events, setEvents] = useState([])
  const [eventsLoading, setEventsLoading] = useState(true)

  // Set of event IDs the user has RSVP'd to.
  // We use a Set (not an array) because:
  //   - Sets automatically prevent duplicates (can't RSVP twice)
  //   - Checking if an ID is in a Set is O(1) — instant regardless of size
  //   - Arrays would need .includes() which gets slower as the list grows
  const [rsvped, setRsvped] = useState(new Set())

  // Set of event IDs the user has sent a buddy request for
  const [requested, setRequested] = useState(new Set())

  // Toast notification (the small message that appears after an action)
  const [toast, setToast] = useState(null)

  const [showCreate, setShowCreate] = useState(false)

  // ── Fetch events from DynamoDB on app load ────────────────────────────────────
// useEffect with an empty dependency array [] runs exactly once —
// when the component first mounts (appears on screen).
// This is the right place for API calls that load initial data.
useEffect(() => {
  const fetchEvents = async () => {
    try {
      const response = await fetch(
        'https://ri7faw8fi1.execute-api.us-east-1.amazonaws.com/live/get-event',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            // after_datetime filters to only return future events.
            // Math.floor(Date.now() / 1000) = current time in epoch seconds.
            // .toString() because our Lambda stores start_time as a string.
            after_datetime: Math.floor(Date.now() / 1000).toString()
          })
        }
      )

      const data = await response.json()
      const rawEvents = data.events || []

      // ── Field mapping ─────────────────────────────────────────────────────
      // DynamoDB returns field names that don't match what our card
      // components expect. This .map() translates between the two.
      // Think of it as a translator between the backend language
      // and the frontend language.
      const mapped = rawEvents.map(e => {

        // Convert epoch start_time string back into a readable date and time.
        // parseInt() converts the string "1753916400" to the number 1753916400.
        // Multiply by 1000 because JavaScript uses milliseconds, not seconds.
        const dateObj = new Date(parseInt(e.start_time) * 1000)

        const dateStr = dateObj.toLocaleDateString('en-US', {
          weekday: 'short',
          month: 'short',
          day: 'numeric'
        })
        // Example output: "Wed, Jul 30"

        const timeStr = dateObj.toLocaleTimeString('en-US', {
          hour: 'numeric',
          minute: '2-digit'
        })
        // Example output: "7:00 PM"

        return {
          // ── Identity ──────────────────────────────────────────────────────
          id: e.id,

          // ── Name fields ───────────────────────────────────────────────────
          // DynamoDB: name → React card: title
          title: e.name,

          start_time: e.start_time,

          // DynamoDB: owner → React card: organizer
          // || 'Unknown' means: if owner is missing, use 'Unknown' as fallback
          organizer: e.owner || 'Unknown',

          // Generate initials from the owner's net_id for the avatar circle.
          // .slice(0, 2) takes the first 2 characters. "mus23010" → "MU"
          organizerInitials: (e.owner || 'UN').slice(0, 2).toUpperCase(),

          // ── Content ───────────────────────────────────────────────────────
          description: e.description || '',
          location: e.location || '',
          locationDetail: e.location || '',

          // ── Date and time ─────────────────────────────────────────────────
          date: dateStr,
          time: timeStr,

          // ── Attendance ────────────────────────────────────────────────────
          // DynamoDB: accepted → React card: going
          going: e.accepted || 0,
          capacity: e.capacity || null,

          // ── Category ──────────────────────────────────────────────────────
          // DynamoDB: tags is an array ["social"]
          // React card expects a single string: "social"
          // [0] takes the first tag. || 'social' is the fallback.
          category: (e.tags && e.tags[0]) || 'social',

          // ── Event type ────────────────────────────────────────────────────
          // DynamoDB: event_type → React card: eventType
          eventType: e.event_type || 'open',

          // ── Hot badge ─────────────────────────────────────────────────────
          // No hot field in DB — auto-calculate based on attendance.
          // Events with 50+ attendees get the 🔥 Hot badge.
          hot: (e.accepted || 0) >= 50,

          // ── Cover ─────────────────────────────────────────────────────────
          // If the event has an image URL, use it.
          // Otherwise fall back to gradient.
          // || null means: if missing, explicitly set to null (not undefined).
          image: e.image || null,
          gradient: e.gradient || 'linear-gradient(145deg, #6B57FF 0%, #C850C0 100%)',
        }
      })

      // Sort events by start_time ascending (soonest first).
      // This mirrors how the seed events were ordered.
      // parseInt() converts the string timestamp to a number for comparison.
      mapped.sort((a, b) => parseInt(a.start_time) - parseInt(b.start_time))

      setEvents(mapped)

    } catch (err) {
      // If the API call fails for any reason, log the error and
      // fall back to seed events so the app doesn't show a blank screen.
      console.error('Failed to fetch events:', err)
      setEvents(SEED_EVENTS)
    } finally {
      // finally runs whether the fetch succeeded or failed.
      // Always turn off the loading spinner.
      setEventsLoading(false)
    }
  }

  fetchEvents()
}, [])
// The empty [] means: run this effect exactly once when App mounts.
// If you put [something] in the array, it would re-run whenever
// that value changes. Empty = run once only.

  // Navigate to a page and scroll to top
  const navigateTo = (page) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Handle RSVP — adds the event ID to the rsvped Set
  const handleRsvp = (id) => {
    setRsvped((prev) => {
      const next = new Set(prev)   // copy the Set (never mutate state directly)
      if (next.has(id)) {
        next.delete(id)            // toggle off if already RSVP'd
      } else {
        next.add(id)
        showToast("You're going! 🎉")
      }
      return next
    })
  }

  // Handle buddy request
  const handleRequest = (id) => {
    setRequested((prev) => {
      if (prev.has(id)) return prev   // already requested, do nothing
      const next = new Set(prev)
      next.add(id)
      showToast('Request sent! ✉️')
      return next
    })
  }

  // Show a toast for 5 seconds then hide it
  const showToast = (message) => {
    setToast(message)
    setTimeout(() => setToast(null), 5000)
  }





  // Handle new event created — prepend to front of events array
  const handleEventCreated = (newEvent) => {
    setEvents((prev) => [newEvent, ...prev])
    showToast('Event created! 🎉')
  }

  // Handle card click — placeholder for now (deck page coming later)
  const handleCardClick = (event) => {
    console.log('Card clicked:', event.title)
  }

  // Persist profile edits to the backend, then update local state
  const handleProfileSave = async (updated) => {
    try {
      await saveUser(updated)
      setProfile(updated)
      showToast('Profile saved!')
    } catch (err) {
      console.error(err)
      showToast(err.message || "Couldn't save profile")
      throw err
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: '#F8F7FF' }}>

      {/* Navbar — always visible, outside the page content */}
      <Navbar
        currentPage={currentPage}
        onNavigate={navigateTo}
        onCreateClick={() => setShowCreate(true)}
        user={profile}
      />

      {/* Page content */}
      {currentPage === 'home' && (
        eventsLoading ? (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            height: '60vh',
            flexDirection: 'column',
            gap: '1rem',
          }}>
            <div style={{
              width: 40,
              height: 40,
              borderRadius: '50%',
              border: '3px solid #EEEDF8',
              borderTop: '3px solid #6B57FF',
              animation: 'spin 0.8s linear infinite',
             }} />
             <p style={{
                color: '#7C7A9A',
                fontSize: '0.9rem',
                fontWeight: 600,
                fontFamily: 'Plus Jakarta Sans, sans-serif',
               }}>
                Loading events...
               </p>
          </div>
        ) : (
          <HomePage
            events={events}
            onViewAll={() => navigateTo('deck')}
            onCardClick={handleCardClick}
            rsvped={rsvped}
            requested={requested}
            onRsvp={handleRsvp}
            onRequest={handleRequest}
          />
        )
      )}

      {currentPage === 'profile' && (
        <ProfilePage
          profile={profile}
          onSave={handleProfileSave}
        />
      )}

      {currentPage === 'my-events' && (
        <div className="page-in" style={{ padding: '3rem 2rem', color: '#1A1635' }}>
          <h1 style={{ fontWeight: 800, fontSize: '1.5rem' }}>My Events</h1>
          <p style={{ color: '#7C7A9A', marginTop: '0.5rem' }}>Coming soon</p>
        </div>
      )}

      {currentPage === 'deck' && (
        <div className="page-in" style={{ padding: '3rem 2rem', color: '#1A1635' }}>
          <h1 style={{ fontWeight: 800, fontSize: '1.5rem' }}>Event Deck</h1>
          <p style={{ color: '#7C7A9A', marginTop: '0.5rem' }}>Coming soon</p>
          <button
            onClick={() => navigateTo('home')}
            style={{
              marginTop: '1rem',
              background: 'none',
              border: 'none',
              color: '#6B57FF',
              fontWeight: 700,
              fontSize: '0.9rem',
              cursor: 'pointer',
              fontFamily: 'Plus Jakarta Sans, sans-serif',
            }}
          >
            ← Back to home
          </button>
        </div>
      )}
      {currentPage === 'challenges' && (
        <ChallengesSection />
      )}

      {/*
        Toast notification.
        Only renders when toast is not null.
        Appears at the bottom center of the screen.
        Disappears after 3 seconds (set by showToast's setTimeout).
      */}
      {toast && (
        <div style={{
          position: 'fixed',
          bottom: '1.5rem',
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'linear-gradient(135deg, #6B57FF, #C850C0)',
          color: '#fff',
          padding: '0.75rem 1.5rem',
          borderRadius: 16,
          fontSize: '0.85rem',
          fontWeight: 700,
          boxShadow: '0 8px 32px rgba(107,87,255,0.35)',
          zIndex: 100,
          animation: 'fadeUp 0.2s ease both',
          maxWidth: 'min(90vw, 480px)',
          textAlign: 'center',
          wordBreak: 'break-word',
        }}>
          {toast}
        </div>
      )}


      <CreateEventModal
        isOpen={showCreate}
        onClose={() => setShowCreate(false)}
        onEventCreated={handleEventCreated}
      />


    </div>
  )
}

// ── App (root component) ──────────────────────────────────────────────────────

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/*" element={<MainShell />} />
    </Routes>
  )
}