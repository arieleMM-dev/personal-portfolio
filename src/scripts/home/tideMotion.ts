import { tideHeight, tideDisplacement } from '../../data/tide';
import { isAmbientPaused } from '../motion';

export function initTideMotion(signal: AbortSignal) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) scenes.get(entry.target)?.(entry.isIntersecting);
  });
  const scenes = new Map<Element, (visible: boolean) => void>();

  for (const root of document.querySelectorAll<HTMLElement>('.about__tide, .contact__horizon')) {
    const horizon = root.classList.contains('contact__horizon');
    const sources = horizon ? [root] : Array.from(root.querySelectorAll('img'));
    const width = horizon ? 1400 : 520, height = horizon ? 500 : 520;
    const contexts = sources.map((source, level) => {
      const canvas = document.createElement('canvas');
      canvas.width = width*1.5;
      canvas.height = height*1.5;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.scale(1.5,1.5);
      const gradient = ctx.createLinearGradient(0,0,width,horizon ? 0 : 104);
      const light = ['#5796d0','#8eeaff','#edfbff'][level];
      const colors = horizon ? ['#2085db','#a8efff','#113353','#a0e0ff','#368cca'] : ['#346db0',light,'#479ae5',light];
      colors.forEach((color,i)=>gradient.addColorStop(i/(colors.length-1),color));
      ctx.strokeStyle = gradient;
      ctx.lineWidth = horizon ? .9 : 1.25;
      if (horizon) root.append(canvas);
      else source.replaceWith(canvas);
      signal.addEventListener('abort',()=>{ if(horizon) canvas.remove(); else canvas.replaceWith(source); });
      return { ctx, gradient, x: 260, y: 260, targetX: 260, targetY: 260 };
    });

    let visible=false, frame=0, time=0, last=0;
    let hovering=false, strength=0;
    function release() { hovering=false; }
    if (!horizon) {
      root.addEventListener('pointermove', event => {
        if (event.pointerType==='touch' || reduced.matches || isAmbientPaused()) return;
        // Scroll shifts each plane independently. Convert the cursor into
        // that plane's own coordinates, including the responsive scale.
        for (const plane of contexts) {
          if (!plane) continue;
          const bounds=plane.ctx.canvas.getBoundingClientRect();
          plane.targetX=(event.clientX-bounds.left)*width/bounds.width;
          plane.targetY=(event.clientY-bounds.top)*height/bounds.height;
          if (!strength) { plane.x=plane.targetX; plane.y=plane.targetY; }
        }
        hovering=true;
      }, {signal,passive:true});
      root.addEventListener('pointerleave',release,{signal});
      root.addEventListener('pointercancel',release,{signal});
      window.addEventListener('blur',release,{signal});
    }
    function draw(now:number) {
      const still=reduced.matches || isAmbientPaused();
      if (!hovering && strength<.01 && last && now-last<31) { frame=requestAnimationFrame(draw); return; }
      const dt=last ? Math.min(.07,(now-last)/1000) : 0;
      if (!still) time+=dt;
      strength=still ? 0 : strength+((hovering?1:0)-strength)*(1-Math.exp(-dt*6));
      last=now;
      contexts.forEach((plane,level)=>{
        if(!plane)return;
        const {ctx,gradient}=plane;
        ctx.clearRect(0,0,width,height);
        if(horizon){
          for(let i=0;i<72;i++){
            const t=i/71, peak=t*580, y=210+160*t;
            const left=peak-180+100*Math.sin(time*.82+t*4);
            const right=peak-220+115*Math.sin(time*.73-t*5);
            const mid=310+44*t+52*Math.sin(time*.68+t*3);
            const crest=520-peak/2+60*Math.sin(time+t);
            ctx.beginPath();
            ctx.moveTo(-20,y);
            ctx.bezierCurveTo(220,left,310,crest,700,mid);
            ctx.bezierCurveTo(1090,mid*2-crest,1160,right,1420,370-peak/4);
            ctx.stroke();
          }
        } else {
          const follow=1-Math.exp(-dt*(7+level*3));
          plane.x+=(plane.targetX-plane.x)*follow;
          plane.y+=(plane.targetY-plane.y)*follow;
          const interactive=strength>.008;
          let glow: CanvasGradient | undefined;
          if(interactive){
            glow=ctx.createRadialGradient(plane.x,plane.y,0,plane.x,plane.y,155);
            glow.addColorStop(0,'rgba(207,255,253,'+strength+')');
            glow.addColorStop(.5,'rgba(98,225,255,'+strength*.48+')');
            glow.addColorStop(1,'rgba(98,225,255,0)');
          }
          for(let i=0;i<=56;i++){
            const v=i/56;
            ctx.globalAlpha=.36+.64*v;
            ctx.beginPath();
            for(let j=0;j<=44;j++){
              const u=j/44;
              const x=260+(u-v)*215, y=tideHeight(level,u,v,time);
              const offset=interactive ? tideDisplacement(x-plane.x,y-plane.y,level,time)*strength : 0;
              ctx.lineTo(x,y+offset);
            }
            ctx.stroke();
            if(glow) {
              ctx.strokeStyle=glow;
              ctx.stroke();
              ctx.strokeStyle=gradient;
            }
          }
        }
      });
      if(!still) frame=requestAnimationFrame(draw);
    }
    function sync(){
      release();
      cancelAnimationFrame(frame);
      last=0;
      if(visible&&!document.hidden) frame=requestAnimationFrame(draw);
    }
    scenes.set(root, value=>{visible=value;sync();});
    observer.observe(root);
    document.addEventListener('visibilitychange',sync,{signal});
    document.addEventListener('portfolio:motion-change',sync,{signal});
    reduced.addEventListener('change',sync,{signal});
    signal.addEventListener('abort',()=>cancelAnimationFrame(frame));
  }
  signal.addEventListener('abort',()=>observer.disconnect());
}
