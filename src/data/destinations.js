export const destinationCategories = [
  { id: "all", label: "All Destinations", icon: "Compass" },
  { id: "Mountains & Valleys", label: "Mountains & Valleys", icon: "Mountain" },
  { id: "Beaches & Islands", label: "Beaches & Islands", icon: "Palmtree" },
  { id: "Heritage & Culture", label: "Heritage & Culture", icon: "Landmark" },
  { id: "Wildlife & Nature", label: "Wildlife & Nature", icon: "Trees" },
  { id: "Spiritual Journeys", label: "Spiritual Journeys", icon: "Sparkles" },
];

export const regions = [
  { id: "all", label: "Entire India", count: 24 },
  { id: "north", label: "North India", color: "#3B82F6", badge: "Himalayas & Heritage" },
  { id: "west", label: "West India", color: "#F59E0B", badge: "Royal Forts & Deserts" },
  { id: "central", label: "Central India", color: "#EF4444", badge: "Heartland & Wildlife" },
  { id: "east", label: "East India", color: "#10B981", badge: "Spiritual & Coastal" },
  { id: "northeast", label: "Northeast India", color: "#8B5CF6", badge: "Pristine Hills & Tea" },
  { id: "south", label: "South India", color: "#06B6D4", badge: "Backwaters & Temples" },
  { id: "islands", label: "Islands", color: "#EC4899", badge: "Tropical Turquoise" },
  { id: "international", label: "Beyond India", color: "#D4A373", badge: "Global Offsites" },
];

export const destinations = [
  // NORTH INDIA
  {
    id: "kashmir",
    name: "Kashmir",
    subtitle: "Srinagar, Gulmarg & Pahalgam",
    state: "Jammu & Kashmir",
    region: "north",
    regionLabel: "North India",
    category: "Mountains & Valleys",
    mapCoords: { x: 32, y: 14 },
    featured: true,
    tagline: "Paradise on Earth for high-impact executive retreats",
    images: [
      "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Nestled amidst snow-clad Pir Panjal ranges, Kashmir offers serene Dal Lake luxury houseboats, private Shikara team networking, and alpine pine glades in Gulmarg perfect for leadership renewal.",
    corporateVibe: "Executive Leadership & Mindful Strategy",
    idealTeamSize: "15 – 80 People",
    bestSeason: "April to October (Spring/Summer) or Dec to Feb (Snow)",
    nearestAirport: "Sheikh ul-Alam International Airport, Srinagar (SXR)",
    teamHighlights: [
      "Private chartered Shikara flotilla networking on Dal Lake at dusk",
      "Gondola ride to Apharwat Peak for breathtaking team photos at 13,780 ft",
      "Exclusive Kashmiri Wazwan banquet & Sufi musical evening in Mughal Gardens"
    ],
    sampleItinerary: [
      { day: "Day 1", title: "Arrival & Dal Lake Experience", detail: "Airport pickup in private luxury tempo travellers, check-in to deluxe houseboats, sunset Shikara session, welcome dinner." },
      { day: "Day 2", title: "Gulmarg Alpine Expedition", detail: "Drive through pine valleys, Gondola Phase 1 & 2 summit, team strategy breakout session with snow peaks view." },
      { day: "Day 3", title: "Pahalgam Valley & Gala Dinner", detail: "Betaab valley walk, team riverside picnic, return for grand Wazwan corporate dinner with local acoustic musicians." }
    ]
  },
  {
    id: "ladakh",
    name: "Ladakh / Leh",
    subtitle: "Pangong Tso & Nubra Valley",
    state: "Ladakh",
    region: "north",
    regionLabel: "North India",
    category: "Mountains & Valleys",
    mapCoords: { x: 42, y: 11 },
    featured: true,
    tagline: "The rugged roof of the world for bonding and resilience",
    images: [
      "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Towering passes, moonscapes, and high-altitude azure lakes create an unforgettable backdrop for team adventure, endurance, and authentic camaraderie.",
    corporateVibe: "High-Altitude Team Adventure & Milestone Offsite",
    idealTeamSize: "15 – 60 People",
    bestSeason: "May to September",
    nearestAirport: "Kushok Bakula Rimpochee Airport, Leh (IXL)",
    teamHighlights: [
      "Glamping under million-star night sky at Pangong Tso luxury dome camps",
      "Double-humped camel safari across Hunder white sand dunes in Nubra",
      "Morning meditation and monk chanting session at Thiksey Monastery"
    ],
    sampleItinerary: [
      { day: "Day 1", title: "Acclimatization & Leh Palace", detail: "Warm welcome, hydration rest, evening leisurely stroll in Leh bazaar and Shanti Stupa sunset." },
      { day: "Day 2", title: "Khardung La to Nubra Valley", detail: "Cross world's highest motorable pass, descend to Nubra, ATV sand dune rides, bonfire conference." },
      { day: "Day 3", title: "Pangong Lake Grandeur", detail: "Drive along Shyok river, arrive at turquoise Pangong, outdoor sunset campfire strategy debrief." }
    ]
  },
  {
    id: "shimla-manali",
    name: "Shimla / Manali",
    subtitle: "Solang Valley & Cedar Trails",
    state: "Himachal Pradesh",
    region: "north",
    regionLabel: "North India",
    category: "Mountains & Valleys",
    mapCoords: { x: 38, y: 22 },
    featured: false,
    tagline: "Colonial charm meets adrenaline-fueled mountain offsites",
    images: [
      "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1579619564365-0355a6d5fa57?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Lush cedar forests, crisp mountain air, luxury cliffside resorts with conference halls, and adrenaline activities in Solang Valley make Himachal ideal for mid-sized corporate offsites.",
    corporateVibe: "Team Building & Annual Kickoffs",
    idealTeamSize: "20 – 150 People",
    bestSeason: "March to June (Pleasant) & Oct to Feb (Snow)",
    nearestAirport: "Chandigarh International (IXC) / Bhuntar Airport",
    teamHighlights: [
      "Ziplining, paragliding and team obstacle course in Solang Valley",
      "Private heritage banquet at British-era Oberoi Cecil / Wildflower Hall",
      "Apple orchard walk & cider tasting sessions in Kotgarh"
    ],
    sampleItinerary: [
      { day: "Day 1", title: "Chandigarh to Hills Transition", detail: "Scenic luxury coach transfer, resort check-in, sunset drinks on the mountain deck." },
      { day: "Day 2", title: "Team Challenges & Atal Tunnel", detail: "Crossing through Atal Tunnel to Lahaul, outdoor team-building games, BBQ dinner." },
      { day: "Day 3", title: "Colonial Walk & Departure", detail: "Morning leadership workshop, heritage stroll, departure transfer." }
    ]
  },
  {
    id: "rishikesh",
    name: "Rishikesh",
    subtitle: "Yoga Capital & Ganga Whitewater",
    state: "Uttarakhand",
    region: "north",
    regionLabel: "North India",
    category: "Spiritual Journeys",
    mapCoords: { x: 44, y: 25 },
    featured: true,
    tagline: "Wellness retreat meets high-energy river rafting",
    images: [
      "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "The premier destination for modern corporate wellness. Combine sunrise riverside yoga, intense team river rafting on the Ganga, and soulful Aarti ceremonies.",
    corporateVibe: "Wellness, Mindfulness & Team Bonding",
    idealTeamSize: "15 – 100 People",
    bestSeason: "September to April",
    nearestAirport: "Dehradun Jolly Grant Airport (DED) - 35 mins",
    teamHighlights: [
      "16km Shivpuri whitewater rafting expedition with certified instructors",
      "Guided mindfulness & breathwork session with Himalayan yoga master",
      "Riverside bonfire gala with acoustic folk music and lantern release"
    ],
    sampleItinerary: [
      { day: "Day 1", title: "Riverside Resort Welcome", detail: "Arrival at 5-star eco-luxury resort, Ganga Aarti private boat view, wellness orientation." },
      { day: "Day 2", title: "Whitewater Team Expedition", detail: "Morning team rafting, cliff jumping, cliffside cafe lunch, afternoon strategy breakout." },
      { day: "Day 3", title: "Sound Healing & Wrap-up", detail: "Singing bowl sound therapy session, executive recap brunch, return transfers." }
    ]
  },
  {
    id: "amritsar",
    name: "Amritsar",
    subtitle: "Golden Temple & Wagah Grandeur",
    state: "Punjab",
    region: "north",
    regionLabel: "North India",
    category: "Heritage & Culture",
    mapCoords: { x: 30, y: 22 },
    featured: false,
    tagline: "Soulful heritage, supreme hospitality and patriotic fervor",
    images: [
      "https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1588096344356-9b5810058e5a?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "An inspiring cultural immersion for corporate groups. Witness the glowing Golden Temple, engage in the community spirit of langar, and feel the energy of Wagah Border.",
    corporateVibe: "Cultural Pride & Community Spirit",
    idealTeamSize: "20 – 120 People",
    bestSeason: "October to March",
    nearestAirport: "Sri Guru Ram Dass Jee International Airport (ATQ)",
    teamHighlights: [
      "VIP access to evening Palki Sahib ceremony at Sri Harmandir Sahib",
      "Reserved corporate seating at the iconic Wagah Border retreat ceremony",
      "Authentic Punjabi farm tour with tractor rides and tandoor feast"
    ],
    sampleItinerary: [
      { day: "Day 1", title: "Heritage Heritage Arrival", detail: "Welcome lassi, Golden Temple visit at dusk, night illumination walk." },
      { day: "Day 2", title: "Wagah Border & Cultural Evening", detail: "Jallianwala Bagh walkthrough, Wagah ceremony, gala Punjabi dinner with Bhangra troupe." },
      { day: "Day 3", title: "Culinary Trail & Departure", detail: "Old city street food trail, team lunch, departure transfer." }
    ]
  },

  // WEST INDIA
  {
    id: "rajasthan-circuit",
    name: "Rajasthan Royal Circuit",
    subtitle: "Jaipur, Udaipur, Jodhpur & Jaisalmer",
    state: "Rajasthan",
    region: "west",
    regionLabel: "West India",
    category: "Heritage & Culture",
    mapCoords: { x: 28, y: 38 },
    featured: true,
    tagline: "Regal palaces, grand galas and royal desert celebrations",
    images: [
      "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1596701062351-8c2c14d1fdd0?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Host your company's most prestigious events in restored palaces and royal desert camps. From Udaipur's tranquil lakes to Jaipur's regal courtyards and Jaisalmer's golden dunes.",
    corporateVibe: "Luxury Galas, Annual Conventions & Incentive Travel",
    idealTeamSize: "25 – 350 People",
    bestSeason: "October to March",
    nearestAirport: "Jaipur (JAI) / Udaipur (UDR) / Jodhpur (JDH)",
    teamHighlights: [
      "Royal turban-tying & vintage car escort for leadership team",
      "Exclusive desert dune sundowner with fire dancers and Rajasthani folk musicians in Jaisalmer",
      "Lake Pichola private chartered royal boat cruise in Udaipur"
    ],
    sampleItinerary: [
      { day: "Day 1", title: "Royal Palace Welcome", detail: "Aarti and dhol welcome, fort tour, sunset terrace cocktails overlooking City Palace." },
      { day: "Day 2", title: "Corporate Conference & Team Hunt", detail: "Morning conference in royal banquet hall, heritage treasure hunt across bazaar, evening awards gala." },
      { day: "Day 3", title: "Lake Safari & Farewell", detail: "Breakfast by the lake, team reflections workshop, airport transfers." }
    ]
  },
  {
    id: "rann-of-kutch",
    name: "Rann of Kutch",
    subtitle: "White Desert & Tent City",
    state: "Gujarat",
    region: "west",
    regionLabel: "West India",
    category: "Heritage & Culture",
    mapCoords: { x: 18, y: 45 },
    featured: true,
    tagline: "Endless salt horizons and vibrant festive nights",
    images: [
      "https://images.unsplash.com/photo-1609137144827-c8163f456e30?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "The endless white salt desert provides an otherworldly canvas for large-scale company gatherings, tent city stays, and colorful Kutchi handicrafts.",
    corporateVibe: "Festival Offsite & Company Milestone Trip",
    idealTeamSize: "30 – 300 People",
    bestSeason: "November to February (Rann Utsav)",
    nearestAirport: "Bhuj Airport (BHJ) - 1.5 hrs",
    teamHighlights: [
      "Full moon night walk across shimmering salt flat plains",
      "Curated corporate hospitality at the premium White Desert Tent City",
      "Artisan village workshops in Rogan art and Kutchi embroidery"
    ],
    sampleItinerary: [
      { day: "Day 1", title: "Bhuj to White Desert Tent City", detail: "Traditional welcome at Tent City, afternoon relaxation, sunset on the salt flats." },
      { day: "Day 2", title: "Kala Dungar & Folk Extravaganza", detail: "Panoramic view from Black Hill, cultural team activities, live Kutchi music under stars." },
      { day: "Day 3", title: "Crafts Village & Departure", detail: "Morning sunrise photo session, artisan village visits, Bhuj drop-off." }
    ]
  },
  {
    id: "mumbai-coastal",
    name: "Mumbai & Alibaug",
    subtitle: "Financial Capital to Island Luxury",
    state: "Maharashtra",
    region: "west",
    regionLabel: "West India",
    category: "Beaches & Islands",
    mapCoords: { x: 26, y: 62 },
    featured: false,
    tagline: "Speedboat across the harbor to luxury private villa offsites",
    images: [
      "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Just a 20-minute speedboat ride from Gateway of India, Alibaug and coastal Maharashtra offer pristine private estates, beach shacks, and relaxed corporate workshops.",
    corporateVibe: "Quick Weekend Leadership & Tech Retreat",
    idealTeamSize: "15 – 70 People",
    bestSeason: "October to May",
    nearestAirport: "Chhatrapati Shivaji Maharaj International (BOM)",
    teamHighlights: [
      "Private catamaran sailing from Gateway of India to Mandwa jetty",
      "Exclusive buyout of luxury pool villas with chef-curated coastal dining",
      "Beach olympics and sundowner DJ networking on private shores"
    ],
    sampleItinerary: [
      { day: "Day 1", title: "Sail to Alibaug", detail: "Board catamarans at Gateway, arrive at villa estate, poolside strategy kickoff." },
      { day: "Day 2", title: "Team Games & Coastal BBQ", detail: "Beach volleyball tournament, leadership hackathon, seafood BBQ." },
      { day: "Day 3", title: "Morning Yoga & Harbor Sail", detail: "Sunrise pranayama, leisure brunch, catamaran return to Mumbai." }
    ]
  },

  // CENTRAL INDIA
  {
    id: "khajuraho-indore",
    name: "Madhya Pradesh Circuit",
    subtitle: "Khajuraho, Ujjain, Indore & Pachmarhi",
    state: "Madhya Pradesh",
    region: "central",
    regionLabel: "Central India",
    category: "Heritage & Culture",
    mapCoords: { x: 48, y: 46 },
    featured: false,
    tagline: "Heart of India: architectural wonders and culinary heritage",
    images: [
      "https://images.unsplash.com/photo-1600100397608-f010f443b749?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Explore UNESCO heritage temples in Khajuraho, peaceful hill station escapes in Pachmarhi, spiritual visits to Ujjain Mahakal, and midnight food walks in Indore.",
    corporateVibe: "Cultural Immersion & Mid-Level Offsites",
    idealTeamSize: "20 – 100 People",
    bestSeason: "October to March",
    nearestAirport: "Khajuraho (HJR) / Indore (IDR) / Bhopal (BHO)",
    teamHighlights: [
      "Private historian-led walk of UNESCO Western Group of Temples",
      "Night food trail through Sarafa Bazaar in Indore with team tasting challenges",
      "Pachmarhi waterfall treks and scenic cliffside sunset points"
    ],
    sampleItinerary: [
      { day: "Day 1", title: "Temple Splendor", detail: "Arrival in Khajuraho, private sound and light show at temple complex." },
      { day: "Day 2", title: "Panna Wildlife or Pachmarhi Hills", detail: "Tiger safari in Panna National Park or hill retreat in Pachmarhi." },
      { day: "Day 3", title: "Indore Culinary & Wrap-up", detail: "Transfer to Indore, Chappan Dukan culinary challenge, departures." }
    ]
  },

  // EAST INDIA
  {
    id: "varanasi",
    name: "Varanasi",
    subtitle: "The Eternal Spiritual Ghats",
    state: "Uttar Pradesh",
    region: "east",
    regionLabel: "East India",
    category: "Spiritual Journeys",
    mapCoords: { x: 57, y: 39 },
    featured: true,
    tagline: "Timeless wisdom, spiritual energy and awe-inspiring Ganga Aarti",
    images: [
      "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1571536802807-30451e3955d8?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1627894483216-2138af692e32?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Featured on Sanchara's brochure cover: Varanasi offers a deeply grounding, transcendental corporate experience. Watch priests perform the synchronized Maha Aarti from private double-deck boats.",
    corporateVibe: "Spiritual Leadership, Renewal & Purpose Summits",
    idealTeamSize: "15 – 80 People",
    bestSeason: "October to March",
    nearestAirport: "Lal Bahadur Shastri International Airport, Varanasi (VNS)",
    teamHighlights: [
      "Private VIP chartered boat directly facing Dashashwamedh Ghat for Ganga Aarti",
      "Subah-e-Banaras dawn rowing tour past ancient palaces with classical sitar music",
      "Philosophical team session with eminent Banaras scholars on leadership ethics"
    ],
    sampleItinerary: [
      { day: "Day 1", title: "The Sacred River Arrival", detail: "Luxury hotel check-in (Taj Ganges or BrijRama Palace), evening boat Aarti view, satvik dinner." },
      { day: "Day 2", title: "Ghats & Sarnath Exploration", detail: "Dawn boat cruise, guided Sarnath Buddhist stupa walk where Buddha gave his first sermon, team purpose workshop." },
      { day: "Day 3", title: "Silk Weavers & Farewell", detail: "Visit authentic Banarasi silk master craftsmen, corporate brass souvenir handover, departure." }
    ]
  },
  {
    id: "agra",
    name: "Agra & Golden Triangle",
    subtitle: "Monument of Love & Mughal Grandeur",
    state: "Uttar Pradesh",
    region: "east",
    regionLabel: "East India",
    category: "Heritage & Culture",
    mapCoords: { x: 46, y: 34 },
    featured: false,
    tagline: "World wonder backdrop for international corporate delegations",
    images: [
      "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "An absolute essential for foreign corporate clients, executive delegations, and high-achiever incentive groups seeking the grandeur of the Taj Mahal and Agra Fort.",
    corporateVibe: "VIP Delegations & Incentive Travel",
    idealTeamSize: "15 – 150 People",
    bestSeason: "October to March",
    nearestAirport: "Delhi IGI Airport (DEL) via Yamuna Expressway / Agra Airport",
    teamHighlights: [
      "Sunrise VIP entry to the Taj Mahal before public crowds arrive",
      "High tea with direct Taj views from luxury Oberoi Amarvilas terrace",
      "Heritage walking tour inside Agra Fort and Mehtab Bagh"
    ],
    sampleItinerary: [
      { day: "Day 1", title: "Expressway Arrival & Fort", detail: "Luxury coach from Delhi/Noida, Agra Fort private tour, sunset cocktail." },
      { day: "Day 2", title: "Sunrise Taj & Awards Brunch", detail: "Taj Mahal sunrise walk, team photography, celebratory banquet." },
      { day: "Day 3", title: "Fatehpur Sikri & Return", detail: "Morning excursion to ghost city of Fatehpur Sikri, return transfer to Delhi." }
    ]
  },
  {
    id: "konark-puri",
    name: "Konark & Puri",
    subtitle: "Sun Temple & Golden Bay of Bengal",
    state: "Odisha",
    region: "east",
    regionLabel: "East India",
    category: "Heritage & Culture",
    mapCoords: { x: 62, y: 56 },
    featured: false,
    tagline: "Architectural mastery by the ocean waves",
    images: [
      "https://images.unsplash.com/photo-1621682372775-533449e550ed?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Combine the monumental chariot stone carvings of Konark Sun Temple with tranquil seaside beach resorts in Puri and the dolphins of Chilika Lake.",
    corporateVibe: "Heritage, Coastal Relaxation & Marine Life",
    idealTeamSize: "20 – 100 People",
    bestSeason: "October to March",
    nearestAirport: "Biju Patnaik Airport, Bhubaneswar (BBI) - 1 hr",
    teamHighlights: [
      "Private guided exploration of the UNESCO 13th-century Konark Sun Chariot",
      "Catamaran boat safari into Chilika Lake to spot rare Irrawaddy dolphins",
      "Beachside bonfire with fresh Bay of Bengal seafood and sand sculpture workshop"
    ],
    sampleItinerary: [
      { day: "Day 1", title: "Bhubaneswar to Puri Coast", detail: "Temple city transit, check-in to coastal beach resort, sunset beach walk." },
      { day: "Day 2", title: "Konark Wonder & Beach Sports", detail: "Konark chariot tour, afternoon team sand art competition, beachside seafood dinner." },
      { day: "Day 3", title: "Chilika Lake & Return", detail: "Dolphin watching boat expedition, local handloom shopping, airport drop." }
    ]
  },

  // NORTHEAST INDIA
  {
    id: "meghalaya-shillong",
    name: "Meghalaya & Shillong",
    subtitle: "Abode of Clouds & Living Root Bridges",
    state: "Meghalaya",
    region: "northeast",
    regionLabel: "Northeast India",
    category: "Wildlife & Nature",
    mapCoords: { x: 80, y: 39 },
    featured: true,
    tagline: "The Scotland of the East: emerald waterfalls and bio-engineering marvels",
    images: [
      "https://images.unsplash.com/photo-1606214174585-fe31582dc6ee?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1508672019048-805b876b67e2?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Pristine valleys, cascading multi-tier waterfalls, crystal clear Umngot river in Dawki, and the ancient Khasi living root bridges deliver a rejuvenating corporate escape.",
    corporateVibe: "Eco-Discovery & Team Bonding",
    idealTeamSize: "15 – 60 People",
    bestSeason: "September to May",
    nearestAirport: "Guwahati Airport (GAU) / Shillong Airport (SHL)",
    teamHighlights: [
      "Glass-bottom boating on the crystal transparent waters of Umngot River, Dawki",
      "Team trek to double-decker living root bridges of Nongriat",
      "Evening live rock & blues music concert at a private Shillong heritage lodge"
    ],
    sampleItinerary: [
      { day: "Day 1", title: "Guwahati to Shillong Hills", detail: "Scenic Umiam lake stop, resort check-in, Khasi culinary tasting." },
      { day: "Day 2", title: "Cherrapunji & Nohkalikai", detail: "Seven Sisters waterfalls, Mawsmai limestone cave team challenge, campfire." },
      { day: "Day 3", title: "Dawki Clear Waters & Wrap", detail: "Boating on transparent river, Bangladesh border view, return transfer to Guwahati." }
    ]
  },
  {
    id: "assam-kaziranga",
    name: "Assam & Kaziranga",
    subtitle: "One-Horned Rhinos & Tea Estates",
    state: "Assam",
    region: "northeast",
    regionLabel: "Northeast India",
    category: "Wildlife & Nature",
    mapCoords: { x: 82, y: 34 },
    featured: false,
    tagline: "Wild savannahs, heritage tea bungalows, and the mighty Brahmaputra",
    images: [
      "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1534567153574-2b12153a87f0?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Home to two-thirds of the world's great one-horned rhinoceroses. Stay at colonial tea planter bungalows, take river cruises, and reconnect your team with raw nature.",
    corporateVibe: "Wildlife Safari & Colonial Tea Retreat",
    idealTeamSize: "15 – 80 People",
    bestSeason: "November to April",
    nearestAirport: "Jorhat Airport (JRH) / Guwahati (GAU)",
    teamHighlights: [
      "Exclusive morning 4x4 open jeep safari into Kaziranga Central and Western ranges",
      "Tea sommelier masterclass at a 150-year-old British heritage tea garden",
      "Sundowner river cruise on the mighty Brahmaputra with folk Bihu dancers"
    ],
    sampleItinerary: [
      { day: "Day 1", title: "Arrival & Tea Bungalow Check-in", detail: "Transfer through lush tea gardens, colonial high tea, estate briefing." },
      { day: "Day 2", title: "Rhino Safari & Jungle Trail", detail: "Dawn jeep safari, rhino spotting, orchid park walk, Assam folk banquet." },
      { day: "Day 3", title: "Brahmaputra Cruise & Departure", detail: "River cruise, team recap, departure transfer." }
    ]
  },

  // SOUTH INDIA
  {
    id: "goa",
    name: "Goa",
    subtitle: "Sun, Sand & Premium Beachside Offsites",
    state: "Goa",
    region: "south",
    regionLabel: "South India",
    category: "Beaches & Islands",
    mapCoords: { x: 29, y: 70 },
    featured: true,
    tagline: "India's undisputed king of celebration, bonding & poolside conferences",
    images: [
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1587922546307-776227941871?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "From luxury 5-star beachfront resorts in South Goa (W, Taj Exotica, Alila Diwa) to vibrant nightlife networking in North Goa, Goa is the ultimate venue for team celebrations and milestone offsites.",
    corporateVibe: "Celebration, Team Bonding & Annual Rewards Offsite",
    idealTeamSize: "20 – 500+ People",
    bestSeason: "October to May",
    nearestAirport: "Mopa Manohar International (GOX) / Dabolim (GOI)",
    teamHighlights: [
      "Private luxury catamaran sunset cruise with DJ and sundowner cocktails",
      "Beach olympics, raft building & water sports team challenge",
      "Gala awards night with fire dancers on a private beach lawn"
    ],
    sampleItinerary: [
      { day: "Day 1", title: "Beach Resort Welcome & Chill", detail: "Airport luxury transfers, coconut water welcome, sunset beach networking, Goan seafood feast." },
      { day: "Day 2", title: "Conference + Water Olympics", detail: "Morning keynote & townhall in air-conditioned ballroom, afternoon water sports, evening yacht party." },
      { day: "Day 3", title: "Spice Plantation & Farewell", detail: "Organic spice plantation lunch, team recognition ceremony, departure transfer." }
    ]
  },
  {
    id: "kerala",
    name: "Kerala",
    subtitle: "Alleppey Backwaters & Munnar Hills",
    state: "Kerala",
    region: "south",
    regionLabel: "South India",
    category: "Beaches & Islands",
    mapCoords: { x: 34, y: 84 },
    featured: true,
    tagline: "God's Own Country: tranquil houseboats and misty tea hills",
    images: [
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1586500036706-41963de24d8b?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Unwind along tranquil palm-fringed backwaters aboard private luxury Kettuvallam houseboats, or climb into the misty tea hills of Munnar and Wayanad.",
    corporateVibe: "Slow Living, Ayurvedic Wellness & Strategy Offsite",
    idealTeamSize: "15 – 120 People",
    bestSeason: "September to March",
    nearestAirport: "Cochin International Airport (COK) - 1.5 hrs",
    teamHighlights: [
      "Fleet of traditional houseboats cruising parallel for team networking",
      "Authentic Kerala Sadhya feast served on banana leaves with Karimeen fry",
      "Ayurvedic rejuvenation massages and sunrise yoga in organic tea gardens"
    ],
    sampleItinerary: [
      { day: "Day 1", title: "Kochi to Munnar Tea Country", detail: "Pick up from Kochi airport, drive past Cheeyappara falls, check-in to tea estate resort." },
      { day: "Day 2", title: "Tea Tasting & Leadership Walk", detail: "Early morning mountain trek, team roadmap workshop, tea factory tour." },
      { day: "Day 3", title: "Alleppey Backwater Flotilla", detail: "Transfer to Alleppey, board luxury houseboats, cruise serene canals, sunset Kathakali performance." }
    ]
  },
  {
    id: "karnataka-coorg-hampi",
    name: "Karnataka: Coorg & Hampi",
    subtitle: "Coffee Plantations & UNESCO Boulders",
    state: "Karnataka",
    region: "south",
    regionLabel: "South India",
    category: "Heritage & Culture",
    mapCoords: { x: 36, y: 74 },
    featured: false,
    tagline: "From aromatic coffee mist to Vijayanagara imperial majesty",
    images: [
      "https://images.unsplash.com/photo-1580181466042-3714902194a7?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600100397839-a93108c903eb?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Close to tech hubs Bengaluru and Hyderabad. Coorg provides cozy coffee estate luxury resorts, while Hampi offers an awe-inspiring open-air museum of ancient empire ruins.",
    corporateVibe: "Quick Tech Hub Retreat & Heritage Expedition",
    idealTeamSize: "20 – 120 People",
    bestSeason: "October to March",
    nearestAirport: "Bengaluru Kempegowda (BLR) / Mangalore (IXE) / Jindal Vidyanagar",
    teamHighlights: [
      "Coffee picking and bean roasting masterclass in Coorg",
      "Coracle boat ride across Tungabhadra river amidst Hampi's boulders",
      "Outdoor acoustic music night in a Kodava heritage estate"
    ],
    sampleItinerary: [
      { day: "Day 1", title: "Bangalore to Coorg Escape", detail: "Smooth expressway coach, estate welcome drink, fireside leadership check-in." },
      { day: "Day 2", title: "Coffee Trail & Team Hack", detail: "Plantation orienteering challenge, hackathon session in nature pavilion, BBQ." },
      { day: "Day 3", title: "Tibetan Monastery & Return", detail: "Visit Golden Temple at Bylakuppe, lunch, return to Bengaluru." }
    ]
  },
  {
    id: "rameshwaram-madurai",
    name: "Tamil Nadu: Rameshwaram & Madurai",
    subtitle: "Pamban Bridge & Thousand Pillar Temple",
    state: "Tamil Nadu",
    region: "south",
    regionLabel: "South India",
    category: "Spiritual Journeys",
    mapCoords: { x: 42, y: 88 },
    featured: false,
    tagline: "Engineering wonders across the sea and towering Dravidian temples",
    images: [
      "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1621682372775-533449e550ed?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Experience the sea-bridge engineering spectacle of Pamban, ghost city of Dhanushkodi where two oceans meet, and the timeless Meenakshi Amman temple.",
    corporateVibe: "Spiritual & Architectural Wonder",
    idealTeamSize: "15 – 70 People",
    bestSeason: "October to March",
    nearestAirport: "Madurai International Airport (IXM) - 2.5 hrs",
    teamHighlights: [
      "Crossing the legendary Pamban Sea Bridge with the ocean beneath",
      "4x4 off-road jeep drive to the ghost town of Dhanushkodi and Ram Setu point",
      "VIP temple darshan at Meenakshi Amman and Ramanathaswamy temples"
    ],
    sampleItinerary: [
      { day: "Day 1", title: "Madurai Temples to Coastal Rameshwaram", detail: "Meenakshi temple tour, drive across Pamban bridge, seaside resort check-in." },
      { day: "Day 2", title: "Dhanushkodi Land's End", detail: "Off-road beach safari, ocean confluence meditation, team reflection dinner." },
      { day: "Day 3", title: "APJ Abdul Kalam Memorial & Departure", detail: "Visit Kalam memorial, farewell coastal lunch, transfer to Madurai." }
    ]
  },

  // ISLANDS
  {
    id: "andaman-nicobar",
    name: "Andaman & Nicobar Islands",
    subtitle: "Havelock Island, Radhanagar & Scuba Coral Reefs",
    state: "Andaman & Nicobar",
    region: "islands",
    regionLabel: "Islands",
    category: "Beaches & Islands",
    mapCoords: { x: 74, y: 76 },
    featured: true,
    tagline: "India's finest tropical turquoise paradise for top performers",
    images: [
      "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Crystalline waters, powdery white sand at Radhanagar Beach (voted Asia's best), and world-class scuba diving. An unparalleled incentive destination to reward your high achievers.",
    corporateVibe: "Elite Incentive Trips & High-Performer Rewards",
    idealTeamSize: "15 – 80 People",
    bestSeason: "October to May",
    nearestAirport: "Veer Savarkar International Airport, Port Blair (IXZ)",
    teamHighlights: [
      "High-speed private ferry catamaran transfer from Port Blair to Havelock Island",
      "Certified beginner scuba diving & sea-karting experience among vibrant coral gardens",
      "Gala barefoot beach banquet at Radhanagar sunset with live tropical percussion"
    ],
    sampleItinerary: [
      { day: "Day 1", title: "Port Blair & Cellular Jail", detail: "Arrival, historic Cellular Jail sound & light show, welcome dinner." },
      { day: "Day 2", title: "Havelock Island & Radhanagar Sunset", detail: "Catamaran cruise to Havelock, luxury beach cabana check-in, sunset at Asia's best beach." },
      { day: "Day 3", title: "Elephant Beach Scuba & Coral Safari", detail: "Speedboat to Elephant beach, team snorkeling and scuba, beachside cocktail awards." }
    ]
  },

  // INTERNATIONAL (From Page 3 of brochure)
  {
    id: "dubai",
    name: "Dubai",
    subtitle: "United Arab Emirates",
    state: "UAE",
    region: "international",
    regionLabel: "Beyond India",
    category: "Heritage & Culture",
    mapCoords: { x: 10, y: 25 },
    featured: true,
    tagline: "Futuristic skyline, desert safaris & world-class corporate infrastructure",
    images: [
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1546412414-e1885259563a?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Featured on Page 3 of Sanchara's brochure: Dubai brings global corporate sophistication within 3.5 hours of India. Combine state-of-the-art conference hotels with private yacht networking in Dubai Marina and dune bashing in Arabian deserts.",
    corporateVibe: "Global Conventions, Mega Offsites & Executive Summits",
    idealTeamSize: "20 – 500+ People",
    bestSeason: "October to April",
    nearestAirport: "Dubai International Airport (DXB)",
    teamHighlights: [
      "Private chartered luxury mega-yacht party across Dubai Marina & Palm Jumeirah",
      "Exclusive Red Dune desert camp buyout with quad biking, belly dance & BBQ gala",
      "Observation deck private reception at Burj Khalifa 148th floor"
    ],
    sampleItinerary: [
      { day: "Day 1", title: "Arrival & Marina Luxury Yacht", detail: "Emirates/FlyDubai group transfer, 5-star hotel check-in, sunset yacht networking cruise." },
      { day: "Day 2", title: "Conference + Desert Safari Gala", detail: "Morning strategic townhall at hotel convention hall, afternoon desert dune bashing, VIP desert BBQ." },
      { day: "Day 3", title: "Museum of the Future & Shopping", detail: "Private tour of Museum of Future, Dubai Mall, Burj Khalifa fountain light show dinner." }
    ]
  },
  {
    id: "thailand",
    name: "Thailand",
    subtitle: "Bangkok, Phuket & Krabi",
    state: "Southeast Asia",
    region: "international",
    regionLabel: "Beyond India",
    category: "Beaches & Islands",
    mapCoords: { x: 92, y: 70 },
    featured: true,
    tagline: "Tropical islands, luxury beachfront resorts & vibrant team building",
    images: [
      "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1506665531195-3566af2b4dfa?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Featured on Page 3 of Sanchara's brochure: Thailand provides exceptional value for corporate offsites. Limestone karsts rising from turquoise seas, world-renowned hospitality, and seamless visa-on-arrival/visa-free access for Indian corporate travelers.",
    corporateVibe: "Company-Wide Incentive Retreat & Team Celebration",
    idealTeamSize: "25 – 400 People",
    bestSeason: "November to April",
    nearestAirport: "Phuket International (HKT) / Suvarnabhumi Bangkok (BKK)",
    teamHighlights: [
      "Private catamaran island-hopping expedition to Phi Phi or James Bond Island",
      "Beachfront team building olympics & Muay Thai workshop in Phuket",
      "Sky-high rooftop gala dinner in Bangkok overlooking Chao Phraya river"
    ],
    sampleItinerary: [
      { day: "Day 1", title: "Phuket Beachfront Welcome", detail: "Smooth direct flights, flower garland welcome, resort check-in, sunset pool party." },
      { day: "Day 2", title: "Private Catamaran Island Safari", detail: "Chartered catamaran cruise, snorkeling in emerald lagoons, beach picnic, evening awards." },
      { day: "Day 3", title: "Old Phuket Town & Thai Feast", detail: "Sino-Portuguese heritage walk, team souvenir hunt, grand Thai gala dinner with fire show." }
    ]
  }
];

export const corporatePerks = [
  {
    num: "01",
    title: "Travel & transport",
    detail: "Flights, trains and vehicles booked and coordinated for the full group.",
    icon: "PlaneTakeoff",
    badge: "Coordinated End-to-End"
  },
  {
    num: "02",
    title: "5-star stays",
    detail: "Hotels, resorts and villas chosen to match your team's size and budget.",
    icon: "Building2",
    badge: "Vetted Corporate Stays"
  },
  {
    num: "03",
    title: "Dedicated guide",
    detail: "A local guide on the ground for every leg of the trip.",
    icon: "Compass",
    badge: "Local Experts"
  },
  {
    num: "04",
    title: "Custom itinerary",
    detail: "Built around your dates, group size and what your team wants to do.",
    icon: "CalendarDays",
    badge: "100% Tailored"
  },
  {
    num: "05",
    title: "On-ground support",
    detail: "A single point of contact managing the trip while you're travelling.",
    icon: "Headphones",
    badge: "24/7 Concierge"
  },
  {
    num: "06",
    title: "Flexible group size",
    detail: "From small teams to full company offsites — planned end to end.",
    icon: "Users",
    badge: "15 to 500+ Pax"
  }
];

export const whyChooseSanchara = [
  {
    title: "One point of contact",
    description: "From the first call to the last drop-off, a single planner owns your trip.",
    icon: "UserCheck",
    tagline: "No call center runarounds"
  },
  {
    title: "Transparent pricing",
    description: "One clear quote covering stay, transport and guides, no surprises later.",
    icon: "ReceiptCheck",
    tagline: "Zero hidden charges"
  },
  {
    title: "On-ground support",
    description: "Help is a phone call away for the full length of the trip.",
    icon: "ShieldCheck",
    tagline: "Real-time emergency assistance"
  },
  {
    title: "Any group, any destination",
    description: "From a 15-person offsite to a full company trip, in India or abroad.",
    icon: "Globe2",
    tagline: "End-to-end bespoke execution"
  }
];

export const founders = [
  {
    name: "Atharva",
    role: "Co-Founder",
    phone: "82373 44369",
    cleanPhone: "918237344369",
    email: "Sanchara0226@gmail.com",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
    bio: "Passionate about seamless group logistics, offsite team dynamics, and creating transformative corporate travel experiences."
  },
  {
    name: "Shreyash",
    role: "Co-Founder",
    phone: "87672 04443",
    cleanPhone: "918767204443",
    email: "Sanchara0226@gmail.com",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    bio: "Specializes in luxury hotel negotiations, ground coordination, and bespoke experiential itineraries across India and abroad."
  }
];
