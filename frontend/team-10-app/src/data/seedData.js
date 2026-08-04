// seedData.js
// ─────────────────────────────────────────────────────────────────────────────
// This file contains all the hardcoded demo data for the app.
//
// WHY THIS FILE EXISTS:
// Your app doesn't have a real backend yet. But you need the UI to look
// alive — full of real events with real details. This file provides that.
//
// WHEN YOU CONNECT THE BACKEND:
// You'll replace the data in this file with API calls (fetch requests to
// your server). The components that USE this data won't change at all —
// they just receive data as props and don't care where it came from.
//
// SEED EVENT IDs START AT 100:
// When real users create events, they'll get IDs from the database (1, 2, 3...).
// Starting seed data at 100 prevents ID collisions during development.
// ─────────────────────────────────────────────────────────────────────────────

// ── Demo User ────────────────────────────────────────────────────────────────
// Represents the currently logged-in user.
// Eventually this comes from your auth system (AWS Cognito + .edu email).
// For now it's hardcoded so we can build and test the UI.

export const DEMO_USER = {
  name: 'Misbah',
  initials: 'MB',
  netId: 'mib24001',
  major: 'Computer Science',
  graduatingYear: 2028,
  status: 'Junior',
  classes: ['CSE 2050', 'MATH 2210', 'ENGL 1007'],
  university: 'University of Connecticut',
  eventsThisWeek: 3,
  connections: 128,
}

export const STUDENT_STATUSES = [
  'Freshman',
  'Sophomore',
  'Junior',
  'Senior',
  'Graduate',
]

// ── Filter Tabs ───────────────────────────────────────────────────────────────
// The category chips shown in the hero section.
// 'id' is stored in state when selected.
// 'label' is what the user sees on screen.
// They're separate because someday 'id' might be an API parameter
// while 'label' is just display text.

export const FILTER_TABS = [
  { id: 'all',      label: 'All' },
  { id: 'social',   label: 'Social' },
  { id: 'sports',   label: 'Sports' },
  { id: 'academic', label: 'Academic' },
  { id: 'arts',     label: 'Arts' },
  { id: 'music',    label: 'Music' },
  { id: 'outdoors', label: 'Outdoors' },
  { id: 'gaming',   label: 'Gaming' },
  {id: 'career',    label: 'Career'}
]

// ── Seed Events ───────────────────────────────────────────────────────────────
// Each event object has two display modes:
//   - image: a URL string → card shows a photo background
//   - gradient: a CSS gradient string → card shows a colored gradient
// The card component checks: if image exists, use it. Otherwise use gradient.
// This mirrors what real users will do: upload a photo OR pick a gradient.

export const SEED_EVENTS = [
  {
    id: 100,
    title: 'Sunset Rooftop Social',
    organizer: 'Student Activities Board',
    organizerInitials: 'SA',
    date: 'Fri, Jun 27',
    time: '7:00 PM',
    location: 'Main Hall Rooftop',
    locationDetail: 'Main Hall, 5th Floor — Rooftop Terrace. Take elevator to Floor 5, turn right.',
    going: 47,
    capacity: 75,
    category: 'social',
    hot: true,
    eventType: 'open',         // 'open' = anyone can RSVP instantly
    // Real photo — this is what a user uploading a cover photo would produce
    image: 'https://images.unsplash.com/photo-1529543544282-ea669407fca3?w=600&h=400&fit=crop&auto=format',
    gradient: null,            // null because we have an image
    description: 'Join us for a magical evening as the sun sets over campus. Featuring live acoustic music, light bites, and the best views around. Free drinks for the first 30 minutes!',
  },
  {
    id: 101,
    title: 'HackUConn 2026',
    organizer: 'CS Club',
    organizerInitials: 'CC',
    date: 'Sat, Jun 28',
    time: '9:00 AM',
    location: 'Engineering Building',
    locationDetail: 'Engineering Building II, Main Atrium — entrance on Gilbert Rd.',
    going: 134,
    capacity: 150,
    category: 'academic',
    hot: true,
    eventType: 'open',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&h=400&fit=crop&auto=format',
    gradient: null,
    description: '24-hour hackathon open to all skill levels. Build something cool, win prizes, and eat free food all night. Teams of 2–4.',
  },
  {
    id: 102,
    title: 'Midnight Movie Marathon',
    organizer: 'Film Society',
    organizerInitials: 'FS',
    date: 'Fri, Jun 27',
    time: '11:00 PM',
    location: 'Student Union Theater',
    locationDetail: 'Student Union, Level B1 — Theater Room 008.',
    going: 38,
    capacity: null,
    category: 'arts',
    hot: false,
    eventType: 'buddy',        // 'buddy' = organizer must accept your request
    image: null,               // no photo — uses gradient instead
    gradient: 'linear-gradient(145deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
    description: 'Three back-to-back cult classics starting at midnight. Blankets and snacks encouraged. Looking for one chill movie buddy.',
  },
  {
    id: 103,
    title: 'Ultimate Frisbee Pickup',
    organizer: 'Rec Sports Club',
    organizerInitials: 'RS',
    date: 'Sun, Jun 29',
    time: '3:00 PM',
    location: 'Fairfield Way',
    locationDetail: 'Fairfield Way, Center Lawn — meet at the large oak tree near the fountain.',
    going: 24,
    capacity: 30,
    category: 'sports',
    hot: false,
    eventType: 'open',
    image: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=600&h=400&fit=crop&auto=format',
    gradient: null,
    description: 'Casual pickup frisbee for all skill levels. We sort teams when we arrive. No experience needed!',
  },
  {
    id: 104,
    title: 'Jazz Under the Stars',
    organizer: 'Music Department',
    organizerInitials: 'MD',
    date: 'Tonight',
    time: '8:00 PM',
    location: 'Jorgensen Center',
    locationDetail: 'Jorgensen Center for the Performing Arts, East Garden Terrace.',
    going: 89,
    capacity: null,
    category: 'music',
    hot: true,
    eventType: 'buddy',
    image: null,
    gradient: 'linear-gradient(145deg, #4e54c8 0%, #6B57FF 50%, #8f94fb 100%)',
    description: 'Intimate jazz performance under the open sky. Looking for one buddy to share a blanket spot and enjoy an incredible evening together.',
  },
  {
    id: 105,
    title: 'Farmers Market Day',
    organizer: 'Sustainability Club',
    organizerInitials: 'SC',
    date: 'Sat, Jun 28',
    time: '10:00 AM',
    location: 'Horsebarn Hill',
    locationDetail: 'Horsebarn Hill — main parking area, follow the blue banners east.',
    going: 56,
    capacity: 200,
    category: 'outdoors',
    hot: false,
    eventType: 'open',
    image: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=600&h=400&fit=crop&auto=format',
    gradient: null,
    description: 'Local farmers and artisans on campus every Saturday. Fresh produce, homemade goods, and live acoustic music.',
  },
  {
    id: 106,
    title: 'Student Art Opening',
    organizer: 'Benton Museum',
    organizerInitials: 'BM',
    date: 'Thu, Jul 3',
    time: '6:00 PM',
    location: 'Benton Museum',
    locationDetail: 'William Benton Museum of Art, Main Gallery Hall.',
    going: 61,
    capacity: null,
    category: 'arts',
    hot: false,
    eventType: 'buddy',
    image: 'https://images.unsplash.com/photo-1578926288207-a90a5366759d?w=600&h=400&fit=crop&auto=format',
    gradient: null,
    description: 'Opening reception for the spring student exhibition. Looking for one art enthusiast to explore the galleries and meet the student artists together.',
  },


  { //New seed event
    id: 107,
    title: 'Career Fair',
    organizer: 'Career Services',
    organizerInitials: 'CS',
    date: 'Mon, Nov 16',
    time: '10:00 AM',
    location: 'Student Union Ballroom',
    locationDetail: 'Student Union, Level 2 — Ballroom.',
    going: 120,
    capacity: null,
    category: 'career',
    hot: true,
    eventType: 'open',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=600&h=400&fit=crop&auto=format',
    gradient: null,
    description: 'Meet potential employers and learn about career opportunities. Open to all students.',
  },
  {
    id: 108,
    title: 'Resume Workshop',
    organizer: 'Career Services',
    organizerInitials: 'CS',
    date: 'Wed, Sept 16',
    time: '2:00 PM',
    location: 'Werth Tower',
    locationDetail: 'Peter J. Werth Tower, Forum Room.',
    going: 45,
    capacity: null,
    category: 'career',
    hot: false,
    eventType: 'open',
    image: 'https://www.ed2go.com/common/images/1/17428.jpg',
    gradient: null,
    description: 'Learn how to craft a standout resume with guidance from Career Services. Open to all students.',
  }

  
]

// ── Trending Section Data ─────────────────────────────────────────────────────
// The featured card (big one on the left) and two smaller side cards.
// These are hardcoded separately because they have slightly different
// data shapes than regular events (they use real photos, have descriptions).

export const FEATURED_EVENT = {
  title: 'Spring Carnival & Block Party',
  organizer: 'Associated Students of UConn',
  date: 'Saturday, Jun 28',
  time: '12 PM – 8 PM',
  location: 'Gampel Pavilion Grounds, UConn',
  going: 312,
  description: 'The biggest celebration of the year — live music, food trucks, carnival rides, and fireworks. All students, faculty, and friends welcome.',
  category: 'Social',
  // Real photo — gives the featured card its dramatic look
  image: 'https://images.unsplash.com/photo-1561577862-49a301dda61b?w=900&h=600&fit=crop&auto=format',
}

export const TRENDING_SIDE = [
  {
    id: 't1',
    title: 'Women in Tech Panel',
    organizer: 'WiCS',
    date: 'Mon, Jun 30',
    time: '5 PM',
    going: 78,
    category: 'Academic',
    live: false,
    image: 'https://images.unsplash.com/photo-1695866648612-5beb05a42ee5?w=500&h=320&fit=crop&auto=format',
  },
  {
    id: 't2',
    title: 'Late Night Basketball',
    organizer: 'Club Sports',
    date: 'Tonight',
    time: '10 PM',
    going: 18,
    category: 'Sports',
    live: true,   // shows a red LIVE badge
    image: 'https://images.unsplash.com/photo-1590227632180-80a3bf110871?w=500&h=320&fit=crop&auto=format',
  },
]

// ── Browse by Interest Data ───────────────────────────────────────────────────
// The category tiles shown in the Browse by Interest section.
// Each has a name, icon (emoji for now), event count, and accent colors.
// iconBg and iconColor control the colored circle behind each icon.

export const BROWSE_CATEGORIES = [
  { id: 'social',   label: 'Social',       icon: '❤️',  count: 34, iconBg: '#FFE4E4', iconColor: '#FF6B6B' },
  { id: 'sports',   label: 'Sports',       icon: '🏆',  count: 28, iconBg: '#E4FFE4', iconColor: '#0BAB64' },
  { id: 'academic', label: 'Academic',     icon: '📖',  count: 19, iconBg: '#E4E8FF', iconColor: '#4158D0' },
  { id: 'arts',     label: 'Arts',         icon: '🎨',  count: 22, iconBg: '#FFE4FF', iconColor: '#C850C0' },
  { id: 'music',    label: 'Music',        icon: '🎵',  count: 15, iconBg: '#F0E4FF', iconColor: '#6B57FF' },
  { id: 'outdoors', label: 'Outdoors',     icon: '🌿',  count: 11, iconBg: '#E4FFF4', iconColor: '#0BAB64' },
  { id: 'gaming',   label: 'Gaming',       icon: '🎮',  count: 9,  iconBg: '#EEE4FF', iconColor: '#9B59B6' },
  { id: 'food',     label: 'Food & Drink', icon: '🍴',  count: 17, iconBg: '#FFF4E4', iconColor: '#f7971e' },
  { id: 'career',  label: 'Career',      icon: '💼',  count: 12, iconBg: '#E4F0FF', iconColor: '#4158D0' },
]


