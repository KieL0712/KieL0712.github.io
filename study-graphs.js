/* SVG renderer shared by the portfolio and static project figures. */
function drawChart(id,rows,mode,ind,small=false){
 const W=small?348:640,H=small?330:344,
   L=(a,b)=>ind?a:b, fmt=(n,d=0)=>Number(n).toLocaleString(ind?'id-ID':'en-US',{minimumFractionDigits:d,maximumFractionDigits:d}),
   gold='var(--accent)',blue='var(--series-b)',teal='var(--positive)',red='var(--negative)',grey='var(--muted)',grid='var(--rule)',white='var(--ink)',
   fs=small?13:14,esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;');
 let body='';
 const txt=(x,y,s,c=grey,a='start',size=fs,bold=400)=>body+='<text x="'+x+'" y="'+y+'" text-anchor="'+a+'" font-size="'+size+'" font-weight="'+bold+'" fill="'+c+'">'+esc(s)+'</text>';
 const box=(x,y,w,h,c,r=3)=>body+='<rect x="'+x+'" y="'+y+'" width="'+Math.max(w,0)+'" height="'+Math.max(0,h)+'" rx="'+r+'" fill="'+c+'"/>';
 const line=(x,y,u,v,c=grid,b=1,d='')=>body+='<line x1="'+x+'" x2="'+u+'" y1="'+y+'" y2="'+v+'" stroke="'+c+'" stroke-width="'+b+'" stroke-dasharray="'+d+'"/>';
 const dot=(x,y,c,r=5)=>body+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="var(--surface)" stroke-width="1.4"/>';
 const legend=(x,y,c,s)=>{dot(x+5,y-5,c,5);txt(x+18,y,s,white)};
 const plot=(data,keys,colors,max,ticks,labels,unit='',log=false)=>{
  const x=i=>48+(W-72)*i/(data.length-1),y=v=>H-40-((log?Math.log10(v):v)/max)*(H-104);
  ticks.forEach(t=>{line(47,y(t),W-15,y(t));txt(40,y(t)+4,log?'10'+['⁰','¹','²','³','⁴','⁵','⁶','⁷'][Math.round(Math.log10(t))]:fmt(t)+unit,grey,'end',12)});
  data.forEach((r,i)=>{if(labels[i])txt(x(i),H-15,labels[i],grey,'middle',13)});
  keys.forEach((key,j)=>{
   data.forEach((r,i)=>{if(i)line(x(i-1),y(data[i-1][key]),x(i),y(r[key]),colors[j],j===0?3:2,j===1?'6 4':'')});
   data.forEach((r,i)=>{if(data.length<=10||labels[i])dot(x(i),y(r[key]),colors[j],j===0?5:4)});
  })
 };
 if(id===0){
  const hues=['var(--series-b)',gold,teal],labels=L(['Pra','Jeda','Pasca'],['Before','Break','After']);
  labels.forEach((s,i)=>legend(3+i*W/3,20,hues[i],s));
  if(!mode){
   const scale=t=>53+(W-60)*(Date.parse('2024-'+t.slice(5))-Date.parse('2024-04-01'))/864e5/153;
   ['04','05','06','07','08'].forEach((m,j)=>{const x=scale('2024-'+m+'-01');line(x,54,x,H-23);txt(x+2,48,L(['Apr','Mei','Jun','Jul','Agu'],['Apr','May','Jun','Jul','Aug'])[j])});
   [2026,2024,2023,2022].forEach((yr,i)=>{let y=75+i*62;txt(0,y+17,yr,white);
   rows.filter(r=>r.year===yr).forEach((r,j)=>{let x=scale(r.first_day),u=scale(r.last_day)+(W-60)/153;
    box(x,y,u-x-1,26,hues[j]);txt((x+u)/2,y+18,r.days,'var(--paper)','middle',13,700)})})
  }else{
   const labs=L(['Sen','Sel','Rab','Kam','Jum','Sab','Min'],['Mon','Tue','Wed','Thu','Fri','Sat','Sun']);
   const dx=(W-60)/7;labs.forEach((l,i)=>txt(58+dx*(i+.5),68,l,grey,'middle'));
   rows.slice(-3).forEach((r,i)=>{let y=85+i*77;txt(1,y+30,labels[i],white);
    ['mon','tue','wed','thu','fri','sat','sun'].forEach((d,j)=>{let x=58+dx*j;box(x,y,dx-4,48,i===2&&j===6?red:hues[i],5);txt(x+dx/2-2,y+30,r[d],'var(--onaccent)','middle',15,700)})})
  }
 }else if(id===1&&mode<2){
  // Audit of 510 labels: the stance on BSPS that a second reading found in each comment.
  const stance=[['stance_negative',red,L('mengkritik BSPS','criticize BSPS')],['stance_positive',teal,L('mendukung BSPS','support BSPS')],['stance_none',blue,L('sikapnya tidak jelas','no clear stance')]];
  if(!mode){
   const r=rows.find(r=>r.model_label==='negative'),cols=small?15:25,step=(W+4)/cols,side=step-4;
   stance.flatMap(([key,c])=>Array(r[key]).fill(c)).forEach((c,i)=>box((i%cols)*step,(small?6:12)+Math.floor(i/cols)*step,side,side,c,4));
   const base=(small?6:12)+Math.ceil(r.reviewed/cols)*step;
   stance.forEach(([key,c,name],i)=>{
    if(small){txt(40,base+25+i*29,r[key],c,'end',20,700);txt(50,base+24+i*29,name,white,'start',15);return}
    const x=i*W/3;
    txt(x,base+86,r[key],c,'start',58,700);txt(x+2,base+122,name,white,'start',19)
   })
  }else{
   stance.forEach(([,c,name],i)=>legend(3+(small?0:[0,205,410][i]),18+(small?i*22:0),c,name.charAt(0).toUpperCase()+name.slice(1)));
   const names={positive:L('Label positif','Labeled positive'),neutral:L('Label netral','Labeled neutral'),negative:L('Label negatif','Labeled negative')};
   rows.forEach((r,j)=>{
    const y=(small?98:72)+j*(small?80:94);let x=0;
    txt(0,y,names[r.model_label],white,'start',small?16:18,600);
    txt(W,y,fmt(r.reviewed)+L(' komentar',' comments'),grey,'end',small?14:15);
    stance.forEach(([key,c])=>{
     if(!r[key])return;
     const w=W*r[key]/r.reviewed;
     box(x,y+12,Math.max(w-2,3),small?32:38,c,4);
     if(w-2>String(r[key]).length*10+6)txt(x+(w-2)/2,y+(small?33:37),r[key],'var(--onaccent)','middle',small?15:17,700);
     x+=w
    })
   })
  }
 }else if(id===1){
  const names=L(['Positif','Netral','Negatif'],['Positive','Neutral','Negative']);
  const total=rows.reduce((s,r)=>s+r.comments,0),colors=[teal,blue,red];
  let x=2;
  rows.forEach((r,j)=>{let w=(W-4)*r.comments/total;box(x,18,w-2,31,colors[j],3);x+=w});
  txt(3,76,L('Jumlah komentar','Total comments'),grey,'start',small?17:19);
  txt(W-4,76,fmt(total),white,'end',23,700);
  rows.forEach((r,j)=>{
    const p=r.comments/total,y=122+j*85;
    txt(3,y,names[j],white,'start',small?17:20,600);
    txt(W-4,y,fmt(r.comments)+' · '+fmt(p*100,1)+'%',colors[j],'end',small?18:21,700);
    box(3,y+14,W-7,13,'var(--rule)',5);
    box(3,y+14,(W-7)*p,13,colors[j],4)
  });
 }else if(id===4){
  const fx=id===4, set=fx?rows.filter(r=>r.days===[20,5,1][mode]&&r.block===20):rows;
  const names=L(['Integritas','Kredit','Tukang','Kualitas','Biaya','Birokrasi','Sasaran','Manfaat'],['Integrity','Loans','Workers','Quality','Cost','Process','Targeting','Benefits']);
  const a=small?95:142,end=W-(small?53:73),lo=fx?-10:0,hi=fx?55:100,px=v=>a+(end-a)*(v-lo)/(hi-lo);
  const counts=!fx&&mode===1;
  txt(0,20,counts?L('Komentar negatif','Negative comments'):fx?L('Selisih RMSE log','Log RMSE difference'):L('Persentase negatif','Negative share'),white);
  txt(W-2,20,counts?L('Komentar','Count'):L('Interval 95%','95% interval'),grey,'end');
  (counts?[0,200,400]:fx?[-10,0,20,40]:[0,25,50,75,100]).forEach(v=>{
   let x=counts?a+v/450*(end-a):px(v);
   line(x,42,x,H-36,fx&&v===0?white:grid,1,fx&&v===0?'4 3':'');txt(x,H-15,fmt(v)+(counts?'':'%'),grey,'middle',12)
  });
  set.map((r,i)=>({...r,name:fx?['ARIMA','ETS','Boosting','RW + drift'][i]:names[i]})).sort((a,b)=>counts?b.critical-a.critical:0).forEach((r,i)=>{
   const y=42+(i+.5)*(H-80)/set.length, v=fx?r.rmse_delta_pct:r.percent,c=fx?(r.low_pct>0?red:teal):r.labeled<30?red:gold;
   txt(1,y+4,r.name,white,'start',fs);
   if(counts)box(a,y-7,(end-a)*r.critical/450,14,teal);
   else{
    const x=px(fx?r.low_pct:r.wilson_low_pct),u=px(fx?r.high_pct:r.wilson_high_pct);
    line(x,y,u,y,c,3);for(let b of [x,u])line(b,y-5,b,y+5,c,1.5);
    dot(px(v),y,c,5)
   }
   txt(W-1,y+4,counts?r.critical:fmt(v,1)+'%',counts?teal:c,'end',small?12:14,700)
  })
 }else if(id===2||id===5){
  const net=id===5, key=net?(mode?'settlement_gap_km2':'gap_km2'):'gap';
  const data=[...rows].sort((a,b)=>net?b[key]-a[key]:mode?b.completion_pct-a.completion_pct:b.gap-a.gap).slice(0,net?7:5);
  const max=net?data[0][key]:mode?100:25;
  txt(0,18,net?L('Wilayah tanpa 4G','Outside 4G coverage'):mode?L('Capaian','Target met'):L('Belum masuk','Outstanding reports'),white);
  txt(W,18,net?'km²':mode?'%':L('Jumlah','Count'),grey,'end');
  data.forEach((r,i)=>{
   let v=net?r[key]:mode?r.completion_pct:r.gap,y=48+i*(H-40)/data.length;
   let label=net?r.province:r.division.toLowerCase().replace(/\b\w/g,c=>c.toUpperCase()).replace('Upt Pald','UPT PALD');
   txt(0,y,label,white);txt(W-2,y,fmt(v,net&&mode||!net&&mode?1:0)+(!net&&mode?'%':''),white,'end',fs,700);
   box(0,y+8,W,net?9:14,grid);box(0,y+8,W*v/max,net?9:14,mode?teal:gold)
  })
 }else if(id===3){
  const data=rows.filter(r=>r.magnitude>=5&&r.magnitude<=9);
  const labs=data.map(r=>r.magnitude%1===0?'M '+r.magnitude:'');
  legend(3,19,mode?teal:gold,mode?L('Radius pencarian (km)','Search radius (km)'):L('Energi relatif terhadap M 5','Energy relative to M 5'));
  if(!mode)txt(W-1,40,L('Skala log','Log scale'),grey,'end',12);
  plot(data,mode?['radius_km']:['energy_vs_M5'],[mode?teal:gold],mode?140:6,mode?[0,35,70,105,140]:[1,10,100,1000,1e4,1e5,1e6],labs,'',!mode)
 }else if(id===6){
  legend(3,16,gold,L('Aktual','Observed'));legend(W*.38,16,blue,L('Komposisi 2021','2021 mix'));
  plot(rows,['observed_pct','fixed_mix_pct'],[gold,blue],40,[0,10,20,30,40],rows.map(r=>r.year),'%');
  rows.forEach((r,i)=>{const x=48+(W-72)*i/2;txt(x,H-40-r.observed_pct/40*(H-104)+23,fmt(r.observed_pct,1)+'%',gold,'middle',13);if(i>0)txt(x,H-54-r.fixed_mix_pct/40*(H-104),fmt(r.fixed_mix_pct,1)+'%',blue,'middle',13)})

 }
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+W+' '+H+'" font-family="var(--font)" role="img">'+body.replace(/(\d+\.\d{3})\d+/g,'$1')+'</svg>'
}
if(typeof module!=='undefined')module.exports=drawChart;
