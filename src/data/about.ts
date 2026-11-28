// The /about page: life outside work. Edit here.
// Empty lists show a friendly "Coming soon" card, so fill sections in whenever you like.

export const aboutIntro = {
  heading: 'The rest of me.',
  text: "Work is one part of the story. Here's the rest: what I'm reading, the movies I can't stop talking about, the games I'm into, what's on repeat, the places I've been, and Lola.",
  facts: ['Denver, Colorado', 'First-gen college grad', "Lola's person", 'Gamer'],
};

// ---------- On the shelf ----------
type Book = { title: string; author: string; note?: string; progress?: number };
export const shelf = {
  subtitle: "What I'm reading, and what stuck",
  reading: null as Book | null,           // e.g. { title: '...', author: '...', progress: 45 }
  finished: [] as Book[],                  // note = the one idea you took away
  next: [] as Book[],                      // note = why it's next
  empty: "I'm putting my bookshelf together. Check back soon.",
};

// ---------- Movie reviews ----------
type Review = { title: string; year: string; rating: 1 | 2 | 3 | 4 | 5; take: string; watched: string };
export const movies = {
  subtitle: 'Short, honest, no spoilers',
  reviews: [] as Review[],                 // e.g. { title: '...', year: '2026', rating: 4, take: '...', watched: 'Nov 2026' }
  empty: 'My first reviews are on the way. No spoilers, promise.',
};

// ---------- Gaming ----------
type Game = { title: string; note: string };
export const gaming = {
  subtitle: 'Why 305 Report exists',
  now: { label: 'Now watching', title: 'GTA VI streams', note: 'Hours of other people playing GTA VI on Twitch, which is how 305 Report started.' } as { label: string; title: string; note: string },
  favorites: [] as Game[],                 // note = why it stuck with you
  next: [] as Game[],
  empty: 'My all-time favorites list is coming soon.',
};

// ---------- On repeat ----------
export const music = {
  subtitle: 'What I code, drive and work out to',
  tracks: [] as { title: string; artist: string }[],   // top 3 works best
  genres: [] as string[],
  concert: null as string | null,          // e.g. 'Artist · City · Year'
  playlist: null as string | null,         // a Spotify / Apple Music link
  empty: 'My current top three is coming soon.',
};

// ---------- Places I've been ----------
// Each stop is a pin on the globe. lat/lng are decimal degrees.
type Stop = { name: string; lat: number; lng: number; detail?: string };
type Trip = { place: string; country: string; usState?: string; when?: string; memory?: string; home?: boolean; stops: Stop[] };
export const places = {
  subtitle: 'Drag the globe to spin it',
  trips: [
    { place: 'Denver, Colorado', country: 'United States', usState: 'Colorado', when: 'Home base', home: true,
      stops: [{ name: 'Denver', lat: 39.7392, lng: -104.9903 }] },
    { place: 'High Point, North Carolina', country: 'United States', usState: 'North Carolina', when: 'Work trips',
      memory: 'Great BBQ, great tenderloin biscuits, and a lot of good memories with coworkers.',
      stops: [{ name: 'High Point', lat: 35.9557, lng: -80.0053 }] },
    { place: 'San Diego, California', country: 'United States', usState: 'California',
      memory: 'A great trip with a friend: the city, the zoo, Balboa Park, a ballgame and sea life.',
      stops: [{ name: 'San Diego', lat: 32.7157, lng: -117.1611 }] },
    { place: 'England', country: 'United Kingdom', when: 'Europe · June',
      stops: [
        { name: 'London', lat: 51.5072, lng: -0.1276, detail: "Westminster, Buckingham Palace, St. James's Park, the Guards Museum, Vauxhall, St. Paul's" },
        { name: 'Stonehenge', lat: 51.1789, lng: -1.8262 },
        { name: 'Bath', lat: 51.3811, lng: -2.359, detail: 'Bath Abbey' },
      ] },
    { place: 'France', country: 'France', when: 'Europe · June',
      stops: [{ name: 'Paris', lat: 48.8566, lng: 2.3522, detail: 'Eiffel Tower, the Louvre, Notre-Dame, Hôtel de Ville, Arc de Triomphe, Pont de l\'Alma' }] },
    { place: 'Belgium', country: 'Belgium', when: 'Europe · June',
      stops: [{ name: 'Brussels', lat: 50.8467, lng: 4.3525, detail: 'Grand-Place' }] },
    { place: 'Netherlands', country: 'Netherlands', when: 'Europe · June',
      stops: [
        { name: 'Amsterdam', lat: 52.3676, lng: 4.9041, detail: 'Prinsengracht' },
        { name: 'Volendam', lat: 52.4951, lng: 5.0707 },
        { name: 'Oosterbeek', lat: 51.9858, lng: 5.8398, detail: 'Airborne Museum Hartenstein' },
      ] },
    { place: 'Germany', country: 'Germany', when: 'Europe · June',
      stops: [
        { name: 'Heidelberg', lat: 49.3988, lng: 8.6724, detail: 'The castle and the Old Bridge' },
        { name: 'Heppenheim', lat: 49.6422, lng: 8.6388 },
      ] },
    { place: 'Switzerland', country: 'Switzerland', when: 'Europe · June',
      stops: [
        { name: 'Lucerne', lat: 47.0502, lng: 8.3093, detail: 'Lion Monument' },
        { name: 'Weggis', lat: 47.0325, lng: 8.4333 },
        { name: 'Alpnachstad', lat: 46.9555, lng: 8.2779 },
      ] },
    { place: 'Italy', country: 'Italy', when: 'Europe · June – July',
      stops: [
        { name: 'Vicenza', lat: 45.5455, lng: 11.5354 },
        { name: 'Florence', lat: 43.7696, lng: 11.2558, detail: 'Ponte Vecchio, Piazza della Repubblica' },
        { name: 'Assisi', lat: 43.0707, lng: 12.6196, detail: 'Basilica of San Francesco, Monte Subasio' },
        { name: 'Rome', lat: 41.9028, lng: 12.4964, detail: 'Colosseum, Roman Forum, Palatine, Trevi Fountain, Vittoriano, Largo di Torre Argentina, Trastevere' },
        { name: 'Pompeii', lat: 40.7462, lng: 14.4989 },
        { name: 'Castellammare di Stabia', lat: 40.7016, lng: 14.4866 },
        { name: 'Gragnano', lat: 40.6893, lng: 14.5194 },
        { name: 'Ancona', lat: 43.6158, lng: 13.5189, detail: 'Then across the Adriatic' },
      ] },
    { place: 'Vatican City', country: 'Vatican City', when: 'Europe · July',
      stops: [{ name: 'Vatican City', lat: 41.9029, lng: 12.4534, detail: "St. Peter's Square, the Vatican Museums, the Sistine Chapel" }] },
    { place: 'Greece', country: 'Greece', when: 'Europe · July',
      stops: [
        { name: 'Straits of Corfu', lat: 39.62, lng: 19.95 },
        { name: 'Meteora', lat: 39.7217, lng: 21.6306, detail: 'Kalambaka and Kastraki' },
        { name: 'Delphi', lat: 38.4824, lng: 22.501, detail: 'The archaeological site and museum, and Arachova' },
        { name: 'Athens', lat: 37.9838, lng: 23.7275, detail: 'The Acropolis, Glyfada, Piraeus' },
        { name: 'Mykonos', lat: 37.4467, lng: 25.3289 },
        { name: 'Samos', lat: 37.7548, lng: 26.9778, detail: 'Vathy, Pythagoreio, Heraion' },
        { name: 'Patmos', lat: 37.3236, lng: 26.5459, detail: 'Skala' },
      ] },
  ] as Trip[],
};

// ---------- Lola ----------
export const lola = {
  heading: 'Meet Lola, the one who runs the weekend.',
  text: "Lola is my goldendoodle, and she plans the weekends: if there's no river or creek, we're probably not going.",
  // Add photos under public/photos/ and set src, e.g. { src: 'photos/lola-1.jpg', alt: 'Lola at the river' }
  photos: [
    { src: null as string | null, alt: 'Lola', label: 'Lola' },
    { src: null as string | null, alt: 'Lola in the mountains', label: 'Mountain days' },
  ],
};
