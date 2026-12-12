export type IngredientId =
  | 'i_saffron'
  | 'i_turmeric'
  | 'i_multani'
  | 'i_neem'
  | 'i_resin'
  | 'i_sandalwood';

export type LabelId =
  | 't_saffron'
  | 't_turmeric'
  | 't_multani'
  | 't_neem'
  | 't_resin'
  | 't_sandalwood';

export type SoapId = 'soap_l' | 'soap_m' | 'soap_r' | 'soap_neem' | 'soap_loban';

export type ProdElementKey =
  | 'p_l'
  | 'p_r'
  | 'p_m'
  | 'soap_l'
  | 'soap_r'
  | 'soap_m'
  | 'seal_l'
  | 'seal_r'
  | 'seal_m';

export interface IngredientMeta {
  id: IngredientId;
  labelId: LabelId;
  label: string;
  hindi: string;
  origin: string;
  harvest: string;
  benefit: string;
  detail: string;
  usedIn: SoapId[];
}

export interface Chapter {
  index: number;
  title: string;
}

export interface SoapProduct {
  id: SoapId;
  number: string;
  name: string;
  subtitle: string;
  category: string;
  skinType: string;
  price: number;
  weight: string;
  cure: string;
  notes: string;
  aroma: string;
  lather: number;
  exfoliation: number;
  description: string;
  ritual: string;
  ingredients: string[];
  swatch: string;
  image: string;
  featuredOnPlinth: boolean;
}

export interface CraftStep {
  step: string;
  title: string;
  subtitle: string;
  body: string;
}

export interface JournalEntry {
  id: string;
  tag: string;
  readTime: string;
  title: string;
  excerpt: string;
  content: string;
}

export interface Stockist {
  city: string;
  store: string;
  address: string;
}

export interface NavStyle {
  padX: number;
  padTop: number;
  brandSize: number;
  linkSize: number;
  linkGap: number;
  wrap: boolean;
}

export interface StoryIngrPose {
  x: number;
  y: number;
  w: number;
  r: number;
  o: number;
}

export interface StoryLabelPose {
  x: number;
  y: number;
  o: number;
}

export interface StoryProdPose {
  x: number;
  y: number;
  w: number;
  o: number;
}

export interface StoryState {
  bgField: number;
  bgProd: number;
  dunesDy: number;
  flDy: number;
  headline: { x: number; y: number; o: number };
  blends: { x: number; y: number; o: number };
  mark: { x: number; y: number; o: number };
  funnel: { x: number; y: number; w: number; o: number };
  drop: { x: number; y: number; w: number; o: number };
  ingr: Record<IngredientId, StoryIngrPose>;
  labels: Record<IngredientId, StoryLabelPose>;
  prod: Record<ProdElementKey, StoryProdPose>;
}

export interface FinalProdItem {
  x: number;
  pW: number;
  pCy: number;
  sW: number;
  sCy: number;
  lW: number;
  lCy: number;
  sTop: number;
  sH: number;
}

export interface StoryLayout {
  isDesk: boolean;
  W: number;
  H: number;
  u: number;
  ox: number;
  oy: number;
  nav: NavStyle;
  fs: {
    headline: number;
    blends: number;
    mark: number;
    label: number;
  };
  dunesW: number;
  dunesH: number;
  dunesTopPx: number;
  flWBase: number;
  flLeftH: number;
  flRightH: number;
  flLeftX: number;
  flRightX: number;
  flLeftY: number;
  flRightY: number;
  states: StoryState[];
  finalProd: FinalProdItem[];
}
