(() => {
  const one = (selector, root = document) => root.querySelector(selector);
  const all = (selector, root = document) => [...root.querySelectorAll(selector)];
  const mode = one('#mode');
  mode.addEventListener('click', () => {
    const next = document.documentElement.dataset.mode === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.mode = next;
    try { localStorage.setItem('ht-mode', next) } catch (_) {}
  });

  const viewer = one('#large'), search = one('#searchBox'), query = one('#query');
  function enlarge(img, caption) {
    const copy = one('img', viewer);
    copy.src = img.currentSrc || img.src;
    copy.alt = img.alt;
    one('p', viewer).textContent = caption || img.alt;
    viewer.showModal();
  }
  all('.story figure img, .post-photo img, .about-cover img').forEach(img => {
    img.tabIndex = 0;
    img.setAttribute('role','button');
    img.setAttribute('aria-label','Enlarge ' + img.alt);
    const open = () => enlarge(img, one('figcaption',img.parentElement)?.textContent);
    img.addEventListener('click',open);
    img.addEventListener('keydown',e => {
      if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}
    });
  });
  all('dialog').forEach(d => {
    one('[data-close]',d).addEventListener('click',()=>d.close());
    d.addEventListener('click',e=>{ if(e.target === d) d.close() });
  });
  one('img',viewer).addEventListener('click',()=>viewer.close());
  function filterSearch() {
    const words = query.value.toLowerCase().trim().split(/\s+/);
    let count = 0;
    for(const result of all('[data-keys]',search)){
      result.hidden = !words.every(w => result.dataset.keys.toLowerCase().includes(w));
      if(!result.hidden) count++;
    }
    one('#nohits').hidden = count>0;
  }
  function showSearch() {
    query.value = '';
    filterSearch();
    search.showModal();
    query.focus();
  }
  one('#find').addEventListener('click',showSearch);
  query.addEventListener('input',filterSearch);
  query.addEventListener('keydown',e=>{
    if(e.key==='Enter') one('[data-keys]:not([hidden])',search)?.click();
  });
  document.addEventListener('keydown',e=>{
    if(e.key==='/' && !one('dialog[open]') && !e.ctrlKey && !e.altKey && !e.metaKey && !e.target.matches('input,textarea,[contenteditable]')){
      e.preventDefault(); showSearch();
    }
  });
  const gallery = one('.gallery');
  if (gallery) {
    const photos = all('.reel img',gallery);
    let slide=0;
    function move(step) {
      slide = (slide+step+photos.length)%photos.length;
      photos.forEach((p,i)=>{ p.hidden = i!==slide });
      one('.slidebar b',gallery).textContent = String(slide+1).padStart(2,'0');
      one('.caption',gallery).textContent = photos[slide].alt;
    }
    all('[data-step]',gallery).forEach(btn=>btn.addEventListener('click',()=>move(Number(btn.dataset.step))));
    gallery.addEventListener('keydown',e=>{
      if(e.key==='ArrowRight')move(1);
      if(e.key==='ArrowLeft')move(-1);
    });
    let x,y;
    gallery.addEventListener('touchstart', e=>{x=e.touches[0].clientX; y=e.touches[0].clientY},{passive:true});
    gallery.addEventListener('touchend', e=>{
      let dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;
      if(Math.abs(dx)>55 && Math.abs(dx)>1.5*Math.abs(dy))move(dx<0?1:-1);
    },{passive:true});
    one('.expand',gallery).addEventListener('click',()=>enlarge(photos[slide]));
    one('.reel',gallery).addEventListener('click',()=>enlarge(photos[slide]));
  }
  const filters=all('[data-filter]');
  filters.forEach(btn=>btn.addEventListener('click',()=>{
    const choice=btn.dataset.filter;
    filters.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
    all('.card').forEach(a=>{a.hidden=choice!=='All'&&!a.dataset.topics.includes(choice)});
    const count=one('.archive-top sup');
    if(count) count.textContent=String(all('.card:not([hidden])').length).padStart(2,'0');
  }));
  const switches=all('[data-scan]');
  function changeScan(btn) {
    switches.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
    all('[data-panel]').forEach(p=>{p.hidden=p.dataset.panel!==btn.dataset.scan});
  }
  switches.forEach(btn=>btn.addEventListener('click',()=>changeScan(btn)));
  if(switches.length)changeScan(switches[0]);
  const headings=all('.story h2[id]');
  const links=all('.toc nav a');
  if(headings.length && links.length){
    const showHeading=()=>{
      let current=headings[0];
      for(const h of headings)if(h.getBoundingClientRect().top<=Math.min(190,innerHeight/3))current=h;
      links.forEach(l=>l.classList.toggle('here',decodeURIComponent(l.hash.slice(1))===current.id));
    };
    addEventListener('scroll',showHeading,{passive:true});showHeading();
  }
})();
