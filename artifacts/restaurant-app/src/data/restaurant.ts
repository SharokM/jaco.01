// ============================================================
// RESTAURANT CONFIGURATION — Edit this file to update info
// ============================================================

export const RESTAURANT_CONFIG = {
  // Basic info
  name: "Ember & Oak",
  tagline: "Farm to table, fire to plate",
  description:
    "A modern bistro celebrating local ingredients and open-flame cooking in the heart of the city.",

  // Contact
  phone: "+1 (555) 012-3456",
  email: "hello@emberandoak.com",
  website: "www.emberandoak.com",

  // Address — also used to center the map
  address: {
    street: "142 Harvest Lane",
    city: "San Francisco",
    state: "CA",
    zip: "94103",
    full: "142 Harvest Lane, San Francisco, CA 94103",
  },

  // Map coordinates (latitude, longitude)
  // Change these to point to your real location
  coordinates: {
    lat: 37.7749,
    lng: -122.4194,
  },

  // Hours
  hours: [
    { day: "Monday – Thursday", time: "11:30 am – 10:00 pm" },
    { day: "Friday – Saturday", time: "11:30 am – 11:00 pm" },
    { day: "Sunday", time: "10:00 am – 9:00 pm" },
  ],

  // Social links
  social: {
    instagram: "https://instagram.com/emberandoak",
    facebook: "https://facebook.com/emberandoak",
  },
};
