//Shows the challenge data consisting of the following:
// a title, description, points needed, and requirements needed to fulfilled

export const chalData = [
  {
    id: 'all-rounder',
    title: 'All Rounder',
    points: 500,
    description: 'Attend 3 Sports, 1 Arts, 1 Academic event this month',
    requirements: [
      { name: 'Sports', required: 3, current: 3 },
      { name: 'Arts', required: 1, current: 1 },
      { name: 'Academic', required: 1, current: 1 },
    ],
  },
  {
    id: 'wellness-warrior',
    title: 'Wellness Warrior',
    points: 200,
    description: 'Attend 2 Wellness events this month',
    requirements: [
      { name: 'Wellness', required: 2, current: 0 },
    ],
  },
  {
    id: 'eco-hero',
    title: 'Eco Hero',
    points: 250,
    description: 'Participate in 2 Environmental events this month',
    requirements: [
      { name: 'Environmental', required: 2, current: 0 },
    ],
  },
  {
    id: 'music-master',
    title: 'Music Master',
    points: 200,
    description: 'Attend 3 music workshops this month',
    requirements: [
      { name: 'Music', required: 3, current: 0 },
    ],
  },

  



    
  



  



]   
