// Kinds of entries, how many of each are in the atlas, and the fields each can be grouped by
const EDU_TYPES = {
  city: { n: "Great cities to visit", count: 600, min: 70, person: 0, f: ["Population", "Twin towns"] },
  heritage: { n: "World Heritage Sites", count: 876, min: 20, person: 0, f: ["Located in"] },
  street: { n: "Famous streets and squares", count: 120, min: 25, person: 0, f: ["Located in"] },
  themepark: { n: "Theme and amusement parks", count: 188, min: 8, person: 0, f: ["Operator", "Located in"] },
  garden: { n: "Famous gardens and city parks", count: 153, min: 15, person: 0, f: ["Located in"] },
  park: { n: "National parks", count: 794, min: 15, person: 0, f: ["Located in", "Area"] },
  waterfall: { n: "Waterfalls", count: 219, min: 12, person: 0, f: ["Located in", "Height"] },
  lake: { n: "Lakes", count: 210, min: 30, person: 0, f: ["Area"] },
  beach: { n: "Beaches", count: 363, min: 6, person: 0, f: ["Located in"] },
  island: { n: "Famous islands", count: 172, min: 60, person: 0, f: ["Area"] },
  ski: { n: "Ski resorts", count: 184, min: 8, person: 0, f: ["Located in"] }
};
