export interface Shockwave {
  x: number;
  y: number;
  px: number;
  py: number;
  age: number;
  strength: number;
}

export interface HeroInteractionState {
  tx: number;
  ty: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  px: number;
  py: number;
  pvx: number;
  pvy: number;
  active: boolean;
  isMouseBoost: boolean;
  isSpaceBoost: boolean;
  boost: number;
  scrollSurge: number;
  depthZoom: number;
  hasInteracted: boolean;
  shockwaves: Shockwave[];
  nextShockIdx: number;
}

export function createInitialInteractionState(width = 1280, height = 720): HeroInteractionState {
  const shockwaves: Shockwave[] = [];
  for (let i = 0; i < 4; i++) {
    shockwaves.push({ x: 0.5, y: 0.5, px: 0, py: 0, age: 10, strength: 0 });
  }
  return {
    tx: 0,
    ty: 0,
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    px: width * 0.5,
    py: height * 0.5,
    pvx: 0,
    pvy: 0,
    active: false,
    isMouseBoost: false,
    isSpaceBoost: false,
    boost: 0,
    scrollSurge: 0,
    depthZoom: 0,
    hasInteracted: false,
    shockwaves,
    nextShockIdx: 0,
  };
}
