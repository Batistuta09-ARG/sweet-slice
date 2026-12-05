// ===== Sweet Slice - script.js =====
// This file runs on BOTH pages, so we first check which page we are on.

// -------------------------------------------------------
// PART 1: HOME PAGE (search + category filters)
// -------------------------------------------------------
const recipeGrid = document.getElementById("recipeGrid");

if (recipeGrid) {
  const searchBox = document.getElementById("searchBox");
  const filterButtons = document.querySelectorAll(".filter-btn");
  let currentCategory = "all";

  // Build the recipe cards and put them on the page
  function displayRecipes(list) {
    recipeGrid.innerHTML = "";

    if (list.length === 0) {
      recipeGrid.innerHTML = "<p>Sorry, no cakes found. Try a different search!</p>";
      return;
    }

    for (let i = 0; i < list.length; i++) {
      const recipe = list[i];
      recipeGrid.innerHTML +=
        '<div class="recipe-card">' +
        '<img src="' + recipe.image + '" alt="' + recipe.name + '">' +
        "<h3>" + recipe.name + "</h3>" +
        "<p>" + recipe.description + "</p>" +
        '<p class="card-info">Prep: ' + recipe.prepTime + " | Difficulty: " + recipe.difficulty + "</p>" +
        '<a href="recipe.html?id=' + recipe.id + '" class="button">View Recipe</a>' +
        "</div>";
    }
  }

  // Show only the recipes that match the search AND the chosen category
  function filterRecipes() {
    const searchText = searchBox.value.toLowerCase();
    const results = [];

    for (let i = 0; i < recipes.length; i++) {
      const recipe = recipes[i];
      const matchesSearch = recipe.name.toLowerCase().includes(searchText);
      const matchesCategory = currentCategory === "all" || recipe.category === currentCategory;

      if (matchesSearch && matchesCategory) {
        results.push(recipe);
      }
    }

    displayRecipes(results);
  }

  // Search as the user types
  searchBox.addEventListener("input", filterRecipes);

  // Category buttons
  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      currentCategory = button.getAttribute("data-category");

      filterButtons.forEach(function (b) {
        b.classList.remove("active");
      });
      button.classList.add("active");

      filterRecipes();
    });
  });

  // When the page first loads
  filterButtons[0].classList.add("active");
  displayRecipes(recipes);
}

// -------------------------------------------------------
// PART 2: RECIPE PAGE (details, servings adjuster, tick boxes)
// -------------------------------------------------------
const recipeDetails = document.getElementById("recipeDetails");

if (recipeDetails) {
  // Get the recipe number from the web address, e.g. recipe.html?id=3
  const params = new URLSearchParams(window.location.search);
  const recipeId = Number(params.get("id"));

  // Find the matching recipe in our list
  let recipe = null;
  for (let i = 0; i < recipes.length; i++) {
    if (recipes[i].id === recipeId) {
      recipe = recipes[i];
    }
  }

  if (recipe === null) {
    recipeDetails.innerHTML =
      '<h2>Oops! Recipe not found.</h2><a href="index.html" class="button">Back to all recipes</a>';
  } else {
    const servingsInput = document.getElementById("servings");
    const ingredientList = document.getElementById("ingredientList");
    const stepList = document.getElementById("stepList");

    // Title, picture and quick info
    document.title = recipe.name + " | Sweet Slice";
    document.getElementById("recipeTitle").textContent = recipe.name;
    document.getElementById("recipeImage").src = recipe.image;
    document.getElementById("recipeImage").alt = recipe.name;

    document.getElementById("quickInfo").innerHTML =
      "<p><strong>Prep time:</strong> " + recipe.prepTime + "</p>" +
      "<p><strong>Bake time:</strong> " + recipe.bakeTime + "</p>" +
      "<p><strong>Serves:</strong> " + recipe.servings + "</p>" +
      "<p><strong>Difficulty:</strong> " + recipe.difficulty + "</p>";

    // Work out an ingredient amount for the chosen number of servings
    function getAmount(ingredient, servings) {
      const scaled = (ingredient.amount * servings) / recipe.servings;

      // Grams and millilitres: whole numbers. Everything else: nearest quarter.
      if (ingredient.unit === "g" || ingredient.unit === "ml") {
        return Math.round(scaled);
      }
      return Math.round(scaled * 4) / 4;
    }

    // Build the ingredient list 
    servingsInput.value = recipe.servings;
    ingredientList.innerHTML = "";

    for (let i = 0; i < recipe.ingredients.length; i++) {
      const item = recipe.ingredients[i];
      ingredientList.innerHTML +=
        '<li><span class="amount" data-index="' + i + '"></span> ' +
        item.unit + " " + item.name + "</li>";
    }

    // Update just the numbers when the servings change
    function updateAmounts() {
      const servings = Number(servingsInput.value);
      if (servings < 1 || isNaN(servings)) {
        return;
      }

      const amounts = document.querySelectorAll(".amount");
      amounts.forEach(function (span) {
        const index = span.getAttribute("data-index");
        span.textContent = getAmount(recipe.ingredients[index], servings);
      });
    }

    servingsInput.addEventListener("input", updateAmounts);
    updateAmounts();

    // Build the method steps
    stepList.innerHTML = "";
    for (let i = 0; i < recipe.steps.length; i++) {
      stepList.innerHTML += '<li><input type="checkbox"> ' + recipe.steps[i] + "</li>";
    }

    // Baker's tip
    document.getElementById("recipeTip").textContent = "Baker's tip: " + recipe.tip;

    // Cross out an item when its box is ticked
    function handleTick(event) {
      if (event.target.type === "checkbox") {
        event.target.parentElement.classList.toggle("done", event.target.checked);
      }
    }

    ingredientList.addEventListener("change", handleTick);
    stepList.addEventListener("change", handleTick);
  }
}