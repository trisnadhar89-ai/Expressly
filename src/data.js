// Each item: [emoji picture, sentence that is shown AND spoken]
export const CATEGORIES = [
  { id: 'food', name: 'Food', emoji: '🍽️', color: '#F59E0B', bg: '#FFF3D6', items: [
    ['😋', 'I am hungry.'], ['🍚', 'I want rice.'], ['🍎', 'I want fruits.'], ['🍪', 'I want snacks.'], ['🍱', 'I want something else.'] ] },
  { id: 'drinks', name: 'Drinks', emoji: '🥤', color: '#0EA5E9', bg: '#DDF3FF', items: [
    ['💧', 'I want water.'], ['🥛', 'I want milk.'], ['🧃', 'I want juice.'], ['🍵', 'I want tea.'], ['🥵', 'I am thirsty.'] ] },
  { id: 'needs', name: 'Daily Needs', emoji: '🏠', color: '#10B981', bg: '#DCF8EC', items: [
    ['🚽', 'I need the bathroom.'], ['🙋', 'I need help.'], ['😴', 'I want to sleep.'], ['🥱', 'I am tired.'], ['🌳', 'I want to go outside.'] ] },
  { id: 'emotions', name: 'Emotions', emoji: '😊', color: '#EC4899', bg: '#FFE3F0', items: [
    ['😄', 'I am happy.'], ['😢', 'I am sad.'], ['😠', 'I am angry.'], ['😨', 'I am scared.'], ['❤️', 'I love you.'] ] },
  { id: 'health', name: 'Health & Pain', emoji: '🩺', color: '#EF4444', bg: '#FFE4E4', items: [
    ['🤕', 'I am in pain.'], ['🤢', 'I feel sick.'], ['🤯', 'I have a headache.'], ['💊', 'I need medicine.'], ['🆘', 'I need help.'] ] },
]

export const DEFAULT_FAMILY = [
  { name: 'Mom', emoji: '👩', phone: '' },
  { name: 'Dad', emoji: '👨', phone: '' },
  { name: 'Brother', emoji: '👦', phone: '' },
  { name: 'Sister', emoji: '👧', phone: '' },
  { name: 'Grandma', emoji: '👵', phone: '' },
  { name: 'Grandpa', emoji: '👴', phone: '' },
]
