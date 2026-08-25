/**
 * Station Aliases and Resolver for Indian Railways
 * Maps common city names, nicknames, and alternative codes to canonical Station codes.
 */

export const STATION_ALIAS_MAP = {
  // Delhi / New Delhi
  'DELHI': 'NDLS',
  'NEW DELHI': 'NDLS',
  'NEW DELHI RAILWAY STATION': 'NDLS',
  'DLI': 'NDLS',
  'NDLS': 'NDLS',

  // Jamshedpur / Tatanagar
  'JAMSHEDPUR': 'TATA',
  'TATANAGAR': 'TATA',
  'TATANAGAR JN': 'TATA',
  'TATANAGAR JUNCTION': 'TATA',
  'TATA': 'TATA',

  // Prayagraj / Allahabad
  'PRAYAGRAJ': 'PRYJ',
  'ALLAHABAD': 'PRYJ',
  'PRAYAGRAJ JN': 'PRYJ',
  'PRAYAGRAJ JUNCTION': 'PRYJ',
  'PRYJ': 'PRYJ',
  'ALD': 'PRYJ',

  // Kanpur
  'KANPUR': 'CNB',
  'KANPUR CENTRAL': 'CNB',
  'CNB': 'CNB',

  // Pt. Deen Dayal Upadhyaya / Mughalsarai
  'MUGHALSARAI': 'DDU',
  'MUGHAL SARAI': 'DDU',
  'DEEN DAYAL UPADHYAYA': 'DDU',
  'PT DEEN DAYAL UPADHYAYA': 'DDU',
  'DDU': 'DDU',

  // Gaya
  'GAYA': 'GAYA',
  'GAYA JN': 'GAYA',
  'GAYA JUNCTION': 'GAYA',

  // Bokaro
  'BOKARO': 'BKSC',
  'BOKARO STEEL CITY': 'BKSC',
  'BKSC': 'BKSC',

  // Ranchi
  'RANCHI': 'RNC',
  'RANCHI JN': 'RNC',
  'RANCHI JUNCTION': 'RNC',
  'RNC': 'RNC',

  // Kharagpur
  'KHARAGPUR': 'KGP',
  'KHARAGPUR JN': 'KGP',
  'KHARAGPUR JUNCTION': 'KGP',
  'KGP': 'KGP',

  // Kolkata / Howrah
  'KOLKATA': 'HWH',
  'HOWRAH': 'HWH',
  'HOWRAH JN': 'HWH',
  'HOWRAH JUNCTION': 'HWH',
  'CALCUTTA': 'HWH',
  'HWH': 'HWH',

  // Mumbai / CSMT
  'MUMBAI': 'CSMT',
  'BOMBAY': 'CSMT',
  'CSMT': 'CSMT',
  'CST': 'CSMT',
  'VT': 'CSMT',
  'MUMBAI CST': 'CSMT',
  'MUMBAI CSMT': 'CSMT',

  // Chennai / Central
  'CHENNAI': 'MAS',
  'MADRAS': 'MAS',
  'CHENNAI CENTRAL': 'MAS',
  'MAS': 'MAS',

  // Bengaluru / Bangalore
  'BENGALURU': 'SBC',
  'BANGALORE': 'SBC',
  'KSR BENGALURU': 'SBC',
  'BANGALORE CITY': 'SBC',
  'SBC': 'SBC',

  // Hyderabad
  'HYDERABAD': 'HYB',
  'NAMPALLY': 'HYB',
  'HYDERABAD DECCAN': 'HYB',
  'HYB': 'HYB',

  // Ahmedabad
  'AHMEDABAD': 'ADI',
  'AHMEDABAD JN': 'ADI',
  'AHMEDABAD JUNCTION': 'ADI',
  'ADI': 'ADI',

  // Pune
  'PUNE': 'PUNE',
  'PUNE JN': 'PUNE',
  'PUNE JUNCTION': 'PUNE',

  // Varanasi / Banaras
  'VARANASI': 'BSB',
  'BANARAS': 'BSB',
  'KASHI': 'BSB',
  'VARANASI JN': 'BSB',
  'BSB': 'BSB',

  // Lucknow
  'LUCKNOW': 'LKO',
  'LUCKNOW CHARBAGH': 'LKO',
  'LKO': 'LKO',

  // Patna
  'PATNA': 'PNBE',
  'PATNA JN': 'PNBE',
  'PATNA JUNCTION': 'PNBE',
  'PNBE': 'PNBE',

  // Jaipur
  'JAIPUR': 'JP',
  'JAIPUR JN': 'JP',
  'JAIPUR JUNCTION': 'JP',
  'JP': 'JP',

  // Bhopal
  'BHOPAL': 'BPL',
  'BHOPAL JN': 'BPL',
  'BHOPAL JUNCTION': 'BPL',
  'BPL': 'BPL',

  // Surat
  'SURAT': 'ST',
  'ST': 'ST',

  // Vadodara / Baroda
  'VADODARA': 'BRC',
  'BARODA': 'BRC',
  'VADODARA JN': 'BRC',
  'BRC': 'BRC',

  // Kota
  'KOTA': 'KOTA',
  'KOTA JN': 'KOTA',

  // Ratlam
  'RATLAM': 'RTM',
  'RATLAM JN': 'RTM',
  'RTM': 'RTM',

  // Agra
  'AGRA': 'AGC',
  'AGRA CANTT': 'AGC',
  'AGC': 'AGC',

  // Gwalior
  'GWALIOR': 'GWL',
  'GWALIOR JN': 'GWL',
  'GWL': 'GWL',

  // Jhansi
  'JHANSI': 'JHS',
  'VGL JHANSI': 'JHS',
  'JHS': 'JHS',

  // Mysuru / Mysore
  'MYSURU': 'MYS',
  'MYSORE': 'MYS',
  'MYS': 'MYS',

  // Vijayawada
  'VIJAYAWADA': 'BZA',
  'VIJAYAWADA JN': 'BZA',
  'BZA': 'BZA',

  // Bhubaneswar
  'BHUBANESWAR': 'BBS',
  'BHUBANESHWAR': 'BBS',
  'BBS': 'BBS',

  // Puri
  'PURI': 'PURI',
  'PURI TERMINUS': 'PURI'
};

/**
 * Resolve a station identifier (code, city name, alias, etc.)
 * @param {string} query
 * @returns {string|null} Canonical station code if known from alias map
 */
export const resolveStationAlias = (query) => {
  if (!query || typeof query !== 'string') return null;
  const clean = query.trim().toUpperCase().replace(/\s+/g, ' ');
  return STATION_ALIAS_MAP[clean] || null;
};
