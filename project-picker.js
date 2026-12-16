// Both menus use their existing select elements as the source of truth.
(() => {
  const paths = {
    all:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
    dashboard:'M3 19V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2ZM8 16v-4m4 4V7m4 9v-6',
    web:'M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2ZM3 9h18M6.5 6.5h.1m3 0h.1',
    ramal:'M3 3v17h18M6 14l4-5 4 3 7-8m-5 0h5v5',
    teks:'M4 5h16v12H10l-5 4v-4H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm3 4h9m-9 4h6',
    wilayah:'M2 6l7-3 6 3 7-3v15l-7 3-6-3-7 3ZM9 3v15M15 6v15',
    ml:'M14.5 5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0ZM8 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Zm13 0a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0ZM11 7l-4.5 9m6.5-9 4.5 9M8 18h8',
    sliders:'M3 7h3m5 0h10M3 17h10m5 0h3M11 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Zm7 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z',
    arrow:'m6 9 6 6 6-6', check:'m4 12 5 5L20 6',
    risk:'M2 12h4l3-8 5 16 3-8h5',
    research:'m2 9 10-5 10 5-10 5Zm4 2v6q6 5 12 0v-6m4-2v7',
    report:'M5 3h14v18H5ZM8 8h8m-8 4h8m-8 4h4',
    shop:'M4 8h16l1 13H3ZM8 9V6a4 4 0 0 1 8 0v3'
  };
  const icon = id => '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[id]+'"/></svg>';
  const projectIcons=['research','teks','web','risk','ramal','wilayah','report','shop'];

  function mount(select){
    const topics = select.id==='filter';
    const source = select.closest('label');
    const menu = document.createElement('div');
    menu.className='project-picker '+(topics?'topics-picker':'study-picker');
    const listId=topics?'topic-list':'study-list';
    menu.innerHTML='<button type="button" class="picker-button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="'+listId+'"><span class="picker-symbol"></span><span class="picker-value"></span>'+icon('arrow')+'</button><div class="picker-popup" hidden><div class="picker-title" aria-hidden="true"><span></span><span></span></div><div role="listbox" class="picker-list" id="'+listId+'"></div></div>';
    const trigger=menu.querySelector('button');
    const popup=menu.querySelector('.picker-popup');
    const list=menu.querySelector('.picker-list');
    const heading=menu.querySelector('.picker-title');
    let active=-1, prefix='',lastKey=0;
    source.replaceWith(menu);
    if(topics)menu.querySelector('.picker-value').id='category';
    select.hidden=true;
    menu.append(select);

    function update(){
      const id=document.documentElement.lang==='id';
      const label=select.getAttribute('aria-label');
      trigger.setAttribute('aria-label',label);
      list.setAttribute('aria-label',label);
      const selected=select.selectedOptions[0];
      trigger.querySelector('.picker-value').textContent=topics?selected.text:(id?'Proyek':'Projects');
      trigger.querySelector('.picker-symbol').innerHTML=topics?icon(selected.value==='all'?'sliders':selected.value):icon('all');
      trigger.classList.toggle('filtered',topics&&selected.value!=='all');
      heading.firstElementChild.textContent=topics?(id?'Topik':'Topic'):(id?'Pilih proyek':'Choose project');
      heading.lastElementChild.textContent=topics?(id?'Proyek':'Projects'):'';
      list.replaceChildren(...Array.from(select.options,(opt,i)=>{
        const row=document.createElement('div');
        row.id=listId+'-'+i;
        row.className='picker-option';
        row.setAttribute('role','option');
        row.setAttribute('aria-selected',opt.selected);
        const glyph=topics?opt.value:projectIcons[i];
        row.innerHTML=icon(glyph||'report')+'<span class="picker-name"></span><span class="picker-check">'+(opt.selected?icon('check'):'')+'</span>';
        row.querySelector('.picker-name').textContent=opt.text;
        if(topics){
          const total=document.createElement('span');
          total.className='picker-count';
          total.textContent=opt.dataset.count;
          total.setAttribute('aria-hidden','true');
          row.append(total);
          const unit=id?'proyek':(opt.dataset.count==='1'?'project':'projects');
          row.setAttribute('aria-label',opt.text+', '+opt.dataset.count+' '+unit);
        }
        return row
      }));
      if(!popup.hidden)highlight(active);
    }
    function highlight(index){
      const row=list.children[index];
      if(!row)return;
      list.children[active]?.classList.remove('navigating');
      active=index;row.classList.add('navigating');
      trigger.setAttribute('aria-activedescendant',row.id);
      const r=row.getBoundingClientRect(), box=list.getBoundingClientRect();
      if(r.top<box.top)list.scrollTop+=r.top-box.top-4;
      else if(r.bottom>box.bottom)list.scrollTop+=r.bottom-box.bottom+4;
    }
    function position(){
      if(popup.hidden)return;
      const rect=trigger.getBoundingClientRect();
      const vh=window.visualViewport?.height||innerHeight;
      const vw=document.documentElement.clientWidth;
      const top=document.querySelector('header.at-opening')?.getBoundingClientRect().bottom||0;
      const below=vh-rect.bottom-20;
      const above=rect.top-Math.max(0,top)-20;
      const up=topics&&below<Math.min(420,list.scrollHeight+52)&&above>below;
      popup.classList.toggle('drop-up',up);
      popup.style.maxHeight=Math.max(126,up?above:below)+'px';
      const desired=topics&&vw<=645?rect.left:rect.right-popup.offsetWidth;
      popup.style.left=(Math.max(12,Math.min(vw-popup.offsetWidth-12,desired))-rect.left)+'px';
    }
    function close(){
      if(popup.hidden)return;
      popup.hidden=true;
      trigger.setAttribute('aria-expanded','false');
      trigger.removeAttribute('aria-activedescendant');
      prefix='';active=-1;
      list.querySelector('.navigating')?.classList.remove('navigating');
      window.removeEventListener('resize',position);
      window.removeEventListener('scroll',position);
      window.visualViewport?.removeEventListener('resize',position)
    }
    function open(){
      if(!popup.hidden)return;
      popup.hidden=false;
      trigger.setAttribute('aria-expanded','true');
      position();highlight(select.selectedIndex);
      window.addEventListener('resize',position);
      window.addEventListener('scroll',position,{passive:true});
      window.visualViewport?.addEventListener('resize',position)
    }
    function choose(index){
      close();trigger.focus({preventScroll:true});
      if(index===select.selectedIndex||!select.options[index])return;
      select.selectedIndex=index;
      select.dispatchEvent(new Event('change',{bubbles:true}));
    }
    trigger.onclick=()=>popup.hidden?open():close();
    trigger.onkeydown=e=>{
      if(e.metaKey||e.ctrlKey||e.isComposing)return;
      const key=e.key;
      if(key==='Tab'){close();return}
      if(key==='Escape'&&!popup.hidden){e.preventDefault();close();return}
      if(['Enter',' '].includes(key)){e.preventDefault();if(popup.hidden)open();else choose(active);return}
      if(['ArrowDown','ArrowUp','Home','End'].includes(key)){
        e.preventDefault();open();
        if(key==='Home')highlight(0);
        else if(key==='End')highlight(list.children.length-1);
        else highlight((active+(key==='ArrowDown'?1:-1)+list.children.length)%list.children.length);
      }else if(key.length===1&&key!=='/'&&!e.altKey){
        e.preventDefault();open();
        const now=performance.now();
        prefix=(now-lastKey<650?prefix:'')+key.toLocaleLowerCase();lastKey=now;
        const next=Array.from(select.options).findIndex(opt=>opt.text.toLocaleLowerCase().startsWith(prefix));
        if(next!==-1)highlight(next);
      }
    };
    list.onmousedown=e=>e.preventDefault();
    list.onclick=e=>{
      const option=e.target.closest('[role=option]');
      if(option)choose(Array.from(list.children).indexOf(option))
    };
    document.addEventListener('pointerdown',e=>{if(!menu.contains(e.target))close()});
    document.addEventListener('focusin',e=>{if(!menu.contains(e.target))close()});
    document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
    window.addEventListener('pagehide',close);
    select.addEventListener('choicesupdated',update);
    update()
  }
  function initPicker(){
    const field=document.querySelector('#filter, #topbar .case-row select');
    if(!field?.options.length || !field.closest('label')) return false;
    mount(field);
    return true;
  }
  // The homepage fills its select in main.js. Case pages may import this after DOMContentLoaded.
  if(!initPicker() && document.readyState!=='complete'){
    document.addEventListener('DOMContentLoaded',initPicker,{once:true});
  }
})();
