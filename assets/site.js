(function(){
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine=window.matchMedia('(pointer: fine)').matches;

  // Menu
  var burger=document.querySelector('.burger'),menu=document.querySelector('.menu');
  burger.addEventListener('click',function(){var o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
  menu.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){menu.classList.remove('open');burger.setAttribute('aria-expanded',false)})});

  // Open / closed in Morocco time (0 = Sunday)
  var H={0:[540,900],1:[450,1170],2:[450,1170],3:[450,1170],4:[450,1170],5:[450,1170],6:[450,1170]};
  function f(m){return Math.floor(m/60)+'h'+String(m%60).padStart(2,'0')}
  var d,m;
  try{var p={};new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Casablanca',weekday:'short',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date()).forEach(function(x){p[x.type]=x.value});
    d={Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6}[p.weekday];m=(parseInt(p.hour,10)%24)*60+parseInt(p.minute,10)}
  catch(e){var n=new Date();d=n.getDay();m=n.getHours()*60+n.getMinutes()}
  var t=H[d],open=m>=t[0]&&m<t[1],a,b;
  if(open){a='Ouvert maintenant';b="Jusqu'à "+f(t[1])}
  else if(m<t[0]){a='Fermé pour le moment';b="Ouvre aujourd'hui à "+f(t[0])}
  else{a='Fermé pour le moment';b='Ouvre demain à '+f(H[(d+1)%7][0])}
  document.querySelectorAll('[data-live]').forEach(function(el){
    if(open)el.querySelector('.dot').classList.add('on');
    el.querySelector('b').textContent=a;var s=el.querySelector('small');if(s)s.textContent=b});
  var row=document.querySelector('.hours tr[data-d="'+d+'"]');if(row)row.classList.add('today');

  // Split the hero title into words that rise one by one
  var h1=document.querySelector('.hero h1');
  if(h1){var idx=0;
    (function walk(node){[].slice.call(node.childNodes).forEach(function(c){
      if(c.nodeType===3){var frag=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(function(w){
        if(!w)return;if(/^\s+$/.test(w)){frag.appendChild(document.createTextNode(w));return}
        var s=document.createElement('span');s.className='wd';s.style.setProperty('--i',idx++);s.textContent=w;frag.appendChild(s)});c.replaceWith(frag)}
      else if(c.nodeType===1&&c.tagName!=='BR')walk(c)})})(h1)}
  document.querySelectorAll('.stars svg').forEach(function(s,i){s.style.setProperty('--i',i)});

  // Reveal variants and stagger
  document.querySelectorAll('.lab-photos, .contact > .c-card, .how > div:first-child').forEach(function(el){el.classList.add('from-l')});
  document.querySelectorAll('.lab > div:last-child, .map-wrap, .phone-zone').forEach(function(el){el.classList.add('from-r')});
  document.querySelectorAll('.home, .know, .cta, .cat.feature').forEach(function(el){el.classList.add('zoom')});
  ['.quick','.stats','.why','.cats','.tips','.who','.facts','.steps','.checks'].forEach(function(sel){
    document.querySelectorAll(sel).forEach(function(g){[].slice.call(g.children).forEach(function(c,i){
      c.classList.add('rv');c.style.transitionDelay=(i*0.09)+'s';if(c.querySelector('.n'))c.style.setProperty('--d',(i*0.09+.2)+'s')})})});
  var rv=document.querySelectorAll('.rv');
  var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -40px 0px'}):null;
  rv.forEach(function(el){var r=el.getBoundingClientRect();if(!io||reduce||(r.top<innerHeight&&r.bottom>0))el.classList.add('in');else io.observe(el)});

  // Count-up on the stats
  document.querySelectorAll('.stat b').forEach(function(bEl){
    var first=bEl.firstChild;if(!first||first.nodeType!==3)return;var mt=first.textContent.match(/^(\d+)(,\d+)?/);if(!mt)return;
    var rest=first.textContent.slice(mt[0].length),dec=mt[2]?mt[2].length-1:0,to=parseFloat(mt[0].replace(',','.'));
    var span=document.createElement('span');span.textContent=mt[0];first.textContent=rest;bEl.insertBefore(span,first);
    if(reduce||!io)return;span.textContent=(0).toFixed(dec).replace('.',',');
    var co=new IntersectionObserver(function(es){if(!es[0].isIntersecting)return;co.disconnect();var t0=null;
      (function step(ts){if(!t0)t0=ts;var k=Math.min(1,(ts-t0)/1300),e=1-Math.pow(1-k,3);span.textContent=(to*e).toFixed(dec).replace('.',',');if(k<1)requestAnimationFrame(step)})(performance.now())
    },{threshold:.6});co.observe(bEl)});

  // Gentle tilt on analysis cards
  if(fine&&!reduce)document.querySelectorAll('.cat:not(.feature)').forEach(function(c){
    c.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      c.style.transform='perspective(900px) rotateY('+(x*6)+'deg) rotateX('+(-y*6)+'deg) translateY(-6px)'});
    c.addEventListener('mouseleave',function(){c.style.transform=''})});

  // Promise: words light up while scrolling
  var big=document.querySelector('.promise .big'),pws=[];
  if(big){(function walk(node,hl){[].slice.call(node.childNodes).forEach(function(c){
      if(c.nodeType===3){var frag=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(function(w){
        if(!w)return;if(/^\s+$/.test(w)){frag.appendChild(document.createTextNode(w));return}
        var s=document.createElement('span');s.className='pw'+(hl?' hl':'');s.textContent=w;pws.push(s);frag.appendChild(s)});c.replaceWith(frag)}
      else if(c.nodeType===1)walk(c,true)})})(big,false)}

  // Chat: typing dots, then messages one by one
  var chat=document.querySelector('.chat');
  if(chat){var msgs=[].slice.call(chat.querySelectorAll('.msg')),typing=document.createElement('div');typing.className='typing';typing.innerHTML='<i></i><i></i><i></i>';chat.appendChild(typing);
    function play(){if(reduce){msgs.forEach(function(x){x.classList.add('show')});return}
      var tm=300;msgs.forEach(function(x){var them=x.classList.contains('them');
        if(them){setTimeout(function(){chat.insertBefore(typing,x);typing.classList.add('on')},tm);tm+=900}
        setTimeout(function(){typing.classList.remove('on');x.classList.add('show')},tm);tm+=700})}
    if(io){var ch=new IntersectionObserver(function(es){if(es[0].isIntersecting){play();ch.disconnect()}},{threshold:.35});ch.observe(chat)}else play()}

  // Scroll: progress bar, header, parallax, promise, back to top
  var prog=document.createElement('div');prog.className='progress';document.body.appendChild(prog);
  var top=document.createElement('button');top.className='totop';top.setAttribute('aria-label','Revenir en haut');
  top.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  top.addEventListener('click',function(){window.scrollTo({top:0,behavior:reduce?'auto':'smooth'})});document.body.appendChild(top);
  var hdr=document.querySelector('.hdr'),art=document.querySelector('.hero-art'),labImgs=document.querySelectorAll('.lab-photos img'),promise=document.querySelector('.promise');
  function onScroll(){
    var y=window.scrollY,vh=innerHeight,max=document.documentElement.scrollHeight-vh;
    prog.style.width=(max>0?y/max*100:0)+'%';
    hdr.classList.toggle('scrolled',y>20);top.classList.toggle('on',y>vh*1.2);
    if(!reduce){
      if(art&&y<vh)art.style.transform='translateY('+(y*.08)+'px)';
      labImgs.forEach(function(img,i){var r=img.getBoundingClientRect();if(r.bottom>0&&r.top<vh){var k=(r.top+r.height/2-vh/2)/vh;img.style.translate='0 '+(k*(i===0?-26:18))+'px'}});
    }
    if(promise&&pws.length){var r=promise.getBoundingClientRect(),k=Math.min(1,Math.max(0,(vh*.85-r.top)/(r.height+vh*.3))),lit=reduce?pws.length:Math.round(k*pws.length);
      pws.forEach(function(w,i){w.classList.toggle('lit',i<lit)})}
  }
  window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',onScroll);onScroll();

  var yy=document.querySelector('[data-y]');if(yy)yy.textContent=new Date().getFullYear();
})();
