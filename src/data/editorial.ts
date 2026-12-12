import type { Chapter, CraftStep, JournalEntry, Stockist } from '../types';

export const CHAPTERS: Chapter[] = [
  { index: 0, title: 'Pure Earth' },
  { index: 1, title: 'Indian Botanicals' },
  { index: 2, title: 'Gather' },
  { index: 3, title: 'Cold Poured' },
  { index: 4, title: 'Infused Oil' },
  { index: 5, title: 'Hand-Cut Bar' },
  { index: 6, title: 'Wax Seal' },
  { index: 7, title: 'The Collection' },
];

export const CRAFT_STEPS: CraftStep[] = [
  {
    step: '01',
    title: 'Single-Origin Indian Harvest',
    subtitle: 'Direct from farms & forest cooperatives',
    body: 'We source Lakadong turmeric from Meghalaya, Pampore saffron from Kashmir, Multani Mitti from Bikaner, and wild-tapped loban resins from Madhya Pradesh—never synthetic fragrance oils or imported fillers.',
  },
  {
    step: '02',
    title: 'Slow Botanical Oil Infusion',
    subtitle: '21-day warm solar maceration',
    body: 'Before a single bar is poured, whole roots, leaves, and resins steep in cold-pressed Indian sesame, coconut, and sweet almond oils, naturally colouring and scenting the base.',
  },
  {
    step: '03',
    title: 'Cold-Process Pour at 38°C',
    subtitle: 'Preserving natural plant glycerin',
    body: 'Unlike industrial detergent bars boiled at high heat, we blend our botanical butter and oil batter at gentle room warmth so every bar retains its skin-softening plant glycerin.',
  },
  {
    step: '04',
    title: '42-Day Cedarwood Cure & Wax Seal',
    subtitle: 'Hand-cut, air-cured, zero plastic',
    body: 'Each loaf is wire-cut by hand, stamped with our leaf emblem, and rested for six weeks on slatted cedarwood racks until dense and long-lasting—then wrapped in unbleached linen with a botanical wax seal.',
  },
];

export const JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: 'j1',
    tag: 'CRAFT',
    readTime: '3 min read',
    title: 'Why Real Cold-Process Soap Needs 42 Days to Cure',
    excerpt:
      'Patience is the invisible ingredient. Here is what happens inside a bar of Saffronwood soap during six weeks on our cedar racks.',
    content:
      'When cold-pressed oils meet lye water at 38°C, saponification completes in 48 hours—but the bar is still soft and water-heavy. Over the next six weeks, excess water evaporates slowly, crystalline soap structures tighten, and the pH mellows naturally. The result is a hard, dense bar that lasts twice as long in humid Indian bathrooms and produces a creamy, lotion-like lather.',
  },
  {
    id: 'j2',
    tag: 'HERITAGE',
    readTime: '4 min read',
    title: 'Haldi, Chandan & Multani Mitti: India’s Original Bathing Ritual',
    excerpt:
      'Long before foaming cleansers, Indian households turned to roots, clays, and heartwood for skin that stayed calm through harsh summers.',
    content:
      'Across India, bathing was never meant to strip the skin squeaky-dry. Ubtan blends paired turmeric for clarity, sandalwood to cool summer heat, and Multani Mitti to lift dust without harsh surfactants. Saffronwood translates those exact kitchen-and-courtyard proportions into cold-poured solid bars you can reach for every morning without the mess.',
  },
  {
    id: 'j3',
    tag: 'CARE',
    readTime: '2 min read',
    title: 'Making Handmade Soap Last Through the Indian Monsoon',
    excerpt:
      'Natural glycerin draws moisture from the air. Three effortless habits keep your artisanal bar firm from first lather to last sliver.',
    content:
      'Because we never strip out natural glycerin or add synthetic hardeners, your bar loves airflow. Always rest it on a grooved wood, bamboo, or slotted travertine dish away from direct shower spray, rotate between two bars if your bathroom stays humid, and let it dry completely between uses.',
  },
];

export const STOCKISTS: Stockist[] = [
  { city: 'Mumbai', store: 'Kala Ghoda Apothecary', address: 'Rampart Row, Fort' },
  { city: 'Bengaluru', store: 'Indiranagar Botanical House', address: '12th Main, HAL 2nd Stage' },
  { city: 'Jaipur', store: 'Johari Courtyard Studio', address: 'C-Scheme, Ashoka Marg' },
  { city: 'Visakhapatnam', store: 'Beach Road Craft Collective', address: 'Siripuram, RK Beach Rd' },
  { city: 'New Delhi', store: 'Mehrauli Earth Atelier', address: 'One Style Mile, Kalka Das Marg' },
];
