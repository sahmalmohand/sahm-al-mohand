/* SAHM AL-MOHAND | GOLD XAU/USD EDUCATIONAL CHART */
document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('goldCandlestickChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const candles = [
    [2340,2348,2335,2345,42],[2345,2352,2341,2349,48],[2349,2351,2339,2342,39],
    [2342,2355,2340,2352,55],[2352,2359,2348,2356,62],[2356,2361,2350,2353,51],
    [2353,2364,2351,2360,67],[2360,2368,2357,2365,72],[2365,2367,2356,2359,58],
    [2359,2366,2354,2362,64],[2362,2365,2352,2355,49],[2355,2364,2353,2361,70]
  ];
  const enabled = { zones:true, ma:true, trend:true };
  const colors = { grid:'rgba(255,255,255,.07)', up:'#36BDB8', down:'#D5B45D', gold:'#E5C775', text:'#858C98' };
  const average = candles.map((c,i)=>{const a=candles.slice(Math.max(0,i-3),i+1);return a.reduce((s,x)=>s+x[3],0)/a.length;});
  function draw(){
    const rect=canvas.getBoundingClientRect(); if(!rect.width||!rect.height)return;
    const dpr=Math.min(devicePixelRatio||1,2); canvas.width=Math.round(rect.width*dpr);canvas.height=Math.round(rect.height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
    const w=rect.width,h=rect.height,p={l:18,r:58,t:22,b:32},pw=w-p.l-p.r,ph=h-p.t-p.b;
    const min=2328,max=2375, y=v=>p.t+(max-v)/(max-min)*ph, x=i=>p.l+(i+.5)*pw/candles.length;
    ctx.clearRect(0,0,w,h);ctx.fillStyle='#0D1016';ctx.fillRect(0,0,w,h);
    ctx.font='11px Arial';ctx.fillStyle=colors.text;ctx.textAlign='left';ctx.strokeStyle=colors.grid;
    for(let i=0;i<=5;i++){const v=min+(max-min)*i/5,yy=y(v);ctx.beginPath();ctx.moveTo(p.l,yy);ctx.lineTo(w-p.r,yy);ctx.stroke();ctx.fillText(v.toFixed(1),w-p.r+7,yy+4);}
    if(enabled.zones){[[2332,2337,'rgba(54,189,184,.10)','#36BDB8','Support'],[2364,2369,'rgba(213,180,93,.10)','#D5B45D','Resistance']].forEach(z=>{ctx.fillStyle=z[2];ctx.fillRect(p.l,y(z[1]),pw,y(z[0])-y(z[1]));ctx.strokeStyle=z[3];ctx.setLineDash([5,4]);ctx.strokeRect(p.l,y(z[1]),pw,y(z[0])-y(z[1]));ctx.setLineDash([]);ctx.fillStyle=z[3];ctx.fillText(z[4],p.l+8,y(z[1])+14);});}
    if(enabled.trend){ctx.beginPath();ctx.setLineDash([6,5]);ctx.strokeStyle='rgba(235,235,235,.55)';ctx.moveTo(x(0),y(candles[0][3]));ctx.lineTo(x(11),y(candles[11][3]));ctx.stroke();ctx.setLineDash([]);}
    if(enabled.ma){ctx.beginPath();ctx.strokeStyle=colors.gold;ctx.lineWidth=2;average.forEach((v,i)=>i?ctx.lineTo(x(i),y(v)):ctx.moveTo(x(i),y(v)));ctx.stroke();}
    const slot=pw/candles.length,cw=Math.min(19,slot*.45),base=h-5,maxVol=Math.max(...candles.map(c=>c[4]));
    candles.forEach((c,i)=>{const up=c[3]>=c[0],color=up?colors.up:colors.down;ctx.fillStyle=up?'rgba(54,189,184,.22)':'rgba(213,180,93,.2)';ctx.fillRect(x(i)-cw/2,base-c[4]/maxVol*22,cw,c[4]/maxVol*22);ctx.strokeStyle=color;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(x(i),y(c[1]));ctx.lineTo(x(i),y(c[2]));ctx.stroke();ctx.fillStyle=up?color:'rgba(213,180,93,.15)';ctx.fillRect(x(i)-cw/2,Math.min(y(c[0]),y(c[3])),cw,Math.max(2,Math.abs(y(c[0])-y(c[3]))));ctx.strokeRect(x(i)-cw/2,Math.min(y(c[0]),y(c[3])),cw,Math.max(2,Math.abs(y(c[0])-y(c[3]))));});
  }
  document.querySelectorAll('[data-gold-indicator]').forEach(btn=>btn.addEventListener('click',()=>{const key=btn.dataset.goldIndicator;enabled[key]=!enabled[key];btn.classList.toggle('is-active',enabled[key]);btn.setAttribute('aria-pressed',String(enabled[key]));draw();}));
  new ResizeObserver(draw).observe(canvas.parentElement); window.addEventListener('resize',draw); draw();
});
