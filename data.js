/**
 * Rayalaseema PG - DATA FILE
 * 
 * This file contains all content data for the website.
 * Update amenities, reviews, and other content here.
 * 
 * HOW TO UPDATE:
 * 1. Amenities: Add/remove items in amenitiesList
 * 2. Reviews: Add/edit customer reviews
 * 3. Keep the same structure when adding new items
 */

const DATA = {
  // Amenities List (ADD/REMOVE AMENITIES HERE)
  amenitiesList: [
    { emoji: '🛜', name: 'WiFi' },
    { emoji: '🗄', name: 'Refrigerator' },
    { emoji: '⚡', name: 'Power Backup' },
    { emoji: '🪟', name: 'Ventilation' },
    { emoji: '🗄️', name: 'Almirah' },
    { emoji: '🛌', name: 'Bed' },
    { emoji: '📹', name: 'CCTV' },
    { emoji: '🧹', name: 'House Keeping' },
    { emoji: '👨‍✈️', name: 'Security' },
    { emoji: '🛗', name: 'Lift' },
    { emoji: '💧', name: 'Drinking Water' },
    { emoji: '🎮', name: 'Gaming Zone' },
    { emoji: '🛎️', name: 'Reception' },
    { emoji: '🚿', name: 'Bathroom' },
    { emoji: '🧺', name: 'Laundry' },
  ],
  
  // Customer Reviews (ADD/EDIT REVIEWS HERE)
  reviews: [
    {
      name: 'Mani Teja',
      initials: 'MT',
      stars: 5,
      description: 'Best ever PG service experience in Pune.Expecially for south indian food although Daily night with chapati. Place & food like home.'
    },
    {
      name: 'Sarthak Bharti',
      initials: 'SB',
      stars: 5,
      description: 'Nice pg as compared to others. Anna is very nice person.'
    },
    {
      name: 'Haritha',
      initials: 'H',
      stars: 5,
      description: 'Best pg in Hinjewadi. More space and well cleaning. Especially food is good'
    },
    {
      name: 'Gopinath Reddy',
      initials: 'GR',
      stars: 5,
      description: 'Best quality and tasty food. Good service and facilities are provided. Friendly and kind owner. Must join PG.'
    },
    {
      name: 'Manish Agarwal',
      initials: 'MA',
      stars: 5,
      description: 'Best pg in Pune'
    },
    {
      name: 'Suresh Boyapati',
      initials: 'SB',
      stars: 5,
      description: 'Food is very good compared to any other pg\'s in hinjewadi phase1.rooms also clean and neat'
    },
    {
      name: 'Vivek Vunnam',
      initials: 'VV',
      stars: 5,
      description: 'Food, maintenance and service is good. Owner is pretty friendly. Best pg to live 👌'
    }
  ],

  nearbyPlaces: [
    {
      icon: '🏏 ⚽ 🏓',
      title: 'Turf',
      text: 'Where weekend warriors become legends.',
      locations: [
        'Sportz Square Arena - Cricket and Football',
        'Amrit Sports Village - Pickelball',
        'Area51 Sports Arena - Badminton'
      ]
    },
    {
      icon: '☕ 🥯 🍪',
      title: 'Cafes and Resturants',
      text: 'Fuel for your stomach, soul, and Instagram.',
      locations: [
        'La Spica',
        'I Amsterdam - All Day Bar & Grill',
        'Mezza 9 Family Fine Dine Restaurant & Banquets'
      ]
    },
    {
      icon: '🏋🏽 💪🏼 🧘🏻‍♀️',
      title: 'Gym and Fitness center',
      text: 'Because those samosas aren’t going to burn themselves.',
      locations: [
        'FITYARD - Fitness & Nutrition | Calisthenics',
        'Planet Health Centre',
        'KFC Gym'
      ]
    },
    {
      icon: '🎡 🔫 🎠',
      title: 'Fun activities',
      text: 'Zero boredom. Maximum chaos. 100% fun.',
      locations: [
        'Butterfly Trampoline Park - Hinjawadi',
        'FlyTrigger Battle Arena - Paintball',
        'Goosebumps arena - Amusement Park',
        'Pool and Snooker'
      ]
    },
    {
      icon: '🏞️ 🌄 🏕️',
      title: 'Weekend Plans',
      text: 'Short adventures trips for the weekend.',
      locations: [
        'Vetal Tekdi',
        'Quadron hills',
        'Marunji Hills'
      ]
    },
    {
      icon: '📍 👩🏻‍💻 🤖',
      title: 'Infotech Park, Hinjawadi',
      text: 'Where code, coffee, and chaos meet.',
      locations: [
        'Hinjawadi, Pune, Pimpri-Chinchwad, Maharashtra 411057'
      ]
    }
  ]

};

// // Generate star ratings
// function generateStwars(count) {
//   return '⭐'.repeat(count);
// }

// Make DATA available globally
if (typeof window !== 'undefined') {
  window.DATA = DATA;
  window.generateStars = generateStars;
}