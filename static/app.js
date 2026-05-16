const POKEMON = [
  { name: "Bulbasaur", id: 1, types: ["planta", "veneno"] },
  { name: "Ivysaur", id: 2, types: ["planta", "veneno"] },
  { name: "Venusaur", id: 3, types: ["planta", "veneno"] },
  { name: "Charmander", id: 4, types: ["fuego"] },
  { name: "Charmeleon", id: 5, types: ["fuego"] },
  { name: "Charizard", id: 6, types: ["fuego", "volador"] },
  { name: "Squirtle", id: 7, types: ["agua"] },
  { name: "Wartortle", id: 8, types: ["agua"] },
  { name: "Blastoise", id: 9, types: ["agua"] },
  { name: "Pikachu", id: 25, types: ["electrico"] },
  { name: "Raichu", id: 26, types: ["electrico"] },
  { name: "Jigglypuff", id: 39, types: ["normal", "hada"] },
  { name: "Meowth", id: 52, types: ["normal"] },
  { name: "Psyduck", id: 54, types: ["agua"] },
  { name: "Mankey", id: 56, types: ["lucha"] },
  { name: "Growlithe", id: 58, types: ["fuego"] },
  { name: "Poliwag", id: 60, types: ["agua"] },
  { name: "Abra", id: 63, types: ["psiquico"] },
  { name: "Machop", id: 66, types: ["lucha"] },
  { name: "Bellsprout", id: 69, types: ["planta", "veneno"] },
  { name: "Geodude", id: 74, types: ["roca", "tierra"] },
  { name: "Ponyta", id: 77, types: ["fuego"] },
  { name: "Slowpoke", id: 79, types: ["agua", "psiquico"] },
  { name: "Magnemite", id: 81, types: ["electrico", "acero"] },
  { name: "Doduo", id: 84, types: ["normal", "volador"] },
  { name: "Seel", id: 86, types: ["agua"] },
  { name: "Grimer", id: 88, types: ["veneno"] },
  { name: "Shellder", id: 90, types: ["agua"] },
  { name: "Gastly", id: 92, types: ["fantasma", "veneno"] },
  { name: "Onix", id: 95, types: ["roca", "tierra"] },
  { name: "Drowzee", id: 96, types: ["psiquico"] },
  { name: "Cubone", id: 104, types: ["tierra"] },
  { name: "Koffing", id: 109, types: ["veneno"] },
  { name: "Rhyhorn", id: 111, types: ["tierra", "roca"] },
  { name: "Chansey", id: 113, types: ["normal"] },
  { name: "Tangela", id: 114, types: ["planta"] },
  { name: "Kangaskhan", id: 115, types: ["normal"] },
  { name: "Horsea", id: 116, types: ["agua"] },
  { name: "Staryu", id: 120, types: ["agua"] },
  { name: "Mr. Mime", id: 122, types: ["psiquico", "hada"] },
  { name: "Scyther", id: 123, types: ["bicho", "volador"] },
  { name: "Jynx", id: 124, types: ["hielo", "psiquico"] },
  { name: "Magmar", id: 126, types: ["fuego"] },
  { name: "Pinsir", id: 127, types: ["bicho"] },
  { name: "Tauros", id: 128, types: ["normal"] },
  { name: "Magikarp", id: 129, types: ["agua"] },
  { name: "Lapras", id: 131, types: ["agua", "hielo"] },
  { name: "Ditto", id: 132, types: ["normal"] },
  { name: "Eevee", id: 133, types: ["normal"] },
  { name: "Snorlax", id: 143, types: ["normal"] },
  { name: "Mewtwo", id: 150, types: ["psiquico"] },
  { name: "Mew", id: 151, types: ["psiquico"] },
];

const VENEZUELAN_NAMES = [
  "Cuatromino", "otracio", "eorfido", "icida", "vanisaurio", "pimenio",
  "ufrasio", "ésar", "iogracio", "Melpomenes", "Clodomiro", "Concha",
  "Celso", "Sinibaldo", "Kilintwon", "Cleiber", "Ritce", "Wilianñelys",
  "Wuandy", "Pragedia", "Epaminondas", "Arnetty", "Yoryimar", "Yosi",
  "Aguileo", "Divasy", "Teódulo", "Yubisay", "Markewi", "Wayira",
  "Weys", "Wilker", "Joedeima", "Radegunda", "Laicireth", "Eucarilde",
  "Oxálida", "Heromides", "Duxlan", "Roscarvi", "Milaidys", "Exomila",
  "Alimoxe", "Blacina", "Noyisguamiles", "Enexágoras", "Eliaquin",
  "Liduina", "Kyaxny", "Wayshell", "Escolasita", "Jhomledil", "Quioma",
  "Keyrling", "Aculeya", "Verecunda", "Rumiando", "Mayllerlyn",
  "Wilquendor", "Juyá (lluvia", "Kasanay", "Sumaiwa", "Chiliwara",
  "Weldys", "Margelerus", "Kasandra", "Meyderines", "Romario", "Kaykay",
  "Delirel", "Jhandeimer", "Leisider", "Yoryán", "Yumar", "Savannah",
  "Howard", "Jaziel", "Jeiber", "Jhazay", "Lizmikleidy", "Ronaldo",
  "Yeiberson", "Simiruana", "Alainnyssfer", "Erihanglis", "Guaneiber",
  "Enoc", "Guanerge", "Brehidelyn", "Berdelys", "Deikel", "Greberlys",
  "Wilderon", "Areusa", "Marvel", "Derhez", "Kluibert", "Derek",
  "Jordan", "Auinyer", "Yérard", "Daison", "Luisanyelis", "Yeriangel",
  "Nahomi", "Wileidys", "Khiara", "Dioselin", "Antuar", "Robeiker",
  "Ichiro", "Aslhan", "Egarlis", "Nifón", "Duay", "Neymar", "Snnaider",
  "Eduanyelis", "Eñomer", "Olisbeny", "Yostin", "Yorch",
];

const state = {
  current: null,
  score: 0,
  streak: 0,
  round: 1,
  locked: false,
};

const nodes = {
  score: document.querySelector("#score"),
  streak: document.querySelector("#streak"),
  roundNumber: document.querySelector("#roundNumber"),
  name: document.querySelector("#name"),
  result: document.querySelector("#result"),
  verdict: document.querySelector("#verdict"),
  description: document.querySelector("#description"),
  pokemonImage: document.querySelector("#pokemonImage"),
  pokemonBtn: document.querySelector("#pokemonBtn"),
  venezolanoBtn: document.querySelector("#venezolanoBtn"),
  nextBtn: document.querySelector("#nextBtn"),
};

function randomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function pokemonPayload(pokemon) {
  return {
    ...pokemon,
    kind: "pokemon",
    sprite: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`,
  };
}

function makeRound() {
  const details = Math.random() < 0.5
    ? pokemonPayload(randomItem(POKEMON))
    : { name: randomItem(VENEZUELAN_NAMES), kind: "venezolano" };

  return {
    name: details.name,
    answer: details.kind,
    details,
  };
}

function setButtonsDisabled(disabled) {
  nodes.pokemonBtn.disabled = disabled;
  nodes.venezolanoBtn.disabled = disabled;
}

function updateScoreboard() {
  nodes.score.textContent = state.score;
  nodes.streak.textContent = state.streak;
  nodes.roundNumber.textContent = state.round;
}

function hideResult() {
  nodes.result.classList.add("hidden");
  nodes.nextBtn.classList.add("hidden");
  nodes.pokemonImage.classList.add("hidden");
  nodes.pokemonImage.removeAttribute("src");
}

function loadRound() {
  state.locked = false;
  setButtonsDisabled(false);
  hideResult();
  updateScoreboard();

  state.current = makeRound();
  nodes.name.textContent = state.current.name;
}

function describeAnswer(details) {
  if (details.kind === "pokemon") {
    const types = details.types.join(" / ");
    return `${details.name} es el Pokémon #${details.id}, tipo ${types}.`;
  }

  return `${details.name} es un nombre de la lista venezolana del juego.`;
}

function reveal(choice) {
  if (state.locked || !state.current) return;

  state.locked = true;
  setButtonsDisabled(true);

  const correct = choice === state.current.answer;
  state.score += correct ? 1 : 0;
  state.streak = correct ? state.streak + 1 : 0;

  const details = state.current.details;
  nodes.verdict.textContent = correct ? "Correcto" : "Fallaste";
  nodes.verdict.className = `verdict ${correct ? "good" : "bad"}`;
  nodes.description.textContent = describeAnswer(details);

  if (details.kind === "pokemon") {
    nodes.pokemonImage.src = details.sprite;
    nodes.pokemonImage.alt = `Imagen de ${details.name}`;
    nodes.pokemonImage.classList.remove("hidden");
  }

  nodes.result.classList.remove("hidden");
  nodes.nextBtn.classList.remove("hidden");
  updateScoreboard();
}

nodes.pokemonBtn.addEventListener("click", () => reveal("pokemon"));
nodes.venezolanoBtn.addEventListener("click", () => reveal("venezolano"));
nodes.nextBtn.addEventListener("click", () => {
  state.round += 1;
  loadRound();
});

loadRound();
