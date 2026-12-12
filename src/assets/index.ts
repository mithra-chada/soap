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
  dunes: dunes.src,
  fl_l: fl_l.src,
  fl_r: fl_r.src,
  funnel: funnel.src,
  i_saffron: i_saffron.src,
  i_turmeric: i_turmeric.src,
  i_multani: i_multani.src,
  i_neem: i_neem.src,
  i_resin: i_resin.src,
  i_sandalwood: i_sandalwood.src,
  drop: drop.src,
  soap_l: soap_l.src,
  soap_m: soap_m.src,
  soap_r: soap_r.src,
  soap_neem: soap_neem.src,
  soap_loban: soap_loban.src,
  seal_l: seal_l.src,
  seal_m: seal_m.src,
  seal_r: seal_r.src,
  p_m: p_m.src,
  p_l: p_l.src,
} as const;

export type AssetKey = keyof typeof ASSETS;
