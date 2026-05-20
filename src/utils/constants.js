export const TYPE_COLORS = {
  normal: '#A8A878',
  fire: '#F08030',
  water: '#6890F0',
  electric: '#F8D030',
  grass: '#78C850',
  ice: '#98D8D8',
  fighting: '#C03028',
  poison: '#A040A0',
  ground: '#E0C068',
  flying: '#A890F0',
  psychic: '#F85888',
  bug: '#A8B820',
  rock: '#B8A038',
  ghost: '#705898',
  dragon: '#7038F8',
  dark: '#705848',
  steel: '#B8B8D0',
  fairy: '#EE99AC',
}

export const STAT_COLORS = {
  hp: '#FF6B6B',
  attack: '#FFA94D',
  defense: '#74C0FC',
  speed: '#63E6BE',
  'special-attack': '#CC5DE8',
  'special-defense': '#4DABF7',
}

export const STAT_LABELS = {
  hp: 'HP',
  attack: 'ATK',
  defense: 'DEF',
  speed: 'SPD',
  'special-attack': 'SpATK',
  'special-defense': 'SpDEF',
}

export const TYPES_LIST = [
  'normal','fire','water','electric','grass','ice','fighting',
  'poison','ground','flying','psychic','bug','rock','ghost',
  'dragon','dark','steel','fairy',
]

export const GEN_RANGES = {
  1: [1, 151],
  2: [152, 251],
  3: [252, 386],
  4: [387, 493],
}

export const typeColor = (t) => TYPE_COLORS[t] || '#888'

export const getCardBg = (types) => {
  if (!types || !types.length) return 'linear-gradient(135deg,#ccc,#aaa)'
  if (types.length === 1) return `linear-gradient(135deg,${typeColor(types[0])},${typeColor(types[0])}cc)`
  return `linear-gradient(135deg,${typeColor(types[0])},${typeColor(types[1])})`
}

export const formatId = (n) => '#' + String(n).padStart(3, '0')
