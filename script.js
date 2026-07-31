const MOBS = [
  // ---- Passivi ----
  {name:"Allay", cat:"passivi", img:"https://minecraft.wiki/images/Allay_face.png?f466a"},
  {name:"Armadillo", cat:"passivi", img:"https://minecraft.wiki/images/Armadillo_face.png?18991"},
  {name:"Axolotl", cat:"passivi", img:"https://minecraft.wiki/images/Axolotl_face.png?2060f"},
  {name:"Pipistrello", cat:"passivi", img:"https://minecraft.wiki/images/Bat_face.png?2b912"},
  {name:"Cammello", cat:"passivi", img:"https://minecraft.wiki/images/Camel_face.png?36554"},
  {name:"Camel Husk", cat:"passivi", img:"https://minecraft.wiki/images/Camel_Husk_face.png?2bf47"},
  {name:"Gatto", cat:"passivi", img:"https://minecraft.wiki/images/Cat_face.png?613ec"},
  {name:"Gallina", cat:"passivi", img:"https://minecraft.wiki/images/Chicken_face.png?a6dad"},
  {name:"Merluzzo", cat:"passivi", img:"https://minecraft.wiki/images/Cod_body.png?3e0b1"},
  {name:"Golem di Rame", cat:"passivi", img:"https://minecraft.wiki/images/Copper_Golem_face.png?987c6"},
  {name:"Mucca", cat:"passivi", img:"https://minecraft.wiki/images/Cow_face.png?3936a"},
  {name:"Asino", cat:"passivi", img:"https://minecraft.wiki/images/Donkey_face.png?108fa"},
  {name:"Rana", cat:"passivi", img:"https://minecraft.wiki/images/Frog_face.png?2d191"},
  {name:"Calamaro Splendente", cat:"passivi", img:"https://minecraft.wiki/images/Glow_Squid_face.png?d1f70"},
  {name:"Happy Ghast", cat:"passivi", img:"https://minecraft.wiki/images/Happy_Ghast_face.png?c38d1"},
  {name:"Cavallo", cat:"passivi", img:"https://minecraft.wiki/images/Horse_face.png?75392"},
  {name:"Mucca Fungo", cat:"passivi", img:"https://minecraft.wiki/images/Mooshroom_face.png?2552c"},
  {name:"Mulo", cat:"passivi", img:"https://minecraft.wiki/images/Mule_face.png?1b95d"},
  {name:"Ocelot", cat:"passivi", img:"https://minecraft.wiki/images/Ocelot_face.png?fa95a"},
  {name:"Pappagallo", cat:"passivi", img:"https://minecraft.wiki/images/Parrot_face.png?db21f"},
  {name:"Maiale", cat:"passivi", img:"https://minecraft.wiki/images/Pig_face.png?ffe16"},
  {name:"Coniglio", cat:"passivi", img:"https://minecraft.wiki/images/Rabbit_face.png?3e9ae"},
  {name:"Salmone", cat:"passivi", img:"https://minecraft.wiki/images/Salmon_body.png?731bc"},
  {name:"Pecora", cat:"passivi", img:"https://minecraft.wiki/images/Sheep_face.png?e8d32"},
  {name:"Cavallo Scheletrico", cat:"passivi", img:"https://minecraft.wiki/images/Skeleton_Horse_face.png?40a51"},
  {name:"Sniffer", cat:"passivi", img:"https://minecraft.wiki/images/Sniffer_face.png?e6eb7"},
  {name:"Golem di Neve", cat:"passivi", img:"https://minecraft.wiki/images/Snow_Golem_face.png?a1eae"},
  {name:"Calamaro", cat:"passivi", img:"https://minecraft.wiki/images/Squid_face.png?42150"},
  {name:"Strider", cat:"passivi", img:"https://minecraft.wiki/images/Strider_face.png?7ea17"},
  {name:"Girino", cat:"passivi", img:"https://minecraft.wiki/images/Tadpole_face.png?93f71"},
  {name:"Pesce Tropicale", cat:"passivi", img:"https://minecraft.wiki/images/Tropical_Fish_body.png?09ac1"},
  {name:"Tartaruga", cat:"passivi", img:"https://minecraft.wiki/images/Turtle_face.png?3fb35"},
  {name:"Villico", cat:"passivi", img:"https://minecraft.wiki/images/Villager_face.png?c2d14"},
  {name:"Mercante Errante", cat:"passivi", img:"https://minecraft.wiki/images/Wandering_Trader_face.png?11317"},
  {name:"Cavallo Zombie", cat:"passivi", img:"https://minecraft.wiki/images/Zombie_Horse_face.png?e7ff0"},

  // ---- Neutrali ----
  {name:"Ape", cat:"neutrali", img:"https://minecraft.wiki/images/Bee_face.png?7220c"},
  {name:"Ragno delle Caverne", cat:"neutrali", img:"https://minecraft.wiki/images/Cave_Spider_face.png?10216"},
  {name:"Delfino", cat:"neutrali", img:"https://minecraft.wiki/images/Dolphin_face_%28without_body%29.png?02818"},
  {name:"Drowned", cat:"neutrali", img:"https://minecraft.wiki/images/Drowned_face.png?44966"},
  {name:"Enderman", cat:"neutrali", img:"https://minecraft.wiki/images/Enderman_face.png?8ebeb"},
  {name:"Volpe", cat:"neutrali", img:"https://minecraft.wiki/images/Fox_face.png?ed409"},
  {name:"Capra", cat:"neutrali", img:"https://minecraft.wiki/images/Goat_face_1.png?81f5e"},
  {name:"Golem di Ferro", cat:"neutrali", img:"https://minecraft.wiki/images/Iron_Golem_face.png?e15db"},
  {name:"Lama", cat:"neutrali", img:"https://minecraft.wiki/images/Llama_face.png?7c63d"},
  {name:"Nautilus", cat:"neutrali", img:"https://minecraft.wiki/images/Nautilus_body.png?82655"},
  {name:"Panda", cat:"neutrali", img:"https://minecraft.wiki/images/Panda_face.png?d43c5"},
  {name:"Piglin", cat:"neutrali", img:"https://minecraft.wiki/images/thumb/Piglin_face.png/94px-Piglin_face.png?f3a63"},
  {name:"Orso Polare", cat:"neutrali", img:"https://minecraft.wiki/images/Polar_Bear_face.png?6a217"},
  {name:"Pesce Palla", cat:"neutrali", img:"https://minecraft.wiki/images/Pufferfish_face.png?aa40a"},
  {name:"Ragno", cat:"neutrali", img:"https://minecraft.wiki/images/Spider_face.png?128d3"},
  {name:"Lama Mercantile", cat:"neutrali", img:"https://minecraft.wiki/images/Trader_Llama_face.png?a1740"},
  {name:"Lupo", cat:"neutrali", img:"https://minecraft.wiki/images/Wolf_face.png?1f64d"},
  {name:"Nautilus Zombie", cat:"neutrali", img:"https://minecraft.wiki/images/Zombie_Nautilus_body.png?89eeb"},
  {name:"Piglin Zombificato", cat:"neutrali", img:"https://minecraft.wiki/images/thumb/Zombified_Piglin_face.png/94px-Zombified_Piglin_face.png?f1497"},

  // ---- Ostili ----
  {name:"Blaze", cat:"ostili", img:"https://minecraft.wiki/images/Blaze_face.png?f7846"},
  {name:"Bogged", cat:"ostili", img:"https://minecraft.wiki/images/Bogged_face.png?9054f"},
  {name:"Breeze", cat:"ostili", img:"https://minecraft.wiki/images/Breeze_face.png?b2225"},
  {name:"Creaking", cat:"ostili", img:"https://minecraft.wiki/images/thumb/Creaking_face.png/87px-Creaking_face.png?d73a1"},
  {name:"Creeper", cat:"ostili", img:"https://minecraft.wiki/images/Creeper_face_1.png?b6233"},
  {name:"Elder Guardian", cat:"ostili", img:"https://minecraft.wiki/images/Elder_Guardian_face.png?37a74"},
  {name:"Endermite", cat:"ostili", img:"https://minecraft.wiki/images/Endermite_face.png?81aeb"},
  {name:"Evoker", cat:"ostili", img:"https://minecraft.wiki/images/Evoker_face.png?127d0"},
  {name:"Ghast", cat:"ostili", img:"https://minecraft.wiki/images/Ghast_face.png?ef53d"},
  {name:"Guardian", cat:"ostili", img:"https://minecraft.wiki/images/Guardian_face_1.png?2168d"},
  {name:"Hoglin", cat:"ostili", img:"https://minecraft.wiki/images/Hoglin_face_1.png?92eb0"},
  {name:"Husk", cat:"ostili", img:"https://minecraft.wiki/images/Husk_face.png?8a09c"},
  {name:"Cubo di Magma", cat:"ostili", img:"https://minecraft.wiki/images/Magma_Cube_face.png?a7eb5"},
  {name:"Parched", cat:"ostili", img:"https://minecraft.wiki/images/Parched_face.png?9760a"},
  {name:"Phantom", cat:"ostili", img:"https://minecraft.wiki/images/Phantom_face.png?b850a"},
  {name:"Piglin Bruto", cat:"ostili", img:"https://minecraft.wiki/images/thumb/Piglin_Brute_face.png/94px-Piglin_Brute_face.png?f91ae"},
  {name:"Pillager", cat:"ostili", img:"https://minecraft.wiki/images/Pillager_face.png?46833"},
  {name:"Ravager", cat:"ostili", img:"https://minecraft.wiki/images/Ravager_face.png?c6381"},
  {name:"Shulker", cat:"ostili", img:"https://minecraft.wiki/images/Shulker_face.png?ded82"},
  {name:"Baco d'Argento", cat:"ostili", img:"https://minecraft.wiki/images/Silverfish_face.png?1f7e0"},
  {name:"Scheletro", cat:"ostili", img:"https://minecraft.wiki/images/Skeleton_face.png?652cd"},
  {name:"Slime", cat:"ostili", img:"https://minecraft.wiki/images/Slime_face.png?e81b7"},
  {name:"Stray", cat:"ostili", img:"https://minecraft.wiki/images/Stray_face.png?82553"},
  {name:"Vex", cat:"ostili", img:"https://minecraft.wiki/images/Vex_face.png?8cf84"},
  {name:"Vindicator", cat:"ostili", img:"https://minecraft.wiki/images/Vindicator_face.png?4d6ff"},
  {name:"Warden", cat:"ostili", img:"https://minecraft.wiki/images/thumb/Warden_face.png/120px-Warden_face.png?1b626"},
  {name:"Strega", cat:"ostili", img:"https://minecraft.wiki/images/Witch_face.png?80374"},
  {name:"Scheletro Wither", cat:"ostili", img:"https://minecraft.wiki/images/Wither_Skeleton_face.png?7d89f"},
  {name:"Zoglin", cat:"ostili", img:"https://minecraft.wiki/images/Zoglin_face_1.png?41f14"},
  {name:"Zombie", cat:"ostili", img:"https://minecraft.wiki/images/Zombie_face.png?d1bba"},
  {name:"Villico Zombie", cat:"ostili", img:"https://minecraft.wiki/images/Zombie_Villager_face.png?054af"},

  // ---- Boss ----
  {name:"Ender Dragon", cat:"boss", img:"https://minecraft.wiki/images/Ender_Dragon_face.png?0c1e7"},
  {name:"Wither", cat:"boss", img:"https://minecraft.wiki/images/Wither_face.png?3a0a0"},
];

const CATS = [
  {id:"tutti", label:"Tutti", color:"#e0dccf"},
  {id:"passivi", label:"Passivi", color:"#6a9a3a"},
  {id:"neutrali", label:"Neutrali", color:"#f2c94c"},
  {id:"ostili", label:"Ostili", color:"#c73a3a"},
  {id:"boss", label:"Boss", color:"#8e4fd6"},
];

let eliminated = new Set();   // nomi eliminati dalla griglia principale
let currentCat = "tutti";
let secretMob = null;
let revealed = false;

const grid = document.getElementById('mobGrid');
const chooseGrid = document.getElementById('chooseGrid');
const categoryBar = document.getElementById('categoryBar');
const countLeft = document.getElementById('countLeft');
const countTotal = document.getElementById('countTotal');
const secretImg = document.getElementById('secretImg');
const secretQmark = document.getElementById('secretQmark');
const secretName = document.getElementById('secretName');
const btnReveal = document.getElementById('btnReveal');

function buildCategoryBar(){
  categoryBar.innerHTML = "";
  CATS.forEach(c=>{
    const b = document.createElement('button');
    b.textContent = c.label;
    b.dataset.cat = c.id;
    if(c.id === currentCat) b.classList.add('active');
    b.addEventListener('click', ()=>{
      currentCat = c.id;
      buildCategoryBar();
      renderGrid();
    });
    categoryBar.appendChild(b);
  });
}

function catColor(cat){
  const c = CATS.find(x=>x.id===cat);
  return c ? c.color : "#999";
}

function visibleMobs(){
  return currentCat === "tutti" ? MOBS : MOBS.filter(m=>m.cat===currentCat);
}

function renderGrid(){
  const mobs = visibleMobs();
  grid.innerHTML = "";
  mobs.forEach(m=>{
    const card = document.createElement('div');
    card.className = 'card';
    if(eliminated.has(m.name)) card.classList.add('eliminato');
    if(revealed && secretMob && secretMob.name === m.name) card.classList.add('is-secret');

    const tag = document.createElement('div');
    tag.className = 'cat-tag';
    tag.style.background = catColor(m.cat);
    card.appendChild(tag);

    const imgSlot = document.createElement('div');
    imgSlot.className = 'img-slot';
    const img = document.createElement('img');
    img.src = m.img;
    img.alt = m.name;
    img.loading = "lazy";
    imgSlot.appendChild(img);
    card.appendChild(imgSlot);

    const name = document.createElement('div');
    name.className = 'name';
    name.textContent = m.name;
    card.appendChild(name);

    card.addEventListener('click', ()=>{
      if(eliminated.has(m.name)) eliminated.delete(m.name);
      else eliminated.add(m.name);
      renderGrid();
    });

    grid.appendChild(card);
  });
  updateCount();
}

function updateCount(){
  const mobs = visibleMobs();
  const left = mobs.filter(m=>!eliminated.has(m.name)).length;
  countLeft.textContent = left;
  countTotal.textContent = mobs.length;
}

document.getElementById('btnResetGrid').addEventListener('click', ()=>{
  eliminated.clear();
  renderGrid();
});

/* ---- selezione mob segreto ---- */
const overlay = document.getElementById('chooseOverlay');

function buildChooseGrid(){
  chooseGrid.innerHTML = "";
  MOBS.forEach(m=>{
    const card = document.createElement('div');
    card.className = 'card';
    const tag = document.createElement('div');
    tag.className = 'cat-tag';
    tag.style.background = catColor(m.cat);
    card.appendChild(tag);
    const imgSlot = document.createElement('div');
    imgSlot.className = 'img-slot';
    const img = document.createElement('img');
    img.src = m.img;
    img.alt = m.name;
    img.loading = "lazy";
    imgSlot.appendChild(img);
    card.appendChild(imgSlot);
    const name = document.createElement('div');
    name.className = 'name';
    name.textContent = m.name;
    card.appendChild(name);
    card.addEventListener('click', ()=>{
      setSecret(m);
      overlay.classList.remove('open');
    });
    chooseGrid.appendChild(card);
  });
}

function setSecret(mob){
  secretMob = mob;
  revealed = false;
  secretQmark.style.display = 'inline';
  secretImg.style.display = 'none';
  secretName.textContent = "Mob segreto scelto (nascosto)";
  btnReveal.disabled = false;
  btnReveal.textContent = "Rivela";
  renderGrid();
}

document.getElementById('btnChoose').addEventListener('click', ()=>{
  buildChooseGrid();
  overlay.classList.add('open');
});
document.getElementById('btnCloseModal').addEventListener('click', ()=>{
  overlay.classList.remove('open');
});
overlay.addEventListener('click', (e)=>{
  if(e.target === overlay) overlay.classList.remove('open');
});

document.getElementById('btnRandom').addEventListener('click', ()=>{
  const pool = currentCat === "tutti" ? MOBS : MOBS.filter(m=>m.cat===currentCat);
  const pick = pool[Math.floor(Math.random()*pool.length)];
  setSecret(pick);
});

btnReveal.addEventListener('click', ()=>{
  if(!secretMob) return;
  revealed = !revealed;
  if(revealed){
    secretQmark.style.display = 'none';
    secretImg.src = secretMob.img;
    secretImg.style.display = 'inline';
    secretName.textContent = secretMob.name;
    btnReveal.textContent = "Nascondi";
  } else {
    secretQmark.style.display = 'inline';
    secretImg.style.display = 'none';
    secretName.textContent = "Mob segreto scelto (nascosto)";
    btnReveal.textContent = "Rivela";
  }
  renderGrid();
});

buildCategoryBar();
renderGrid();
