import type { IngredientMeta } from '../types';

export const INGREDIENT_META: IngredientMeta[] = [
  {
    id: 'i_saffron',
    labelId: 't_saffron',
    label: 'SAFFRON',
    hindi: 'Kashmiri Kesar',
    origin: 'Pampore, Jammu & Kashmir',
    harvest: 'Late October hand-plucked stigmas',
    benefit: 'Brightens dull skin tone and lends a luminous honey-amber hue.',
    detail:
      'Steeped overnight in cold-pressed sweet almond oil so every crimson thread releases its natural crocin antioxidants before saponification.',
    usedIn: ['soap_r', 'soap_m'],
  },
  {
    id: 'i_turmeric',
    labelId: 't_turmeric',
    label: 'TURMERIC',
    hindi: 'Lakadong Haldi',
    origin: 'Jaintia Hills, Meghalaya',
    harvest: 'Winter rhizome harvest (7%+ curcumin)',
    benefit: 'Calms redness, evens complexion, and brings warm earthen radiance.',
    detail:
      'Sun-dried and stone-milled in small lots without synthetic yellow dyes—giving our signature bar its unmistakable terracotta-ochre swirl.',
    usedIn: ['soap_m', 'soap_r'],
  },
  {
    id: 'i_multani',
    labelId: 't_multani',
    label: 'MULTANI MITTI',
    hindi: "Fuller's Earth Clay",
    origin: 'Bikaner, Rajasthan',
    harvest: 'Mineral-rich sedimentary clay beds',
    benefit: 'Draws out excess oil and urban pollution without stripping moisture.',
    detail:
      'Fine-sieved natural calcium bentonite clay that creates a velvety slip in the lather and leaves skin matte, cool, and balanced.',
    usedIn: ['soap_l'],
  },
  {
    id: 'i_neem',
    labelId: 't_neem',
    label: 'NEEM',
    hindi: 'Azadirachta Indica',
    origin: 'Madurai, Tamil Nadu',
    harvest: 'Shade-dried young leaves & cold-pressed seed oil',
    benefit: 'Purifies blemish-prone skin and soothes summer heat.',
    detail:
      'A cornerstone of every Indian household apothecary—blended with crushed Krishna Tulsi leaves for a crisp, green herbal cleanse.',
    usedIn: ['soap_neem', 'soap_l'],
  },
  {
    id: 'i_resin',
    labelId: 't_resin',
    label: 'RESINS',
    hindi: 'Loban & Guggal',
    origin: 'Satpura Forests, Madhya Pradesh',
    harvest: 'Wild-tapped aromatic tree tears',
    benefit: 'Grounds the senses and helps lock in skin barrier moisture.',
    detail:
      'Slow-infused in warm sesame and castor oils, releasing a meditative temple-wood aroma that lingers gently after an evening bath.',
    usedIn: ['soap_loban', 'soap_m'],
  },
  {
    id: 'i_sandalwood',
    labelId: 't_sandalwood',
    label: 'SANDALWOOD',
    hindi: 'Mysore Chandan',
    origin: 'Chamarajanagar, Karnataka',
    harvest: 'Sustainably certified heartwood shavings',
    benefit: 'Cools sun-exposed skin with a creamy, woody stillness.',
    detail:
      'Distilled from heartwood curls and folded into our cold-process batter at trace so its delicate, warm cedar-cream note survives curing.',
    usedIn: ['soap_m', 'soap_loban'],
  },
];
