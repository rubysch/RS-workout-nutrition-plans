// v2: light-only, minimal style, no images
function setPage(page) {
  const workout = document.getElementById("page-workout");
  const nutrition = document.getElementById("page-nutrition");
  document.querySelectorAll(".nav-link").forEach(a => a.classList.remove("active"));
  if (page === "nutrition") {
    workout.classList.add("hidden"); nutrition.classList.remove("hidden");
    document.querySelector('[data-nav="nutrition"]').classList.add("active");
  } else {
    workout.classList.remove("hidden"); nutrition.classList.add("hidden");
    document.querySelector('[data-nav="workout"]').classList.add("active");
  }
  localStorage.setItem("page", page);
}
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-nav]").forEach(a => a.addEventListener("click",(e)=>{e.preventDefault();setPage(a.dataset.nav);}));
  setPage(localStorage.getItem("page") || "workout");
});

const proteinItems = [
  { label: "370 g chicken breast/fillet or 3% pastrami", protein: 100 },
  { label: "260 g fatty meat (beef patties/sirloin/beef fillet/thigh)", protein: 75 },
  { label: "370 g feta/bulgarian/goat cheese 5% (16 g/100 g)", protein: 59 },
  { label: "520 g cottage 5%", protein: 60 },
  { label: "610 g cottage 3%", protein: 60 },
  { label: "350 g tofu (16 g/100 g)", protein: 56 },
  { label: "9 slices yellow cheese 9%", protein: 54 },
  { label: "9 eggs (half yolks)", protein: 63 },
  { label: "450 g seitan (no sauce)", protein: 90 },
];
const dinnerCarbs = [
  { label: "Pita", carbs: 50 },
  { label: "100 g white bread", carbs: 50 },
  { label: "200 g white rice (non-basmati)", carbs: 56 },
  { label: "150 g ptitim (Israeli couscous)", carbs: 45 },
  { label: "100 g pasta + light tomato sauce", carbs: 30 },
  { label: "220 g couscous", carbs: 44 },
  { label: "300 g baked potato", carbs: 60 },
];
const postWorkoutProtein = [
  { label: "400 g lean meat", protein: 108 },
  { label: "470 g seitan", protein: 94 },
  { label: "370 g tofu", protein: 59 },
  { label: "9 slices yellow cheese 9%", protein: 54 },
];
const postWorkoutCarb = [
  { label: "5 pitas", carbs: 250 },
  { label: "500 g white bread", carbs: 250 },
  { label: "1 kg white rice (non-basmati)", carbs: 280 },
  { label: "1.5 kg baked potatoes", carbs: 300 },
  { label: "5 medium pizza slices", carbs: 180 },
  { label: "Double McRoyal + 2 large potatoes", carbs: 170 },
];

const exercises = [
  { group: "Chest", name: "Machine Chest Press", sets: [10,10,10,10],
    video: "https://www.youtube.com/results?search_query=machine+chest+press+proper+form" },
  { group: "Back", name: "Lat Pulldown (close grip, triangle)", sets: [10,10,10,10],
    video: "https://www.youtube.com/results?search_query=close+grip+lat+pulldown+form" },
  { group: "Legs", name: "Leg Press Machine", sets: [8,8,8],
    video: "https://www.youtube.com/results?search_query=leg+press+proper+form" },
  { group: "Shoulders", name: "Seated Lateral Raise (DB)", sets: [10,10,10],
    video: "https://www.youtube.com/results?search_query=seated+lateral+raise+form" },
  { group: "Biceps", name: "Seated DB Curl", sets: [8,8,8],
    video: "https://www.youtube.com/results?search_query=seated+dumbbell+biceps+curls+form" },
  { group: "Triceps", name: "Cable Triceps Pushdown (straight bar)", sets: [10,10,10],
    video: "https://www.youtube.com/results?search_query=cable+triceps+pushdown+straight+bar+form" },
];

const state = {
  freeCalories: Number(localStorage.getItem("freeCalories_v2") || 0),
  lunchProtein: null, lunchVeg: false,
  dinnerProtein: null, dinnerCarb: null, dinnerVeg: false,
  pwProtein: null, pwCarb: null,
  mode: localStorage.getItem("mode_v2") || "starter",
  workout: {},
};

function el(html){const t=document.createElement("template");t.innerHTML=html.trim();return t.content.firstElementChild;}
function ytLink(q){return `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;}
function saveState(){ localStorage.setItem("ruby_v2", JSON.stringify(state)); }
function loadState(){ const raw = localStorage.getItem("ruby_v2"); if (raw) Object.assign(state, JSON.parse(raw)); }

function renderChoices(containerId, items, key){
  const box=document.getElementById(containerId); box.innerHTML="";
  items.forEach((it, idx)=>{
    const node=el(`<div class="choice">
      <div><div class="font-semibold">${it.label}</div><div class="meta">${it.protein?`${it.protein} g protein`:`${it.carbs} g carbs`}</div></div>
      <button class="btn-sm">Choose</button></div>`);
    node.querySelector("button").addEventListener("click",()=>{
      state[key]=idx; saveState(); summarize();
      [...box.children].forEach(c=>{c.style.outline="none"; c.style.background="#fafafa";});
      node.style.outline="2px solid #e5e7eb"; node.style.background="#f8fafc";
    });
    box.appendChild(node);
  });
  if (state[key]!=null && box.children[state[key]]){
    const n=box.children[state[key]]; n.style.outline="2px solid #e5e7eb"; n.style.background="#f8fafc";
  }
}

function summarize(){
  let p=0,c=0, meals=0;
  if (state.lunchProtein!=null){ p+=proteinItems[state.lunchProtein].protein; meals++; }
  if (state.dinnerProtein!=null){ p+=proteinItems[state.dinnerProtein].protein; }
  if (state.dinnerCarb!=null){ c+=dinnerCarbs[state.dinnerCarb].carbs; }
  if (state.dinnerProtein!=null || state.dinnerCarb!=null) meals++;
  if (state.pwProtein!=null && state.pwCarb!=null){ p+=postWorkoutProtein[state.pwProtein].protein; c+=postWorkoutCarb[state.pwCarb].carbs; meals++; }
  document.getElementById("sumProtein").textContent=p;
  document.getElementById("sumCarb").textContent=c;
  document.getElementById("sumMeals").textContent=`${meals}/3`;
  document.getElementById("sumStatus").textContent= meals>=2 ? "Great" : "Getting started";
  document.getElementById("freeCal").textContent=state.freeCalories;
}

function initNutrition(){
  renderChoices("lunchProtein", proteinItems, "lunchProtein");
  renderChoices("dinnerProtein", proteinItems, "dinnerProtein");
  renderChoices("dinnerCarb", dinnerCarbs, "dinnerCarb");
  renderChoices("pwProtein", postWorkoutProtein, "pwProtein");
  renderChoices("pwCarb", postWorkoutCarb, "pwCarb");

  document.getElementById("lunchVeg").checked=!!state.lunchVeg;
  document.getElementById("lunchVeg").addEventListener("change",e=>{state.lunchVeg=e.target.checked; saveState();});
  document.getElementById("dinnerVeg").checked=!!state.dinnerVeg;
  document.getElementById("dinnerVeg").addEventListener("change",e=>{state.dinnerVeg=e.target.checked; saveState();});

  document.getElementById("add150").addEventListener("click",()=>{state.freeCalories+=150; saveState(); summarize();});
  document.getElementById("resetFree").addEventListener("click",()=>{state.freeCalories=0; saveState(); summarize();});

  document.getElementById("saveDay").addEventListener("click",()=>alert("Day saved"));
  document.getElementById("resetDay").addEventListener("click",()=>{
    Object.assign(state,{...state,lunchProtein:null,lunchVeg:false,dinnerProtein:null,dinnerCarb:null,dinnerVeg:false,pwProtein:null,pwCarb:null});
    saveState(); initNutrition(); summarize();
  });

  summarize();
}

function renderExercises(){
  const wrap=document.getElementById("exercises"); wrap.innerHTML="";
  const starter = document.getElementById("mode").value==="starter";
  exercises.forEach((ex,i)=>{
    const sets = starter ? ex.sets.map((v,idx)=> idx%2===0 ? Math.ceil(v/2) : Math.floor(v/2)) : ex.sets;
    const id=`ex-${i}`, q=ex.name + " technique form";
    const card=el(`<div class="exercise">
      <div class="flex items-center justify-between gap-2 flex-wrap">
        <h4>${ex.group} • ${ex.name}</h4>
        <div class="chips">${sets.map(s=>`<span>${s} reps</span>`).join("")}</div>
      </div>
      <div class="mt-2 flex gap-3">
        <a href="${ex.video}" target="_blank">Tutorial</a>
        <a href="${ytLink(q)}" target="_blank">More videos</a>
      </div>
      <div class="mt-3 flex flex-wrap gap-2" id="${id}-sets"></div>
    </div>`);
    const setWrap=card.querySelector(`#${id}-sets`);
    sets.forEach((reps,si)=>{
      const b=el(`<button class="btn-sm" aria-pressed="false">Set ${si+1} ✔︎</button>`);
      b.addEventListener("click",()=>{
        const pressed=b.getAttribute("aria-pressed")==="true";
        b.setAttribute("aria-pressed", String(!pressed));
        b.style.background = pressed ? "#fff" : "#f8fafc";
        state.workout[i]=state.workout[i]||{doneSets:Array(sets.length).fill(false)};
        state.workout[i].doneSets[si]=!pressed; saveState();
      });
      if (state.workout[i]?.doneSets?.[si]){
        b.setAttribute("aria-pressed","true"); b.style.background="#f8fafc";
      }
      setWrap.appendChild(b);
    });
    wrap.appendChild(card);
  });
}

function initWorkout(){
  const modeSel=document.getElementById("mode");
  modeSel.value=state.mode;
  modeSel.addEventListener("change",()=>{state.mode=modeSel.value; localStorage.setItem("mode_v2", state.mode); renderExercises();});
  renderExercises();
  document.querySelectorAll("[data-timer]").forEach(btn=>btn.addEventListener("click",()=>startTimer(Number(btn.dataset.timer))));
  document.getElementById("saveWorkout").addEventListener("click",()=>alert("Workout saved"));
  document.getElementById("resetWorkout").addEventListener("click",()=>{state.workout={}; saveState(); renderExercises();});
}

let timerId=null, remaining=0;
function startTimer(sec){
  remaining=sec; updateTimer();
  if (timerId) clearInterval(timerId);
  timerId=setInterval(()=>{
    remaining--; updateTimer();
    if (remaining<=0){ clearInterval(timerId); document.getElementById("timer").classList.add("timer-blink"); setTimeout(()=>document.getElementById("timer").classList.remove("timer-blink"), 4000); }
  },1000);
}
function updateTimer(){
  const m=String(Math.floor(remaining/60)).padStart(2,"0");
  const s=String(remaining%60).padStart(2,"0");
  document.getElementById("timer").textContent=`${m}:${s}`;
}

loadState();
document.addEventListener("DOMContentLoaded",()=>{ initNutrition(); initWorkout(); });
