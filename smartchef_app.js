const ingredients = [
  { id: "eggs", label: "Eggs", emoji: "🥚" },
  { id: "pasta", label: "Pasta", emoji: "🍝" },
  { id: "cheese", label: "Cheese", emoji: "🧀" },
  { id: "tomato", label: "Tomato", emoji: "🍅" },
  { id: "chicken", label: "Chicken", emoji: "🍗" },
  { id: "rice", label: "Rice", emoji: "🍚" },
  { id: "bread", label: "Bread", emoji: "🍞" },
  { id: "yogurt", label: "Yogurt", emoji: "🥣" },
  { id: "oats", label: "Oats", emoji: "🌾" },
  { id: "vegetables", label: "Vegetables", emoji: "🥦" },
];

const recipes = [
  {
    id: "tomato-egg-toast",
    title: "Tomato & egg toast",
    emoji: "🍳",
    color: "#f6e8d8",
    time: 10,
    cost: 1.8,
    calories: 320,
    tags: ["vegetarian", "highProtein"],
    ingredients: ["eggs", "tomato", "bread"],
    extra: ["Olive oil", "Black pepper"],
    steps: [
      "Toast your bread until golden and crisp.",
      "Warm a little olive oil in a pan. Add chopped tomato and cook for 3–4 minutes until soft.",
      "Crack in the eggs and gently scramble with the tomatoes until just set.",
      "Pile everything onto toast, season with black pepper, and enjoy while warm.",
    ],
  },
  {
    id: "green-pasta",
    title: "Creamy green pasta",
    emoji: "🍝",
    color: "#e7efe0",
    time: 20,
    cost: 2.4,
    calories: 410,
    tags: ["vegetarian"],
    ingredients: ["pasta", "cheese", "vegetables", "yogurt"],
    extra: ["Garlic", "A squeeze of lemon"],
    steps: [
      "Cook pasta in salted water according to the packet. Save a small mug of pasta water before draining.",
      "Cook your chopped vegetables in a pan with a little oil until tender.",
      "Turn off the heat and stir in yogurt, grated cheese, and a splash of pasta water for a silky sauce.",
      "Fold the pasta through the sauce. Add lemon or black pepper if you have some.",
    ],
  },
  {
    id: "chicken-rice-bowl",
    title: "Easy chicken rice bowl",
    emoji: "🍚",
    color: "#f2eddb",
    time: 25,
    cost: 3.9,
    calories: 490,
    tags: ["highProtein"],
    ingredients: ["chicken", "rice", "vegetables", "yogurt"],
    extra: ["Paprika", "A little oil"],
    steps: [
      "Start cooking the rice using the packet instructions.",
      "Cut chicken into bite-size pieces, season with paprika, and cook in a lightly oiled pan until golden and cooked through.",
      "Add chopped vegetables to the pan and cook until tender-crisp.",
      "Serve everything over rice with a spoonful of yogurt and a pinch of seasoning.",
    ],
  },
  {
    id: "cheesy-tomato-pasta",
    title: "Cheesy tomato pasta",
    emoji: "🍅",
    color: "#f7e6df",
    time: 20,
    cost: 2.1,
    calories: 395,
    tags: ["vegetarian"],
    ingredients: ["pasta", "cheese", "tomato", "vegetables"],
    extra: ["Garlic", "Italian herbs"],
    steps: [
      "Boil pasta in salted water until just tender. Keep a little cooking water before draining.",
      "Chop the tomato and vegetables. Cook in a pan for 5–6 minutes until juicy and soft.",
      "Stir through the drained pasta, grated cheese, and a splash of the pasta water.",
      "Season with herbs or black pepper and serve straight from the pan.",
    ],
  },
  {
    id: "savory-egg-rice",
    title: "Veggie egg fried rice",
    emoji: "🥘",
    color: "#edf0dc",
    time: 15,
    cost: 1.9,
    calories: 370,
    tags: ["vegetarian", "highProtein"],
    ingredients: ["eggs", "rice", "vegetables"],
    extra: ["Soy sauce", "A little oil"],
    steps: [
      "For best results, use chilled leftover rice. Break up any clumps with a fork.",
      "Heat a little oil in a pan and cook your chopped vegetables for 3–4 minutes.",
      "Push vegetables to one side, scramble the eggs in the pan, then fold them through the rice.",
      "Stir in a splash of soy sauce if you have it, and cook until everything is piping hot.",
    ],
  },
  {
    id: "overnight-oats",
    title: "Berry-good overnight oats",
    emoji: "🫐",
    color: "#eee7f3",
    time: 5,
    cost: 1.3,
    calories: 290,
    tags: ["vegetarian", "highProtein"],
    ingredients: ["oats", "yogurt"],
    extra: ["Milk or water", "Any fruit"],
    steps: [
      "Stir oats and yogurt together in a jar or bowl.",
      "Add a splash of milk or water until the oats are creamy but not runny.",
      "Cover and chill overnight, or for at least 3 hours.",
      "Top with any fruit, nuts, or honey you have before serving.",
    ],
  },
  {
    id: "garden-omelette",
    title: "Garden veggie omelette",
    emoji: "🍳",
    color: "#f5efdc",
    time: 12,
    cost: 1.7,
    calories: 310,
    tags: ["vegetarian", "highProtein"],
    ingredients: ["eggs", "cheese", "vegetables", "tomato"],
    extra: ["A little oil", "Black pepper"],
    steps: [
      "Whisk the eggs in a bowl with a pinch of pepper.",
      "Cook chopped vegetables and tomato in a lightly oiled non-stick pan for 3 minutes.",
      "Pour in the eggs and cook gently, lifting the edges so uncooked egg runs underneath.",
      "Scatter cheese on top, fold the omelette in half, and cook until just set.",
    ],
  },
  {
    id: "yogurt-toast",
    title: "Yogurt & fruit toast",
    emoji: "🍞",
    color: "#f6e9d9",
    time: 8,
    cost: 1.5,
    calories: 275,
    tags: ["vegetarian"],
    ingredients: ["bread", "yogurt"],
    extra: ["Any fruit", "Honey (optional)"],
    steps: [
      "Toast your bread until crisp and golden.",
      "Spread a generous spoonful of yogurt over each slice.",
      "Add sliced fruit or berries if you have them.",
      "Finish with a tiny drizzle of honey or a sprinkle of oats.",
    ],
  },
];

const selectedIngredients = new Set();
const favorites = new Set(readFavorites());
let maxTime = 30;
let diet = "all";
let showFavorites = false;
let activeRecipe = null;
let toastTimeout;

const ingredientList = document.querySelector("#ingredient-list");
const recipeGrid = document.querySelector("#recipe-grid");
const dialog = document.querySelector("#recipe-dialog");

function readFavorites() {
  try {
    const stored = JSON.parse(localStorage.getItem("smartchef-favorites") || "[]");
    return Array.isArray(stored) ? stored.filter((id) => typeof id === "string") : [];
  } catch {
    return [];
  }
}

function saveFavorites() {
  localStorage.setItem("smartchef-favorites", JSON.stringify([...favorites]));
  document.querySelector("#favorite-count").textContent = String(favorites.size);
}

function renderIngredients() {
  ingredientList.innerHTML = ingredients.map((ingredient) => `
    <button class="ingredient-chip" type="button" data-ingredient="${ingredient.id}"
      aria-pressed="${selectedIngredients.has(ingredient.id)}">
      <span class="chip-emoji" aria-hidden="true">${ingredient.emoji}</span>${ingredient.label}
    </button>`).join("");
}

function matchingRecipes() {
  return recipes
    .map((recipe) => ({
      ...recipe,
      missing: recipe.ingredients.filter((id) => !selectedIngredients.has(id)),
      have: recipe.ingredients.filter((id) => selectedIngredients.has(id)).length,
    }))
    .filter((recipe) => recipe.time <= maxTime)
    .filter((recipe) => diet === "all" || recipe.tags.includes(diet))
    .filter((recipe) => !showFavorites || favorites.has(recipe.id))
    .filter((recipe) => selectedIngredients.size === 0 || recipe.have > 0)
    .sort((a, b) => a.missing.length - b.missing.length || b.have - a.have || a.time - b.time);
}

function missingMessage(count) {
  if (selectedIngredients.size === 0) return '<span class="ready-badge">Choose ingredients to check</span>';
  if (count === 0) return '<span class="ready-badge">✓ You have everything</span>';
  if (count === 1) return '<span class="missing-badge single-missing">✦ Just 1 ingredient missing</span>';
  return `<span class="missing-badge">${count} ingredients to pick up</span>`;
}

function renderRecipes() {
  const matching = matchingRecipes();
  document.querySelector("#results-title").textContent = showFavorites ? "Your feel-good favorites" : "A little inspiration";
  document.querySelector("#results-subtitle").textContent = showFavorites
    ? "The recipes you’ve saved for a rainy (or hungry) day."
    : "Simple, feel-good meals are just around the corner.";
  document.querySelector("#surprise-button").hidden = showFavorites;
  document.querySelector("#result-count").textContent = showFavorites
    ? `${matching.length} saved ${matching.length === 1 ? "recipe" : "recipes"}`
    : selectedIngredients.size
      ? `${matching.length} ideas that use what you have`
      : `${matching.length} easy, healthy ideas`;

  if (!matching.length) {
    const favoritesEmpty = showFavorites && favorites.size === 0;
    recipeGrid.innerHTML = `
      <div class="empty-state">
        <div class="empty-emoji">${favoritesEmpty ? "♡" : "🥕"}</div>
        <h3>${favoritesEmpty ? "Save a little something" : "Let’s try a different mix"}</h3>
        <p>${favoritesEmpty ? "Tap the heart on any recipe and it’ll be waiting here for you." : "No recipes match these filters just yet. Add a few ingredients or loosen up your filters."}</p>
        <button type="button" data-empty-action>${favoritesEmpty ? "Find a recipe" : "Clear filters"}</button>
      </div>`;
    return;
  }

  recipeGrid.innerHTML = matching.map((recipe) => `
    <article class="recipe-card">
      <div class="card-art" style="--card-bg:${recipe.color}">
        <span class="card-food" aria-hidden="true">${recipe.emoji}</span>
        <button class="favorite-toggle ${favorites.has(recipe.id) ? "is-favorite" : ""}" type="button"
          data-favorite="${recipe.id}" aria-label="${favorites.has(recipe.id) ? "Remove from" : "Add to"} favorites"
          aria-pressed="${favorites.has(recipe.id)}">${favorites.has(recipe.id) ? "♥" : "♡"}</button>
      </div>
      <div class="card-content">
        <div class="card-title-row"><h3>${recipe.title}</h3><span class="healthy-label">GOOD FOR YOU</span></div>
        <div class="recipe-meta">
          <span><span class="meta-emoji" aria-hidden="true">◷</span>${recipe.time} min</span>
          <span><span class="meta-emoji" aria-hidden="true">€</span>${recipe.cost.toFixed(2)} / serving</span>
          <span><span class="meta-emoji" aria-hidden="true">✦</span>${recipe.calories} kcal</span>
        </div>
        ${missingMessage(recipe.missing.length)}
        <div class="card-actions"><button class="view-recipe-button" type="button" data-recipe="${recipe.id}">View recipe <span aria-hidden="true">→</span></button></div>
      </div>
    </article>`).join("");
}

function toggleFavorite(id) {
  if (favorites.has(id)) {
    favorites.delete(id);
    notify("Removed from your favorites");
  } else {
    favorites.add(id);
    notify("Saved to your favorites ♡");
  }
  saveFavorites();
  renderRecipes();
  if (activeRecipe?.id === id && dialog.open) updateDialogFavorite();
}

function updateDialogFavorite() {
  const button = document.querySelector("#dialog-favorite");
  const saved = favorites.has(activeRecipe.id);
  button.classList.toggle("is-favorite", saved);
  button.textContent = saved ? "♥" : "♡";
  button.setAttribute("aria-label", saved ? "Remove from favorites" : "Add to favorites");
  button.setAttribute("aria-pressed", String(saved));
}

function openRecipe(id) {
  const recipe = recipes.find((item) => item.id === id);
  if (!recipe) return;
  activeRecipe = recipe;
  const image = document.querySelector("#dialog-image");
  image.style.setProperty("--card-bg", recipe.color);
  document.querySelector("#dialog-emoji").textContent = recipe.emoji;
  document.querySelector("#dialog-title").textContent = recipe.title;
  document.querySelector("#dialog-summary").textContent = "A simple, healthy little meal that won’t break the bank.";
  document.querySelector("#dialog-stats").innerHTML = `
    <span>◷ ${recipe.time} minutes</span>
    <span>€ ${recipe.cost.toFixed(2)} per serving</span>
    <span>✦ ${recipe.calories} kcal</span>`;
  document.querySelector("#dialog-ingredients").innerHTML = [
    ...recipe.ingredients.map((id) => {
      const item = ingredients.find((ingredient) => ingredient.id === id);
      const missing = selectedIngredients.size > 0 && !selectedIngredients.has(id);
      return `<li class="${missing ? "missing-ingredient" : ""}">${item.emoji} ${item.label}${missing ? " — add to your shopping list" : ""}</li>`;
    }),
    ...recipe.extra.map((item) => `<li>🧂 ${item}</li>`),
  ].join("");
  document.querySelector("#dialog-steps").innerHTML = recipe.steps.map((step) => `<li>${step}</li>`).join("");
  updateDialogFavorite();
  dialog.showModal();
}

function notify(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("visible"), 1900);
}

ingredientList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-ingredient]");
  if (!button) return;
  const { ingredient } = button.dataset;
  if (selectedIngredients.has(ingredient)) selectedIngredients.delete(ingredient);
  else selectedIngredients.add(ingredient);
  button.setAttribute("aria-pressed", String(selectedIngredients.has(ingredient)));
  renderRecipes();
});

document.querySelector("#time-options").addEventListener("click", (event) => {
  const button = event.target.closest("[data-time]");
  if (!button) return;
  maxTime = Number(button.dataset.time);
  document.querySelectorAll("#time-options [data-time]").forEach((option) => {
    option.classList.toggle("selected", option === button);
    option.setAttribute("aria-pressed", String(option === button));
  });
  renderRecipes();
});

document.querySelector("#diet-options").addEventListener("click", (event) => {
  const button = event.target.closest("[data-diet]");
  if (!button) return;
  diet = button.dataset.diet;
  document.querySelectorAll("#diet-options [data-diet]").forEach((option) => {
    option.classList.toggle("selected", option === button);
    option.setAttribute("aria-pressed", String(option === button));
  });
  renderRecipes();
});

recipeGrid.addEventListener("click", (event) => {
  const favorite = event.target.closest("[data-favorite]");
  if (favorite) return toggleFavorite(favorite.dataset.favorite);
  const recipeButton = event.target.closest("[data-recipe]");
  if (recipeButton) return openRecipe(recipeButton.dataset.recipe);
  if (event.target.closest("[data-empty-action]")) {
    if (showFavorites) showFavorites = false;
    selectedIngredients.clear();
    maxTime = 30;
    diet = "all";
    syncControls();
    renderIngredients();
    renderRecipes();
  }
});

function syncControls() {
  document.querySelectorAll("#time-options [data-time]").forEach((button) => {
    const selected = Number(button.dataset.time) === maxTime;
    button.classList.toggle("selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  document.querySelectorAll("#diet-options [data-diet]").forEach((button) => {
    const selected = button.dataset.diet === diet;
    button.classList.toggle("selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
}

document.querySelector("#surprise-button").addEventListener("click", () => {
  const healthyOptions = matchingRecipes().filter((recipe) => recipe.calories <= 500);
  const pool = healthyOptions.length ? healthyOptions : recipes.filter((recipe) => recipe.calories <= 500);
  const pick = pool[Math.floor(Math.random() * pool.length)];
  notify(`Tonight’s little surprise: ${pick.title}!`);
  openRecipe(pick.id);
});

document.querySelector("#favorites-button").addEventListener("click", () => {
  showFavorites = true;
  document.querySelector("#favorites-button").classList.add("active");
  document.querySelector("#discover-button").classList.remove("active");
  renderRecipes();
});

document.querySelector("#discover-button").addEventListener("click", () => {
  showFavorites = false;
  document.querySelector("#discover-button").classList.add("active");
  document.querySelector("#favorites-button").classList.remove("active");
  renderRecipes();
});

document.querySelector("#dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
document.querySelector("#dialog-favorite").addEventListener("click", () => {
  if (activeRecipe) toggleFavorite(activeRecipe.id);
});

renderIngredients();
syncControls();
saveFavorites();
renderRecipes();
