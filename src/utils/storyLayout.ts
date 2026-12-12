import type {
  FinalProdItem,
  IngredientId,
  ProdElementKey,
  StoryIngrPose,
  StoryLabelPose,
  StoryLayout,
  StoryProdPose,
  StoryState,
} from '../types';
import { clamp } from './math';

// Measured pixel aspect ratios (h / w)
export const ASPECT = {
  dunes: 0.5625,
  fl_l: 0.9407,
  fl_r: 0.95,
  funnel: 1.6702,
  i_saffron: 1.0048,
  i_turmeric: 0.9024,
  i_multani: 1.0072,
  i_neem: 0.981,
  i_resin: 0.9524,
  i_sandalwood: 0.9357,
  drop: 1.831,
  soap_l: 1.3056,
  soap_m: 1.3208,
  soap_r: 1.3095,
  soap_neem: 1.4521,
  soap_loban: 1.457,
  seal_l: 0.9964,
  seal_m: 1.0036,
  seal_r: 1.0,
  p_m: 0.6521,
  p_l: 1.5789,
  p_r: 1.5789,
} as const;

export const HILL_CREST_RATIO = 0.3627;

export function buildLayout(vw: number, vh: number, navBottomPx: number): StoryLayout {
  const isDesk = vw / Math.max(1, vh) >= 0.9;
  const W = isDesk ? 1440 : 390;
  const H = isDesk ? 900 : 844;
  const u = Math.min(vw / W, vh / H);
  const ox = (vw - W * u) / 2;
  const oy = (vh - H * u) / 2;
  const spread = isDesk ? 1 : clamp(((vw / u) / 390) * 0.92, 1, 1.55);
  const sx = (x: number) => W / 2 + (x - W / 2) * spread;
  const BELOW = (vh - oy) / u;
  const ABOVE = -oy / u;

  const n = Math.min(vw / 1440, vh / 900);
  const nav = isDesk
    ? {
        padX: Math.max(16, (78 * vw) / 1440),
        padTop: Math.max(12, 26 * n),
        brandSize: Math.max(18, 28 * n),
        linkSize: Math.max(11, 13 * n),
        linkGap: Math.max(14, 30 * n),
        wrap: false,
      }
    : {
        padX: Math.max(16, vw * 0.05),
        padTop: Math.max(12, 18 * u),
        brandSize: Math.max(18, 22 * u),
        linkSize: Math.max(10.5, 11 * u),
        linkGap: 10,
        wrap: true,
      };

  const fs = {
    headline: (isDesk ? 148 : 72) * u,
    blends: (isDesk ? 252 : 84) * u,
    mark: (isDesk ? 80 : 50) * u,
    label: Math.max(11, (isDesk ? 22 : 14) * u),
  };

  const hillFrame = isDesk ? 380 : 338;
  const hillPx = oy + hillFrame * u;
  let dunesH = Math.max(
    vw * 0.5625,
    W * u * 0.5625,
    (vh - hillPx) / (1 - HILL_CREST_RATIO) + 2
  );
  if (!isDesk) {
    dunesH = Math.max(dunesH, ((vh - hillPx) / (1 - HILL_CREST_RATIO)) * 1.04);
  }
  const dunesW = dunesH / 0.5625;
  const dunesTopPx = hillPx - HILL_CREST_RATIO * dunesH;
  const dunesTopFrame = (dunesTopPx - oy) / u;

  const flWBase = (isDesk ? 310 : 138) * u;
  const flLeftH = flWBase * ASPECT.fl_l;
  const flRightH = flWBase * ASPECT.fl_r;
  const flLeftX = -0.06 * flWBase;
  const flRightX = vw - 0.94 * flWBase;
  const flLeftY = vh - 0.86 * flLeftH;
  const flRightY = vh - 0.86 * flRightH;

  const down = BELOW - dunesTopFrame + 40;
  const flDown = (BELOW + 40) * u - Math.min(flLeftY, flRightY) + oy;

  const funW = isDesk ? 483 : 330;
  const funH = funW * ASPECT.funnel;
  const funTop2 = isDesk ? 660 : 640;
  const funTop3 = isDesk ? 89 : 150;
  const shift4 = isDesk ? -560 : -330;
  const shift5 = isDesk ? -810 : -610;

  const dropW = isDesk ? 34 : 22;
  const dropH = dropW * ASPECT.drop;
  const spout3 = funTop3 + funH;
  const spout4 = spout3 + shift4;

  const blendsWaitY = Math.max(isDesk ? 1080 : 960, BELOW + (fs.blends / u) * 0.7);
  const blendsY3 = isDesk ? 600 : 548;

  const bigSoapW = isDesk ? 440 : 246;
  const bigSoapH = bigSoapW * ASPECT.soap_m;
  const bigSoapTop = isDesk ? 440 : 455;
  const bigSoapCy = bigSoapTop + bigSoapH / 2;

  const sealRatio = 0.38;
  const bigSealW = bigSoapW * sealRatio;
  const bigSealH = bigSealW * ASPECT.seal_m;
  const bigSealRestCy = bigSoapTop - bigSealH * 0.32;
  const bigSealWaitCy = ABOVE - bigSealH * 0.9;

  const rowX = isDesk ? [375, 720, 1065] : [sx(76), sx(195), sx(314)];
  const plinthTop = isDesk ? [635, 755, 635] : [655, 730, 655];
  const plinthW = isDesk ? [220, 360, 220] : [114, 168, 114];
  const soapW = isDesk ? [204, 238, 204] : [96, 112, 96];

  const finalProd: FinalProdItem[] = (['l', 'm', 'r'] as const).map((side, idx) => {
    const pKey = side === 'm' ? 'p_m' : 'p_l';
    const sKey = `soap_${side}` as const;
    const lKey = `seal_${side}` as const;
    const pW = plinthW[idx];
    const pH = pW * ASPECT[pKey];
    const pTop = plinthTop[idx];
    const pCy = pTop + pH / 2;

    const sW = soapW[idx];
    const sH = sW * ASPECT[sKey];
    const sBottom = pTop + 6;
    const sTop = sBottom - sH;
    const sCy = sTop + sH / 2;

    const lW = sW * sealRatio;
    const lH = lW * ASPECT[lKey];
    const lCy = sTop - lH * 0.32;

    return { x: rowX[idx], pW, pCy, sW, sCy, lW, lCy, sTop, sH };
  });

  const riseLow = (isDesk ? 420 : 300) + Math.max(0, BELOW - H);
  const maxSoapW = Math.max(...soapW);
  const riseGone =
    BELOW -
    Math.min(...plinthTop) +
    maxSoapW * (ASPECT.soap_m + sealRatio * ASPECT.seal_m) +
    80;

  const markFsFrame = fs.mark / u;
  const markY7 = Math.max(
    isDesk ? 166 : 215,
    (navBottomPx + 8 - oy) / u + markFsFrame * 0.62
  );

  const headX = isDesk ? 92 : 22;
  const headY0 = isDesk ? 224 : 272;

  type IngrGeom = { x: number; y: number; w: number; r: number };

  const ingr0: Record<IngredientId, IngrGeom> = isDesk
    ? {
        i_turmeric: { x: 300, y: 560, w: 104, r: -8 },
        i_sandalwood: { x: 1035, y: 520, w: 96, r: 6 },
        i_saffron: { x: 585, y: 628, w: 98, r: -4 },
        i_multani: { x: 1215, y: 612, w: 104, r: 10 },
        i_neem: { x: 860, y: 575, w: 106, r: -6 },
        i_resin: { x: 430, y: 720, w: 82, r: 0 },
      }
    : {
        i_turmeric: { x: sx(70), y: 450, w: 64, r: -8 },
        i_sandalwood: { x: sx(300), y: 430, w: 60, r: 6 },
        i_saffron: { x: sx(180), y: 520, w: 64, r: -4 },
        i_multani: { x: sx(330), y: 560, w: 64, r: 10 },
        i_neem: { x: sx(120), y: 610, w: 66, r: -6 },
        i_resin: { x: sx(250), y: 640, w: 54, r: 0 },
      };

  const gridOrder: IngredientId[] = [
    'i_saffron',
    'i_turmeric',
    'i_multani',
    'i_neem',
    'i_resin',
    'i_sandalwood',
  ];
  const gridW: Record<IngredientId, number> = isDesk
    ? {
        i_saffron: 214,
        i_turmeric: 236,
        i_multani: 216,
        i_neem: 224,
        i_resin: 184,
        i_sandalwood: 230,
      }
    : {
        i_saffron: 128,
        i_turmeric: 142,
        i_multani: 130,
        i_neem: 136,
        i_resin: 112,
        i_sandalwood: 138,
      };
  const ingr1 = {} as Record<IngredientId, IngrGeom>;
  const label1 = {} as Record<IngredientId, { x: number; y: number }>;
  gridOrder.forEach((id, idx) => {
    if (isDesk) {
      const col = idx % 3;
      const row = Math.floor(idx / 3);
      const x = [292, 720, 1150][col];
      const y = [355, 712][row];
      const ly = [188, 548][row];
      ingr1[id] = { x, y, w: gridW[id], r: 0 };
      label1[id] = { x, y: ly };
    } else {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = sx([105, 285][col]);
      const y = [232, 440, 648][row];
      const ly = [140, 348, 556][row];
      ingr1[id] = { x, y, w: gridW[id], r: 0 };
      label1[id] = { x, y: ly };
    }
  });

  const gCx = isDesk ? 720 : 195;
  const gCy = isDesk ? 175 : 190;
  const gatherOffsets: Record<IngredientId, [number, number, number, number]> = isDesk
    ? {
        i_saffron: [-120, -20, 142, -10],
        i_turmeric: [10, -55, 162, 0],
        i_multani: [125, -5, 134, 12],
        i_neem: [-55, 55, 144, -14],
        i_resin: [75, 58, 108, 8],
        i_sandalwood: [0, 25, 138, 4],
      }
    : {
        i_saffron: [-70, -12, 86, -10],
        i_turmeric: [6, -34, 98, 0],
        i_multani: [74, -3, 82, 12],
        i_neem: [-34, 34, 88, -14],
        i_resin: [46, 36, 66, 8],
        i_sandalwood: [0, 15, 84, 4],
      };
  const ingr2 = {} as Record<IngredientId, IngrGeom>;
  (Object.keys(gatherOffsets) as IngredientId[]).forEach((id) => {
    const [dx, dy, w, r] = gatherOffsets[id];
    ingr2[id] = { x: gCx + dx, y: gCy + dy, w, r };
  });

  const ingr3: Record<IngredientId, IngrGeom> = isDesk
    ? {
        i_saffron: { x: 636, y: 178, w: 148, r: -8 },
        i_turmeric: { x: 806, y: 170, w: 162, r: 4 },
        i_neem: { x: 660, y: 262, w: 142, r: -16 },
        i_sandalwood: { x: 790, y: 270, w: 144, r: 10 },
        i_multani: { x: 716, y: 350, w: 124, r: 6 },
        i_resin: { x: 724, y: 424, w: 94, r: 0 },
      }
    : {
        i_saffron: { x: 150, y: 200, w: 84, r: -8 },
        i_turmeric: { x: 240, y: 196, w: 92, r: 4 },
        i_neem: { x: 160, y: 258, w: 80, r: -16 },
        i_sandalwood: { x: 232, y: 262, w: 78, r: 10 },
        i_multani: { x: 185, y: 316, w: 70, r: 6 },
        i_resin: { x: 204, y: 368, w: 54, r: 0 },
      };

  const states: StoryState[] = [];
  for (let s = 0; s <= 7; s++) {
    const ingrMap = {} as Record<IngredientId, StoryIngrPose>;
    const labelMap = {} as Record<IngredientId, StoryLabelPose>;

    gridOrder.forEach((id) => {
      if (s === 0) {
        ingrMap[id] = { ...ingr0[id], o: 1 };
        labelMap[id] = { x: label1[id].x, y: label1[id].y + 24, o: 0 };
      } else if (s === 1) {
        ingrMap[id] = { ...ingr1[id], o: 1 };
        labelMap[id] = { x: label1[id].x, y: label1[id].y, o: 1 };
      } else if (s === 2) {
        ingrMap[id] = { ...ingr2[id], o: 1 };
        labelMap[id] = { x: label1[id].x, y: label1[id].y - 14, o: 0 };
      } else if (s === 3) {
        ingrMap[id] = { ...ingr3[id], o: 1 };
        labelMap[id] = { x: label1[id].x, y: label1[id].y - 14, o: 0 };
      } else if (s === 4) {
        ingrMap[id] = { ...ingr3[id], y: ingr3[id].y + shift4, o: 1 };
        labelMap[id] = { x: label1[id].x, y: label1[id].y - 14, o: 0 };
      } else {
        ingrMap[id] = { ...ingr3[id], y: ingr3[id].y + shift5 - 200, o: 0 };
        labelMap[id] = { x: label1[id].x, y: label1[id].y - 14, o: 0 };
      }
    });

    const [fL, fM, fR] = finalProd;
    const sideShift = s <= 5 ? riseGone : s === 6 ? riseLow : 0;

    const prodMap: Record<ProdElementKey, StoryProdPose> = {
      p_l: { x: fL.x, y: fL.pCy + sideShift, w: fL.pW, o: 1 },
      soap_l: { x: fL.x, y: fL.sCy + sideShift, w: fL.sW, o: 1 },
      seal_l: { x: fL.x, y: fL.lCy + sideShift, w: fL.lW, o: 1 },
      p_r: { x: fR.x, y: fR.pCy + sideShift, w: fR.pW, o: 1 },
      soap_r: { x: fR.x, y: fR.sCy + sideShift, w: fR.sW, o: 1 },
      seal_r: { x: fR.x, y: fR.lCy + sideShift, w: fR.lW, o: 1 },
      p_m: { x: fM.x, y: fM.pCy + sideShift, w: fM.pW, o: 1 },
      soap_m:
        s <= 4
          ? { x: W / 2, y: BELOW + 40 + bigSoapH / 2, w: bigSoapW, o: 1 }
          : s === 5 || s === 6
          ? { x: W / 2, y: bigSoapCy, w: bigSoapW, o: 1 }
          : { x: fM.x, y: fM.sCy, w: fM.sW, o: 1 },
      seal_m:
        s <= 5
          ? { x: W / 2, y: bigSealWaitCy, w: bigSealW, o: 1 }
          : s === 6
          ? { x: W / 2, y: bigSealRestCy, w: bigSealW, o: 1 }
          : { x: fM.x, y: fM.lCy, w: fM.lW, o: 1 },
    };

    const st: StoryState = {
      bgField: s >= 2 && s <= 4 ? 1 : 0,
      bgProd: s >= 5 ? 1 : 0,
      dunesDy: s === 0 ? 0 : down,
      flDy: s === 0 ? 0 : flDown,
      headline: {
        x: headX,
        y: s === 0 ? headY0 : headY0 + down,
        o: 0.92,
      },
      blends: {
        x: W / 2,
        y:
          s <= 2
            ? blendsWaitY
            : s === 3
            ? blendsY3
            : s === 4
            ? blendsY3 + shift4
            : blendsY3 + shift5 - 300,
        o: s <= 2 ? 0 : s <= 4 ? 1 : 0,
      },
      mark: {
        x: W / 2,
        y: s < 7 ? markY7 - 18 : markY7,
        o: s < 7 ? 0 : 1,
      },
      funnel: {
        x: W / 2,
        y:
          s <= 1
            ? BELOW + 60 + funH / 2
            : s === 2
            ? funTop2 + funH / 2
            : s === 3
            ? funTop3 + funH / 2
            : s === 4
            ? funTop3 + shift4 + funH / 2
            : funTop3 + shift5 - 0.4 * funH + funH / 2,
        w: funW,
        o: s <= 1 ? 0 : s <= 4 ? 1 : 0,
      },
      drop: {
        x: W / 2,
        y:
          s <= 3
            ? spout3 - 0.2 * dropH
            : s === 4
            ? spout4 + dropH * 0.5
            : bigSoapTop + 0.2 * dropH,
        w: s <= 3 ? dropW * 0.35 : s === 4 ? dropW : dropW * 0.8,
        o: s === 4 ? 1 : 0,
      },
      ingr: ingrMap,
      labels: labelMap,
      prod: prodMap,
    };

    states.push(st);
  }

  return {
    isDesk,
    W,
    H,
    u,
    ox,
    oy,
    nav,
    fs,
    dunesW,
    dunesH,
    dunesTopPx,
    flWBase,
    flLeftH,
    flRightH,
    flLeftX,
    flRightX,
    flLeftY,
    flRightY,
    states,
    finalProd,
  };
}
