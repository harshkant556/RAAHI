/**
 * Coach Class Aliases & Resolver
 *
 * Accepts flexible frontend-submitted class strings and resolves them to
 * canonical Mongoose enum values used throughout RAAHI.
 *
 * Canonical values: '1A', '2A', '3A', '3E', 'SL', 'CC', 'EC', 'EA', '2S'
 */

export const CLASS_ALIAS_MAP = {
  // First AC
  '1A': '1A',
  'AC1': '1A',
  'FIRST_AC': '1A',
  'FIRST AC': '1A',

  // Second AC
  '2A': '2A',
  'AC2': '2A',
  'SECOND_AC': '2A',
  'SECOND AC': '2A',

  // Third AC
  '3A': '3A',
  'AC3': '3A',
  'THIRD_AC': '3A',
  'THIRD AC': '3A',

  // Third AC Economy
  '3E': '3E',
  'AC3E': '3E',
  'THIRD_AC_ECONOMY': '3E',
  'AC_3E': '3E',

  // Sleeper
  'SL': 'SL',
  'SLEEPER': 'SL',
  'SLP': 'SL',

  // AC Chair Car
  'CC': 'CC',
  'CHAIR_CAR': 'CC',
  'AC_CHAIR': 'CC',
  'AC CHAIR': 'CC',

  // Executive Chair Car
  'EC': 'EC',
  'EXECUTIVE': 'EC',
  'EXEC': 'EC',
  'EXECUTIVE_CHAIR': 'EC',

  // Executive Anubhuti
  'EA': 'EA',
  'ANUBHUTI': 'EA',
  'EXECUTIVE_ANUBHUTI': 'EA',

  // Second Sitting
  '2S': '2S',
  'SECOND_SITTING': '2S',
  'SECOND SITTING': '2S',
  'GEN': '2S'
};

export const CANONICAL_CLASSES = ['1A', '2A', '3A', '3E', 'SL', 'CC', 'EC', 'EA', '2S'];

/**
 * Resolve an incoming class string (from query params) to a canonical class code.
 * Returns null if the class cannot be resolved.
 * @param {string} rawClass - e.g. 'AC3', '3A', 'SLEEPER'
 * @returns {string|null} canonical class code or null
 */
export const resolveClass = (rawClass) => {
  if (!rawClass) return null;
  return CLASS_ALIAS_MAP[rawClass.toUpperCase().trim()] || null;
};

/**
 * Human-readable label for a canonical class code.
 */
export const CLASS_LABELS = {
  '1A': 'First AC (1A)',
  '2A': 'Second AC (2A)',
  '3A': 'Third AC (3A)',
  '3E': 'AC 3 Economy (3E)',
  'SL': 'Sleeper (SL)',
  'CC': 'AC Chair Car (CC)',
  'EC': 'Executive Chair Car (EC)',
  'EA': 'Executive Anubhuti (EA)',
  '2S': 'Second Sitting (2S)'
};
