const topics = [
  {title:"La paradoja de Fermi",category:"Astronomía · Ciencia",level:"Intermedio",description:"Si el universo contiene miles de millones de estrellas y planetas, ¿por qué todavía no tenemos evidencia concluyente de otras civilizaciones? Explora las posibles respuestas a una de las grandes preguntas de la astrobiología.",branch:0},
  {title:"El efecto mariposa",category:"Matemáticas · Física",level:"Intermedio",description:"Cómo pequeñas diferencias en las condiciones iniciales pueden producir resultados enormes en sistemas complejos, y qué significa realmente la sensibilidad a las condiciones iniciales.",branch:4},
  {title:"Göbekli Tepe: el templo más antiguo",category:"Historia · Arqueología",level:"Intermedio",description:"Un yacimiento monumental en Turquía que está transformando las preguntas sobre las primeras sociedades humanas, la religión y el nacimiento de la vida sedentaria.",branch:1},
  {title:"La hipótesis de la simulación",category:"Filosofía · Tecnología",level:"Avanzado",description:"Un argumento filosófico contemporáneo que pregunta si una civilización avanzada podría crear simulaciones indistinguibles de la realidad. Conoce sus premisas, críticas y límites.",branch:3},
  {title:"La quiralidad de las moléculas",category:"Química · Ciencia",level:"Avanzado",description:"Por qué algunas moléculas existen en versiones especulares y cómo esa diferencia puede cambiar su comportamiento químico y biológico.",branch:0},
  {title:"El manuscrito Voynich",category:"Historia · Misterios",level:"Intermedio",description:"Un manuscrito ilustrado cuyo sistema de escritura sigue sin descifrarse de forma aceptada. Recorre lo que se sabe, las hipótesis y los intentos de interpretación.",branch:1},
  {title:"La paradoja de los gemelos",category:"Física",level:"Intermedio",description:"Una consecuencia de la relatividad especial: dos personas que vuelven a reunirse pueden haber experimentado cantidades diferentes de tiempo.",branch:0},
  {title:"El dilema del prisionero",category:"Matemáticas · Economía",level:"Intermedio",description:"Un modelo de teoría de juegos que muestra por qué dos actores racionales pueden terminar en un resultado peor para ambos cuando deciden por separado.",branch:4},
  {title:"La biblioteca de Alejandría",category:"Historia · Cultura",level:"Intermedio",description:"Qué sabemos realmente sobre una de las instituciones intelectuales más famosas del mundo antiguo y cómo se construyó el mito de su destrucción.",branch:1},
  {title:"La memoria falsa",category:"Psicología",level:"Intermedio",description:"Cómo los recuerdos pueden modificarse, mezclarse o incorporar información posterior, y qué implicaciones tiene esto para la identidad y el testimonio.",branch:3},
  {title:"Los tardígrados y la criptobiosis",category:"Biología · Naturaleza",level:"Intermedio",description:"Cómo estos diminutos animales pueden entrar en estados de actividad extremadamente reducida y resistir condiciones ambientales extraordinarias.",branch:5},
  {title:"El problema de los tres cuerpos",category:"Matemáticas · Física",level:"Avanzado",description:"Por qué predecir el movimiento gravitacional de tres cuerpos puede ser extraordinariamente difícil y qué revela sobre el caos y la mecánica celeste.",branch:4},
  {title:"La economía de la atención",category:"Economía · Sociedad",level:"Intermedio",description:"Cómo plataformas, medios y empresas compiten por un recurso limitado: nuestra atención. Examina incentivos, modelos de negocio y efectos sociales.",branch:5},
  {title:"La paradoja de Jevons",category:"Economía · Tecnología",level:"Intermedio",description:"Por qué una mejora en la eficiencia de un recurso puede, en determinadas condiciones, aumentar su consumo total en lugar de reducirlo.",branch:5},
  {title:"La señal Wow!",category:"Astronomía · Misterios",level:"Intermedio",description:"Una señal de radio detectada en 1977 que despertó interés en la búsqueda de inteligencia extraterrestre y que nunca ha recibido una explicación definitiva.",branch:0},
  {title:"El experimento de Milgram",category:"Psicología · Sociedad",level:"Intermedio",description:"Una serie de estudios sobre obediencia a la autoridad, sus resultados, sus controversias metodológicas y las discusiones éticas que provocó.",branch:3},
  {title:"La escritura de los quipus",category:"Historia · Cultura",level:"Intermedio",description:"Cómo los incas utilizaron cordones y nudos para registrar información y qué se investiga hoy sobre sus posibles capacidades narrativas.",branch:1},
  {title:"La computación cuántica",category:"Tecnología · Física",level:"Avanzado",description:"Qué son los qubits, cómo funcionan la superposición y el entrelazamiento, y qué problemas podrían resolver —y cuáles no— estas máquinas.",branch:2},
  {title:"La teoría de la endosimbiosis",category:"Biología · Ciencia",level:"Intermedio",description:"La explicación científica del origen de mitocondrias y cloroplastos a partir de antiguas asociaciones entre organismos, y las evidencias que la respaldan.",branch:0},
  {title:"La ciudad subterránea de Derinkuyu",category:"Historia · Arqueología",level:"Intermedio",description:"Una enorme ciudad excavada bajo tierra en Capadocia: sus posibles funciones, su arquitectura y las preguntas abiertas sobre su uso a través del tiempo.",branch:1}
];

const $ = (id) => document.getElementById(id);
const storageKey = "nexus-progress-v01";
let state = loadState();
let currentTopic = null;
let spinTimer = null;
let spinIndex = 0;
let spinPool = [];

function loadState(){
  try { return JSON.parse(localStorage.getItem(storageKey)) || {discovered:[],saved:[],learned:[]}; }
  catch { return {discovered:[],saved:[],learned:[]}; }
}
function saveState(){ localStorage.setItem(storageKey, JSON.stringify(state)); updateStats(); drawWeb(); }
function updateStats(){
  $("discoveredCount").textContent = state.discovered.length;
  $("savedCount").textContent = state.saved.length;
  $("learnedCount").textContent = state.learned.length;
}
function availableTopics(){
  const learned = new Set(state.learned);
  const unseen = topics.filter(t => !learned.has(t.title));
  return unseen.length ? unseen : topics;
}
function startSpin(){
  if(spinTimer) return;
  $("resultCard").classList.add("hidden");
  $("rouletteStatus").textContent = "Buscando entre posibilidades...";
  $("spinButton").disabled = true;
  $("stopButton").disabled = false;
  spinPool = availableTopics();
  spinIndex = Math.floor(Math.random()*spinPool.length);
  spinTimer = setInterval(()=>{
    spinIndex = (spinIndex + 1 + Math.floor(Math.random()*3)) % spinPool.length;
    $("rouletteTopic").textContent = spinPool[spinIndex].title;
    $("rouletteTopic").classList.toggle("flash");
  },75);
}
function stopSpin(){
  if(!spinTimer) return;
  clearInterval(spinTimer); spinTimer = null;
  const duration = 950;
  const start = performance.now();
  const initial = spinIndex;
  const totalSteps = 13 + Math.floor(Math.random()*7);
  let step = 0;
  const decelerate = () => {
    const progress = Math.min((performance.now()-start)/duration,1);
    const eased = 1 - Math.pow(1-progress,3);
    const targetStep = Math.floor(eased*totalSteps);
    while(step < targetStep){ spinIndex = (spinIndex+1)%spinPool.length; step++; }
    $("rouletteTopic").textContent = spinPool[spinIndex].title;
    if(progress < 1){ requestAnimationFrame(decelerate); }
    else {
      currentTopic = spinPool[spinIndex];
      finishSelection();
    }
  };
  requestAnimationFrame(decelerate);
}
function finishSelection(){
  $("spinButton").disabled = false;
  $("stopButton").disabled = true;
  $("rouletteStatus").textContent = "¡Nuevo conocimiento desbloqueado!";
  $("rouletteHint").textContent = "Tu siguiente conexión comienza aquí.";
  if(!state.discovered.includes(currentTopic.title)) state.discovered.push(currentTopic.title);
  $("resultTitle").textContent = currentTopic.title;
  $("resultDescription").textContent = currentTopic.description;
  $("resultCategory").textContent = currentTopic.category;
  $("resultLevel").textContent = "Nivel: "+currentTopic.level;
  $("resultCard").classList.remove("hidden");
  $("saveButton").textContent = state.saved.includes(currentTopic.title) ? "✓ Guardado" : "＋ Guardar para después";
  saveState();
}
function openResearch(){
  if(!currentTopic) return;
  $("dialogTitle").textContent = currentTopic.title;
  $("dialogIntro").textContent = currentTopic.description;
  $("learnDialog").showModal();
}
function markLearned(){
  if(currentTopic && !state.learned.includes(currentTopic.title)) state.learned.push(currentTopic.title);
  if(currentTopic) state.saved = state.saved.filter(x=>x!==currentTopic.title);
  saveState();
  $("learnDialog").close();
  $("resultCard").classList.add("hidden");
  $("rouletteStatus").textContent = "Conocimiento incorporado";
  $("rouletteHint").textContent = "Tu mapa intelectual acaba de crecer.";
}
function toggleSaved(){
  if(!currentTopic) return;
  const i=state.saved.indexOf(currentTopic.title);
  if(i>=0) state.saved.splice(i,1); else state.saved.push(currentTopic.title);
  $("saveButton").textContent = i>=0 ? "＋ Guardar para después" : "✓ Guardado";
  saveState();
}
function drawWeb(){
  const countByBranch = [0,0,0,0,0,0];
  state.learned.forEach(title=>{
    const t=topics.find(x=>x.title===title);
    if(t) countByBranch[t.branch]++;
  });
  const cx=160,cy=114,angles=[-90,-30,30,90,150,210];
  const maxPerBranch=5;
  const pts=angles.map((deg,i)=>{
    const r=30+(Math.min(countByBranch[i],maxPerBranch)/maxPerBranch)*77;
    const a=deg*Math.PI/180;
    return [cx+Math.cos(a)*r,cy+Math.sin(a)*r];
  });
  $("webShape").setAttribute("points",pts.map(p=>p.join(",")).join(" "));
  $("webPoints").innerHTML=pts.map(p=>`<circle class="web-point" cx="${p[0]}" cy="${p[1]}" r="3.5"/>`).join("");
}
$("spinButton").addEventListener("click",startSpin);
$("stopButton").addEventListener("click",stopSpin);
$("learnButton").addEventListener("click",openResearch);
$("saveButton").addEventListener("click",toggleSaved);
$("closeDialog").addEventListener("click",()=>$("learnDialog").close());
$("markLearned").addEventListener("click",markLearned);
$("resetProgress").addEventListener("click",()=>{
  if(confirm("¿Reiniciar el progreso guardado en este navegador?")){
    state={discovered:[],saved:[],learned:[]}; saveState();
    $("resultCard").classList.add("hidden");
    $("rouletteStatus").textContent="¿Qué vas a descubrir hoy?";
    $("rouletteHint").textContent="Un universo de posibilidades. Una nueva pregunta.";
  }
});
updateStats(); drawWeb();
