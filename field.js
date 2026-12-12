function makeField(ctx) {
 let seed=24;
 const rand=()=>((seed=seed*16807%2147483647)/2147483647);
 const dust=Array.from({length:2400},()=>[rand(),rand(),rand(),rand()]);
 const {exp,sin,cos,PI,abs,pow}=Math, tau=2*PI;
 function line(x,z,t,mode) {
   const a = x*7.6, b=z*5;
   if(mode===1) return .49+.30*sin(8*x-3.7*z+t*1.4)*(.25+.75*sin(3*x))+.12*cos(4*x+5*z-t)+.05*sin(z*12+x*11+t);
   if(mode===2) return .21+z*.57+.10*sin(21*x+sin(z*4+t)*4-t*1.5)*cos(5*z+t)+.07*cos(x*10+b+t);
   let d=x-.65-.115*sin(z*6+t*.6)-.045*cos(z*14-t*.9);
   let peak=exp(-d*d*32-10*(z-.35)**2);
   return .46 + z*.41 - .39*peak +.075*sin(a*1.46+b*1.7-t) +.045*sin(a*1.91-b*1.45+t*.77)+.028*cos(a*3+b*2.75+t*.8)+.011*sin(a*5.7-b*4.4+t);
 }
 function paint(w,h,t,m,dx=0,dy=0,small=false) {
   ctx.clearRect(0,0,w,h);
   ctx.save();
   ctx.globalCompositeOperation='lighter';
   const cols=small?136:246,rows=small?80:124;
   const color=['#ca6210','#ff9e17','#ffcb40','#ffdf80','#fff2ba'];
   for(let k=0;k<2;k++){
    let x=w*(.65+.06*sin(t+k*3)),y=h*(.48+k*.11),r=w*(k?.48:.26);
    const glow=ctx.createRadialGradient(x,y,0,x,y,r);
    glow.addColorStop(0,k?'#ff780008':'#ff920016');glow.addColorStop(1,'#ff840000');
    ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
   }
   ctx.fillStyle='#ffbd36';
   for(const [u,v,f,p] of dust){
     const x=u+.024*sin(t*f+20*v)+dx*.03*f, y=v+.04*cos(t*p+u*12)+dy*.04*p;
     const size=(.45+1.65*f**5)*(small?.76:1);
     ctx.globalAlpha=(.19+.8*p**2)*(.56+.44*sin(t*f*2+44*u))*(1-abs(y-.5)*1.7);
     ctx.fillRect(w*x,h*y,size,size)
   }
   let old=new Float32Array(cols+1);
   for(let j=0;j<=rows;j++){
    const z=j/rows;
    let depth=sin(z*3.14159)**.59;
    let row=[];
    let xx=-1;
    ctx.beginPath();
    for(let i=0;i<=cols;i++) {
     const u=i/cols;
     const x= u*1.12-.06+.035*sin(z*5+u*5+t*.65)+dx*.05*(z-.5);
     const y=line(x,z,t,m)+dy*(z-.5)*.13+dx*.03*sin(x*5+z*3);
     const sx=x*w,sy=y*h;
     if(xx<0)ctx.moveTo(sx,sy);else ctx.lineTo(sx,sy);
     xx=sx;
     const slope=(y-old[i])*rows;
     old[i]=y;
     const light= .22+.35*exp(-slope*slope*4)+.22*(1+sin(x*12-z*8+t))+.18*cos(z*13+t+x*3);
     row.push([sx,sy,light]);
    }
    ctx.lineWidth=(small?.36:.54);
    ctx.strokeStyle='#ffb31c';
    ctx.globalAlpha=depth*(.058+.095*(.5+.5*sin(z*16+t)))+(j%11===0?.085:0);
    ctx.stroke();
    for(let i=0;i<=cols;i++){
     let [x,y,l]=row[i];
     let f=l*depth;
     if(f<.03)continue;
     const size=(.7+1.12*l+.48*z)*(small?.70:1);
     ctx.fillStyle=color[Math.min(4,Math.floor(l*4.2))];
     ctx.globalAlpha=Math.min(.95,f*.96);
     ctx.fillRect(x-size/2,y-size/2,size,size);
    }
   }
   ctx.restore();
 }
 return paint
}
if(typeof module!=='undefined') module.exports=makeField;
