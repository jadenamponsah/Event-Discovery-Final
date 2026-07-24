// HomePage.jsx
// ─────────────────────────────────────────────────────────────────────────────
// Assembles all home page sections into one complete page.
//
// THIS IS A COMPOSITION COMPONENT.
// It doesn't contain much visual code of its own — its job is to:
//   1. Own the filter state (which category is selected)
//   2. Filter the events array based on that selection
//   3. Pass the right data and functions to each section component
//
// WHY FILTER STATE LIVES HERE AND NOT IN HHEROSECTION:
// HeroSection displays the chips and needs to know which is active (visual).
// UpcomingEvents needs the filtered list of events (data).
// BrowseByInterest clicking a tile also changes the filter.
// All three components need to share the SAME filter value.
// The rule: lift state to the closest common parent — that's HomePage.
//
// PROPS (received from App.jsx):
//   events      — the full events array (seed events + any user-created ones)
//   onViewAll   — navigate to the deck page
//   onCardClick — called when an event card is clicked
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from 'react'
import HeroSection from '../components/HeroSection'
import UpcomingEvents from '../components/UpcomingEvents'
import TrendingSection from '../components/TrendingSection'
import BrowseByInterest from '../components/BrowseByInterest'

export default function HomePage({ events, onViewAll, onCardClick }) {

  // activeFilter: which category chip is currently selected.
  // 'all' means show every event.
  // Any other value (e.g. 'sports') filters to just that category.
  const [activeFilter, setActiveFilter] = useState('all')

  // filteredEvents: computed from the full events list + activeFilter.
  //
  // HOW .filter() WORKS:
  // .filter() loops over every item in the array.
  // For each item, it runs the callback function.
  // If the callback returns true → keep this item.
  // If false → leave it out.
  // Result: a new array with only the matching items.
  //
  // Example: if activeFilter is 'sports',
  //   events.filter(e => e.category === 'sports')
  //   returns only events where category equals 'sports'.
  //
  // This is NOT stored in state — it's a derived value.
  // Every time activeFilter changes, React re-renders and
  // this line runs again automatically, producing the new filtered list.
  const filteredEvents = activeFilter === 'all'
    ? events
    : events.filter((e) => e.category === activeFilter)

  // handleFilterChange: called by both HeroSection (chip click)
  // and BrowseByInterest (tile click) — both change the same filter.
  const handleFilterChange = (filterId) => {
    setActiveFilter(filterId)
    // Smoothly scroll back to the top of the events section
    // so the user sees the filtered results immediately
    window.scrollTo({ top: 300, behavior: 'smooth' })
  }

  return (
    // page-in triggers the fade-up entrance animation from index.css
    <div className="page-in">
      {/* Max width container — prevents content from stretching too wide */}
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>

        {/* 1. Hero: greeting + filter chips */}
        <HeroSection onFilterChange={handleFilterChange} />

        {/* 2. Upcoming events row */}
        <UpcomingEvents
          events={filteredEvents}
          onViewAll={onViewAll}
          onCardClick={onCardClick}
        />

        {/* 3. Trending section */}
        <TrendingSection />

        {/* 4. Browse by interest */}
        <BrowseByInterest onCategoryClick={handleFilterChange} />

        {/* 5. Footer */}
        <footer style={{
          borderTop: '1px solid #E5E3F5',
          padding: '1.5rem 2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
        }}>
          {/* Left: brand name */}
          <span style={{
            fontWeight: 800,
            fontSize: '1rem',
            color: '#1A1635',
          }}>
            What's The Word.
          </span>

          {/* Center: copyright */}
          <span style={{
            fontSize: '0.78rem',
            color: '#7C7A9A',
            textAlign: 'center',
          }}>
            © 2026 What's The Word · Made for students, by students
          </span>

          {/* Right: links */}
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            {['About', 'Privacy', 'Terms', 'Help'].map((link) => (
              <button
                key={link}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#7C7A9A',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  fontFamily: 'Plus Jakarta Sans, sans-serif',
                }}
              >
                {link}
              </button>
            ))}
          </div>
        </footer>

      </div>
    </div>
  )
}