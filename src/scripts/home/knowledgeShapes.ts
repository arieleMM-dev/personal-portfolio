export type KnowledgePoint = [number, number, number];
export const particleCount = 1920;
export const sculptureShapes = [
  'cloud', 'api', 'security', 'cache', 'containers', 'infrastructure', 'terminal', 'database',
] as const;
type Shape = typeof sculptureShapes[number];
type Dot = { position: KnowledgePoint; color: string; signal?: number };
const ice = '#d9f4ff', mint = '#84ffe4', blue = '#66b5e2', ink = '#26496c';

function grid(i: number, columns: number, rows: number) {
  return [(i % columns) / (columns - 1), Math.floor(i / columns) / (rows - 1)];
}

// A dome of varying depth with an embossed upload mark.
function cloud(i: number): Dot {
  const [u,v] = grid(i, 60, 32);
  const x = (u-.5)*1.72;
  const lobe = (cx: number, r: number) => Math.sqrt(Math.max(0,r*r-(x-cx)**2));
  const left = lobe(-.55,.311), right = lobe(.49,.371);
  const dome = Math.abs(x+.09)<.466 ? -.15-lobe(-.09,.466) : Infinity;
  const top = Math.min(.16-left, .10-right, dome);
  const bottom = x<-.55 ? .16+left : x>.49 ? .10+right : .471;
  const y = top+(bottom-top)*v+.045;
  const depth = Math.sin(v*Math.PI)*Math.sqrt(1-(x/.865)**2);
  const arrow = (Math.abs(x)<.067 && y>-.20 && y<.30) ||
    (Math.abs(x)<.29 && Math.abs(y+.25-Math.abs(x))<.08);
  const rim = v===0 || v===1 || u===0 || u===1;
  return { position:[x,y,depth*.255+(arrow?.035:0)],
    color: arrow ? mint : rim ? ice : v<.1 ? blue : depth>.67 ? ink : '#407ea7' };
}

// Six services exchange packets with a central gateway. The packet phase
// is attached to the dots so they follow the same perspective as the model.
function api(i: number): Dot {
  if(i<552) {
    const [u,v]=grid(i,24,23);
    const y=(v-.5)*.54, x=(u-.5)*(.58-Math.abs(y)*.94);
    const chevron=Math.abs(Math.abs(x)-(.16-Math.abs(y)*.7))<.026 && Math.abs(y)<.122;
    const rim=u===0 || u===1 || v===0 || v===1;
    return {position:[x,y,.12-Math.hypot(x,y)*.23], color:chevron?mint:rim?ice:ink};
  }
  const node=(i-552)%6, n=Math.floor((i-552)/6), theta=node*Math.PI/3;
  const dx=Math.cos(theta), dy=Math.sin(theta), z=.15*Math.sin(2*theta);
  if(n<48) {
    const t=(n%24)/23, r=.30+.285*t, side=n<24?.014:-.014;
    return {position:[dx*r-dy*side,dy*r+dx*side,.06*(1-t)+z*t],
      color:'#538eb0',signal:(node%2?t:1-t)+node/3};
  }
  const k=n-48, phase=k*2.399963, h=1-2*(k+.5)/180;
  const radius=Math.sqrt(1-h*h)*.14;
  return {position:[dx*.73+radius*Math.cos(phase),dy*.73+radius*Math.sin(phase),z+h*.14],
    color:h>.65 ? mint : h>.1 ? ice : h>-.4 ? blue : '#326589'};
}

function security(i: number): Dot {
  const [u,v]=grid(i,40,48);
  const x=(u-.5)*1.24, edge=Math.abs(2*u-1);
  const top=-.76+.235*edge, bottom=.79-.75*edge**1.6;
  const y=top+(bottom-top)*v;
  const border=Math.min(u,1-u,v,1-v);
  const keyhole=Math.hypot(x,y+.14)<.142 || (y>-.09 && y<.22 && Math.abs(x)<.071+y*.14);
  const color = keyhole ? mint : border<.03 ? ice : border<.08 ? '#244a6f'
    : border<.106 ? blue : x<0 ? '#447fa6' : '#2e5d84';
  return {position:[x,y,.26*(1-edge**1.4)-.15*y*y+(border<.03?.045:0)],color};
}

function cache(i: number): Dot {
  // A 36 × 36 die surrounded by six pins on each edge.
  if(i<1296) {
    const [u,v]=grid(i,36,36);
    const x=(u-.5)*1.14, y=(v-.5)*1.14;
    const d=Math.max(Math.abs(x),Math.abs(y));
    const bolt=(y<.03 && x>-.275-y*1.36 && x<.065-y*.43) ||
      (y>-.03 && x<.275-y*1.36 && x>-.065-y*.43);
    return {position:[x,y,d<.45?.15:.08],color:bolt?mint:d>.56?ice:d>.48?'#407ba3':d>.44?blue:ink};
  }
  const pin=Math.floor((i-1296)/26), n=(i-1296)%26;
  const a=(pin%6-2.5)*.176+(n%2-.5)*.038, b=.599+Math.floor(n/2)*.016;
  const x=pin<12?a:b, y=pin<12?b:a;
  const sign=Math.floor(pin/6)%2 ? 1 : -1;
  return {position:[sign*x,sign*y,.06-(b-.6)*.45],color:n>21?ice:blue};
}

function containers(i: number): Dot {
  // Each crate has a diamond lid and two individually shaded sides.
  const crate=Math.floor(i/640), n=i%640;
  const cx=[0,-.422,.422][crate], cy=[-.355,.316,.316][crate];
  const lid=n<224, side=n<432?-1:1;
  const [u,v]=lid ? grid(n,16,14) : grid((n-224)%208,13,16);
  const x=lid ? (u-v)*.39 : side*(.387-.383*u);
  const y=lid ? -.23+(u+v-1)*.20 : -.213+u*.196+v*.425;
  const z=lid ? (u+v-1)*.29 : .29*u;
  const edge=u===0||u===1||v===0||v===1;
  const color=edge ? ice : lid ? (crate===0?mint:'#79c4e4') : side<0?'#397198':'#529ec4';
  return {position:[cx+x,cy+y,z],color};
}

function infrastructure(i: number): Dot {
  const rack=i%3, n=Math.floor(i/3), front=435, side=115;
  const width=[.34,.41,.34][rack], height=[.82,1.28,1][rack];
  const cx=(rack-1)*.53, cy=[.09,-.08,.07][rack], cz=[.06,-.14,.12][rack];
  if(n<front){
    const [u,v]=grid(n,16,28);
    const led=Math.floor(v*16)%4===1;
    const color=u<.08||u>.92||v<.04||v>.96?ice:led?(u<.2?mint:blue):'#426c8a';
    return {position:[cx+(u-.5)*width,cy+(v-.5)*height,cz+.16],color};
  }
  const color=n%3===0?ice:'#6e95b0';
  if(n<front+side){
    const [u,v]=grid(n-front,7,17);
    return {position:[cx+width/2,cy+(v-.5)*height,cz+.16-u*.29],color};
  }
  const [u,v]=grid(n-front-side,12,8);
  return {position:[cx+(u-.5)*width,cy-height/2,cz-.13+v*.29],color};
}

function terminal(i: number): Dot {
  const [u,v]=grid(i,48,40);
  const bevel=Math.max(0,Math.abs(v-.5)-.43);
  const prompt=Math.abs(u-.43+Math.abs(v-.56)*.8)<.04 && Math.abs(v-.56)<.22;
  const cursor=u>.48 && u<.74 && v>.72 && v<.79;
  const color=u<.03||u>.97||v<.04||v>.96 ? ice : v<.16
    ? (u<.28&&Math.abs(v-.085)<.03&&i%4<2 ? mint : blue) : prompt||cursor ? mint : ink;
  return {position:[(u-.5)*(1.58-bevel),(v-.5)*1.12,v<.16?.06:0],color};
}

function database(i: number): Dot {
  const tier=i%3, n=Math.floor(i/3), angle=n%64*Math.PI/32;
  const row=Math.floor(n/64), rim=row===0||row===9, radius=rim?.6:.56;
  const led=(row===4||row===5)&&n%64>55&&n%3!==0;
  const color=rim?ice:led?mint:row===1?blue:['#3c789e','#467ba6','#518eb7'][tier];
  return {position:[radius*Math.sin(angle),(tier-1)*.43+(row/9-.5)*.345,radius*Math.cos(angle)],color};
}

const models: Record<Shape, (i: number)=>Dot> = {
  cloud, api, security, cache, containers, infrastructure, terminal, database,
};

export function buildKnowledgeModel(shape: Shape) {
  return Array.from({length: particleCount}, (_,i)=>models[shape](i));
}
