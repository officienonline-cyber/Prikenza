/* Everything you may want to change is in this file: phone number, prices, designs. */
window.PRIKENZA = {
  whatsapp: "916352899715",   // orders go to this WhatsApp number: country code, then the number, digits only

  // Which plan holds what. Prices agreed 17 Dec 2026.
  plans: [
    { id: "Basic", price: 499, line: "Your invitation, ready to share.",
      pics: ["en"], show: "One invitation in English",
      has: ["Any one of the eight designs", "Your names, families, functions and venue", "Map buttons for your guests", "One language", "One link for everyone"] },
    { id: "Standard", price: 999, line: "For families who read in more than one language.",
      pics: ["gu", "en"], show: "The same invitation in Gujarati and in English",
      has: ["Everything in Basic", "Every language the design has", "Your own photos, in designs that show photos", "Replies on WhatsApp, in designs that have them"] },
    { id: "Premium", price: 1999, line: "Every guest sees their own name.",
      pics: ["guest-3", "guest-2", "guest-1"], show: "Three copies of one invitation, for The Shahs, Meera Aunty and Patel Family",
      has: ["Everything in Standard", "The guest’s name on the opening screen", "A separate link for each guest or family"] }
  ],

  // Needed for every design.
  base: [
    ["The couple", "Both names, spelled the way you want them shown"],
    ["The families", "Parents’ names on both sides, and grandparents if you like"],
    ["Each function", "Name, day, time, place and what to wear"],
    ["The venue", "Full address and its Google Maps link"],
    ["Languages", "Which ones you want, and names written in each script"]
  ],

  // bar = strip behind the phone clock, bg = page colour, ink = text, btn / btnInk = button. All taken from the invitation itself.
  designs: [
    { id: "bandhani", bar: "#EFEFE4", name: "Bandhani", font: "'Bricolage Grotesque'", weight: 800, size: 1, bg: "#C93F12", ink: "#FFFFFF", btn: "#35182F", btnInk: "#FFFFFF",
      open: "Pull the thread and the knots open into your names.",
      about: "A 3D silk cloth hangs on a line. It is dyed again for every function, then shows your photos and folds into a gift.",
      langs: ["Gujarati", "Hindi", "English"], functions: 3, photos: true, reply: true, calendar: true, contact: false,
      needs: [["Photos", "Five pictures of you both, with a short caption for each. Three are also printed on the last cloth"], ["WhatsApp number", "The number that should receive replies"]] },
    { id: "viewer", bar: "#A1CAB4", name: "Picture Viewer", font: "'Rasa'", weight: 700, size: .92, bg: "#A5D3BF", ink: "#12382B", btn: "#B3154F", btnInk: "#FFFFFF",
      open: "Press the lever and look inside.",
      about: "A pink toy viewer in 3D. The disc clicks round to your photos, families, functions and venue.",
      langs: ["Gujarati", "English"], functions: 3, photos: true, reply: true, calendar: true, contact: false,
      needs: [["Photos", "Four pictures from before the wedding, with captions, and one of you both"], ["Children’s note", "A line from the little ones, with their names"], ["Reply date", "The last day to reply, and the WhatsApp number for replies"]] },
    { id: "rajwada", bar: "#65503D", name: "Rajwada", font: "'Bodoni Moda'", weight: 700, opsz: 20, size: .96, bg: "#1C2A55", ink: "#FFF3DD", btn: "#E0A526", btnInk: "#1B1208",
      open: "Push the peacock doors and walk into the haveli.",
      about: "Scrolling walks your guests through a courtyard that changes for mehendi, haldi, the pheras and brunch.",
      langs: ["Hindi", "English"], functions: 4, photos: true, reply: true, calendar: true, contact: false,
      needs: [["Photos", "Six pictures with a short caption for each"], ["Travel", "Airport, trains, rooms, and whom to call"], ["WhatsApp number", "The number that should receive replies"]] },
    { id: "storybook", bar: "#A18A65", name: "Storybook", font: "'Fraunces'", weight: 600, size: .98, bg: "#B9976B", ink: "#1E1509", btn: "#1D3A5F", btnInk: "#FFFFFF",
      open: "Turn the cover and a paper palace stands up.",
      about: "A pop-up book. Every function gets its own page with the time, map and dress colours.",
      langs: ["Gujarati", "Hindi", "English"], functions: 5, photos: true, reply: false, calendar: false, contact: true,
      needs: [["Photo", "One picture of you both for the last page"], ["Dress colours", "The colours you would like at each function"], ["Family contacts", "Who guests can call or message"]] },
    { id: "mushak", bar: "#06090C", name: "Mushak", font: "'Eczar'", weight: 700, size: 1.08, bg: "#B3202C", ink: "#FFF4E2", btn: "#F3E6C8", btnInk: "#3A0A10",
      open: "Ring the temple bell. Mushak brings the scroll.",
      about: "The temple doors open on a lamp-lit Ganesh. Then a long painted scroll shows a picture for every function.",
      langs: ["Gujarati", "Hindi", "English"], functions: 7, photos: false, reply: false, calendar: false, contact: true,
      needs: [["Family contacts", "Who guests can call or message"]] },
    { id: "poster", bar: "#D5DAD4", name: "Movie Poster", font: "'Instrument Serif'", weight: 400, size: 1.06, bg: "#C9D6DE", ink: "#17191C", btn: "#A5231F", btnInk: "#FFFFFF",
      open: "Tear the ticket. Your wedding is the film.",
      about: "Functions become show timings, your love story is the synopsis, and the family rolls in the credits.",
      langs: ["Gujarati", "Hindi", "English"], functions: 5, photos: false, reply: false, calendar: false, contact: false,
      needs: [["Film title", "A name for your story, or let us suggest one"], ["Synopsis", "How you met, in four or five lines"], ["Cast", "Family and friends for the credits, with a funny line each"]] },
    { id: "garden", bar: "#E0C8C6", name: "Curtain Garden", font: "'Pinyon Script'", weight: 400, size: 1.06, bg: "#D9CBEA", ink: "#372A57", btn: "#4C3A80", btnInk: "#FFFFFF",
      open: "Pull the tassel and the curtains part.",
      about: "A watercolour garden walk with a fountain. Each function waits in a different flower bed.",
      langs: ["Gujarati", "Hindi", "English"], functions: 4, photos: false, reply: false, calendar: false, contact: true,
      needs: [["Family contacts", "Two people guests can call or message"]] },
    { id: "maison", bar: "#DBD0B8", name: "Maison", font: "'Newsreader'", weight: 300, size: 1.12, bg: "#2B1D26", ink: "#F0E4D0", btn: "#DCC7A3", btnInk: "#241720",
      open: "Tap the stone to enter.",
      about: "Your initials cut in travertine, then heavy paper cards that slide over each other. Made for a weekend by the sea.",
      langs: ["Hindi", "English"], functions: 4, photos: true, reply: false, calendar: false, contact: true,
      needs: [["Photos", "Six pictures from before the wedding, and one of the venue"], ["Elders’ names", "Grandparents and mosal, for the blessings card"], ["Travel", "How to get there and whom to call"]] }
  ]
};
