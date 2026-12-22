// Dot views for the two pipelines in the Data engineering section. Each dot stands for a fixed number of records.
// events: storebook/results/quality.csv, one value per day from 1 Nov 2020 to 31 Jan 2021.
// sessions: storebook/results/daily.csv, one row per day from 30 Nov to 24 Jan. Five sources (organic, direct,
// unknown, referral, CPC) for desktop, then mobile, then tablet.
// scores: projects/pengadaan-indonesia/outputs/instansi.csv, agencies per two-point band from 0 to 100.
(() => {
  const root=document.getElementById('engineering');
  if(!root)return;
  const events=[
    31272,48388,61672,51866,51952,49004,34309,30137,44756,51195,51941,49166,50358,34039,31195,49320,59789,55456,53932,
    57894,41980,36446,52844,62971,64469,54681,54254,44643,42169,70614,71804,66832,71689,69393,49528,42828,71632,92199,
    82315,80855,75780,56146,46886,66082,72774,67497,63887,56742,37342,30071,42623,44519,40040,26139,21355,22121,22496,
    32576,33975,30062,24537,22096,23599,24743,31395,42827,56076,44473,41201,31630,27429,38144,48498,45541,45685,40405,
    30261,27064,32358,50474,64109,52686,49922,34322,31702,41718,42232,48665,43131,40877,30395,26489
  ];
  const sessions=[
    [915,578,581,492,127,596,391,385,318,94,49,20,17,15,5],[969,655,582,588,108,667,449,433,331,94,34,24,24,24,1],
    [921,654,606,497,135,679,404,359,353,75,45,25,28,16,4],[1040,705,611,572,144,728,439,402,342,80,34,25,28,27,5],
    [958,644,525,481,126,624,435,401,343,73,36,28,23,12,5],[645,496,420,336,108,507,335,287,240,62,22,16,10,8,6],
    [620,417,400,355,80,457,326,290,229,69,27,17,22,16,2],[1041,751,694,564,136,731,503,443,391,95,34,19,19,22,8],
    [1512,1029,918,791,184,992,676,630,513,142,49,45,43,31,7],
    [1246,821,770,683,132,872,558,509,427,106,37,40,35,37,9],[1128,819,759,662,160,767,521,517,429,102,39,32,25,24,9],
    [1072,756,708,596,148,747,463,494,394,107,41,24,26,25,6],[816,562,516,458,105,551,353,335,264,86,40,15,14,16,4],
    [774,514,411,345,95,551,340,293,232,68,30,18,18,7,3],[1037,719,557,500,128,700,447,414,381,84,41,35,28,23,4],
    [1110,789,684,612,159,765,488,491,431,88,36,34,29,16,9],[1063,747,664,619,155,769,505,441,368,80,31,26,28,24,8],
    [1033,725,649,544,149,734,490,452,373,98,26,31,22,13,6],[951,676,542,489,102,672,452,408,338,84,42,29,22,16,1],
    [692,506,413,320,100,483,366,292,270,73,22,20,13,13,4],[705,442,393,333,76,441,306,269,198,61,18,17,16,10,3],
    [787,504,487,432,105,532,385,337,283,54,39,22,17,19,3],[752,478,476,373,100,544,353,341,280,56,29,16,14,24,2],
    [672,445,429,336,72,490,322,289,249,70,25,19,13,10,2],[554,364,322,268,76,399,255,238,193,65,18,15,20,6,5],
    [545,338,294,286,87,380,237,201,163,56,19,16,14,8,1],[569,367,307,234,77,379,265,209,165,48,18,15,12,10,1],
    [570,366,294,256,66,384,233,216,176,57,21,13,14,10,1],[682,478,389,323,93,469,296,259,235,54,32,13,14,14,5],
    [689,478,408,312,89,483,334,280,211,63,34,16,14,20,4],[629,438,355,368,85,460,303,231,220,44,34,14,19,7,6],
    [558,349,285,253,70,372,248,214,147,42,29,19,15,12,6],[490,336,267,202,64,314,221,190,135,38,9,13,13,14,2],
    [589,396,325,256,94,360,233,196,172,43,24,11,10,9,10],[582,385,357,262,60,389,242,222,191,48,21,12,7,6,1],
    [684,486,383,326,100,461,287,274,223,63,26,23,18,12,1],[911,577,504,425,116,685,437,336,315,76,35,21,22,20,5],
    [1251,821,700,607,157,840,555,459,380,101,37,40,31,13,3],[1003,619,546,406,118,650,418,371,322,83,36,34,25,23,6],
    [834,568,514,422,111,613,419,317,284,66,37,28,20,23,6],[679,430,354,318,77,475,315,265,225,55,19,16,17,10,3],
    [618,399,323,256,91,432,294,283,187,55,25,11,13,8,7],[793,514,489,357,86,567,368,331,282,72,34,20,19,16,5],
    [924,624,578,445,113,669,439,393,348,85,32,27,20,20,4],[884,628,527,446,135,636,447,396,306,77,25,25,19,14,5],
    [897,605,501,410,108,576,419,344,324,77,36,23,22,18,3],[777,577,455,377,92,556,352,331,269,65,32,20,15,14,3],
    [613,440,346,317,67,460,316,262,224,46,29,18,20,15,4],[655,416,349,295,70,411,261,235,181,53,26,14,5,11,6],
    [759,470,452,332,96,500,325,292,254,57,20,23,15,11,4],[865,550,463,415,112,560,382,350,326,63,36,23,23,17,2],
    [949,654,601,476,114,658,439,393,344,79,40,24,15,13,6],[899,618,562,479,135,662,417,384,329,87,41,28,22,21,3],
    [823,556,493,429,123,513,380,310,317,72,20,21,21,8,3],[618,414,370,302,83,398,300,276,241,60,27,13,17,9,4],
    [609,422,342,313,85,383,252,218,205,56,23,18,14,13,2]
  ];
  const scores=[0,0,0,0,1,0,3,4,3,7,4,7,14,10,14,23,11,25,16,25,15,23,18,24,21,26,16,25,22,18,25,25,12,16,10,15,9,14,9,10,4,3,5,3,1,0,2,1,0,0];
  const html=document.documentElement;
  const calm=matchMedia('(prefers-reduced-motion: reduce)');
  const t=(id,en)=>html.lang==='id'?id:en;
  const num=v=>Math.round(v).toLocaleString(html.lang==='id'?'id-ID':'en-US');
  const add=(a,b)=>a+b;
  const DIM=0,BLUE=1,RED=2;
  const FLIGHT=1500,STAY=4600;

  // Round running totals so the dots always add up to the rounded total.
  const toDots=(values,size)=>{
    let sum=0,used=0;
    return values.map(v=>{sum+=v;const n=Math.round(sum/size)-used;used+=n;return n})
  };
  // Largest square pitch that fits n dots in the box, filled column by column.
  const grid=(n,W,H)=>{
    let p=0,rows=1;
    for(let c=1;c<=n;c++){
      const r=Math.ceil(n/c),q=Math.min(W/c,H/r);
      if(q>p){p=q;rows=r}
    }
    const cols=Math.ceil(n/rows),x=(W-cols*p)/2,y=(H-rows*p)/2;
    return {p,at:k=>[x+(Math.floor(k/rows)+.5)*p,y+(k%rows+.5)*p]}
  };
  // A fixed shuffle, so the scattered dots look the same on every visit.
  const noise=i=>{const v=Math.sin(i*127.1+11.7)*43758.5453;return v-Math.floor(v)};
  const shuffle=(n,seed)=>Array.from({length:n},(_,i)=>i).sort((a,b)=>noise(a+seed)-noise(b+seed));

  /* Storebook: 1 dot = 1,000 events or sessions */
  const eventDots=toDots(events,1000);
  const FIRST=29;
  const sessionDots=toDots(sessions.map(row=>row.reduce(add)),1000);
  const sessionStart=sessionDots.map((n,d)=>sessionDots.slice(0,d).reduce(add,0));
  const SESSIONS=sessionDots.reduce(add);
  const particles=eventDots.flatMap((n,day)=>Array.from({length:n},(_,j)=>({day,j,week:day-FIRST})));
  const busiest=Math.max(...sessions.flat());
  const pick=(count,seed)=>new Set(shuffle(SESSIONS,seed).slice(0,count));
  const carts=pick(12,1843),productPages=pick(26,2989);
  function sessionGrid(W,H,set,lit){
    const g=grid(SESSIONS,W,H);
    particles.forEach(({day,j,week},i)=>{
      if(week<0||week>=sessions.length){
        set(i,(day+.5)*W/events.length,H+12,1,1,0,DIM);
        return
      }
      const k=sessionStart[week]+j%sessionDots[week];
      const on=!lit||lit.has(k),r=g.p*(!lit?.34:on?.44:.17);
      set(i,...g.at(k),r,r,j<sessionDots[week]?(on?1:.75):0,on?BLUE:DIM)
    })
  }
  const store=[
    {count:4295584,unit:['event','events'],
     note:['1 titik = 1.000 event. Tiap kolom adalah satu hari.','1 dot = 1,000 events. Each column is one day.'],
     place(W,H,set,label){
      const base=H-24,px=W/events.length,py=base/Math.max(...eventDots),r=Math.min(px,py)*.43;
      particles.forEach(({day,j},i)=>set(i,(day+.5)*px,base-(j+.5)*py,Math.min(px*.36,r*1.5),r,1,BLUE));
      label('1 Nov 2020',0,H-4,'left');label('31 Jan 2021',W,H-4,'right')
     }},
    {count:229956,unit:['sesi','sessions'],
     note:['1 titik = 1.000 sesi, dari 30 November sampai 24 Januari.','1 dot = 1,000 sessions, November 30 to January 24.'],
     place(W,H,set){sessionGrid(W,H,set)}},
    {count:11836,unit:['keranjang','carts'],
     note:['Titik biru: sesi yang dipakai untuk model, sekitar 12 dari 230.','Blue dots: the sessions used for the model, about 12 in 230.'],
     place(W,H,set){sessionGrid(W,H,set,carts)}},
    {count:25786,unit:['sesi yang membuka halaman produk','sessions with a product page view'],
     note:['Titik biru: sekitar 26 dari 230 sesi.','Blue dots: about 26 in 230 sessions.'],
     place(W,H,set){sessionGrid(W,H,set,productPages)}},
    {count:840,unit:['baris di tabel harian','rows in the daily table'],
     note:['1 kotak = 1 baris. Makin kuat warnanya, makin banyak sesinya.','1 cell = 1 row. A stronger color means more sessions.'],
     place(W,H,set,label){
      const small=W<460,left=small?56:68,base=H-24,week=small?3:6,group=small?8:12;
      const cw=(W-left-7*week)/56,ch=(base-2*group)/15;
      const row=k=>k*ch+Math.floor(k/5)*group;
      particles.forEach(({j,week:d},i)=>{
        if(d<0||d>=sessions.length){set(i,W/2,H+12,1,1,0,DIM);return}
        const k=j%15,v=sessions[d][k];
        set(i,left+d*cw+Math.floor(d/7)*week+cw/2,row(k)+ch/2,cw*.42,ch/2-Math.min(1.5,ch*.09),j<15?.08+.92*Math.sqrt(v/busiest):0,BLUE,1)
      });
      ['Desktop',t('Ponsel','Mobile'),'Tablet'].forEach((name,k)=>label(name,0,row(k*5+2)+ch/2+4,'left'));
      label('30 Nov',left,H-4,'left');label('24 Jan',W,H-4,'right')
     }}
  ];

  /* Public tenders: 1 dot = 100 tenders, then 1 dot = 1 agency */
  const years=[2021,2022,2023],perYear=[96382,85534,75619],near=[21421,22306,22946];
  const yearDots=toDots(perYear,100),nearDots=near.map(v=>Math.round(v/100));
  const KEPT=yearDots.reduce(add),DROPPED=3,TENDERS=KEPT+DROPPED;
  const AGENCIES=scores.reduce(add);
  const agencyAt=scores.flatMap((n,band)=>Array.from({length:n},(_,j)=>[band,j]));
  const order=shuffle(TENDERS,0);
  function yearBlocks(W,H,set,label,flagged){
    const gap=W*.07,bw=(W-2*gap)/3,base=H-24,room=base-26;
    let cols=6;
    while(Math.ceil(yearDots[0]/cols)*bw/cols>room)cols++;
    const p=bw/cols,r=p*.36;
    let i=0;
    yearDots.forEach((n,y)=>{
      for(let k=0;k<n;k++,i++){
        const on=!flagged||k<nearDots[y];
        set(i,y*(bw+gap)+(k%cols+.5)*p,base-(Math.floor(k/cols)+.5)*p,on?r:r*.72,on?r:r*.72,on?1:.6,on?BLUE:DIM)
      }
      const x=y*(bw+gap)+bw/2,top=base-Math.ceil(n/cols)*p-9;
      label(String(years[y]),x,H-4,'center');
      label(flagged?(100*near[y]/perYear[y]).toFixed(1).replace('.',t(',','.'))+'%':num(perYear[y]),x,top,'center',1)
    });
    for(let k=0;k<DROPPED;k++,i++){
      const s=Math.max(3.5,r*1.25);
      set(i,W-s-k*s*3,flagged?-14:s+1,s,s,flagged?0:1,RED)
    }
  }
  // Dot-matrix files: braces, table rows and bars.
  const brace=['...##...##...','...#.....#...','...#..#..#...','..#.......#..','...#..#..#...','...#.....#...','...##...##...'];
  const files=[
    ['metrics.json',(c,r)=>brace[r-5]?.[c]==='#'],
    ['instansi.csv',(c,r)=>r===4?c>1&&c<11:r>5&&r<15&&r%2===0&&c>1&&c<11&&c!==5&&c!==8],
    ['ringkasan.png',(c,r)=>r<15&&c%4!==0&&r>[10,8,5][Math.floor(c/4)]]
  ];
  const fileDots=files.flatMap(([,ink],f)=>Array.from({length:221},(_,k)=>[f,k%13,Math.floor(k/13)])
    .filter(([,c,r])=>c-9<=r).map(([,c,r])=>[f,c,r,ink(c,r)]));
  const tenders=[
    {count:257880,unit:['tender selesai','completed tenders'],
     note:['1 titik = 100 tender dari tiga arsip tahunan.','1 dot = 100 tenders from three yearly archives.'],
     place(W,H,set){
      const g=grid(TENDERS,W,H);
      for(let i=0;i<TENDERS;i++){
        const [x,y]=g.at(order[i]),r=g.p*(.2+.2*noise(i+900));
        const keep=(v,max)=>Math.max(r,Math.min(max-r,v));
        set(i,keep(x+(noise(i+300)-.5)*g.p*2.6,W),keep(y+(noise(i+600)-.5)*g.p*2.6,H),r,r,.45+.55*noise(i+1200),BLUE)
      }
     }},
    {count:257535,unit:['tender setelah dibersihkan','tenders after cleaning'],
     note:['1 titik = 100 tender. Titik merah: 345 data yang dibuang.','1 dot = 100 tenders. Red dots: the 345 records removed.'],
     place(W,H,set,label){yearBlocks(W,H,set,label,false)}},
    {count:66673,unit:['tender mendekati HPS','tenders near the estimate'],
     note:['Titik biru: nilai kontraknya minimal 99% dari HPS.','Blue dots: contracts worth at least 99% of the estimate.'],
     place(W,H,set,label){yearBlocks(W,H,set,label,true)}},
    {count:539,unit:['instansi yang diberi skor','agencies with a score'],
     note:['1 titik = 1 instansi. Makin ke kanan, makin tinggi skornya.','1 dot = 1 agency. Scores increase from left to right.'],
     place(W,H,set,label){
      const base=H-24,px=W/scores.length,py=Math.min(base/Math.max(...scores),px*1.15),r=Math.min(px,py)*.42;
      for(let i=0;i<TENDERS;i++){
        const [band,j]=agencyAt[i%AGENCIES];
        set(i,(band+.5)*px,base-(j+.5)*py,r,r,i<AGENCIES?.3+.7*band/scores.length:0,BLUE)
      }
      label('0',0,H-4,'left');label('50',W/2,H-4,'center');label('100',W,H-4,'right')
     }},
    {count:3,unit:['file hasil','output files'],
     note:['Ketiganya dibuat ulang tiap kali workflow berjalan.','The workflow rebuilds all three on every run.'],
     place(W,H,set,label){
      const third=W/3,p=Math.min(third*.88/13,(H-34)/17),x=(third-13*p)/2,y=(H-30-17*p)/2;
      for(let i=0;i<TENDERS;i++){
        const [f,c,r,on]=fileDots[i%fileDots.length],s=p*(on?.42:.24);
        set(i,f*third+x+(c+.5)*p,y+(r+.5)*p,s,s,i<fileDots.length?(on?1:.7):0,on?BLUE:DIM)
      }
      files.forEach(([name],f)=>label(name,(f+.5)*third,y+17*p+20,'center',2))
     }}
  ];

  const glyph={
    play:'<path fill="currentColor" d="M7 4.5l12 7.5-12 7.5z"/>',
    pause:'<path fill="currentColor" d="M6.5 5h4v14h-4zM13.5 5h4v14h-4z"/>',
    again:'<path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M5 5v5h5M5.6 10a7.5 7.5 0 1 1-1 4.5"/>'
  };
  const ease=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;

  function flow(article,views,total){
    const stage=article.querySelector('.pipe-stage'),list=article.querySelector('.pipe-steps');
    const items=[...list.children],buttons=items.map(li=>li.querySelector('button'));
    stage.innerHTML=`<div class="stage-head"><strong></strong><code></code><span></span></div>
      <div class="stage-plot"><canvas aria-hidden="true"></canvas></div><p class="stage-note"></p>
      <div class="stage-bar"><button type="button"></button><div aria-hidden="true">${views.map(()=>'<i></i>').join('')}</div></div>`;
    article.classList.add('live');
    const find=s=>stage.querySelector(s);
    const plot=find('.stage-plot'),canvas=find('canvas'),ctx=canvas.getContext('2d');
    const play=find('.stage-bar button'),marks=[...stage.querySelectorAll('.stage-bar i')];
    // x, y, half width, half height and opacity for every dot.
    const make=()=>Array.from({length:5},()=>new Float32Array(total));
    const now=make(),from=make(),to=make();
    const tone=new Uint8Array(total),nextTone=new Uint8Array(total),square=new Uint8Array(total),nextSquare=new Uint8Array(total);
    const lag=new Float32Array(total),swing=new Float32Array(total);
    let W=0,H=0,labels=[],step=0,shown=views[0].count,startCount=shown,began=0,frame=0,timer=0;
    let playing=false,started=false,waiting=false,primed=false,colors;
    const paint=()=>{const s=getComputedStyle(html),c=n=>s.getPropertyValue(n).trim();colors={dots:[c('--stroke'),c('--accent'),c('--negative')],text:c('--body'),strong:c('--ink')}};
    function layout(){
      labels=[];
      views[step].place(W,H,(i,x,y,w,h,a,k,s=0)=>{
        to[0][i]=x;to[1][i]=y;to[2][i]=w;to[3][i]=h;to[4][i]=a;nextTone[i]=k;nextSquare[i]=s
      },(text,x,y,align,style=0)=>labels.push({text,x,y,align,style}))
    }
    function draw(p){
      ctx.clearRect(0,0,W,H);
      const groups=new Map();
      for(let i=0;i<total;i++){
        const a=now[4][i];
        if(a<.03)continue;
        const key=tone[i]*100+Math.ceil(a*20);
        let path=groups.get(key);
        if(!path)groups.set(key,path=new Path2D());
        const x=now[0][i],y=now[1][i];
        let w=now[2][i],h=now[3][i];
        // In motion, tiny dots become squares of the same area and ovals become circles. Phones draw those much faster.
        const tiny=p<1&&w<1.8&&!square[i];
        if(tiny){w*=.89;h*=.89}
        if(tiny||square[i])path.rect(x-w,y-h,2*w,2*h);
        else{path.moveTo(x+w,y);p<1||w===h?path.arc(x,y,w,0,7):path.ellipse(x,y,w,h,0,0,7)}
      }
      [...groups].sort((a,b)=>a[0]-b[0]).forEach(([key,path])=>{
        ctx.fillStyle=colors.dots[Math.floor(key/100)];ctx.globalAlpha=key%100/20;ctx.fill(path)
      });
      ctx.globalAlpha=Math.max(0,(p-.6)/.4);
      for(const l of labels){
        const size=l.style===2?Math.min(13,W/3/8.6):W<460?12:13;
        ctx.font=l.style===2?`400 ${size}px SlipMono,monospace`:`${l.style?600:400} ${size}px Opening,Arial,sans-serif`;
        ctx.fillStyle=l.style?colors.strong:colors.text;ctx.textAlign=l.align;ctx.fillText(l.text,l.x,l.y)
      }
      ctx.globalAlpha=1
    }
    function settle(){
      for(let f=0;f<5;f++)now[f].set(to[f]);
      tone.set(nextTone);square.set(nextSquare);stage.classList.remove('moving');
      shown=views[step].count;find('strong').textContent=num(shown);draw(1)
    }
    // Before the first playback the dots wait below the plot and the count is zero.
    function prime(){
      for(let i=0;i<total;i++){now[0][i]=to[0][i];now[1][i]=H+10+noise(i)*30;now[2][i]=to[2][i];now[3][i]=to[3][i];now[4][i]=0}
      primed=true;shown=0;find('strong').textContent='0';marks[0].className='';stage.classList.add('moving');draw(0)
    }
    const still=()=>primed?prime():settle();
    function tick(time){
      began||=time;
      const p=Math.min(1,(time-began)/FLIGHT);
      if(p===1){frame=0;settle();return}
      for(let i=0;i<total;i++){
        const e=ease(Math.min(1,Math.max(0,(p-lag[i])/.62)));
        for(let f=0;f<4;f++)now[f][i]=from[f][i]+(to[f][i]-from[f][i])*e;
        now[1][i]+=swing[i]*Math.sin(Math.PI*e);
        // Merging dots fade at the end of the trip, new ones appear at the start.
        const a=from[4][i],b=to[4][i];
        now[4][i]=a+(b-a)*(b<a?Math.pow(e,6):1-Math.pow(1-e,4));
        if(e>.5){tone[i]=nextTone[i];square[i]=nextSquare[i]}
      }
      shown=startCount+(views[step].count-startCount)*ease(p);
      find('strong').textContent=num(shown);
      draw(p);frame=requestAnimationFrame(tick)
    }
    function words(){
      const v=views[step],k=html.lang==='id'?0:1;
      find('.stage-head span').textContent=v.unit[k];
      find('code').textContent=buttons[step].querySelector('span').textContent;
      find('.stage-note').textContent=v.note[k];
      const last=step===views.length-1;
      const [shape,name]=playing?['pause',t('Jeda','Pause')]:last?['again',t('Putar ulang','Replay')]:['play',t('Putar','Play')];
      play.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+glyph[shape]+'</svg>';
      play.setAttribute('aria-label',name+': '+article.querySelector('h3').textContent);play.title=name
    }
    function mark(){
      items.forEach((li,i)=>{li.classList.toggle('on',i===step);li.classList.toggle('past',i<step);buttons[i].setAttribute('aria-expanded',i===step)});
      marks.forEach((m,i)=>m.className=i<step?'past':i===step?'on':'');
      stage.classList.toggle('playing',playing);
      words()
    }
    function go(k){
      step=k;primed=false;mark();layout();
      cancelAnimationFrame(frame);frame=0;
      if(calm.matches||!W){settle();return}
      for(let f=0;f<5;f++)from[f].set(now[f]);
      // Dots leave from left to right. The further they travel, the more they drift on the way.
      for(let i=0;i<total;i++){
        lag[i]=.34*Math.min(1,Math.max(0,from[0][i]/W));
        swing[i]=(noise(i)-.5)*Math.min(46,H*.14,3+.5*Math.hypot(to[0][i]-from[0][i],to[1][i]-from[1][i]))
      }
      stage.classList.add('moving');
      startCount=shown;began=0;frame=requestAnimationFrame(tick)
    }
    function next(){
      if(step===views.length-1){stop();return}
      go(step+1);queue()
    }
    function queue(){clearTimeout(timer);timer=setTimeout(next,step===views.length-1?FLIGHT:STAY)}
    function run(k){playing=true;waiting=false;go(k);queue()}
    function stop(){playing=false;clearTimeout(timer);mark()}
    buttons.forEach((b,i)=>b.onclick=()=>{started=true;waiting=false;stop();if(i!==step||primed)go(i)});
    play.onclick=()=>{
      started=true;waiting=false;
      if(playing)stop();else run(primed||step===views.length-1?0:step+1)
    };
    // The open step changes during playback. Keep the list as tall as its longest step.
    function measure(){
      const bodies=items.map(li=>li.querySelector('.step-body>div').scrollHeight);
      list.style.minHeight=Math.ceil(buttons.reduce((s,b)=>s+b.offsetHeight,0)+Math.max(...bodies))+'px'
    }
    function size(){
      const box=plot.getBoundingClientRect();
      if(!box.width||!box.height)return;
      const dpr=Math.min(2,devicePixelRatio||1);
      W=box.width;H=box.height;
      canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);
      ctx.setTransform(dpr,0,0,dpr,0,0);
      layout();if(!frame)still();measure()
    }
    paint();mark();size();
    new ResizeObserver(size).observe(plot);
    document.fonts?.ready.then(size);
    new MutationObserver(changes=>{
      paint();
      if(changes.some(c=>c.attributeName==='lang')){words();layout();measure()}
      if(!frame)still()
    }).observe(html,{attributes:true,attributeFilter:['lang','data-theme']});
    if(!('IntersectionObserver' in window))return;
    new IntersectionObserver(entries=>{
      if(calm.matches)return;
      const {isIntersecting,intersectionRatio}=entries[entries.length-1],visible=intersectionRatio>=.5;
      if(!started){
        if(isIntersecting)prime();
        if(visible){started=true;run(0)}
      }else if(visible&&waiting)run(step);
      else if(!visible&&playing){stop();waiting=true}
    },{threshold:[0,.5]}).observe(plot)
  }
  const pipes=root.querySelectorAll('.pipe');
  flow(pipes[0],store,particles.length);
  flow(pipes[1],tenders,TENDERS);
})();
