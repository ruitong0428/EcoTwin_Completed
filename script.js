/* =========================================================
   DATA
   ========================================================= */
const CITIES = {
  kl: {
    name:"Kuala Lumpur", region:"Federal Territory · Klang Valley", zone:"peninsular",
    pop:"1.98M", tempBase:29.2, aqiBase:68, happyBase:66, greenBase:14, renewBase:8,
    sky:["#274b8f","#5f8fd6"], density:0.9
  },
  selangor: {
    name:"Shah Alam", region:"Selangor · Klang Valley", zone:"peninsular",
    pop:"0.79M", tempBase:28.6, aqiBase:61, happyBase:68, greenBase:18, renewBase:9,
    sky:["#2c5aa0","#6ea3dc"], density:0.75
  },
  penang: {
    name:"Penang", region:"George Town · Northern Corridor", zone:"peninsular",
    pop:"1.77M", tempBase:28.0, aqiBase:57, happyBase:71, greenBase:19, renewBase:11,
    sky:["#1f6f8b","#7fd1c9"], density:0.65
  },
  perak: {
    name:"Ipoh", region:"Perak · Kinta Valley", zone:"peninsular",
    pop:"0.76M", tempBase:27.3, aqiBase:47, happyBase:75, greenBase:29, renewBase:9,
    sky:["#2e7d5b","#8fd39a"], density:0.45
  },
  johor: {
    name:"Johor Bahru", region:"Johor · Southern Corridor", zone:"peninsular",
    pop:"0.86M", tempBase:28.5, aqiBase:55, happyBase:70, greenBase:22, renewBase:7,
    sky:["#215a8f","#68a8d8"], density:0.6
  },
  kedah: {
    name:"Alor Setar", region:"Kedah · Rice Bowl of Malaysia", zone:"peninsular",
    pop:"0.41M", tempBase:28.0, aqiBase:50, happyBase:74, greenBase:33, renewBase:6,
    sky:["#2a6b4f","#7fc79c"], density:0.35
  },
  kelantan: {
    name:"Kota Bharu", region:"Kelantan · East Coast", zone:"peninsular",
    pop:"0.49M", tempBase:27.8, aqiBase:44, happyBase:76, greenBase:38, renewBase:4,
    sky:["#1f6e6e","#6fc2c2"], density:0.3
  },
  melaka: {
    name:"Melaka City", region:"Melaka · Historic Straits City", zone:"peninsular",
    pop:"0.58M", tempBase:28.3, aqiBase:52, happyBase:73, greenBase:24, renewBase:8,
    sky:["#274a7a","#6d9fd4"], density:0.55
  },
  ns: {
    name:"Seremban", region:"Negeri Sembilan · Central Peninsula", zone:"peninsular",
    pop:"0.46M", tempBase:27.9, aqiBase:49, happyBase:74, greenBase:35, renewBase:7,
    sky:["#2d6e4d","#82cf9e"], density:0.4
  },
  pahang: {
    name:"Kuantan", region:"Pahang · East Coast Gateway", zone:"peninsular",
    pop:"0.55M", tempBase:27.4, aqiBase:42, happyBase:78, greenBase:45, renewBase:5,
    sky:["#186a63","#63c3b7"], density:0.3
  },
  perlis: {
    name:"Kangar", region:"Perlis · Malaysia's Smallest State", zone:"peninsular",
    pop:"0.05M", tempBase:28.2, aqiBase:46, happyBase:77, greenBase:40, renewBase:5,
    sky:["#2a6b4f","#8fd39a"], density:0.2
  },
  terengganu: {
    name:"Kuala Terengganu", region:"Terengganu · East Coast", zone:"peninsular",
    pop:"0.41M", tempBase:27.6, aqiBase:43, happyBase:77, greenBase:42, renewBase:6,
    sky:["#1c6ea0","#6cb9df"], density:0.3
  },
  putrajaya: {
    name:"Putrajaya", region:"Federal Territory · Planned Garden City", zone:"peninsular",
    pop:"0.11M", tempBase:28.8, aqiBase:48, happyBase:72, greenBase:45, renewBase:20,
    sky:["#2a5f9e","#79b3e0"], density:0.5
  },
  sabah: {
    name:"Kota Kinabalu", region:"Sabah · Borneo", zone:"borneo",
    pop:"0.55M", tempBase:27.0, aqiBase:38, happyBase:80, greenBase:55, renewBase:12,
    sky:["#0e6e73","#5fc9c4"], density:0.35
  },
  sarawak: {
    name:"Kuching", region:"Sarawak · Borneo", zone:"borneo",
    pop:"0.68M", tempBase:27.2, aqiBase:40, happyBase:79, greenBase:58, renewBase:15,
    sky:["#0f6650","#5fc39a"], density:0.3
  },
  labuan: {
    name:"Labuan", region:"Federal Territory · Borneo Island", zone:"borneo",
    pop:"0.10M", tempBase:27.8, aqiBase:41, happyBase:78, greenBase:30, renewBase:10,
    sky:["#1c7a8c","#68c6d6"], density:0.25
  }
};

const POLICIES = [
  { id:"roads", name:"Highway Expansion", color:"#ff453a",
    desc:"More lanes and flyovers ease traffic short-term but raise urban heat and vehicle emissions.",
    tag:null },
  { id:"trees", name:"Hutan Bandar (Urban Forest)", color:"#2fae5c",
    desc:"Malaysia's national urban-forest programme — planting trees to cool cities and clean the air.",
    tag:"Real MOSTI / PLANMalaysia programme" },
  { id:"factories", name:"Industrial Expansion", color:"#6e6e73",
    desc:"New factories grow jobs and GDP, but add heat, particulate matter, and fossil-fuel demand.",
    tag:null },
  { id:"solar", name:"Solar ATAP Rooftop Scheme", color:"#ff9f0a",
    desc:"Government-backed rooftop solar net-metering — shifts homes and factories onto clean energy.",
    tag:"Real Suruhanjaya Tenaga programme" },
  { id:"ev", name:"EV Incentives", color:"#0071e3",
    desc:"Tax exemptions and charging infrastructure that accelerate the shift to electric vehicles.",
    tag:"Real Low Carbon Mobility Blueprint" }
];

const SDGS = [
  { n:3,  c:"#4C9F38", label:"Good Health" },
  { n:7,  c:"#FCC30B", label:"Clean Energy" },
  { n:11, c:"#FD9D24", label:"Sustainable Cities" },
  { n:13, c:"#3F7E44", label:"Climate Action" }
];

let state = {
  city:null,
  policy:{ roads:30, trees:30, factories:30, solar:30, ev:30 },
  results:null,
  aiVerdict:null
};

/* =========================================================
   PAGINATION
   ========================================================= */
const pages = ["hero","city","policy","sim","results","quiz","arcade","cert"];
let current = 0;

function buildNav(){
  const nav = document.getElementById("pagenav");
  nav.innerHTML = "";
  pages.forEach((p,i)=>{
    const d = document.createElement("div");
    d.className = "dot" + (i===0?" on":"");
    d.title = document.getElementById("page-"+p).dataset.title;
    d.onclick = ()=>goTo(i, true);
    nav.appendChild(d);
  });
}

function canLeave(idx){
  if(pages[idx]==="city" && !state.city) return "Pick a city first.";
  return null;
}

function goTo(idx, viaDot=false){
  if(idx<0||idx>=pages.length) return;
  if(idx>current){
    const block = canLeave(current);
    if(block){ pulse(document.getElementById("page-"+pages[current])); return; }
  }
  document.getElementById("page-"+pages[current]).classList.remove("active");
  current = idx;
  document.getElementById("page-"+pages[current]).classList.add("active");
  document.querySelectorAll(".dot").forEach((d,i)=>d.classList.toggle("on", i===current));
  renderControls();
  onEnterPage(pages[current]);
}

function pulse(el){
  el.animate([{transform:"translateX(0)"},{transform:"translateX(-8px)"},{transform:"translateX(8px)"},{transform:"translateX(0)"}],{duration:320});
}

function renderControls(){
  const c = document.getElementById("controls");
  c.innerHTML = "";
  const name = pages[current];

  if(current>0){
    const back = document.createElement("button");
    back.className="navbtn ghost"; back.textContent="Back";
    back.onclick=()=>goTo(current-1);
    c.appendChild(back);
  }

  if(name==="quiz"){
    // quiz page drives its own "Next Question / See Certificate" button inline
    return;
  }

  if(name==="arcade"){
    // arcade page drives its own inline buttons
    return;
  }

  if(name==="cert"){
    const again = document.createElement("button");
    again.className="navbtn primary"; again.textContent="Play Again";
    again.onclick=()=> resetGame();
    c.appendChild(again);
    return;
  }

  const next = document.createElement("button");
  next.className="navbtn primary";
  next.textContent = name==="hero" ? "Start Simulation"
    : name==="sim" ? "Run Simulation"
    : name==="results" ? "Test Your Knowledge"
    : "Continue";
  next.onclick=()=>goTo(current+1);
  c.appendChild(next);
}

function resetGame(){
  state.city = null;
  state.policy = { roads:30, trees:30, factories:30, solar:30, ev:30 };
  state.results = null;
  state.ecoScore = null;
  state.aiVerdict = null;
  state.playerName = "";
  quizScore = 0; quizIndex = 0;
  stopArcade(); arcadeScore = 0; arcadeHealth = 50; arcadeAIVerdict = null;
  document.querySelectorAll(".city-card").forEach(x=>x.classList.remove("chosen"));
  POLICIES.forEach(p=>{
    const el = document.getElementById("slide-"+p.id);
    if(el){ el.value = 30; document.getElementById("pct-"+p.id).textContent = "30%"; }
  });
  goTo(1);
}

function onEnterPage(name){
  if(name==="policy"){ renderTwin(); }
  if(name==="sim"){ prepareSim(); }
  if(name==="results"){ renderResults(); }
  if(name==="quiz"){ renderQuiz(); }
  if(name==="arcade"){ renderArcadeIntro(); }
  if(name==="cert"){ renderCert(); }
}

/* keyboard */
window.addEventListener("keydown",(e)=>{
  if(e.key==="ArrowRight") goTo(current+1);
  if(e.key==="ArrowLeft") goTo(current-1);
});

/* =========================================================
   SDG CHIPS
   ========================================================= */
function renderSDGChips(){
  const row = document.getElementById("sdg-row-hero");
  row.innerHTML = SDGS.map(s=>`
    <div class="sdg-chip"><span class="sdg-num" style="background:${s.c}">${s.n}</span>${s.label}</div>
  `).join("");
}

/* =========================================================
   CITY CARDS
   ========================================================= */
let cityFilter = "all";
const CITY_FILTERS = [
  { id:"all", label:"All 16 States" },
  { id:"peninsular", label:"Peninsular Malaysia" },
  { id:"borneo", label:"Sabah, Sarawak & Labuan" }
];
function renderCityFilter(){
  const wrap = document.getElementById("city-filter");
  if(!wrap) return;
  wrap.innerHTML = CITY_FILTERS.map(f=>`<button class="city-filter-btn ${f.id===cityFilter?'on':''}" data-f="${f.id}">${f.label}</button>`).join("");
  wrap.querySelectorAll(".city-filter-btn").forEach(btn=>{
    btn.onclick = ()=>{ cityFilter = btn.dataset.f; renderCityFilter(); renderCityCards(); };
  });
}
function renderCityCards(){
  const grid = document.getElementById("city-grid");
  grid.innerHTML = "";
  Object.entries(CITIES).filter(([key,c])=> cityFilter==="all" || c.zone===cityFilter).forEach(([key,c])=>{
    const card = document.createElement("div");
    card.className="city-card"+(state.city===key?" chosen":""); card.dataset.key=key;
    card.innerHTML = `
      <canvas class="city-skyline" width="260" height="90" data-key="${key}"></canvas>
      <h3>${c.name}</h3>
      <div class="region">${c.region}</div>
      <div class="stat-row"><span>Population</span><b>${c.pop}</b></div>
      <div class="stat-row"><span>Baseline temp</span><b>${c.tempBase.toFixed(1)}°C</b></div>
      <div class="stat-row"><span>Baseline AQI</span><b>${c.aqiBase}</b></div>
      <div class="stat-row"><span>Green cover</span><b>${c.greenBase}%</b></div>
    `;
    card.onclick = ()=>{
      document.querySelectorAll(".city-card").forEach(x=>x.classList.remove("chosen"));
      card.classList.add("chosen");
      state.city = key;
    };
    grid.appendChild(card);
  });
  // draw mini skylines
  requestAnimationFrame(()=>{
    document.querySelectorAll(".city-skyline").forEach(cv=>{
      drawSkyline(cv.getContext("2d"), cv.width, cv.height, CITIES[cv.dataset.key], {roads:20,trees:40,factories:20,solar:20,ev:20});
    });
  });
}

/* =========================================================
   SLIDERS
   ========================================================= */
function renderSliders(){
  const wrap = document.getElementById("sliders");
  wrap.innerHTML = POLICIES.map(p=>`
    <div class="slider-card">
      <div class="slider-head">
        <span class="name">${p.name}</span>
        <span class="pct" id="pct-${p.id}">${state.policy[p.id]}%</span>
      </div>
      <div class="slider-desc">${p.desc}</div>
      <input type="range" min="0" max="100" value="${state.policy[p.id]}" id="slide-${p.id}" style="accent-color:${p.color}">
      ${p.tag? `<div class="tag-real">✓ ${p.tag}</div>`:""}
    </div>
  `).join("");
  POLICIES.forEach(p=>{
    document.getElementById("slide-"+p.id).addEventListener("input",(e)=>{
      state.policy[p.id] = parseInt(e.target.value);
      document.getElementById("pct-"+p.id).textContent = state.policy[p.id]+"%";
      renderTwin();
    });
  });
}

/* =========================================================
   SIMULATION MODEL (simplified, for education — not a scientific forecast)
   ========================================================= */
function computeYearSeries(cityKey, policy){
  const c = CITIES[cityKey];
  const yrs = 11;
  const out = { temp:[], aqi:[], happy:[], renew:[] };
  for(let y=0;y<yrs;y++){
    const f = y/10; // 0 -> 1 fraction of policy fully phased in
    let temp = c.tempBase
      + (policy.roads*0.008)*f
      + (policy.factories*0.006)*f
      - (policy.trees*0.010)*f
      - (policy.solar*0.002)*f
      - (policy.ev*0.003)*f;
    let aqi = c.aqiBase
      + (policy.roads*0.06)*f
      + (policy.factories*0.09)*f
      - (policy.trees*0.05)*f
      - (policy.solar*0.03)*f
      - (policy.ev*0.07)*f;
    let happy = c.happyBase
      - (policy.roads*0.03)*f
      - (policy.factories*0.02)*f
      + (policy.trees*0.045)*f
      + (policy.solar*0.02)*f
      + (policy.ev*0.02)*f;
    let renew = c.renewBase
      + (policy.solar*0.55)*f
      + (policy.ev*0.05)*f
      - (policy.factories*0.02)*f;

    aqi = Math.max(15, Math.min(300, aqi));
    happy = Math.max(0, Math.min(100, happy));
    renew = Math.max(0, Math.min(100, renew));
    temp = Math.max(20, Math.min(40, temp));

    out.temp.push(+temp.toFixed(2));
    out.aqi.push(Math.round(aqi));
    out.happy.push(Math.round(happy));
    out.renew.push(Math.round(renew));
  }
  return out;
}

/* =========================================================
   CITY TWIN — CANVAS ART
   ========================================================= */
function skyForAqi(base, aqi){
  // interpolate toward haze/orange as aqi rises
  const t = Math.max(0, Math.min(1,(aqi-40)/160));
  const hazy = ["#c9a978","#e8d9b5"];
  return [lerpColor(base[0],hazy[0],t), lerpColor(base[1],hazy[1],t)];
}
function lerpColor(a,b,t){
  const pa = hexToRgb(a), pb = hexToRgb(b);
  const r = Math.round(pa[0]+(pb[0]-pa[0])*t);
  const g = Math.round(pa[1]+(pb[1]-pa[1])*t);
  const bl = Math.round(pa[2]+(pb[2]-pa[2])*t);
  return `rgb(${r},${g},${bl})`;
}
function hexToRgb(h){ h=h.replace('#',''); return [parseInt(h.substr(0,2),16),parseInt(h.substr(2,2),16),parseInt(h.substr(4,2),16)]; }

function drawSkyline(ctx, W, H, city, policy, opts={}){
  ctx.clearRect(0,0,W,H);
  const metrics = computeInstant(city, policy);
  const sky = skyForAqi(city.sky, metrics.aqi);
  const grad = ctx.createLinearGradient(0,0,0,H);
  grad.addColorStop(0, sky[0]); grad.addColorStop(1, sky[1]);
  ctx.fillStyle = grad; ctx.fillRect(0,0,W,H);

  // sun / solar glow
  const sunX = W*0.82, sunY = H*0.22, sunR = 20 + policy.solar*0.12;
  const sunGrad = ctx.createRadialGradient(sunX,sunY,0,sunX,sunY,sunR*2.2);
  sunGrad.addColorStop(0,"rgba(255,214,10,0.95)");
  sunGrad.addColorStop(1,"rgba(255,214,10,0)");
  ctx.fillStyle = sunGrad; ctx.beginPath(); ctx.arc(sunX,sunY,sunR*2.2,0,7); ctx.fill();
  ctx.fillStyle = "#ffd60a"; ctx.beginPath(); ctx.arc(sunX,sunY,sunR*0.5,0,7); ctx.fill();

  // ground
  const groundY = H*0.82;
  ctx.fillStyle = "#3a3f33"; ctx.fillRect(0,groundY,W,H-groundY);

  // road
  const roadW = 10 + policy.roads*0.18;
  ctx.fillStyle = "#333338"; ctx.fillRect(0, groundY-4, W, roadW*0.35);
  ctx.strokeStyle="rgba(255,255,255,.5)"; ctx.setLineDash([10,8]); ctx.lineWidth=2;
  ctx.beginPath(); ctx.moveTo(0,groundY-4+roadW*0.17); ctx.lineTo(W,groundY-4+roadW*0.17); ctx.stroke();
  ctx.setLineDash([]);

  // cars
  const carCount = Math.round(2 + policy.roads/14);
  for(let i=0;i<carCount;i++){
    const x = (i/carCount)*W + (i*37)%40;
    const isEV = (i % 100) < policy.ev;
    ctx.fillStyle = isEV ? "#34c759" : "#8e8e93";
    ctx.fillRect(x, groundY-2, 14, 6);
  }

  // buildings (density from factories + city density)
  const bCount = Math.round(4 + city.density*6 + policy.factories/10);
  const bWidth = W/bCount;
  for(let i=0;i<bCount;i++){
    const h = 40 + ((i*53)%70) + policy.factories*0.4;
    const x = i*bWidth+4;
    const isFactory = i % 3 === 0 && policy.factories>35;
    ctx.fillStyle = isFactory ? "#5a5a5f" : "#8f9aa8";
    ctx.fillRect(x, groundY-h, bWidth-8, h);
    // windows
    ctx.fillStyle = "rgba(255,214,120,.55)";
    for(let wy=groundY-h+8; wy<groundY-6; wy+=12){
      for(let wx=x+4; wx<x+bWidth-12; wx+=10){ ctx.fillRect(wx,wy,4,5); }
    }
    // solar panels on roofs
    if(policy.solar>15 && !isFactory){
      ctx.fillStyle="#1b3a6b";
      ctx.fillRect(x+3, groundY-h-6, bWidth-14, 5);
    }
    // smoke stack for factories
    if(isFactory){
      ctx.fillStyle="#4b4b4f";
      ctx.fillRect(x+bWidth*0.4, groundY-h-16, 6, 16);
      ctx.fillStyle="rgba(180,180,180,.5)";
      ctx.beginPath(); ctx.arc(x+bWidth*0.4+3, groundY-h-20, 7,0,7); ctx.fill();
    }
  }

  // trees
  const treeCount = Math.round(policy.trees/6);
  for(let i=0;i<treeCount;i++){
    const x = (i*(W/Math.max(treeCount,1))) + 10 + (i*17)%14;
    const ty = groundY - 6;
    ctx.fillStyle = "#5b3a22"; ctx.fillRect(x, ty-14, 4, 14);
    ctx.fillStyle = "#2fae5c";
    ctx.beginPath(); ctx.arc(x+2, ty-18, 10,0,7); ctx.fill();
  }

  return metrics;
}

function computeInstant(city, policy){
  return {
    temp:+(city.tempBase + policy.roads*0.008 + policy.factories*0.006 - policy.trees*0.010 - policy.solar*0.002 - policy.ev*0.003).toFixed(1),
    aqi: Math.round(Math.max(15,Math.min(300, city.aqiBase + policy.roads*0.06 + policy.factories*0.09 - policy.trees*0.05 - policy.solar*0.03 - policy.ev*0.07))),
    happy: Math.round(Math.max(0,Math.min(100, city.happyBase - policy.roads*0.03 - policy.factories*0.02 + policy.trees*0.045 + policy.solar*0.02 + policy.ev*0.02))),
    renew: Math.round(Math.max(0,Math.min(100, city.renewBase + policy.solar*0.55 + policy.ev*0.05 - policy.factories*0.02)))
  };
}

function renderTwin(){
  if(!state.city) return;
  const canvas = document.getElementById("twin-canvas");
  const ctx = canvas.getContext("2d");
  const m = drawSkyline(ctx, canvas.width, canvas.height, CITIES[state.city], state.policy);
  document.getElementById("ro-temp").textContent = m.temp+"°";
  document.getElementById("ro-aqi").textContent = m.aqi;
  document.getElementById("ro-happy").textContent = m.happy;
  document.getElementById("ro-green").textContent = m.renew+"%";
}

/* =========================================================
   PAGE 4 — SIMULATION RUN
   ========================================================= */
let simCharts = {};
let simInterval = null;

function makeChart(id,color){
  const canvas = document.getElementById(id);
  return { canvas, color, data:[], labels:[] };
}

function drawLineChart(chart){
  const ctx = chart.canvas.getContext("2d");
  const W = chart.canvas.width, H = chart.canvas.height;
  ctx.clearRect(0,0,W,H);
  const pad = 10;
  if(chart.data.length===0) return;
  if(chart.data.length===1){
    const y = H/2;
    ctx.fillStyle = chart.color;
    ctx.beginPath(); ctx.arc(pad, y, 4, 0, Math.PI*2); ctx.fill();
    return;
  }
  const min = Math.min(...chart.data), max = Math.max(...chart.data);
  const range = (max-min) || 1;
  const stepX = (W-2*pad)/(chart.data.length-1);
  const yFor = (v)=> H-pad - ((v-min)/range)*(H-2*pad);

  // filled area
  ctx.beginPath();
  chart.data.forEach((v,i)=>{
    const x = pad+i*stepX, y = yFor(v);
    if(i===0) ctx.moveTo(x,y); else ctx.lineTo(x,y);
  });
  ctx.lineTo(pad+(chart.data.length-1)*stepX, H-pad);
  ctx.lineTo(pad, H-pad);
  ctx.closePath();
  ctx.fillStyle = chart.color+"1f";
  ctx.fill();

  // line
  ctx.beginPath();
  chart.data.forEach((v,i)=>{
    const x = pad+i*stepX, y = yFor(v);
    if(i===0) ctx.moveTo(x,y); else ctx.lineTo(x,y);
  });
  ctx.strokeStyle = chart.color; ctx.lineWidth = 2.5; ctx.lineJoin="round"; ctx.lineCap="round";
  ctx.stroke();

  // last point dot
  const lastX = pad+(chart.data.length-1)*stepX, lastY = yFor(chart.data[chart.data.length-1]);
  ctx.beginPath(); ctx.arc(lastX,lastY,4,0,Math.PI*2); ctx.fillStyle = chart.color; ctx.fill();
  ctx.beginPath(); ctx.arc(lastX,lastY,4,0,Math.PI*2); ctx.strokeStyle="#fff"; ctx.lineWidth=1.5; ctx.stroke();
}

function setAIMessage(message, label="AI analysis", done=false){
  const msg = document.getElementById("ai-message");
  const lbl = document.getElementById("ai-status-label");
  if(!msg || !lbl) return;
  lbl.textContent = label;
  msg.textContent = message;
  msg.classList.toggle("done", done);
}

function trendText(value, baseline, goodWhenLower=false, suffix=""){
  const delta = +(value-baseline).toFixed(1);
  if(Math.abs(delta)<0.05) return {text:"No change", good:null};
  const improved = goodWhenLower ? delta<0 : delta>0;
  return {text:`${delta>0?"+":""}${delta}${suffix}`, good:improved};
}

function updateTrendBadges(series, y){
  const items = [
    ["trend-temp", trendText(series.temp[y],series.temp[0],true,"°")],
    ["trend-aqi", trendText(series.aqi[y],series.aqi[0],true,"")],
    ["trend-happy", trendText(series.happy[y],series.happy[0],false,"")],
    ["trend-energy", trendText(series.renew[y],series.renew[0],false,"%")]
  ];
  items.forEach(([id,t])=>{
    const el=document.getElementById(id); if(!el) return;
    el.textContent=t.text;
    el.style.color=t.good===null?"var(--ink-soft)":(t.good?"var(--green)":"var(--red)");
    el.style.background=t.good===null?"rgba(0,0,0,.045)":(t.good?"rgba(47,174,92,.10)":"rgba(255,69,58,.09)");
  });
}

function prepareSim(){
  if(simInterval) clearInterval(simInterval);
  document.getElementById("sim-lede").textContent = "Run the model to reveal how your policy choices reshape the next decade.";
  document.getElementById("sim-phase").textContent = "Ready to forecast";
  document.getElementById("report-choice")?.classList.remove("show");
  document.getElementById("ai-insight-text").textContent = "Your selected policy mix is ready for analysis.";
  setAIMessage("Choose Run AI Simulation to begin the ten-year forecast.","System ready",true);

  simCharts["chart-temp"] = makeChart("chart-temp","#ff453a");
  simCharts["chart-aqi"] = makeChart("chart-aqi","#ff9f0a");
  simCharts["chart-happy"] = makeChart("chart-happy","#0071e3");
  simCharts["chart-energy"] = makeChart("chart-energy","#2fae5c");

  const baseline = computeYearSeries(state.city, state.policy);
  state.results = baseline;
  state.aiVerdict = null; // policy mix changed, discard any stale AI text
  generateAIVerdict(); // fire-and-forget — warms the cache so results/report load instantly
  ["temp","aqi","happy","renew"].forEach((key,i)=>{
    const chartId = ["chart-temp","chart-aqi","chart-happy","chart-energy"][i];
    const valId = ["cval-temp","cval-aqi","cval-happy","cval-energy"][i];
    simCharts[chartId].data = [ baseline[key][0] ];
    drawLineChart(simCharts[chartId]);
    const suffix = key==="temp" ? "°C" : (key==="renew" ? "%" : "");
    document.getElementById(valId).textContent = baseline[key][0]+suffix;
  });
  updateTrendBadges(baseline,0);
  document.getElementById("sim-year").textContent = "2026";
  document.getElementById("sim-progress").style.width = "0%";
  drawSkyline(document.getElementById("sim-canvas").getContext("2d"), 700, 350, CITIES[state.city], {roads:0,trees:0,factories:0,solar:0,ev:0});

  const c = document.getElementById("controls");
  const next = c.querySelector(".navbtn.primary");
  if(next){
    next.style.display="inline-block";
    next.classList.add("sim-run-button");
    next.classList.remove("running","complete");
    next.textContent = "✦ Run AI Simulation";
    next.onclick = ()=> runSimulation(baseline);
  }
}

function runSimulation(series){
  let y = 0;
  const canvas = document.getElementById("sim-canvas");
  const ctx = canvas.getContext("2d");
  const phases = [
    "Reading city baseline…",
    "Comparing policy interactions…",
    "Forecasting urban temperature…",
    "Modelling air quality…",
    "Estimating citizen wellbeing…",
    "Projecting renewable adoption…",
    "Balancing growth and sustainability…",
    "Testing long-term resilience…",
    "Validating the scenario…",
    "Generating the 2036 outlook…"
  ];
  document.getElementById("sim-lede").textContent = "EcoTwin AI is projecting ten years of policy impact in real time.";
  setAIMessage(phases[0],"AI model running",false);
  const runBtn = document.querySelector("#controls .navbtn.primary");
  if(runBtn){ runBtn.textContent="Analysing…"; runBtn.classList.add("running"); runBtn.disabled=true; }
  if(simInterval) clearInterval(simInterval);

  simInterval = setInterval(()=>{
    y++;
    if(y>10){
      clearInterval(simInterval);
      document.getElementById("sim-lede").textContent = "Forecast complete. Your 2036 city outlook is ready.";
      document.getElementById("sim-phase").textContent = "Prediction complete";
      const finalTemp=series.temp[10], finalAqi=series.aqi[10], finalHappy=series.happy[10], finalRenew=series.renew[10];
      const greener = (finalAqi<=series.aqi[0] && finalHappy>=series.happy[0]) || finalRenew>=30;
      const summary = greener
        ? `By 2036, this policy mix improves the city's sustainability profile. Renewable energy reaches ${finalRenew}% while wellbeing moves to ${finalHappy}.`
        : `By 2036, development pressure outweighs the green policies. Air quality reaches ${finalAqi} AQI and temperature rises to ${finalTemp}°C.`;
      setAIMessage("Forecast complete. The strongest opportunities and trade-offs have been identified.","2036 outlook ready",true);
      document.getElementById("ai-insight-text").textContent = summary;
      if(runBtn){
        runBtn.style.display="none";
        runBtn.disabled=false;
      }
      const choice = document.getElementById("report-choice");
      if(choice) choice.classList.add("show");
      document.getElementById("view-results-btn").onclick = ()=>goTo(current+1);
      document.getElementById("generate-report-btn").onclick = openReportPreview;
      launchConfetti();
      return;
    }

    const year = 2026+y;
    document.getElementById("sim-year").textContent = year;
    document.getElementById("sim-progress").style.width = (y/10*100)+"%";
    document.getElementById("sim-phase").textContent = `Year ${y} of 10 · ${Math.round(y/10*100)}% complete`;
    setAIMessage(phases[y-1],"AI model running",false);

    const frac = y/10;
    const scaledPolicy = {};
    Object.keys(state.policy).forEach(k=> scaledPolicy[k]=state.policy[k]*frac);
    drawSkyline(ctx, canvas.width, canvas.height, CITIES[state.city], scaledPolicy);

    ["temp","aqi","happy","renew"].forEach((key,i)=>{
      const chartId = ["chart-temp","chart-aqi","chart-happy","chart-energy"][i];
      const valId = ["cval-temp","cval-aqi","cval-happy","cval-energy"][i];
      const ch = simCharts[chartId];
      ch.data.push(series[key][y]);
      drawLineChart(ch);
      const suffix = key==="temp" ? "°C" : (key==="renew" ? "%" : "");
      document.getElementById(valId).textContent = series[key][y]+suffix;
    });
    updateTrendBadges(series,y);

    const insight = y<4
      ? "Early policy effects are beginning to appear in the digital twin."
      : y<8
        ? "The long-term relationship between development, pollution and wellbeing is becoming clearer."
        : "The model is now converging on the final 2036 outcome.";
    document.getElementById("ai-insight-text").textContent = insight;
  }, 520);
}

/* =========================================================
   PAGE 5 — RESULTS
   ========================================================= */
function renderResults(){
  if(!state.results){ state.results = computeYearSeries(state.city, state.policy); }
  const s = state.results;
  const city = CITIES[state.city];
  const dTemp = (s.temp[10]-s.temp[0]).toFixed(1);
  const dAqi = s.aqi[10]-s.aqi[0];
  const dHappy = s.happy[10]-s.happy[0];
  const dRenew = s.renew[10]-s.renew[0];

  document.getElementById("results-title").textContent = `${city.name} in 2036`;

  const eco = computeEcoScore();
  state.ecoScore = eco;
  const rank = rankForScore(eco);
  const scoreColor = eco>=70 ? "#2fae5c" : eco>=50 ? "#ff9f0a" : "#ff453a";
  document.getElementById("score-box").innerHTML = `
    <div class="score-num" style="color:${scoreColor}">${eco}</div>
    <div class="score-meta">
      <div class="rank">${rank.emoji} ${rank.title}</div>
      <div class="stars">${"★".repeat(rank.stars)}${"☆".repeat(3-rank.stars)}</div>
      <div class="sub">Eco Score — built from 2036 temperature, air quality, wellbeing &amp; renewable energy</div>
    </div>
  `;
  if(eco>=70) launchConfetti();

  const cards = [
    { icon:"🌡️", color:"#ff453a", title:"Temperature", val:(dTemp>=0?"+":"")+dTemp+"°C",
      note: dTemp>0 ? "Warming trend — driven by roads and factories outweighing tree cover." : "Cooling trend — green policy is winning out." },
    { icon:"🫁", color:"#ff9f0a", title:"Air Quality Index", val:(dAqi>=0?"+":"")+dAqi,
      note: dAqi>0 ? "AQI rising — air is getting worse for residents." : "AQI falling — cleaner air ahead." },
    { icon:"🙂", color:"#0071e3", title:"Wellbeing Index", val:(dHappy>=0?"+":"")+dHappy,
      note: dHappy>0 ? "Residents report improving quality of life." : "Traffic, heat and pollution are lowering wellbeing." },
    { icon:"⚡", color:"#2fae5c", title:"Renewable Energy", val:(dRenew>=0?"+":"")+dRenew+"%",
      note: dRenew>0 ? "Solar and EV adoption are decarbonising the grid." : "Fossil demand is still dominant." }
  ];
  document.getElementById("results-grid").innerHTML = cards.map(c=>`
    <div class="result-card">
      <div class="icon" style="background:${c.color}">${c.icon}</div>
      <div class="rtitle">${c.title}</div>
      <div class="rdelta" style="color:${c.color}">${c.val}</div>
      <div class="rnote">${c.note}</div>
    </div>
  `).join("");

  const tradeoff = (state.policy.roads+state.policy.factories) > (state.policy.trees+state.policy.solar+state.policy.ev)
    ? `Your policy mix leans toward <b>growth-first</b> development. Roads and factories deliver economic momentum, but the model shows real environmental cost by 2036 — this mirrors the real trade-off Malaysian city planners weigh every year.`
    : `Your policy mix leans toward <b>green-first</b> development. Urban forests, solar, and EV adoption slow warming and improve air quality — showing how programmes like Hutan Bandar and Solar ATAP can shift a city's trajectory.`;

  document.getElementById("verdict").innerHTML = `
    <p>${tradeoff}</p>
    <p style="margin-top:10px; color:var(--ink-soft); font-size:13px;">This is a simplified educational model built for Coolest Projects Malaysia — not a scientific climate forecast. Real urban policy involves far more variables.</p>
  `;

  document.getElementById("sdg-final").innerHTML = SDGS.map(s=>`
    <div class="sdgcol">
      <div class="sdg-num" style="background:${s.c}">${s.n}</div>
      <div class="sdg-label">${s.label}</div>
    </div>
  `).join("");

  renderAIVerdictCard("ai-verdict-results");
}

/* =========================================================
   GAME LAYER — SCORE, QUIZ, CERTIFICATE
   ========================================================= */
function computeEcoScore(){
  const s = state.results;
  const base = CITIES[state.city].tempBase;
  const finalTemp = s.temp[10], finalAqi = s.aqi[10], finalHappy = s.happy[10], finalRenew = s.renew[10];
  const tempSub = Math.max(0, Math.min(100, 100 - (finalTemp-base)*40));
  const aqiSub = Math.max(0, Math.min(100, 100 - (finalAqi-40)*0.6));
  const happySub = finalHappy;
  const renewSub = finalRenew;
  return Math.round((tempSub+aqiSub+happySub+renewSub)/4);
}

function rankForScore(score){
  if(score>=85) return { title:"Master Eco Mayor", emoji:"🌍", stars:3 };
  if(score>=70) return { title:"Senior Eco Mayor", emoji:"🌳", stars:3 };
  if(score>=50) return { title:"Junior Eco Mayor", emoji:"🌱", stars:2 };
  return { title:"Rookie Mayor — try a greener mix!", emoji:"🏙️", stars:1 };
}

const QUIZ = [
  { q:"What is Malaysia's 'Hutan Bandar' programme really for?",
    options:["Building new highways","Planting urban forests to cool cities and clean the air","A rural farming subsidy","A recycling tax"],
    correct:1,
    explain:"Hutan Bandar is a national urban-forestry programme that plants trees in cities to lower heat and pollution." },
  { q:"What does the 'Solar ATAP' scheme let homes and businesses do?",
    options:["Get free public transport passes","Claim a carbon tax refund","Generate and sell rooftop solar power back to the grid","Build private highways"],
    correct:2,
    explain:"Solar ATAP is a rooftop solar net-metering scheme run by Malaysia's Energy Commission (Suruhanjaya Tenaga)." },
  { q:"Which policy cuts a city's vehicle emissions fastest?",
    options:["More highways for smoother traffic","EV incentives and charging infrastructure","Building more factories","Doing nothing and waiting"],
    correct:1,
    explain:"EV incentives and charging infrastructure directly cut tailpipe emissions, while highway expansion tends to increase overall traffic." }
];
let quizIndex = 0, quizScore = 0;

function renderQuiz(){
  quizIndex = 0; quizScore = 0;
  renderQuizQuestion();
}

function renderQuizQuestion(){
  const wrap = document.getElementById("quiz-wrap");
  const item = QUIZ[quizIndex];
  wrap.innerHTML = `
    <div class="quiz-progress">${QUIZ.map((_,i)=>`<div class="qd ${i<quizIndex?'done':(i===quizIndex?'now':'')}"></div>`).join("")}</div>
    <div class="quiz-card">
      <div class="quiz-q">${item.q}</div>
      ${item.options.map((opt,i)=>`<button class="quiz-opt" data-i="${i}">${opt}</button>`).join("")}
      <div class="quiz-explain" id="quiz-explain"></div>
      <div class="quiz-next" id="quiz-next-wrap"></div>
    </div>
  `;
  wrap.querySelectorAll(".quiz-opt").forEach(btn=>{
    btn.onclick = ()=> handleQuizAnswer(parseInt(btn.dataset.i));
  });
}

function handleQuizAnswer(i){
  const item = QUIZ[quizIndex];
  const btns = document.querySelectorAll(".quiz-opt");
  btns.forEach((b,idx)=>{
    b.disabled = true;
    b.onclick = null;
    if(idx===item.correct) b.classList.add("correct");
    else if(idx===i) b.classList.add("wrong");
  });
  if(i===item.correct) quizScore++;
  document.getElementById("quiz-explain").textContent = item.explain;

  const isLast = quizIndex===QUIZ.length-1;
  const btn = document.createElement("button");
  btn.className="navbtn primary";
  btn.textContent = isLast ? "Play AI Eco Rush →" : "Next Question";
  btn.onclick = ()=>{
    if(isLast){ goTo(current+1); }
    else { quizIndex++; renderQuizQuestion(); }
  };
  document.getElementById("quiz-next-wrap").appendChild(btn);
}

function renderCert(){
  const eco = state.ecoScore ?? computeEcoScore();
  const quizPct = Math.round(quizScore/QUIZ.length*100);
  const arcadePct = Math.max(0, Math.min(100, Math.round(arcadeScore/ARCADE_TARGET_SCORE*100)));
  const combined = Math.round(eco*0.55 + quizPct*0.2 + arcadePct*0.25);
  const rank = rankForScore(combined);
  const city = CITIES[state.city];

  document.getElementById("cert-card").innerHTML = `
    <div class="cert-eyebrow">Coolest Projects Malaysia · EcoTwin</div>
    <input class="cert-name-input" id="cert-name" placeholder="Type your name" value="${state.playerName||""}">
    <div class="cert-sub">completed the ${city.name} Policy Simulation</div>
    <div class="cert-rank">${rank.emoji} ${rank.title}</div>
    <div class="cert-stars">${"★".repeat(rank.stars)}${"☆".repeat(3-rank.stars)}</div>
    <div class="cert-score">Eco Score ${eco} &nbsp;·&nbsp; Quiz ${quizScore}/${QUIZ.length} &nbsp;·&nbsp; Eco Rush ${arcadeScore} pts &nbsp;·&nbsp; Combined ${combined}/100</div>
    <div class="cert-sdgs" id="cert-sdgs"></div>
  `;
  document.getElementById("cert-sdgs").innerHTML = SDGS.map(s=>`<span class="sdg-num" style="background:${s.c}">${s.n}</span>`).join("");
  document.getElementById("cert-name").addEventListener("input",(e)=>{ state.playerName = e.target.value; });
  if(combined>=70) launchConfetti();
}

function launchConfetti(){
  const canvas = document.getElementById("confetti-canvas");
  canvas.width = window.innerWidth; canvas.height = window.innerHeight;
  const ctx = canvas.getContext("2d");
  const colors = ["#0071e3","#2fae5c","#ff9f0a","#ff453a","#af52de"];
  const particles = Array.from({length:110},()=>({
    x: Math.random()*canvas.width,
    y: -20 - Math.random()*canvas.height*0.4,
    r: 4+Math.random()*5,
    c: colors[Math.floor(Math.random()*colors.length)],
    vy: 2+Math.random()*3,
    vx: -1.2+Math.random()*2.4,
    rot: Math.random()*360,
    vr: -6+Math.random()*12
  }));
  let frame = 0;
  const maxFrames = 130;
  function tick(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    particles.forEach(p=>{
      p.x+=p.vx; p.y+=p.vy; p.rot+=p.vr;
      ctx.save();
      ctx.translate(p.x,p.y);
      ctx.rotate(p.rot*Math.PI/180);
      ctx.fillStyle=p.c;
      ctx.fillRect(-p.r/2,-p.r/2,p.r,p.r*1.6);
      ctx.restore();
    });
    frame++;
    if(frame<maxFrames){ requestAnimationFrame(tick); }
    else{ ctx.clearRect(0,0,canvas.width,canvas.height); }
  }
  tick();
}

/* =========================================================
   AI ECO RUSH — animated arcade mini-game.
   Fast, simple, tap-based: green icons fall, tap them before
   they land; avoid the smoky/dirty ones. The live city-twin
   canvas visibly cleans up or chokes up as you play. One real
   AI call (or smart-demo fallback) delivers a personalised
   verdict at the end — no AI latency during the fast gameplay.
   ========================================================= */
const ARCADE_DURATION = 30;       // seconds
const ARCADE_TARGET_SCORE = 220;  // used to scale the final % for the certificate
const ARCADE_GOOD = [
  { e:"🌳", pts:10 }, { e:"☀️", pts:10 }, { e:"🔋", pts:10 }, { e:"💧", pts:8 }
];
const ARCADE_BAD = [
  { e:"🏭", pts:-10 }, { e:"🚗", pts:-10 }, { e:"🗑️", pts:-10 }, { e:"🔥", pts:-10 }
];

let arcadeScore = 0;
let arcadeHealth = 50;
let arcadeTimeLeft = ARCADE_DURATION;
let arcadeRunning = false;
let arcadeItems = [];
let arcadeParticles = [];
let arcadeSpawnAcc = 0;
let arcadeRAF = null;
let arcadeLastTs = 0;
let arcadeAIVerdict = null;
let arcadeCanvas = null, arcadeCtx = null;

function renderArcadeIntro(){
  const wrap = document.getElementById("arcade-wrap");
  if(!wrap) return;
  if(!state.city || !state.results){
    wrap.innerHTML = `<div class="arcade-intro"><div class="icon">🎮</div><h3>Run a simulation first</h3><p>Pick a city and run the AI forecast before playing Eco Rush.</p></div>`;
    return;
  }
  stopArcade();
  arcadeScore = 0; arcadeHealth = 50; arcadeAIVerdict = null;
  wrap.innerHTML = `
    <div class="arcade-intro">
      <div class="icon">🎮</div>
      <h3>AI Eco Rush — ${ARCADE_DURATION} seconds</h3>
      <p>Tap the clean, green icons for points. Avoid the smoky, dirty ones — they cost you. Your ${CITIES[state.city].name} city twin reacts live as you play.</p>
      <div class="arcade-legend">
        <span><b>🌳☀️🔋💧</b> tap = +points</span>
        <span><b>🏭🚗🗑️🔥</b> tap = −points</span>
      </div>
      <button class="navbtn primary" id="arcade-start-btn">Start Eco Rush ✦</button>
    </div>`;
  document.getElementById("arcade-start-btn").onclick = startArcadeCountdown;
}

function startArcadeCountdown(){
  const wrap = document.getElementById("arcade-wrap");
  wrap.innerHTML = `
    <div class="arcade-stage" style="height:420px;display:flex;align-items:center;justify-content:center;background:var(--bg-elevated);">
      <div>
        <div class="arcade-countdown-num" id="arcade-countdown-num">3</div>
        <div class="arcade-countdown-label">Get ready…</div>
      </div>
    </div>`;
  let n = 3;
  const numEl = document.getElementById("arcade-countdown-num");
  const iv = setInterval(()=>{
    n--;
    if(n<=0){ clearInterval(iv); startArcadeGame(); return; }
    if(numEl) numEl.textContent = n;
  },700);
}

function buildArcadeStageHTML(){
  return `
    <div class="arcade-hud">
      <div class="arcade-score" id="arcade-score">0</div>
      <div class="arcade-timer-track"><div class="arcade-timer-fill" id="arcade-timer-fill" style="width:100%"></div></div>
      <div class="arcade-health-wrap">City Health
        <div class="arcade-health-track"><div class="arcade-health-fill" id="arcade-health-fill" style="width:50%;background:${arcadeHealthColor(50)}"></div></div>
      </div>
    </div>
    <div class="arcade-stage">
      <canvas id="arcade-canvas" width="700" height="380"></canvas>
    </div>
    <div class="arcade-instructions">Tap or click the falling icons. 🌳☀️🔋💧 = good · 🏭🚗🗑️🔥 = avoid</div>`;
}

function arcadeHealthColor(h){
  if(h>=66) return "linear-gradient(90deg,var(--green),#7be3a0)";
  if(h>=33) return "linear-gradient(90deg,var(--orange),#ffd27a)";
  return "linear-gradient(90deg,var(--red),#ff8a80)";
}

function startArcadeGame(){
  const wrap = document.getElementById("arcade-wrap");
  wrap.innerHTML = buildArcadeStageHTML();
  arcadeCanvas = document.getElementById("arcade-canvas");
  arcadeCtx = arcadeCanvas.getContext("2d");
  arcadeScore = 0; arcadeHealth = 50; arcadeTimeLeft = ARCADE_DURATION;
  arcadeItems = []; arcadeParticles = []; arcadeSpawnAcc = 0;
  arcadeRunning = true;
  updateArcadeHUD();

  const handler = (ev)=>{
    if(!arcadeRunning) return;
    const rect = arcadeCanvas.getBoundingClientRect();
    const scaleX = arcadeCanvas.width/rect.width, scaleY = arcadeCanvas.height/rect.height;
    const clientX = ev.touches ? ev.touches[0].clientX : ev.clientX;
    const clientY = ev.touches ? ev.touches[0].clientY : ev.clientY;
    const x = (clientX-rect.left)*scaleX, y = (clientY-rect.top)*scaleY;
    handleArcadeTap(x,y);
  };
  arcadeCanvas.addEventListener("click", handler);
  arcadeCanvas.addEventListener("touchstart", (e)=>{ e.preventDefault(); handler(e); }, {passive:false});

  arcadeLastTs = performance.now();
  arcadeRAF = requestAnimationFrame(arcadeLoop);
}

function stopArcade(){
  arcadeRunning = false;
  if(arcadeRAF){ cancelAnimationFrame(arcadeRAF); arcadeRAF = null; }
}

function handleArcadeTap(x,y){
  for(let i=arcadeItems.length-1;i>=0;i--){
    const it = arcadeItems[i];
    const dx=x-it.x, dy=y-it.y;
    if(Math.sqrt(dx*dx+dy*dy) < it.r+10){
      arcadeScore += it.pts;
      arcadeHealth = Math.max(0, Math.min(100, arcadeHealth + (it.pts>0?4:-6)));
      spawnArcadeParticles(it.x, it.y, it.pts>0);
      arcadeItems.splice(i,1);
      updateArcadeHUD();
      return;
    }
  }
}

function spawnArcadeParticles(x,y,good){
  const color = good ? "#2fae5c" : "#ff453a";
  for(let i=0;i<10;i++){
    arcadeParticles.push({
      x,y, vx:(Math.random()-0.5)*5, vy:(Math.random()-0.9)*5, life:1, color
    });
  }
}

function updateArcadeHUD(){
  const scoreEl = document.getElementById("arcade-score");
  if(scoreEl) scoreEl.textContent = arcadeScore;
  const fillEl = document.getElementById("arcade-health-fill");
  if(fillEl){ fillEl.style.width = arcadeHealth+"%"; fillEl.style.background = arcadeHealthColor(arcadeHealth); }
  const timerEl = document.getElementById("arcade-timer-fill");
  if(timerEl) timerEl.style.width = Math.max(0,(arcadeTimeLeft/ARCADE_DURATION*100))+"%";
}

function arcadeLoop(ts){
  if(!arcadeRunning) return;
  const dt = Math.min(0.05, (ts-arcadeLastTs)/1000);
  arcadeLastTs = ts;
  arcadeTimeLeft -= dt;

  // spawn
  arcadeSpawnAcc += dt;
  const spawnEvery = 0.62;
  if(arcadeSpawnAcc >= spawnEvery){
    arcadeSpawnAcc = 0;
    const isGood = Math.random() < 0.62;
    const pool = isGood ? ARCADE_GOOD : ARCADE_BAD;
    const pick = pool[Math.floor(Math.random()*pool.length)];
    arcadeItems.push({
      x: 40+Math.random()*(arcadeCanvas.width-80),
      y: -30,
      vy: 90+Math.random()*70,
      r: 22,
      e: pick.e,
      pts: pick.pts
    });
  }

  // update items
  for(let i=arcadeItems.length-1;i>=0;i--){
    const it = arcadeItems[i];
    it.y += it.vy*dt;
    if(it.y > arcadeCanvas.height+30){
      if(it.pts<0) arcadeHealth = Math.max(0, arcadeHealth-3); // unclicked pollution keeps hurting the city
      arcadeItems.splice(i,1);
    }
  }
  // update particles
  for(let i=arcadeParticles.length-1;i>=0;i--){
    const p = arcadeParticles[i];
    p.x+=p.vx; p.y+=p.vy; p.vy+=0.15; p.life-=0.035;
    if(p.life<=0) arcadeParticles.splice(i,1);
  }

  drawArcadeFrame();
  updateArcadeHUD();

  if(arcadeTimeLeft<=0){ endArcadeGame(); return; }
  arcadeRAF = requestAnimationFrame(arcadeLoop);
}

function drawArcadeFrame(){
  const ctx = arcadeCtx, W = arcadeCanvas.width, H = arcadeCanvas.height;
  // live-reactive backdrop: health drives the same skyline renderer used elsewhere in EcoTwin
  const p = arcadeHealth; // 0-100
  drawSkyline(ctx, W, H, CITIES[state.city], { roads:100-p, trees:p, factories:100-p, solar:p, ev:p });

  // falling items
  ctx.font = "30px -apple-system,Arial,sans-serif";
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  arcadeItems.forEach(it=>{
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,.25)"; ctx.shadowBlur = 6;
    ctx.fillText(it.e, it.x, it.y);
    ctx.restore();
  });
  // particles
  arcadeParticles.forEach(pt=>{
    ctx.globalAlpha = Math.max(0,pt.life);
    ctx.fillStyle = pt.color;
    ctx.beginPath(); ctx.arc(pt.x,pt.y,4,0,Math.PI*2); ctx.fill();
    ctx.globalAlpha = 1;
  });
}

async function endArcadeGame(){
  stopArcade();
  const wrap = document.getElementById("arcade-wrap");
  const pct = Math.max(0, Math.min(100, Math.round(arcadeScore/ARCADE_TARGET_SCORE*100)));
  const rank = pct>=80 ? "Eco Rush Champion 🏆" : pct>=55 ? "Green Streak Mayor 🌿" : pct>=30 ? "Getting There 🌱" : "Rookie Tapper — try again! 🏙️";
  wrap.innerHTML = `
    <div class="arcade-result">
      <div class="big-score">${arcadeScore}</div>
      <div class="rank">${rank}</div>
      <p>Final city health: ${Math.round(arcadeHealth)}/100 in ${CITIES[state.city].name}. This score feeds into your Eco Mayor Certificate.</p>
      <div class="arcade-ai-line loading" id="arcade-ai-line">EcoTwin AI is reviewing your run…</div>
      <button class="navbtn primary" id="arcade-cert-btn" style="margin-top:18px;">Continue to Certificate →</button>
    </div>`;
  document.getElementById("arcade-cert-btn").onclick = ()=> goTo(current+1);
  if(pct>=55) launchConfetti();

  try{
    let text;
    if(getAIKey()){
      const ctx = buildSimContextSummary();
      text = await callOpenAI(
        ECOTWIN_SYSTEM_PROMPT,
        [{ role:"user", content:`The student just played "AI Eco Rush", a fast tap game where tapping green icons (trees/solar/EV/water) scores points and tapping dirty icons (factory/car/trash/fire) loses points. Their score: ${arcadeScore} (target ${ARCADE_TARGET_SCORE}), final city health ${Math.round(arcadeHealth)}/100.\n${ctx?("Their simulation context:\n"+ctx):""}\nWrite 2 short, fun, encouraging sentences reacting to their Eco Rush performance, tying it back to their city if relevant.` }],
        200
      );
    } else {
      text = arcadeSmartVerdict(pct);
    }
    arcadeAIVerdict = text.trim();
  }catch(e){
    console.error("Arcade AI verdict failed:", e);
    arcadeAIVerdict = arcadeSmartVerdict(pct);
  }
  const line = document.getElementById("arcade-ai-line");
  if(line){ line.classList.remove("loading"); line.textContent = arcadeAIVerdict; }
}

function arcadeSmartVerdict(pct){
  if(pct>=80) return "Lightning reflexes! You kept the smog away and let the green stuff pile up — that's exactly the instinct a real eco-mayor needs.";
  if(pct>=55) return "Solid run — more green than grime made it through. A few more taps on the factories and smoke next time and you'll be unstoppable.";
  if(pct>=30) return "A decent start! The dirty icons snuck past a bit too often — try tracking the top of the screen so you can react before they fall.";
  return "The pollution got the upper hand this round. Focus on the clean icons first, and don't worry about missing a few — speed comes with practice!";
}




/* =========================================================
   AI REPORT PREVIEW + PDF EXPORT
   ========================================================= */
function signed(value, digits=0, suffix=""){
  const n = Number(value);
  return `${n>0?"+":""}${n.toFixed(digits)}${suffix}`;
}

function buildRecommendations(){
  const p=state.policy;
  const rec=[];
  if(p.trees<70) rec.push({icon:"🌳",title:"Expand urban forest coverage",body:"Raise Hutan Bandar investment to improve shade, cooling and particulate filtration.",change:`+${Math.max(10,70-p.trees)}% trees`});
  if(p.solar<75) rec.push({icon:"☀️",title:"Accelerate Solar ATAP adoption",body:"Prioritise rooftops on homes, schools and industrial buildings to reduce grid emissions.",change:`+${Math.max(10,75-p.solar)}% solar`});
  if(p.ev<70) rec.push({icon:"🚙",title:"Strengthen EV infrastructure",body:"Expand public charging and fleet incentives to reduce urban tailpipe emissions.",change:`+${Math.max(10,70-p.ev)}% EV`});
  if(p.factories>45) rec.push({icon:"🏭",title:"Control industrial expansion",body:"Pair new industrial capacity with cleaner energy, emissions limits and efficiency standards.",change:`−${Math.min(20,p.factories-35)}% industry`});
  if(p.roads>45) rec.push({icon:"🚌",title:"Shift from roads to public mobility",body:"Redirect part of highway spending toward rail, buses, walking and cycling networks.",change:`−${Math.min(20,p.roads-35)}% roads`});
  if(rec.length<3) rec.push({icon:"📊",title:"Maintain annual monitoring",body:"Review AQI, heat and wellbeing indicators every year and adjust policies when trends change.",change:"Annual review"});
  return rec.slice(0,4);
}

function reportSummary(){
  const s=state.results, c=CITIES[state.city];
  const dt=s.temp[10]-s.temp[0], da=s.aqi[10]-s.aqi[0], dh=s.happy[10]-s.happy[0], dr=s.renew[10]-s.renew[0];
  const direction=(dt<=0 && da<=0 && dh>=0)?"a strong green transition":"a mixed growth-and-sustainability outcome";
  return `EcoTwin projects <b>${direction}</b> for ${c.name} by 2036. Temperature changes by <b>${signed(dt,1,"°C")}</b>, air quality by <b>${signed(da,0)}</b> AQI points, wellbeing by <b>${signed(dh,0)}</b> points, and renewable energy by <b>${signed(dr,0,"%")}</b>. The model identifies urban forests, rooftop solar and electric mobility as the most direct levers for improving long-term city resilience.`;
}

function renderPdfChart(canvas, values, color){
  const ctx=canvas.getContext("2d"), W=canvas.width, H=canvas.height, pad=18;
  ctx.clearRect(0,0,W,H); ctx.fillStyle="#fff"; ctx.fillRect(0,0,W,H);
  ctx.strokeStyle="#e7edf2"; ctx.lineWidth=1;
  for(let i=1;i<4;i++){const y=pad+(H-2*pad)*i/4;ctx.beginPath();ctx.moveTo(pad,y);ctx.lineTo(W-pad,y);ctx.stroke();}
  const min=Math.min(...values),max=Math.max(...values),range=max-min||1;
  const x=i=>pad+i*(W-2*pad)/(values.length-1), y=v=>H-pad-(v-min)/range*(H-2*pad);
  const g=ctx.createLinearGradient(0,pad,0,H-pad);g.addColorStop(0,color+"38");g.addColorStop(1,color+"00");
  ctx.beginPath();values.forEach((v,i)=>i?ctx.lineTo(x(i),y(v)):ctx.moveTo(x(i),y(v)));ctx.lineTo(x(values.length-1),H-pad);ctx.lineTo(x(0),H-pad);ctx.closePath();ctx.fillStyle=g;ctx.fill();
  ctx.beginPath();values.forEach((v,i)=>i?ctx.lineTo(x(i),y(v)):ctx.moveTo(x(i),y(v)));ctx.strokeStyle=color;ctx.lineWidth=3;ctx.lineJoin="round";ctx.stroke();
  values.forEach((v,i)=>{if(i===0||i===values.length-1){ctx.beginPath();ctx.arc(x(i),y(v),4,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();}});
  ctx.fillStyle="#74808a";ctx.font="10px Arial";ctx.fillText("2026",pad,H-4);ctx.fillText("2036",W-pad-26,H-4);
}

function buildReport(){
  if(!state.results) state.results=computeYearSeries(state.city,state.policy);
  const s=state.results,c=CITIES[state.city],eco=state.ecoScore??computeEcoScore(),rank=rankForScore(eco);
  const confidence=Math.max(82,Math.min(96,Math.round(88+(state.policy.trees+state.policy.solar+state.policy.ev)/100)));
  const today=new Date().toLocaleDateString("en-MY",{day:"numeric",month:"long",year:"numeric"});
  const metrics=[
    {id:"pdf-temp",name:"Temperature",value:`${s.temp[10]}°C`,delta:signed(s.temp[10]-s.temp[0],1,"°C"),color:"#ff453a",data:s.temp},
    {id:"pdf-aqi",name:"Air Quality Index",value:s.aqi[10],delta:signed(s.aqi[10]-s.aqi[0],0),color:"#ff9f0a",data:s.aqi},
    {id:"pdf-happy",name:"Wellbeing Index",value:s.happy[10],delta:signed(s.happy[10]-s.happy[0],0),color:"#0071e3",data:s.happy},
    {id:"pdf-renew",name:"Renewable Energy",value:`${s.renew[10]}%`,delta:signed(s.renew[10]-s.renew[0],0,"%"),color:"#2fae5c",data:s.renew}
  ];
  const report=document.getElementById("pdf-report");
  report.innerHTML=`
    <section class="pdf-page pdf-cover">
      <div><div class="pdf-brand"><span></span>EcoTwin AI</div></div>
      <div><div class="pdf-kicker">Environmental Policy Report · 2026–2036</div><h1>${c.name}<br>Future Outlook</h1><p class="pdf-cover-sub">An AI-assisted educational simulation of how urban policy choices may influence temperature, air quality, wellbeing and renewable energy.</p><div class="pdf-cover-grid"><div class="pdf-cover-card"><small>Eco Score</small><b>${eco}/100</b></div><div class="pdf-cover-card"><small>AI Confidence</small><b>${confidence}%</b></div><div class="pdf-cover-card"><small>Overall Rating</small><b>${rank.title}</b></div></div></div>
      <div class="pdf-footer"><span>Generated ${today}</span><span>Coolest Projects Malaysia · EcoTwin</span></div>
    </section>
    <section class="pdf-page">
      <div class="pdf-section-label">01 · Executive Summary</div><h2>Policy decisions shape daily life.</h2><p class="pdf-lead">This report converts the selected policy scenario into a clear ten-year outlook for ${c.name}.</p>
      <div class="pdf-score-row"><div class="pdf-score-card feature"><small>Eco Score</small><strong>${eco}</strong><span>${rank.title}</span></div><div class="pdf-score-card"><small>2036 AQI</small><strong>${s.aqi[10]}</strong><span>${signed(s.aqi[10]-s.aqi[0],0)} from baseline</span></div><div class="pdf-score-card"><small>Renewable Energy</small><strong>${s.renew[10]}%</strong><span>${signed(s.renew[10]-s.renew[0],0,"%")} growth</span></div></div>
      <div class="pdf-analysis">${state.aiVerdict ? state.aiVerdict : reportSummary()}</div>
      <div class="pdf-section-label" style="margin-top:36px">Selected Policy Mix</div><div class="pdf-policy-grid">${POLICIES.map(p=>`<div class="pdf-policy"><div class="pdf-policy-head"><span>${p.name}</span><span>${state.policy[p.id]}%</span></div><div class="pdf-bar"><i style="width:${state.policy[p.id]}%"></i></div></div>`).join("")}</div>
      <div class="pdf-disclaimer">EcoTwin is a simplified educational model and not a scientific climate forecast. Values illustrate policy trade-offs and should not replace professional planning, engineering or environmental assessments.</div>
    </section>
    <section class="pdf-page">
      <div class="pdf-section-label">02 · Ten-Year Indicators</div><h2>From 2026 baseline to 2036 outlook.</h2><p class="pdf-lead">Each chart shows the modelled direction of change as the selected policy mix is phased in over ten years.</p>
      <div class="pdf-metrics">${metrics.map(m=>`<div class="pdf-metric"><div class="pdf-metric-head"><div><span>${m.name}</span><br><b style="color:${m.color}">${m.value}</b></div><span>${m.delta} vs baseline</span></div><canvas class="pdf-chart" id="${m.id}" width="300" height="155"></canvas></div>`).join("")}</div>
      <div class="pdf-analysis"><b>Model reading:</b> A lower temperature and AQI are favourable, while higher wellbeing and renewable-energy values indicate a stronger sustainability outcome.</div>
      <div class="pdf-disclaimer">Simulation period: 2026–2036. The model uses the user-selected policy intensity and a simplified baseline for ${c.name}.</div>
    </section>
    <section class="pdf-page">
      <div class="pdf-section-label">03 · AI Recommendations</div><h2>Improve the next scenario.</h2><p class="pdf-lead">EcoTwin identifies practical adjustments that would strengthen environmental performance while keeping the policy discussion easy to understand.</p>
      <div class="pdf-reco-list">${buildRecommendations().map(r=>`<div class="pdf-reco"><div class="pdf-reco-icon">${r.icon}</div><div><h4>${r.title}</h4><p>${r.body}</p></div><strong>${r.change}</strong></div>`).join("")}</div>
      <div class="pdf-section-label" style="margin-top:42px">Supporting Sustainable Development Goals</div><div class="pdf-sdg-row">${SDGS.map(x=>`<div class="pdf-sdg"><div class="pdf-sdg-num" style="background:${x.c}">${x.n}</div><span>${x.label}</span></div>`).join("")}</div>
      <div class="pdf-analysis" style="margin-top:42px"><b>Decision principle:</b> test policies before implementation, communicate trade-offs clearly, and combine environmental indicators with economic and social evidence.</div>
      <div class="pdf-disclaimer">Generated by EcoTwin AI for learning and demonstration. EcoTwin supports SDG 3, SDG 7, SDG 11 and SDG 13.</div>
    </section>`;
  metrics.forEach(m=>renderPdfChart(document.getElementById(m.id),m.data,m.color));
}

function scaleReportPreview(){
  const holder=document.querySelector(".report-preview-scroll"),report=document.getElementById("pdf-report");
  if(!holder||!report)return; report.style.transform="none"; report.style.marginBottom="0";
  const available=holder.clientWidth-24,scale=Math.min(1,available/794);
  report.style.transform=`scale(${scale})`;report.style.transformOrigin="top center";report.style.marginBottom=`${-(report.scrollHeight*(1-scale))}px`;
}

function openReportPreview(){
  buildReport();
  const modal=document.getElementById("report-modal");modal.classList.add("open");modal.setAttribute("aria-hidden","false");
  requestAnimationFrame(scaleReportPreview);
}
function closeReportPreview(){const modal=document.getElementById("report-modal");modal.classList.remove("open");modal.setAttribute("aria-hidden","true");}
async function downloadReportPdf(){
  const btn=document.getElementById("download-report-btn"),city=CITIES[state.city];
  if(typeof html2pdf==="undefined"){alert("PDF library could not load. Please check your internet connection and try again.");return;}
  btn.disabled=true;btn.textContent="Generating PDF…";
  const element=document.getElementById("pdf-report");const oldTransform=element.style.transform,oldMargin=element.style.marginBottom;element.style.transform="none";element.style.marginBottom="0";
  try{await html2pdf().set({margin:0,filename:`EcoTwin_${city.name.replace(/\s+/g,"_")}_2036_Report.pdf`,image:{type:"jpeg",quality:.98},html2canvas:{scale:2,useCORS:true,backgroundColor:"#ffffff",scrollY:0},jsPDF:{unit:"px",format:[794,1123],orientation:"portrait"},pagebreak:{  mode: ['css','legacy'],avoid:".pdf-metric,.pdf-reco,.pdf-policy"}}).from(element).save();}
  finally{element.style.transform=oldTransform;element.style.marginBottom=oldMargin;btn.disabled=false;btn.textContent="Download PDF";}
}

document.getElementById("report-close")?.addEventListener("click",closeReportPreview);
document.getElementById("report-modal")?.addEventListener("click",e=>{if(e.target.id==="report-modal")closeReportPreview();});
document.getElementById("download-report-btn")?.addEventListener("click",downloadReportPdf);
document.getElementById("report-results-btn")?.addEventListener("click",()=>{closeReportPreview();goTo(pages.indexOf("results"));});
window.addEventListener("resize",()=>{if(document.getElementById("report-modal")?.classList.contains("open"))scaleReportPreview();});
window.addEventListener("keydown",e=>{if(e.key==="Escape")closeReportPreview();});


/* =========================================================
   V5 REAL AI — OpenAI + privacy-first user key + smart demo
   ========================================================= */
const AI_STORAGE_KEY = "ecotwin_openai_key";
const AI_MODEL_KEY = "ecotwin_openai_model";
let aiChatHistory = [];
let aiChatOpen = false;

function getAIKey(){ return localStorage.getItem(AI_STORAGE_KEY) || ""; }
function getAIModel(){ return localStorage.getItem(AI_MODEL_KEY) || "gpt-5-mini"; }
function setAIStatus(text, mode="demo"){
  const el=document.getElementById("ai-connection-status"); if(!el)return;
  el.textContent=text; el.className="ai-status-pill "+mode;
  const sub=document.querySelector(".ai-chat-header-sub");
  if(sub) sub.textContent=mode==="online"?"Live AI grounded in your simulation":"Smart local advisor · add your key for live AI";
}
function syncAIControls(){
  const key=document.getElementById("ai-api-key"), model=document.getElementById("ai-model");
  if(key) key.value=getAIKey(); if(model) model.value=getAIModel();
  setAIStatus(getAIKey()?"AI Ready":"Smart Demo",getAIKey()?"online":"demo");
}
function extractOpenAIText(data){
  if(data.output_text) return data.output_text;
  return (data.output||[]).flatMap(x=>x.content||[]).filter(x=>x.type==="output_text").map(x=>x.text||"").join("\n");
}
async function callOpenAI(systemPrompt,messages,maxTokens=600){
  const apiKey=getAIKey();
  if(!apiKey) throw new Error("NO_API_KEY");
  const input=[{role:"system",content:systemPrompt},...messages.map(m=>({role:m.role,content:m.content}))];
  const response=await fetch("https://api.openai.com/v1/responses",{
    method:"POST",
    headers:{"Content-Type":"application/json","Authorization":"Bearer "+apiKey},
    body:JSON.stringify({model:getAIModel(),input,max_output_tokens:maxTokens})
  });
  const data=await response.json().catch(()=>({}));
  if(!response.ok) throw new Error(data?.error?.message||("AI request failed: "+response.status));
  return extractOpenAIText(data).trim();
}

const ECOTWIN_SYSTEM_PROMPT = `You are EcoTwin AI, an interactive Malaysian urban sustainability advisor inside an educational city-policy simulator. Speak clearly and encouragingly for students aged 10-17. Ground every answer in the exact simulation data supplied. Explain cause and effect, identify trade-offs, and suggest one practical experiment. Mention that the forecast is educational rather than scientific when appropriate. Keep normal answers under 150 words. Never claim live government or environmental data unless it is supplied.`;

function buildSimContextSummary(){
  if(!state.city || !state.results) return null;
  const c=CITIES[state.city],s=state.results,eco=state.ecoScore??computeEcoScore();
  return `City: ${c.name} (${c.region}). Baseline: ${c.tempBase}°C, AQI ${c.aqiBase}, wellbeing ${c.happyBase}, renewable ${c.renewBase}%.\nPolicies: roads ${state.policy.roads}%, trees ${state.policy.trees}%, industry ${state.policy.factories}%, solar ${state.policy.solar}%, EV ${state.policy.ev}%.\n2036: temperature ${s.temp[10]}°C, AQI ${s.aqi[10]}, wellbeing ${s.happy[10]}, renewable ${s.renew[10]}%, Eco Score ${eco}/100.`;
}
function smartDemoReply(q){
  const t=q.toLowerCase(),ctx=buildSimContextSummary();
  if(!ctx){
    if(t.includes("aqi")) return "AQI means Air Quality Index. Lower values generally indicate cleaner air. Run a city simulation and I can explain exactly which policies changed your AQI.";
    if(t.includes("hutan")||t.includes("tree")) return "Hutan Bandar means urban forest. More tree canopy can cool streets, absorb some pollutants, support biodiversity and improve public spaces.";
    if(t.includes("ev")) return "EV adoption can reduce tailpipe emissions in busy streets, especially when electricity increasingly comes from renewable sources.";
    return "Choose a city, adjust the five policies and run the forecast. I will then explain the results using your exact numbers. Add your own OpenAI API key above to unlock fully generative conversation.";
  }
  const c=CITIES[state.city],s=state.results,p=state.policy;
  if(t.includes("aqi")) return `Your ${c.name} AQI moves from ${s.aqi[0]} to ${s.aqi[10]}. In this model, roads and industry push it upward, while trees, solar and EV adoption pull it downward. Try increasing trees or EV by 15 points, rerun, and compare.`;
  if(t.includes("score")||t.includes("improve")){
    const options=[['Urban Forest',p.trees],['Solar',p.solar],['EV',p.ev]].sort((a,b)=>a[1]-b[1]);
    return `Your Eco Score is ${state.ecoScore??computeEcoScore()}/100. The clearest next experiment is to increase ${options[0][0]}, then rerun the model. Also watch whether road or industrial expansion is cancelling part of the environmental gain.`;
  }
  if(t.includes("solar")) return `Solar rises to ${s.renew[10]}% renewable energy in your 2036 scenario. It reduces fossil-energy dependence, but the strongest city outcome usually comes from combining solar with cleaner transport and urban trees.`;
  if(t.includes("why")||t.includes("explain")) return `Your policy mix produces ${s.temp[10]}°C, AQI ${s.aqi[10]}, wellbeing ${s.happy[10]} and ${s.renew[10]}% renewable energy by 2036. The result reflects a trade-off: growth-oriented roads and industry compete with trees, solar and EV investment.`;
  return `For ${c.name}, your 2036 result is ${s.temp[10]}°C, AQI ${s.aqi[10]}, wellbeing ${s.happy[10]} and ${s.renew[10]}% renewable energy. Ask me “Why did my AQI change?” or “How can I improve my Eco Score?” for a focused explanation.`;
}
async function generateAIVerdict(){
  if(!state.city||!state.results)return null;
  const ctx=buildSimContextSummary();
  if(!getAIKey()){ state.aiVerdict=smartDemoReply("explain my result"); return state.aiVerdict; }
  try{ state.aiVerdict=await callOpenAI(ECOTWIN_SYSTEM_PROMPT,[{role:"user",content:`Simulation:\n${ctx}\nGive a concise expert verdict: strength, trade-off, and one specific next experiment.`}],420); }
  catch(e){ console.error(e); state.aiVerdict=smartDemoReply("explain my result"); }
  return state.aiVerdict;
}
function renderAIVerdictCard(targetId){
  const el=document.getElementById(targetId);if(!el)return;
  el.innerHTML=`<div class="ai-verdict-head"><span class="ai-verdict-badge"><span class="ai-verdict-dot"></span>${getAIKey()?"Live AI Analysis":"Smart AI Analysis"}</span></div><div class="ai-verdict-body loading">EcoTwin AI is analysing your policy mix…</div>`;
  generateAIVerdict().then(text=>{ if(el)el.innerHTML=`<div class="ai-verdict-head"><span class="ai-verdict-badge"><span class="ai-verdict-dot"></span>${getAIKey()?"Live AI Analysis":"Smart AI Analysis"}</span></div><div class="ai-verdict-body">${escapeHtml(text||"Analysis unavailable.")}</div>`; });
}
function escapeHtml(v){return String(v).replace(/[&<>'"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"}[c]));}
function aiChatWelcomeText(){return state.city&&state.results?`Welcome, Mayor. I can analyse your ${CITIES[state.city].name} simulation using its exact numbers. Ask me to explain a change, compare policies or design a better scenario.`:`Welcome to EcoTwin AI. Run a simulation for full context, or ask about AQI, urban forests, solar and EV policy now.`;}
function aiChatSuggestions(){return state.city&&state.results?["Why did my AQI change?","Improve my Eco Score","Design a greener scenario"]:["What does AQI mean?","Explain Hutan Bandar","How do EVs help?"];}
function openAIChat(){aiChatOpen=true;const p=document.getElementById("ai-chat-panel");p.classList.add("open");p.setAttribute("aria-hidden","false");if(!aiChatHistory.length){appendChatMessage("assistant",aiChatWelcomeText());renderChatSuggestions();}syncAIControls();document.getElementById("ai-chat-input").focus();}
function closeAIChat(){aiChatOpen=false;const p=document.getElementById("ai-chat-panel");p.classList.remove("open");p.setAttribute("aria-hidden","true");}
function renderChatSuggestions(){const w=document.getElementById("ai-chat-suggestions");w.innerHTML=aiChatSuggestions().map(s=>`<span class="ai-chat-chip">${s}</span>`).join("");w.querySelectorAll(".ai-chat-chip").forEach(c=>c.onclick=()=>{document.getElementById("ai-chat-input").value=c.textContent;sendAIChatMessage();});}
function appendChatMessage(role,text){const l=document.getElementById("ai-chat-messages"),d=document.createElement("div");d.className="ai-chat-msg "+role;d.textContent=text;l.appendChild(d);l.scrollTop=l.scrollHeight;return d;}
async function sendAIChatMessage(){
  const input=document.getElementById("ai-chat-input"),text=input.value.trim();if(!text)return;input.value="";document.getElementById("ai-chat-suggestions").innerHTML="";appendChatMessage("user",text);aiChatHistory.push({role:"user",content:text});const btn=document.getElementById("ai-chat-send");btn.disabled=true;const thinking=appendChatMessage("thinking",getAIKey()?"EcoTwin AI is reasoning with your live simulation…":"EcoTwin Smart Advisor is analysing…");
  try{let reply;if(getAIKey()){const ctx=buildSimContextSummary();reply=await callOpenAI(ECOTWIN_SYSTEM_PROMPT+(ctx?`\n\nCurrent simulation:\n${ctx}`:"\n\nNo simulation has been run yet."),aiChatHistory.slice(-10),650);}else reply=smartDemoReply(text);thinking.remove();appendChatMessage("assistant",reply);aiChatHistory.push({role:"assistant",content:reply});}
  catch(e){thinking.remove();appendChatMessage("error",`AI connection failed: ${e.message}. Check the key, model and API billing, or clear the key to use Smart Demo mode.`);}finally{btn.disabled=false;}
}
async function testAIConnection(){const b=document.getElementById("ai-test-key");b.disabled=true;b.textContent="Testing…";try{const r=await callOpenAI("Reply with exactly: EcoTwin AI connected.",[{role:"user",content:"Connection test"}],30);setAIStatus("AI Connected","online");appendChatMessage("system",r||"EcoTwin AI connected.");}catch(e){setAIStatus("Connection failed","");appendChatMessage("error",e.message);}finally{b.disabled=false;b.textContent="Test";}}

document.getElementById("ai-chat-launcher")?.addEventListener("click",()=>aiChatOpen?closeAIChat():openAIChat());
document.getElementById("ai-chat-close")?.addEventListener("click",closeAIChat);
document.getElementById("ai-chat-send")?.addEventListener("click",sendAIChatMessage);
document.getElementById("ai-chat-input")?.addEventListener("keydown",e=>{if(e.key==="Enter")sendAIChatMessage();});
document.getElementById("ai-save-key")?.addEventListener("click",()=>{const k=document.getElementById("ai-api-key").value.trim(),m=document.getElementById("ai-model").value;if(k){localStorage.setItem(AI_STORAGE_KEY,k);localStorage.setItem(AI_MODEL_KEY,m);setAIStatus("AI Ready","online");appendChatMessage("system","Live AI mode activated. Your simulation context will be included in each answer.");}else{localStorage.removeItem(AI_STORAGE_KEY);setAIStatus("Smart Demo","demo");}});
document.getElementById("ai-clear-key")?.addEventListener("click",()=>{localStorage.removeItem(AI_STORAGE_KEY);document.getElementById("ai-api-key").value="";setAIStatus("Smart Demo","demo");appendChatMessage("system","API key cleared. Smart Demo mode is active.");});
document.getElementById("ai-test-key")?.addEventListener("click",()=>{const k=document.getElementById("ai-api-key").value.trim();if(k){localStorage.setItem(AI_STORAGE_KEY,k);localStorage.setItem(AI_MODEL_KEY,document.getElementById("ai-model").value);}testAIConnection();});
document.getElementById("ai-key-eye")?.addEventListener("click",()=>{const i=document.getElementById("ai-api-key");i.type=i.type==="password"?"text":"password";});
document.getElementById("ai-model")?.addEventListener("change",e=>localStorage.setItem(AI_MODEL_KEY,e.target.value));
syncAIControls();

/* =========================================================
   HERO CANVAS AMBIENT ART
   ========================================================= */
function drawHero(){
  const canvas = document.getElementById("hero-canvas");
  const ctx = canvas.getContext("2d");
  drawSkyline(ctx, canvas.width, canvas.height, CITIES.kl, {roads:40,trees:55,factories:25,solar:45,ev:35});
}

/* =========================================================
   INIT
   ========================================================= */
function init(){
  buildNav();
  renderControls();
  renderSDGChips();
  renderCityFilter();
  renderCityCards();
  renderSliders();
  drawHero();
}
init();
