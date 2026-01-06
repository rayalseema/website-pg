/**
 * Rayalaseema PG - CONFIGURATION FILE
 * 
 * This file contains all editable settings for the website.
 * Update prices, contact info, and other settings here.
 * 
 * HOW TO UPDATE:
 * 1. Prices: Edit the 'price' values in roomPrices
 * 2. Contact: Edit phoneNumber, email, address
 * 3. Gallery Images: Add image paths in galleryImages
 */

const CONFIG = {
  // Site Information
  siteName: 'Rayalaseema PG',
  tagline: 'Premium Accommodation in Pune',
  location: 'Rayalaseema PG, Pune, Maharashtra',
  
  // Contact Information (EASY TO UPDATE)
  contact: {
    phoneNumber: '+917760160710',
    phoneDisplay: '+917760160710',
    email: 'rayalseemapg@gmail.com',
    address: 'Rayalaseema PG, Pune, Maharashtra',
    whatsappNumber: '919850420687' // Without + sign for WhatsApp API
  },
  
  // Room Prices (UPDATE PRICES HERE)
  roomPrices: {
    flat: [
      { label: 'Flat Option 1', price: '₹6,000', badge: null },
      { label: 'Flat Option 2', price: '₹7,500', badge: null },
      { label: 'Flat Option 3', price: '₹8,000', badge: 'Recommended' }
    ],
    sharing: [
      { label: 'Double Sharing', price: '₹8,500', badge: 'Trending' },
      { label: 'Triple Sharing', price: '₹7,000', badge: null }
    ]
  },
  
  // Room System Details
  roomSystems: {
    flat: {
      name: 'Flat System',
      icon: '🏢',
      description: 'Individual apartments with full amenities'
    },
    sharing: {
      name: 'Room Sharing System',
      icon: '🛏️',
      description: 'Affordable sharing options'
    }
  },
  
  // Gallery Images (ADD YOUR IMAGE PATHS HERE)
  galleryImages: [
    { label: 'Building Side View', image: 'img/building/Building-Right-Side.png', tag: 'building' },
    { label: 'Building Front View', image: 'img/building/Building-Front-View.png', tag: 'building' },
    { label: 'Building Side View', image: 'img/building/Building-Left-Side.png', tag: 'building' },
    { label: 'Building Back Angle', image: 'img/building/Building-Back-Side.png', tag: 'building' },
    { label: 'Double Room', image: 'img/Room/DoubleSharing-1.png', tag: 'Double Room' },
    { label: 'Double Room', image: 'img/Room/DoubleSharing-2.png', tag: 'Double Room' },
    { label: 'Double Room', image: 'img/Room/DoubleSharing-3.jpeg', tag: 'Double Room' },
    { label: 'Double Room', image: 'img/Room/DoubleSharing-4.jpeg', tag: 'Double Room' },
    { label: 'Double Room', image: 'img/Room/DoubleSharing-5.jpeg', tag: 'Double Room' },
    { label: 'Triple Room', image: 'img/Room/ThreeSharing-1.jpeg', tag: 'Triple Room' },
    { label: 'Type Room', image: 'img/Room/ThreeSharing-2.jpeg', tag: 'Type 3' },
    // { label: 'Tour', image: 'img/video/vid-1.mp4', tag: 'Others' },
    // { label: 'Double Room', image: 'img/Room/DoubleSharing-1.png', tag: 'Double Room' },
    // { label: 'Double Room', image: 'img/Room/DoubleSharing-2.png', tag: 'Double Room' },
    //       { label: 'Double Room', image: 'img/Room/DoubleSharing-1.png', tag: 'Double Room' },
    // { label: 'Double Room', image: 'img/Room/DoubleSharing-2.png', tag: 'Double Room' },
    //       { label: 'Double Room', image: 'img/Room/DoubleSharing-1.png', tag: 'Double Room' },
    // { label: 'Double Room', image: 'img/Room/DoubleSharing-2.png', tag: 'Double Room' },
    // { label: 'Triple Sharing Room', image: '#50E3C2', tag: 'Triple Room' },
    { label: 'Room Type 1', image: 'img/Room/Single-1-Flat-Type-1.png', tag: 'Type 1' },
    { label: 'Room Type 2', image: 'img/Room/DoubleSharing-1-Flat-Type-2.png', tag: 'Type 2' },
    // { label: 'Room Type 3', image: '#4A90E2', tag: 'Type 3' },
    // { label: 'Room Amenities', image: '#B8E986', tag: 'Others' },
    { label: 'Locker', image: 'img/Room/Locker.png', tag: 'Others' },
    { label: 'Washroom', image: 'img/Room/Washroom.jpeg', tag: 'Others' },
    { label: 'Washroom', image: 'img/Room/Washroom-1.jpeg', tag: 'Others' },
    { label: 'Washroom', image: 'img/Room/Washroom-2.jpeg', tag: 'Others' }
  ],

  banners: [
    {
      image: 'img/banner/Banner-1.png',
      text: 'Find Your Second Home at Rayalaseema PG',
      bgColor: '#2c3e50'
    },
    {
      image: 'img/banner/Banner-2.png',
      text: 'Modern Rooms with Premium Amenities',
      bgColor: '#34495e'
    }
    // Add more banners as needed:
    // {
    //   image: 'img/banner/Banner-3.png',
    //   text: 'Affordable Living for Students & Professionals',
    //   bgColor: '#1a252f'
    // },
    // {
    //   image: 'img/banner/Banner-4.png',
    //   text: 'Your Comfort, Our Priority',
    //   bgColor: '#2f3e4e'
    // }
  ],

  // Google Maps Embed URL
  mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d937.8920845442476!2d73.7305579!3d18.5960351!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bb002a4b6891%3A0xe66afdb0805826ba!2sRayalaseema%20PG-1!5e1!3m2!1sen!2sin!4v1699999999999!5m2!1sen!2sin',
  
  // Social Media Links
  socialMedia: {
    facebook: 'https://facebook.com/Rayalaseemapg',
    instagram: 'https://instagram.com/Rayalaseemapg',
    twitter: 'https://twitter.com/Rayalaseemapg'
  }
};

if (typeof window !== 'undefined') {
  window.CONFIG = CONFIG;
}