(()=>{'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],nativeFetch=fetch.bind(window),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const dataURL='https://raw.githubusercontent.com/mledoze/countries/master/countries.json',geoURL={110:'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_admin_0_countries.geojson',50:'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_admin_0_countries.geojson',10:'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_admin_0_countries.geojson'};
let countriesPromise;const geoCache=new Map();
function normalize(c){return{name:c.name||{common:'Unknown',official:'Unknown'},cca2:c.cca2||'',cca3:c.cca3||c.cca2||'',capital:c.capital||[],region:c.region||'',subregion:c.subregion||'',continents:c.continents||[],population:+c.population||0,area:+c.area||0,flags:c.flags||{},latlng:c.latlng||[],borders:c.borders||[],languages:c.languages||{},currencies:c.currencies||{},timezones:c.timezones||[],landlocked:!!c.landlocked,maps:c.maps||{},independent:c.independent,status:c.status||''};}
function getCountries(){if(!countriesPromise)countriesPromise=nativeFetch(dataURL,{cache:'force-cache'}).then(r=>{if(!r.ok)throw Error('Country dataset unavailable');return r.json()}).then(rows=>{const data=rows.map(normalize).filter(c=>c.cca3&&c.name.common);try{sessionStorage.setItem('atlas-countries',JSON.stringify(data))}catch(e){}return data});return countriesPromise}
window.fetch=function(input,init){const url=typeof input==='string'?input:(input&&input.url)||'';if(url.includes('restcountries.com/v3.1/all'))return getCountries().then(d=>new Response(JSON.stringify(d),{status:200,headers:{'Content-Type':'application/json'}})).catch(()=>nativeFetch(input,init));return nativeFetch(input,init)};
try{sessionStorage.removeItem('atlas-countries')}catch(e){}
function theme(value,persist){document.body.classList.toggle('light',value==='light');document.documentElement.style.colorScheme=value;if(persist)try{localStorage.setItem('atlas-theme',value)}catch(e){}}
function setupTheme(){let v='dark';try{v=localStorage.getItem('atlas-theme')||'dark'}catch(e){}theme(v,false);document.addEventListener('click',e=>{if(e.target.closest('#theme-toggle')){e.preventDefault();e.stopImmediatePropagation();theme(document.body.classList.contains('light')?'dark':'light',true)}},true)}
function setupNav(){
 const nav=$('#primary-nav');if(!nav||nav.dataset.atlasDone)return;
 nav.dataset.atlasDone='1';nav.setAttribute('aria-label','Primary navigation');
 const current=location.pathname.split('/').pop()||'index.html';
 const groups=[
  {name:'Explore',icon:'compass',links:[['explore.html','Interactive globe','earth'],['maps.html','Maps','map'],['geography.html','Geography','mountain']]},
  {name:'Places',icon:'map-pinned',links:[['countries.html','Countries','flag'],['continents.html','Continents','globe-2'],['islands.html','Islands & territories','waves']]},
  {name:'Learn',icon:'graduation-cap',links:[['compare.html','Compare countries','columns-3'],['quiz.html','Geography quiz','graduation-cap']]},
  {name:'More',icon:'book-open',links:[['about.html','About Atlas.io','info'],['sources.html','Data & sources','book-open-check'],['contribute.html','Contribute','users']]}
 ];
 nav.innerHTML='';
 const home=document.createElement('a');home.href='index.html';home.className='nav-home'+(current==='index.html'?' active':'');home.innerHTML='<i data-lucide="house"></i><span>Home</span>';home.setAttribute('aria-label','Atlas.io home');nav.append(home);
 groups.forEach(group=>{
  const wrap=document.createElement('div');wrap.className='nav-dropdown';
  const trigger=document.createElement('button');trigger.type='button';trigger.className='nav-dropdown-trigger';trigger.setAttribute('aria-expanded','false');trigger.innerHTML='<i data-lucide="'+group.icon+'"></i><span>'+group.name+'</span><i class="nav-chevron" data-lucide="chevron-down"></i>';
  const menu=document.createElement('div');menu.className='nav-dropdown-menu';menu.setAttribute('role','menu');
  group.links.forEach(([url,label,icon])=>{
   const link=document.createElement('a');link.href=url;link.className='nav-dropdown-link'+(url===current?' active':'');link.setAttribute('role','menuitem');if(url===current)link.setAttribute('aria-current','page');link.innerHTML='<i data-lucide="'+icon+'"></i><span>'+label+'</span>';
   link.addEventListener('click',()=>nav.classList.remove('open'));menu.append(link);
   if(url===current)trigger.classList.add('current');
  });
  trigger.addEventListener('click',()=>{
   const open=wrap.classList.toggle('open');trigger.setAttribute('aria-expanded',String(open));
   $$('.nav-dropdown').filter(x=>x!==wrap).forEach(x=>{x.classList.remove('open');$('.nav-dropdown-trigger',x)?.setAttribute('aria-expanded','false')});
  });
  trigger.addEventListener('keydown',e=>{if(['ArrowDown','Enter',' '].includes(e.key)){e.preventDefault();wrap.classList.add('open');trigger.setAttribute('aria-expanded','true');$('a',menu)?.focus()}});
  menu.addEventListener('keydown',e=>{if(e.key==='Escape'){wrap.classList.remove('open');trigger.setAttribute('aria-expanded','false');trigger.focus()}});
  wrap.append(trigger,menu);nav.append(wrap);
 });
 document.addEventListener('click',e=>{if(!e.target.closest('#primary-nav'))$$('.nav-dropdown').forEach(x=>{x.classList.remove('open');$('.nav-dropdown-trigger',x)?.setAttribute('aria-expanded','false')})});
 if(window.lucide)lucide.createIcons();
}
function welcome(){}
function transitions(){
 addEventListener('pageshow',()=>document.body.classList.remove('is-leaving'));
 if(!reduced){
  const selector='.hero-copy,.hero-visual,.intro-strip,.section-heading,.feature-card,.continent-card,.editorial-card,.country-card,.topic-card,.profile-detail,.profile-stat,.island-item,.source-list article,.about-principles article,.quiz-panel,.map-room-main,.layer-panel';
  let observer=null;
  const reveal=()=>{
   const nodes=$$(selector).filter(el=>!el.classList.contains('atlas-reveal')&&!el.closest('.site-header,.site-footer'));
   nodes.forEach((el,i)=>{el.classList.add('atlas-reveal');el.style.setProperty('--atlas-reveal-delay',Math.min((i%4)*85,255)+'ms')});
   if(!nodes.length)return;
   if('IntersectionObserver'in window){
    if(!observer)observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}}),{threshold:.12,rootMargin:'0px 0px -35px 0px'});
    nodes.forEach(el=>observer.observe(el));
   }else nodes.forEach(el=>el.classList.add('is-visible'));
  };
  reveal();
  window.addEventListener('atlas:content-ready',reveal);
  const hero=$('.hero-image-wrap img');if(hero)hero.classList.add('atlas-hero-image');
  if(document.body.dataset.page==='home'){
   const progress=document.createElement('div');progress.className='atlas-reading-progress';progress.setAttribute('aria-hidden','true');document.body.append(progress);
   let ticking=false;
   addEventListener('scroll',()=>{if(ticking)return;ticking=true;requestAnimationFrame(()=>{const max=document.documentElement.scrollHeight-innerHeight;progress.style.transform='scaleX('+(max>0?scrollY/max:0)+')';ticking=false})},{passive:true});
  }
 }
 document.addEventListener('click',e=>{
  const a=e.target.closest('a[href]');
  if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||a.target==='_blank'||a.hasAttribute('download')||reduced)return;
  const u=new URL(a.href,location.href);
  if(u.origin!==location.origin||!u.pathname.endsWith('.html')||u.pathname===location.pathname)return;
  if(document.startViewTransition)return;
  e.preventDefault();document.body.classList.add('is-leaving');setTimeout(()=>location.href=u.href,180);
 });
}
async function boundaries(s){if(!geoCache.has(s))geoCache.set(s,nativeFetch(geoURL[s],{cache:'force-cache'}).then(r=>{if(!r.ok)throw Error('Boundary data unavailable');return r.json()}).then(x=>x.features||[]));return geoCache.get(s)}
const bname=f=>{const p=f.properties||{};return p.ADMIN||p.NAME||p.name||p.SOVEREIGNT||'Territory'},scale=z=>z>=7?10:z>=4?50:110;
function getMap(){return window.__atlasMapRoom||null}
async function mapBorders(){const el=$('#world-map'),map=getMap();if(!el||!map)return;let layer=null,last=0;const render=async()=>{const s=scale(map.getZoom());if(s===last)return;last=s;try{const features=await boundaries(s);if(layer)map.removeLayer(layer);layer=L.geoJSON(features,{style:()=>({color:'#C0EBFF',weight:map.getZoom()>5?1.4:.8,opacity:.92,fillColor:'#2D86A8',fillOpacity:.025}),onEachFeature:(f,l)=>l.bindTooltip(bname(f),{sticky:true,className:'atlas-map-tooltip'})}).addTo(map);const at=$('#map-attribution');if(at)at.textContent='Country boundaries: Natural Earth (public domain). Basemap attribution remains visible on the map.'}catch(e){console.warn(e)}};map.on('zoomend',render);render()}
async function globe(){const g=window.__atlasGlobe;if(!g||g.__atlasOptimized)return;g.__atlasOptimized=true;const ctl=g.controls();ctl.minDistance=101;ctl.maxDistance=2200;ctl.enableDamping=true;ctl.dampingFactor=.075;ctl.autoRotateSpeed=.18;const base='https://cloud.solarsystemscope.com/textures/download/';const bodies={earth:['Earth','2k_earth_daymap.jpg'],mercury:['Mercury','2k_mercury.jpg'],venus:['Venus','2k_venus_surface.jpg'],mars:['Mars','2k_mars.jpg'],jupiter:['Jupiter','2k_jupiter.jpg'],saturn:['Saturn','2k_saturn.jpg'],uranus:['Uranus','2k_uranus.jpg'],neptune:['Neptune','2k_neptune.jpg'],moon:['Moon','2k_moon.jpg']};let active='earth',currentScale=0,enabled=true,features=[],countryRecords=[],timer=0,frame=0,loading=false;const label=$('#globe-country-label'),details=$('#globe-country-details');const bname=f=>{const p=f.properties||{};return p.ADMIN||p.NAME||p.name||p.SOVEREIGNT||'Territory'};const pointInRing=(lat,lng,ring)=>{let hit=false;for(let i=0,j=ring.length-1;i<ring.length;j=i++){let xi=ring[i][0],xj=ring[j][0],yi=ring[i][1],yj=ring[j][1];xi+=360*Math.round((lng-xi)/360);xj+=360*Math.round((lng-xj)/360);if((yi>lat)!==(yj>lat)&&lng<(xj-xi)*(lat-yi)/(yj-yi||1e-12)+xi)hit=!hit}return hit};const contains=(f,lat,lng)=>{const geo=f.geometry;if(!geo)return false;const polys=geo.type==='Polygon'?[geo.coordinates]:geo.type==='MultiPolygon'?geo.coordinates:[];return polys.some(poly=>poly[0]&&pointInRing(lat,lng,poly[0])&&!poly.slice(1).some(r=>pointInRing(lat,lng,r)))};const findCountry=()=>{const p=g.pointOfView();return features.find(f=>contains(f,p.lat,p.lng))};const showDetails=f=>{if(!label)return;label.textContent=f?bname(f):active==='earth'?'Earth · ocean or unlabelled region':bodies[active][0]+' · surface';if(details){details.replaceChildren();if(!f){details.textContent=active==='earth'?'Rotate or zoom toward land to identify a country.':'Surface texture view · detailed elevation coverage varies by body.';return}const name=bname(f),record=countryRecords.find(c=>c.name.common===name||c.name.official===name);const lines=[record?.capital?.[0]?'Capital: '+record.capital[0]:'',record?.region?'Region: '+record.region:'',record?.population?'Population: '+new Intl.NumberFormat().format(record.population):'',record?.area?'Area: '+new Intl.NumberFormat().format(record.area)+' km²':''].filter(Boolean);details.textContent=lines.join(' · ')||'Country boundary reference: Natural Earth (public domain).';}};const chooseScale=alt=>alt<1.5?50:110;const loadBorders=async()=>{if(active!=='earth'||!enabled||loading)return;const wanted=chooseScale(g.pointOfView().altitude);if(wanted===currentScale)return;loading=true;try{const data=await boundaries(wanted);if(active!=='earth'||!enabled)return;currentScale=wanted;features=data;g.polygonsData(data)}catch(e){console.warn('Globe boundaries unavailable',e)}finally{loading=false;showDetails(findCountry())}};const updateFrame=()=>{frame=0;const pov=g.pointOfView(),alt=pov.altitude,far=alt>5.4,fade=Math.max(0,Math.min(1,(alt-2.4)/5.6));g.backgroundColor('rgb('+Math.round(3-2*fade)+','+Math.round(16-14*fade)+','+Math.round(30-27*fade)+')');g.showAtmosphere(active==='earth'&&alt<5.8).atmosphereAltitude(Math.max(.012,.16*(1-fade)));$('#space-transition').hidden=!far;$('#globe-mode-label').textContent=far?'SOLAR SYSTEM / DEEP SPACE':active.toUpperCase()+' / SURFACE EXPLORATION';$('#globe-altitude').textContent=far?'Earth → atmosphere → deep space · choose a world':bodies[active][0]+' · zoom to inspect surface';if(active==='earth')showDetails(findCountry());else showDetails(null);if(timer)clearTimeout(timer);timer=setTimeout(loadBorders,240)};const scheduleFrame=()=>{if(frame)return;frame=requestAnimationFrame(updateFrame)};g.polygonCapColor(()=>'rgba(4,43,69,.10)').polygonSideColor(()=>'rgba(2,20,35,.08)').polygonStrokeColor(()=>'rgba(215,241,255,.92)').polygonAltitude(()=>.0018).polygonLabel(f=>'<b>'+bname(f)+'</b><br><small>Natural Earth · public domain</small>').polygonsTransitionDuration(0).onPolygonClick(f=>{if(active!=='earth')return;const coords=[];const walk=a=>{if(Array.isArray(a)&&typeof a[0]==='number'&&typeof a[1]==='number')coords.push(a);else if(Array.isArray(a))a.forEach(walk)};walk(f.geometry?.coordinates||[]);if(coords.length){const lons=coords.map(p=>p[0]),lats=coords.map(p=>p[1]);let lng=(Math.min(...lons)+Math.max(...lons))/2;while(lng>180)lng-=360;while(lng< -180)lng+=360;g.pointOfView({lat:(Math.min(...lats)+Math.max(...lats))/2,lng,altitude:Math.max(.45,Math.min(1.35,g.pointOfView().altitude))},650)}showDetails(f)});ctl.addEventListener('change',scheduleFrame);const setBody=key=>{if(!bodies[key])return;active=key;g.globeImageUrl(base+bodies[key][1]);g.bumpImageUrl(key==='earth'&&$('[data-layer=terrain]')?.checked?'https://unpkg.com/three-globe/example/img/earth-topology.png':null);g.bumpScale(key==='earth'&&$('[data-layer=terrain]')?.checked?.12:0);g.polygonsData([]);features=[];currentScale=0;enabled=key==='earth';g.showAtmosphere(key==='earth').atmosphereColor('#9BCBE4').atmosphereAltitude(key==='earth'?.16:.025);g.pointOfView({lat:18,lng:15,altitude:2.2},850);$('#globe-mode-label').textContent=key.toUpperCase()+' / SURFACE VIEW';$('#globe-altitude').textContent=bodies[key][0]+' · surface texture';$$('[data-planet]').forEach(b=>b.classList.toggle('active',b.dataset.planet===key));if(key==='earth')loadBorders();else showDetails(null)};getCountries().then(rows=>countryRecords=rows).catch(()=>{});await loadBorders();scheduleFrame();$$('[data-planet]').forEach(b=>b.addEventListener('click',()=>setBody(b.dataset.planet)));$$('[data-layer]').forEach(i=>i.addEventListener('change',()=>{if(i.dataset.layer==='borders'){enabled=i.checked&&active==='earth';g.polygonsData([]);features=[];currentScale=0;if(enabled)loadBorders()}if(i.dataset.layer==='terrain'){g.bumpImageUrl(i.checked&&active==='earth'?'https://unpkg.com/three-globe/example/img/earth-topology.png':null);g.bumpScale(i.checked?.12:0)}if(i.dataset.layer==='capitals'&&active==='earth'){if(i.checked)getCountries().then(rows=>{g.pointsData(rows.filter(c=>c.capital.length&&c.latlng.length===2).map(c=>({name:c.capital[0],country:c.name.common,lat:c.latlng[0],lng:c.latlng[1]}))).pointLat(d=>d.lat).pointLng(d=>d.lng).pointAltitude(.008).pointRadius(.035).pointColor(()=>'#D8B46A').pointLabel(d=>d.name+' · '+d.country)});else g.pointsData([])}}));}
function satellite(){}
async function countryImagery(){
 const host=$('#country-profile');if(!host||host.dataset.photoLoaded)return;
 const name=$('h1',host)?.textContent?.trim();if(!name)return;
 host.dataset.photoLoaded='1';
 try{
  const q=new URLSearchParams({action:'query',generator:'search',gsrsearch:name+' landscape photograph',gsrnamespace:'6',gsrlimit:'12',prop:'imageinfo',iiprop:'url|extmetadata',iiurlwidth:'1200',format:'json',origin:'*'});
  const r=await nativeFetch('https://commons.wikimedia.org/w/api.php?'+q.toString());if(!r.ok)throw Error('Commons image search unavailable');
  const data=await r.json(),pages=Object.values(data.query?.pages||{});
  const chosen=pages.find(p=>/landscape|coast|mountain|city|aerial|view|nature/i.test(p.title)&&!/(flag|map|logo|coat of arms)/i.test(p.title)&&p.imageinfo?.[0]?.thumburl);
  if(!chosen)return;
  const info=chosen.imageinfo[0],meta=info.extmetadata||{},wrap=document.createElement('figure');wrap.className='country-photo-feature';
  const img=document.createElement('img');img.src=info.thumburl;img.alt=name+' landscape';img.loading='lazy';img.decoding='async';
  const cap=document.createElement('figcaption'),title=document.createElement('strong'),credit=document.createElement('span'),link=document.createElement('a');
  title.textContent='A view of '+name;credit.textContent=[meta.Artist?.value?.replace(/<[^>]*>/g,'').trim(),meta.LicenseShortName?.value].filter(Boolean).join(' · ')||'Wikimedia Commons';
  link.href=info.descriptionurl||chosen.fullurl;link.target='_blank';link.rel='noopener';link.textContent='View image source';
  cap.append(title,credit,link);wrap.append(img,cap);const hero=$('.country-profile-hero',host);if(hero)hero.after(wrap);
 }catch(e){console.warn('Country image lookup skipped',e)}
}
function quiz(){const host=$('#quiz-content');if(!host)return;const q=[
['Which country has Accra as its capital?',['Ghana','Kenya','Senegal','Togo'],0,'Accra is the capital of Ghana.'],['Which ocean is largest?',['Atlantic','Indian','Pacific','Arctic'],2,'The Pacific is the largest ocean basin.'],['Mount Everest is in which range?',['Andes','Alps','Himalayas','Rockies'],2,'Everest is part of the Himalayas.'],['The Sahara is mainly on which continent?',['Asia','Africa','Europe','South America'],1,'The Sahara stretches across northern Africa.'],['Which country has Jakarta as its capital?',['Indonesia','Japan','Philippines','Maldives'],0,'Indonesia spans thousands of islands.'],['Which river flows through Egypt?',['Niger','Congo','Nile','Zambezi'],2,'The Nile flows through Egypt.'],['Which country shares the longest land border with the US?',['Mexico','Canada','Cuba','Guatemala'],1,'Canada and the US share the longest international land border.'],['What is the capital of Japan?',['Kyoto','Osaka','Tokyo','Sapporo'],2,'Tokyo is Japan’s capital.'],['Which is the smallest continent by land area?',['Europe','Antarctica','South America','Australia'],3,'Australia is the smallest continent by land area.'],['Which sea lies between Europe and Africa?',['Caribbean','Mediterranean','Baltic','Arabian'],1,'The Mediterranean separates southern Europe and northern Africa.'],['Which country contains the Atacama Desert?',['Peru','Chile','Bolivia','Argentina'],1,'The Atacama is primarily in northern Chile.'],['Which African country is surrounded by South Africa?',['Eswatini','Lesotho','Botswana','Namibia'],1,'Lesotho is an enclave within South Africa.'],['Which line is at 0° latitude?',['Prime Meridian','Tropic of Cancer','Equator','Arctic Circle'],2,'The Equator divides the Northern and Southern Hemispheres.'],['Which mountain range runs along western South America?',['Atlas','Andes','Alps','Appalachians'],1,'The Andes extend along western South America.'],['Which country is home to the Great Barrier Reef?',['Indonesia','Australia','Fiji','Papua New Guinea'],1,'The Great Barrier Reef lies off Queensland, Australia.'],['What is the capital of Iceland?',['Oslo','Helsinki','Reykjavík','Nuuk'],2,'Reykjavík is Iceland’s capital.'],['Which strait separates Spain and Morocco?',['Bering','Gibraltar','Dover','Bosporus'],1,'The Strait of Gibraltar connects the Atlantic and Mediterranean.'],['Which lake is deepest?',['Victoria','Superior','Baikal','Tanganyika'],2,'Lake Baikal is the world’s deepest lake.'],['Which country has the most time zones including overseas territories?',['Russia','United States','France','China'],2,'France has the most when overseas territories are included.'],['Which is the largest hot desert?',['Gobi','Sahara','Kalahari','Arabian'],1,'The Sahara is the largest hot desert.']];
let order=[],i=0,score=0,locked=false;function start(){order=q.map((_,n)=>n).sort(()=>Math.random()-.5).slice(0,10);i=0;score=0;locked=false;render()}function render(){const item=q[order[i]];$('#quiz-progress').textContent='QUESTION '+String(i+1).padStart(2,'0')+' / '+order.length;$('#quiz-score').textContent=score+' correct';host.innerHTML='<div class="atlas-quiz-meta"><span>GENERAL GEOGRAPHY</span><span>10 QUESTIONS</span></div><h2 class="quiz-question">'+item[0]+'</h2><div class="quiz-options">'+item[1].map((v,n)=>'<button class="quiz-option" data-answer="'+n+'">'+v+'</button>').join('')+'</div><div class="quiz-feedback" id="quiz-feedback" aria-live="polite"></div><button class="button button-primary" id="atlas-quiz-next" disabled>'+(i===order.length-1?'View result':'Next question')+' →</button>';$$('[data-answer]',host).forEach(b=>b.addEventListener('click',()=>{if(locked)return;locked=true;const ok=+b.dataset.answer===item[2];if(ok)score++;$$('[data-answer]',host).forEach(x=>{x.disabled=true;if(+x.dataset.answer===item[2])x.classList.add('correct')});if(!ok)b.classList.add('incorrect');$('#quiz-feedback').textContent=(ok?'Correct. ':'Not quite. ')+item[3];$('#quiz-score').textContent=score+' correct';$('#atlas-quiz-next').disabled=false}));$('#atlas-quiz-next').addEventListener('click',()=>{if(i<order.length-1){i++;locked=false;render();return}host.innerHTML='<div class="atlas-quiz-result"><span class="kicker">YOUR RESULT</span><h2>You scored '+score+' out of '+order.length+'.</h2><p>'+(score>=8?'Excellent geographical recall.':score>=5?'A solid start. Keep exploring.':'Keep learning — another round will help.')+'</p><button class="button button-primary" id="atlas-quiz-restart">Play another round</button></div>';$('#atlas-quiz-restart').addEventListener('click',start)})}start()}
function images(){
 $$('img').forEach(img=>{if(!img.hasAttribute('loading')&&!img.closest('.hero-image-wrap'))img.loading='lazy';img.decoding='async'});
}
function decoratePlaceCards(){
 const continentPhotos={
  'Africa':'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1100&q=82',
  'Asia':'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=1100&q=82',
  'Europe':'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1100&q=82',
  'North America':'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1100&q=82',
  'South America':'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1100&q=82',
  'Oceania':'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=1100&q=82',
  'Antarctica':'https://images.unsplash.com/photo-1517299321609-52687d1bc55a?auto=format&fit=crop&w=1100&q=82'
 };
 $$('.continent-card').forEach(card=>{
  if(card.dataset.visualReady)return;const name=$('h3',card)?.textContent?.trim(),src=continentPhotos[name];if(!src)return;
  card.dataset.visualReady='1';const img=document.createElement('img');img.className='atlas-card-image';img.src=src;img.alt='';img.loading='lazy';img.decoding='async';img.setAttribute('aria-hidden','true');card.prepend(img);
  const credit=document.createElement('span');credit.className='atlas-image-credit';credit.textContent='Photo: Unsplash';card.append(credit);
 });
 const islandPhotos=[
  'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=900&q=80'
 ];
 $$('.island-item').forEach((card,index)=>{
  if(card.dataset.visualReady)return;card.dataset.visualReady='1';const img=document.createElement('img');img.className='atlas-island-image';img.src=islandPhotos[index%islandPhotos.length];img.alt='';img.loading='lazy';img.decoding='async';img.setAttribute('aria-hidden','true');card.prepend(img);
  const credit=document.createElement('span');credit.className='atlas-image-credit';credit.textContent='Photo: Unsplash';card.append(credit);
 });
}
function init(){document.documentElement.classList.add('atlas-enhanced');setupNav();setupTheme();transitions();images();decoratePlaceCards();mapBorders();satellite();globe();countryImagery();quiz();if(window.lucide)lucide.createIcons();window.addEventListener('atlas:content-ready',()=>{images();decoratePlaceCards();countryImagery()})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();