import dunes from './images/dunes.webp';
import fl_l from './images/fl_l.webp';
import fl_r from './images/fl_r.webp';
import funnel from './images/funnel.webp';
import i_saffron from './images/i_saffron.webp';
import i_turmeric from './images/i_turmeric.webp';
import i_multani from './images/i_multani.webp';
import i_neem from './images/i_neem.webp';
import i_resin from './images/i_resin.webp';
import i_sandalwood from './images/i_sandalwood.webp';
import drop from './images/drop.webp';
import soap_l from './images/soap_l.webp';
import soap_m from './images/soap_m.webp';
import soap_r from './images/soap_r.webp';
import soap_neem from './images/soap_neem.webp';
import soap_loban from './images/soap_loban.webp';
import seal_l from './images/seal_l.webp';
import seal_m from './images/seal_m.webp';
import seal_r from './images/seal_r.webp';
import p_m from './images/p_m.webp';
import p_l from './images/p_l.webp';

export const ASSETS = {
  dunes,
  fl_l,
  fl_r,
  funnel,
  i_saffron,
  i_turmeric,
  i_multani,
  i_neem,
  i_resin,
  i_sandalwood,
  drop,
  soap_l,
  soap_m,
  soap_r,
  soap_neem,
  soap_loban,
  seal_l,
  seal_m,
  seal_r,
  p_m,
  p_l,
} as const;

export type AssetKey = keyof typeof ASSETS;
