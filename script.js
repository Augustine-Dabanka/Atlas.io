const API_URL = "https://restcountries.com/v3.1/all?fields=name,cca2,cca3,capital,region,subregion,continents,population,area,flags,flag,latlng,borders,languages,currencies,timezones,landlocked,maps";
const state = { countries: [], filtered: [], page: 1, pageSize: 10, map: null, mapMarkers: null, mapLayers: {}, globe: null, quizIndex: 0, quizScore: 0, quizAnswered: false, quizQuestions: [] };
const $ = (id) => document.getElementById(id);
const formatNumber = (n) => Number.isFinite(n) ? new Intl.NumberFormat("en-US").format(n) : "Not available";
const safe = (v, fallback = "Not available") => v === undefined || v === null || v === "" ? fallback : v;
const countryName = (c) => c?.name?.common || "Unknown country";
const flag = (c) => c?.flag || "🌐";
const areaKm = (c) => Number.isFinite(c?.area) ? `${formatNumber(c.area)} km²` : "Not available";
const population = (c) => Number.isFinite(c?.population) ? formatNumber(c.population) : "Not available";
const capitals = (c) => (c?.capital || []).join(", ") || "No listed capital";
const languages = (c) => Object.values(c?.languages || {}).join(", ") || "Not listed";
const currencyNames = (c) => Object.values(c?.currencies || {}).map(x => `${x.name}${x.symbol ? ` (${x.symbol})` : ""}`).join(", ") || "Not listed";
const regionName = (c) => c?.region || "Other";
const getCountry = (name) => state.countries.find(c => countryName(c).toLowerCase() === name.toLowerCase());
let toastTimer;
function toast(message){const el=$("toast");el.textContent=message;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2600);}
function openCountry(c){
  if(!c)return;
  $("country-dialog-content").innerHTML = `<div class="profile-header"><span class="profile-flag">${flag(c)}</span><div><h2>${countryName(c)}</h2><p>${safe(c.name?.official)} · ${safe(c.region)} / ${safe(c.subregion)}</p></div></div>
  <div class="profile-grid">
    ${field("Capital",capitals(c))}${field("Population",population(c))}${field("Area",areaKm(c))}${field("Continent(s)",(c.continents||[]).join(", "))}${field("Languages",languages(c))}${field("Currency",currencyNames(c))}${field("Country code",safe(c.cca2)+" / "+safe(c.cca3))}${field("Time zones",(c.timezones||[]).join(", "))}${field("Coordinates",Array.isArray(c.latlng)?c.latlng.join(", ")+"°":"Not available")}${field("Landlocked",c.landlocked?"Yes":"No")}`;
  const borderNames=(c.borders||[]).map(code=>state.countries.find(x=>x.cca3===code)).filter(Boolean);
  $("country-dialog-content").innerHTML += `</div><div class="profile-borders"><strong>Land borders:</strong> ${borderNames.length?borderNames.map(b=>`<button data-open-border="${b.cca3}">${flag(b)} ${countryName(b)}</button>`).join(""):"No listed land borders"}<p class="small-note">Country information is based on REST Countries data. Boundaries, names and statistics can differ by source or reporting date.</p><p><a class="source-link" href="https://www.naturalearthdata.com/" target="_blank" rel="noopener">Geographical data reference ↗</a></p></div>`;
  $("country-dialog").showModal();
  $("country-dialog-content").querySelectorAll("[data-open-border]").forEach(btn=>btn.addEventListener("click",()=>openCountry(state.countries.find(x=>x.cca3===btn.dataset.openBorder))));
}
function field(label,value){return `<div class="profile-field"><small>${label}</small><strong>${safe(value)}</strong></div>`;}
function renderFeatured(c){
  if(!c)return;
  $("featured-country").innerHTML=`<img class="featured-image" src="${c.flags?.png||""}" alt="${countryName(c)} flag" onerror="this.style.display='none'"><div><div class="featured-flag">${flag(c)}</div><h3>${countryName(c)}</h3><p>${safe(c.name?.official)}</p><div class="featured-details"><div>📍 <span>Capital:</span> <strong>${capitals(c)}</strong></div><div>🗺 <span>Area:</span> <strong>${areaKm(c)}</strong></div><div>👥 <span>Population:</span> <strong>${population(c)}</strong></div><div>🌐 <span>Region:</span> <strong>${safe(c.region)}</strong></div></div><button class="primary-button" style="margin-top:12px" id="featured-open">Explore country →</button></div>`;
  $("featured-open").addEventListener("click",()=>openCountry(c));
}
function renderCountryList(){
  const region=$("region-filter").value, sort=$("sort-countries").value, query=$("search-input").value.trim().toLowerCase();
  state.filtered=state.countries.filter(c=>(!region||c.region===region)&&(!query||[countryName(c),c.name?.official,c.capital?.join(" "),c.region,c.subregion].join(" ").toLowerCase().includes(query)));
  state.filtered.sort((a,b)=>sort==="population"?(b.population||0)-(a.population||0):sort==="area"?(b.area||0)-(a.area||0):countryName(a).localeCompare(countryName(b)));
  const maxPage=Math.max(1,Math.ceil(state.filtered.length/state.pageSize));state.page=Math.min(state.page,maxPage);
  const start=(state.page-1)*state.pageSize, items=state.filtered.slice(start,start+state.pageSize);
  $("country-list-meta").textContent=`${formatNumber(state.filtered.length)} results`;
  $("country-list").innerHTML=items.length?items.map(c=>`<button class="country-row" data-country="${c.cca3}"><span class="flag">${flag(c)}</span><span><strong>${countryName(c)}</strong><small>${safe(c.capital?.[0])} · ${safe(c.region)}</small></span><span class="row-arrow">›</span></button>`).join(""):`<div class="loading-state">No matching country records. Try a different search.</div>`;
  $("country-list").querySelectorAll("[data-country]").forEach(btn=>btn.addEventListener("click",()=>openCountry(state.countries.find(c=>c.cca3===btn.dataset.country))));
  $("page-label").textContent=`Page ${state.page} of ${maxPage}`;$("prev-page").disabled=state.page<=1;$("next-page").disabled=state.page>=maxPage;
}
function setupGlobe(){
  if(typeof Globe!=="function"){ $("globe").innerHTML='<p class="small-note">The 3D globe needs an internet connection to load its library and imagery.</p>';return;}
  const globe=Globe()($("globe"))
    .globeImageUrl("https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg")
    .bumpImageUrl("https://unpkg.com/three-globe/example/img/earth-topology.png")
    .backgroundColor("#061a35")
    .showAtmosphere(true).atmosphereColor("#168bff").atmosphereAltitude(.18)
    .pointOfView({lat:18,lng:15,altitude:2.2});
  globe.controls().autoRotate=true;globe.controls().autoRotateSpeed=.35;globe.controls().enableDamping=true;
  state.globe=globe;
  $("globe-rotate").dataset.rotating="true";
}
function setupMap(){
  if(!window.L){$("world-map").innerHTML="Map library could not load. Check your internet connection.";return;}
  state.map=L.map("world-map",{worldCopyJump:true}).setView([20,0],2);
  state.mapLayers.street=L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'});
  state.mapLayers.terrain=L.tileLayer("https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png",{maxZoom:17,attribution:'Map data &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>, SRTM | Map style &copy; <a href="https://opentopomap.org">OpenTopoMap</a>'});
  state.mapLayers.street.addTo(state.map);
  state.mapMarkers=L.layerGroup().addTo(state.map);
  $("map-layer").addEventListener("change",()=>{Object.values(state.mapLayers).forEach(layer=>state.map.removeLayer(layer));state.mapLayers[$("map-layer").value].addTo(state.map);});
  $("map-reset").addEventListener("click",()=>state.map.setView([20,0],2));
}
function addMapMarkers(){
  if(!state.mapMarkers)return;
  state.mapMarkers.clearLayers();
  state.countries.filter(c=>Array.isArray(c.latlng)&&c.latlng.length===2&&c.latlng.every(Number.isFinite)).forEach(c=>{
    const marker=L.circleMarker(c.latlng,{radius:4,color:"#11c5e8",weight:1,fillColor:"#087bfa",fillOpacity:.8});
    marker.bindTooltip(`${flag(c)} ${countryName(c)}`);
    marker.on("click",()=>openCountry(c));marker.addTo(state.mapMarkers);
  });
}
function fillCompare(){
  const sorted=[...state.countries].sort((a,b)=>countryName(a).localeCompare(countryName(b)));
  const opts=sorted.map(c=>`<option value="${c.cca3}">${flag(c)} ${countryName(c)}</option>`).join("");
  $("compare-a").innerHTML=opts;$("compare-b").innerHTML=opts;
  $("compare-a").value=getCountry("Ghana")?.cca3||sorted[0]?.cca3;
  $("compare-b").value=getCountry("Japan")?.cca3||sorted[1]?.cca3;
}
function compareCountries(){
  const a=state.countries.find(c=>c.cca3===$("compare-a").value),b=state.countries.find(c=>c.cca3===$("compare-b").value);
  if(!a||!b)return;
  const rows=[["Capital",capitals(a),capitals(b)],["Region",safe(a.region),safe(b.region)],["Population",population(a),population(b)],["Area",areaKm(a),areaKm(b)],["Languages",languages(a),languages(b)],["Currency",currencyNames(a),currencyNames(b)],["Landlocked",a.landlocked?"Yes":"No",b.landlocked?"Yes":"No"]];
  $("comparison-results").innerHTML=`<table class="comparison-table"><thead><tr><th>Category</th><th>${flag(a)} ${countryName(a)}</th><th>${flag(b)} ${countryName(b)}</th></tr></thead><tbody>${rows.map(r=>`<tr><th>${r[0]}</th><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("")}</tbody></table>`;
}
function setupQuiz(){
  const all=state.countries.filter(c=>c.area&&c.population&&c.capital?.length);
  const largest=[...all].sort((a,b)=>b.area-a.area)[0],smallest=[...all].sort((a,b)=>a.area-b.area)[0],pop=[...all].sort((a,b)=>b.population-a.population)[0];
  const capitalCountry=all.find(c=>c.capital?.[0]?.toLowerCase()==="tokyo")||getCountry("Japan");
  const questions=[
    {q:"Which country has the largest land area in this dataset?",answer:largest,options:[largest,getCountry("Canada"),getCountry("China"),getCountry("United States")]},
    {q:"Which country has Tokyo as its capital?",answer:capitalCountry,options:[capitalCountry,getCountry("China"),getCountry("Thailand"),getCountry("South Korea")]},
    {q:"Which country has the smallest land area in this dataset?",answer:smallest,options:[smallest,getCountry("Monaco"),getCountry("Malta"),getCountry("Singapore")]},
    {q:"Which country has the largest population in this dataset?",answer:pop,options:[pop,getCountry("India"),getCountry("United States"),getCountry("Indonesia")]},
    {q:"Which country is listed in the region Oceania?",answer:getCountry("Fiji"),options:[getCountry("Fiji"),getCountry("Portugal"),getCountry("Morocco"),getCountry("Nepal")]}
  ];
  state.quizQuestions=questions.map(q=>({...q,options:[...new Set(q.options.filter(Boolean))].sort(()=>Math.random()-.5)}));
  renderQuiz();
}
function renderQuiz(){
  const q=state.quizQuestions[state.quizIndex];if(!q){$("quiz-question").textContent=`Quiz complete! You scored ${state.quizScore} out of ${state.quizQuestions.length}.`; $("quiz-options").innerHTML="";$("quiz-next").textContent="Restart quiz";$("quiz-next").disabled=false;$("quiz-feedback").textContent="Try again to improve your score.";return;}
  $("quiz-number").textContent=state.quizIndex+1;$("quiz-score").textContent=state.quizScore;$("quiz-question").textContent=q.q;$("quiz-feedback").textContent="";$("quiz-next").disabled=true;$("quiz-next").textContent=state.quizIndex===state.quizQuestions.length-1?"View results →":"Next question →";state.quizAnswered=false;
  $("quiz-options").innerHTML=q.options.map(c=>`<button class="quiz-option" data-answer="${c.cca3}">${flag(c)} ${countryName(c)}</button>`).join("");
  $("quiz-options").querySelectorAll("[data-answer]").forEach(btn=>btn.addEventListener("click",()=>{
    if(state.quizAnswered)return;state.quizAnswered=true;const correct=btn.dataset.answer===q.answer.cca3;
    if(correct)state.quizScore++;$("quiz-score").textContent=state.quizScore;
    $("quiz-options").querySelectorAll("button").forEach(b=>{if(b.dataset.answer===q.answer.cca3)b.classList.add("correct");else if(b===btn)b.classList.add("incorrect");b.disabled=true;});
    $("quiz-feedback").textContent=correct?"Correct!":"Not quite. The answer is "+countryName(q.answer)+".";
    $("quiz-next").disabled=false;
  }));
}
function downloadFile(filename,content,type){const blob=new Blob([content],{type}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=filename;a.click();URL.revokeObjectURL(url);toast(`Downloaded ${filename}`);}
function downloadCSV(){const rows=[["name","official_name","cca2","cca3","capital","region","subregion","population","area_km2","languages","currencies","timezones","landlocked","latitude","longitude","borders"],...state.countries.map(c=>[countryName(c),c.name?.official,c.cca2,c.cca3,(c.capital||[]).join("|"),c.region,c.subregion,c.population,c.area,languages(c),currencyNames(c),(c.timezones||[]).join("|"),c.landlocked,c.latlng?.[0],c.latlng?.[1],(c.borders||[]).join("|")])];const csv=rows.map(r=>r.map(v=>`"${String(v??"").replace(/"/g,'""')}"`).join(",")).join("\n");downloadFile("worldatlas-country-data.csv",csv,"text/csv");}
function bindEvents(){
  $("country-search").addEventListener("submit",e=>{e.preventDefault();state.page=1;renderCountryList();$("countries").scrollIntoView({behavior:"smooth"});});
  $("focus-search").addEventListener("click",()=>{$("search-input").focus();window.scrollTo({top:0,behavior:"smooth"});});
  $("region-filter").addEventListener("change",()=>{state.page=1;renderCountryList();});
  $("sort-countries").addEventListener("change",renderCountryList);
  $("prev-page").addEventListener("click",()=>{state.page--;renderCountryList();});
  $("next-page").addEventListener("click",()=>{state.page++;renderCountryList();});
  $("random-country").addEventListener("click",()=>renderFeatured(state.countries[Math.floor(Math.random()*state.countries.length)]));
  $("compare-button").addEventListener("click",compareCountries);
  $("quiz-next").addEventListener("click",()=>{if(state.quizIndex>=state.quizQuestions.length-1){state.quizIndex=0;state.quizScore=0;renderQuiz();}else{state.quizIndex++;renderQuiz();}});
  $("quiz-restart").addEventListener("click",()=>{state.quizIndex=0;state.quizScore=0;renderQuiz();});
  $("download-csv").addEventListener("click",downloadCSV);
  $("download-json").addEventListener("click",()=>downloadFile("worldatlas-country-data.json",JSON.stringify(state.countries,null,2),"application/json"));
  $("dialog-close").addEventListener("click",()=>$("country-dialog").close());
  $("theme-toggle").addEventListener("click",()=>{document.body.classList.toggle("light");$("theme-toggle").textContent=document.body.classList.contains("light")?"☾":"☼";});
  $("menu-toggle").addEventListener("click",()=>$("main-nav")?.classList.toggle("open"));
  document.querySelectorAll(".continent-card").forEach(btn=>btn.addEventListener("click",()=>{$("region-filter").value=btn.dataset.region==="North America"||btn.dataset.region==="South America"?"Americas":btn.dataset.region==="Antarctica"?"":btn.dataset.region;state.page=1;renderCountryList();$("countries").scrollIntoView({behavior:"smooth"});}));
  document.querySelectorAll(".island-card").forEach(btn=>btn.addEventListener("click",()=>{$("search-input").value=btn.dataset.search;renderCountryList();$("countries").scrollIntoView({behavior:"smooth"});}));
  $("globe-rotate").addEventListener("click",()=>{if(!state.globe)return;const c=state.globe.controls();c.autoRotate=!c.autoRotate;$("globe-rotate").dataset.rotating=String(c.autoRotate);$("globe-rotate").innerHTML=`<span>↻</span> ${c.autoRotate?"Auto rotate":"Rotation paused"}`;});
  $("globe-zoom-in").addEventListener("click",()=>{if(state.globe){const p=state.globe.pointOfView();state.globe.pointOfView({...p,altitude:Math.max(.6,p.altitude*.75)},500);}});
  $("globe-zoom-out").addEventListener("click",()=>{if(state.globe){const p=state.globe.pointOfView();state.globe.pointOfView({...p,altitude:Math.min(5,p.altitude*1.3)},500);}});
  $("globe-reset").addEventListener("click",()=>{if(state.globe){state.globe.pointOfView({lat:18,lng:15,altitude:2.2},700);state.globe.controls().autoRotate=true;}});
  $("year").textContent=new Date().getFullYear();
}
async function init(){
  bindEvents();setupGlobe();setupMap();
  try{
    const response=await fetch(API_URL);if(!response.ok)throw new Error(`Country API returned ${response.status}`);
    state.countries=(await response.json()).filter(c=>c.name?.common&&c.cca3).sort((a,b)=>countryName(a).localeCompare(countryName(b)));
    $("country-count").textContent=formatNumber(state.countries.length);$("facts-country-count").textContent=formatNumber(state.countries.length);
    renderCountryList();renderFeatured(getCountry("Italy")||state.countries[0]);fillCompare();addMapMarkers();setupQuiz();
    toast("Country data loaded");
  }catch(error){
    $("country-list").innerHTML=`<div class="loading-state">Country data could not be loaded. Check your connection, then refresh. <small>${error.message}</small></div>`;
    $("featured-country").innerHTML=`<div class="featured-placeholder">Live country data is unavailable. The explorer requires an internet connection to fetch records.</div>`;
    $("country-count").textContent="Unavailable";$("facts-country-count").textContent="Unavailable";
  }
}
init();