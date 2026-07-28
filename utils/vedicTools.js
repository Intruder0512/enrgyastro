// All of these Prokerala endpoints share the same input shape — datetime +
// coordinates + ayanamsa + language — so they're handled by one generic
// form/controller/view instead of duplicating five nearly-identical files
// per calculator. Verified against the official SDK source.
//
// `content` is a longer, unique paragraph shown on the page above the form.
// This exists specifically so each of these pages has substantive, distinct
// text — a generic form with a one-line description is exactly the kind of
// thin, near-duplicate content search engines deprioritize for indexing,
// especially across ~11 structurally identical pages on a new site.
module.exports = {
  'birth-details': {
    label: 'Birth Details',
    description: 'Nakshatra, Rasi, and core birth chart facts from your date, time, and place of birth.',
    content: 'Your Birth Details report is the foundation of Vedic astrology (Jyotish) analysis. Using your exact date, time, and place of birth, this free calculator determines your Janma Nakshatra (birth star), Chandra Rasi (Moon sign) and Soorya Rasi (Sun sign), along with your ruling planet, gana, nadi, and other core placements used by astrologers before any deeper reading — Kundli matching, dosha checks, or dasha analysis — can begin. Accuracy depends on precise birth time and coordinates, so double-check these before generating your report.',
    path: 'astrology/birth-details',
    isSvg: false
  },
  'planet-position': {
    label: 'Planet Position',
    description: 'Exact positions of all planets at the moment of birth.',
    content: 'Planet Position (Graha Sphuta) shows exactly where each of the nine planets — Sun, Moon, Mars, Mercury, Jupiter, Venus, Saturn, Rahu, and Ketu — sat in the zodiac at your precise moment of birth. Each planet\u2019s degree, sign, and nakshatra placement shapes different areas of life in Vedic astrology: Jupiter for wisdom and fortune, Saturn for discipline and delay, Venus for relationships, and so on. This is the raw data behind every deeper reading, including your birth chart, dashas, and dosha calculations.',
    path: 'astrology/planet-position',
    isSvg: false
  },
  'yoga-details': {
    label: 'Yoga Details',
    description: 'Auspicious and inauspicious yogas present in your birth chart.',
    content: 'A Yoga in Vedic astrology is a specific planetary combination formed at the time of birth that shapes a particular life outcome — career success, wealth, spiritual inclination, or challenges to overcome. Classical texts describe hundreds of these combinations, from highly auspicious yogas like Gaja Kesari and Raj Yoga to more challenging ones. This calculator scans your birth chart for the yogas present and explains what each one traditionally indicates, giving you a fuller picture beyond just your Sun and Moon sign.',
    path: 'astrology/yoga',
    isSvg: false
  },
  'planet-relationship': {
    label: 'Planet Relationship',
    description: 'Friendly, neutral, and enemy relationships between planets in your chart.',
    content: 'In Vedic astrology, planets don\u2019t act in isolation — each one has natural friends, neutrals, and enemies among the other eight, and that relationship changes how strongly (or weakly) a planet expresses itself from a given sign. A planet sitting in a friendly sign tends to give better results than the same planet placed with an enemy. This calculator maps out the full grid of planetary relationships (Graha Maitri) for your chart, a detail experienced astrologers use alongside house and sign placement to judge a planet\u2019s true strength.',
    path: 'astrology/planet-relationship',
    isSvg: false
  },
  'papa-dosham': {
    label: 'Papa Dosham (Papasamyam)',
    description: 'Papasamyam analysis — malefic planetary influence assessment used in Tamil astrology.',
    content: 'Papa Dosham, also called Papasamyam, is a concept from Tamil Vedic astrology that measures the combined malefic (\u201cpapa\u201d) influence of planets like Saturn, Mars, Rahu, and Ketu across a birth chart. It\u2019s used, especially in South Indian matchmaking traditions, alongside Guna Milan to assess how balanced two charts are in terms of malefic influence before marriage. A significant imbalance between two charts is traditionally seen as worth discussing with an astrologer before proceeding with a match.',
    path: 'astrology/papasamyam',
    isSvg: false
  },
  'ritu': {
    label: 'Ritu (Season)',
    description: 'The Vedic season (Ritu) corresponding to your birth date.',
    content: 'The Hindu calendar divides the year into six Ritus (seasons) rather than the four used in the Western calendar: Vasant (spring), Grishma (summer), Varsha (monsoon), Sharad (autumn), Hemant (pre-winter), and Shishir (winter). Each Ritu spans roughly two lunar months and carries its own significance for choosing auspicious timings (muhurat) for ceremonies, travel, and other important life events. This calculator tells you which Ritu a given date falls within.',
    path: 'astrology/ritu',
    isSvg: false
  },
  'auspicious-period': {
    label: 'Auspicious Period',
    description: 'Favorable time windows (Abhijit Muhurat and others) for the given date and location.',
    content: 'Muhurat is the Vedic practice of choosing an auspicious window of time before starting something important — a wedding, a business launch, moving into a new home, or any significant undertaking. This calculator identifies the auspicious periods for a given date and location, including Abhijit Muhurat, considered one of the most universally favorable windows of the day. Many practicing Hindus consult these timings before scheduling ceremonies, even when a specific personalized muhurat hasn\u2019t been calculated by an astrologer.',
    path: 'astrology/auspicious-period',
    isSvg: false
  },
  'inauspicious-period': {
    label: 'Inauspicious Period',
    description: 'Rahu Kaal, Yamaganda, and other unfavorable time windows for the given date and location.',
    content: 'Just as certain hours of the day are considered auspicious, Vedic tradition also identifies inauspicious windows best avoided for starting new ventures — most notably Rahu Kaal, along with Yamaganda and Gulika Kaal. These periods shift daily and depend on your location\u2019s sunrise and sunset times. Many people check Rahu Kaal before scheduling travel, signing documents, or beginning important work, even in otherwise busy daily routines.',
    path: 'astrology/inauspicious-period',
    isSvg: false
  },
  'hindu-panchang': {
    label: 'Hindu Panchang (Advanced)',
    description: 'Full detailed Panchang — Tithi, Nakshatra, Yoga, Karana, and more, for any date and place.',
    content: 'Panchang literally means \u201cfive limbs\u201d — Tithi (lunar day), Vara (weekday), Nakshatra (lunar mansion), Yoga, and Karana — the five core elements of the traditional Hindu calendar. This advanced calculator generates the full detailed Panchang for any date and location, going beyond the daily homepage summary to include additional detail useful for astrologers, priests, and anyone planning ceremonies around specific Tithi or Nakshatra timings.',
    path: 'astrology/panchang/advanced',
    isSvg: false
  },
  'dasha-periods': {
    label: 'Dasha Periods',
    description: 'Vimshottari Dasha timeline — the planetary periods governing different phases of your life.',
    content: 'Vimshottari Dasha is the most widely used predictive system in Vedic astrology — a 120-year cycle divided into major planetary periods (Mahadasha) and sub-periods (Antardasha), each ruled by a different planet based on your Moon\u2019s Nakshatra at birth. Astrologers use your current Dasha and Antardasha to time when a particular planet\u2019s influence — career growth under Jupiter, discipline under Saturn, relationships under Venus — is most active in your life. This calculator lays out your full Dasha timeline from birth.',
    path: 'astrology/dasha-periods',
    isSvg: false
  },
  'sudarshana-chakra': {
    label: 'Sudarshana Chakra',
    description: 'Visual Sudarshana Chakra chart combining Rasi, Navamsa, and Lagna views.',
    content: 'Sudarshana Chakra is a composite visual chart that overlays three key perspectives of your birth chart at once — Lagna (ascendant), Chandra (Moon), and Surya (Sun) — each rotated to its own reference point. Rather than reading three separate charts, an astrologer can see how a planet\u2019s position shifts in significance depending on which of the three viewpoints is used, making it a useful tool for cross-checking a planet\u2019s overall strength and effect.',
    path: 'astrology/sudarshana-chakra',
    isSvg: true
  }
};
