// ===== Sweet Slice - recipes.js =====
// All the recipe data lives here. 
// "amount" is the quantity for the number of servings written in "servings".

const recipes = [
  {
    id: 1,
    name: "Chocolate Cake",
    category: "chocolate",
    image: "images/chocolate-cake.jpg",
    description: "Rich, moist and perfect for any celebration.",
    prepTime: "20 mins",
    bakeTime: "35 mins",
    servings: 8,
    difficulty: "Easy",
    ingredients: [
      { amount: 200, unit: "g", name: "all-purpose flour" },
      { amount: 200, unit: "g", name: "caster sugar" },
      { amount: 75, unit: "g", name: "cocoa powder" },
      { amount: 2, unit: "tsp", name: "baking powder" },
      { amount: 1, unit: "tsp", name: "bicarbonate of soda" },
      { amount: 0.5, unit: "tsp", name: "salt" },
      { amount: 2, unit: "", name: "large eggs" },
      { amount: 240, unit: "ml", name: "milk" },
      { amount: 120, unit: "ml", name: "vegetable oil" },
      { amount: 2, unit: "tsp", name: "vanilla extract" },
      { amount: 240, unit: "ml", name: "hot water" },
      { amount: 150, unit: "g", name: "soft butter (for the frosting)" },
      { amount: 300, unit: "g", name: "icing sugar (for the frosting)" },
      { amount: 40, unit: "g", name: "cocoa powder (for the frosting)" }
    ],
    steps: [
      "Preheat the oven to 180°C (160°C fan). Grease two 20cm round cake tins and line the bottoms with baking paper.",
      "In a large bowl, sift together the flour, sugar, cocoa powder, baking powder, bicarbonate of soda and salt.",
      "In a jug, whisk the eggs, milk, oil and vanilla extract together.",
      "Pour the wet mixture into the dry ingredients and stir until just combined.",
      "Carefully stir in the hot water. The batter will be thin, and that is normal.",
      "Divide the batter evenly between the two tins.",
      "Bake for 30 to 35 minutes, until a skewer pushed into the middle comes out clean.",
      "Leave the cakes in their tins for 10 minutes, then turn them out onto a wire rack and let them cool completely.",
      "For the frosting, beat the butter until creamy, then add the icing sugar and cocoa powder with 3 tablespoons of milk. Beat until fluffy.",
      "Spread a layer of frosting on one cake, place the second cake on top, then cover the top and sides with the rest of the frosting."
    ],
    tip: "Make sure the cakes are fully cool before frosting, or the frosting will melt and slide off."
  },

  {
    id: 2,
    name: "Vanilla Sponge Cake",
    category: "vanilla",
    image: "images/vanilla-sponge.jpg",
    description: "A light, fluffy classic filled with jam and buttercream.",
    prepTime: "25 mins",
    bakeTime: "25 mins",
    servings: 8,
    difficulty: "Easy",
    ingredients: [
      { amount: 225, unit: "g", name: "soft butter" },
      { amount: 225, unit: "g", name: "caster sugar" },
      { amount: 4, unit: "", name: "large eggs" },
      { amount: 225, unit: "g", name: "self-raising flour" },
      { amount: 1, unit: "tsp", name: "baking powder" },
      { amount: 2, unit: "tsp", name: "vanilla extract" },
      { amount: 2, unit: "tbsp", name: "milk" },
      { amount: 100, unit: "g", name: "soft butter (for the buttercream)" },
      { amount: 200, unit: "g", name: "icing sugar (for the buttercream)" },
      { amount: 4, unit: "tbsp", name: "strawberry jam" }
    ],
    steps: [
      "Preheat the oven to 180°C (160°C fan). Grease two 20cm round cake tins and line the bottoms with baking paper.",
      "Put the butter and caster sugar in a large bowl and beat for 3 to 4 minutes until pale and fluffy.",
      "Beat in the eggs one at a time, adding a spoonful of flour with each egg so the mixture does not curdle.",
      "Add the vanilla extract, then sift in the rest of the flour and the baking powder.",
      "Gently fold everything together with a large spoon, then stir in the milk until the batter drops easily off the spoon.",
      "Divide the batter between the tins and smooth the tops.",
      "Bake for 20 to 25 minutes, until golden and springy to the touch.",
      "Cool in the tins for 5 minutes, then move to a wire rack to cool completely.",
      "For the buttercream, beat the butter and icing sugar together until smooth and creamy.",
      "Spread jam on one sponge, buttercream on top of it, then sandwich the second sponge on top. Dust with icing sugar."
    ],
    tip: "Use butter that is properly soft (left out for about an hour). Cold butter will make a heavy sponge."
  },

  {
    id: 3,
    name: "Red Velvet Cake",
    category: "chocolate",
    image: "images/red-velvet.jpg",
    description: "A soft, bright red cake with creamy cream cheese frosting.",
    prepTime: "30 mins",
    bakeTime: "30 mins",
    servings: 10,
    difficulty: "Medium",
    ingredients: [
      { amount: 300, unit: "g", name: "all-purpose flour" },
      { amount: 1, unit: "tbsp", name: "cocoa powder" },
      { amount: 1, unit: "tsp", name: "bicarbonate of soda" },
      { amount: 0.5, unit: "tsp", name: "salt" },
      { amount: 115, unit: "g", name: "soft butter" },
      { amount: 300, unit: "g", name: "caster sugar" },
      { amount: 2, unit: "", name: "large eggs" },
      { amount: 240, unit: "ml", name: "buttermilk" },
      { amount: 1, unit: "tbsp", name: "red food colouring (gel works best)" },
      { amount: 1, unit: "tsp", name: "vanilla extract" },
      { amount: 1, unit: "tsp", name: "white vinegar" },
      { amount: 300, unit: "g", name: "cream cheese (for the frosting)" },
      { amount: 100, unit: "g", name: "soft butter (for the frosting)" },
      { amount: 350, unit: "g", name: "icing sugar (for the frosting)" }
    ],
    steps: [
      "Preheat the oven to 180°C (160°C fan). Grease two 20cm round cake tins and line the bottoms with baking paper.",
      "Sift the flour, cocoa powder, bicarbonate of soda and salt into a bowl and set aside.",
      "In a large bowl, beat the butter and sugar for 3 minutes until light and fluffy.",
      "Beat in the eggs one at a time, then mix in the vanilla extract.",
      "In a small jug, mix the buttermilk with the red food colouring until it is an even colour.",
      "Add the flour mixture and the red buttermilk to the butter mixture in turns, starting and ending with the flour. Mix gently after each addition.",
      "Stir the vinegar into the batter. It helps the cake rise and keeps it soft.",
      "Divide the batter between the tins and bake for 25 to 30 minutes, until a skewer comes out clean.",
      "Cool in the tins for 10 minutes, then turn out onto a wire rack and cool completely.",
      "For the frosting, beat the cream cheese and butter until smooth, then add the icing sugar and beat until fluffy. Do not over-beat or it will turn runny.",
      "Sandwich the cakes with frosting, then cover the top and sides. Chill for 20 minutes to set."
    ],
    tip: "Use cold cream cheese straight from the fridge. Warm cream cheese makes a runny frosting."
  },

  {
    id: 4,
    name: "Lemon Drizzle Cake",
    category: "fruit",
    image: "images/lemon-drizzle.jpg",
    description: "A zesty loaf cake soaked in sweet, tangy lemon syrup.",
    prepTime: "15 mins",
    bakeTime: "45 mins",
    servings: 8,
    difficulty: "Easy",
    ingredients: [
      { amount: 175, unit: "g", name: "soft butter" },
      { amount: 175, unit: "g", name: "caster sugar" },
      { amount: 3, unit: "", name: "large eggs" },
      { amount: 175, unit: "g", name: "self-raising flour" },
      { amount: 2, unit: "", name: "lemons, zest only" },
      { amount: 2, unit: "tbsp", name: "milk" },
      { amount: 2, unit: "", name: "lemons, juice only (for the drizzle)" },
      { amount: 100, unit: "g", name: "caster sugar (for the drizzle)" }
    ],
    steps: [
      "Preheat the oven to 180°C (160°C fan). Grease a 900g loaf tin and line it with baking paper.",
      "Beat the butter and sugar together for 3 minutes until pale and creamy.",
      "Add the eggs one at a time, beating well after each one. Add a spoonful of flour if the mixture starts to split.",
      "Fold in the flour and the lemon zest, then stir in the milk to loosen the batter.",
      "Spoon the mixture into the tin and level the top.",
      "Bake for 40 to 45 minutes, until golden and a skewer comes out clean.",
      "While the cake is baking, mix the lemon juice and the drizzle sugar in a small bowl. Do not worry if the sugar does not dissolve.",
      "As soon as the cake comes out of the oven, poke holes all over the top with a skewer.",
      "Slowly spoon the lemon mixture over the hot cake so it soaks in, and let it cool completely in the tin. The sugar will form a crunchy crust."
    ],
    tip: "Pour the drizzle while the cake is still hot. That is the secret to a juicy cake."
  },

  {
    id: 5,
    name: "Carrot Cake",
    category: "fruit",
    image: "images/carrot-cake.jpg",
    description: "A spiced, moist cake with walnuts and cream cheese frosting.",
    prepTime: "25 mins",
    bakeTime: "30 mins",
    servings: 10,
    difficulty: "Medium",
    ingredients: [
      { amount: 250, unit: "ml", name: "vegetable oil" },
      { amount: 250, unit: "g", name: "light brown sugar" },
      { amount: 3, unit: "", name: "large eggs" },
      { amount: 250, unit: "g", name: "self-raising flour" },
      { amount: 2, unit: "tsp", name: "ground cinnamon" },
      { amount: 1, unit: "tsp", name: "mixed spice" },
      { amount: 300, unit: "g", name: "carrots, finely grated" },
      { amount: 100, unit: "g", name: "walnuts, roughly chopped" },
      { amount: 200, unit: "g", name: "cream cheese (for the frosting)" },
      { amount: 75, unit: "g", name: "soft butter (for the frosting)" },
      { amount: 250, unit: "g", name: "icing sugar (for the frosting)" }
    ],
    steps: [
      "Preheat the oven to 180°C (160°C fan). Grease two 20cm round cake tins and line the bottoms with baking paper.",
      "Wash, peel and finely grate the carrots. Pat them with a paper towel to remove extra water.",
      "In a large bowl, whisk the oil, brown sugar and eggs together until smooth.",
      "Sift in the flour, cinnamon and mixed spice and stir until just combined.",
      "Fold in the grated carrots and walnuts.",
      "Divide the batter between the tins and bake for 25 to 30 minutes, until a skewer comes out clean.",
      "Cool in the tins for 10 minutes, then turn out onto a wire rack and cool completely.",
      "For the frosting, beat the cream cheese and butter until smooth, then add the icing sugar and beat until fluffy.",
      "Spread frosting between the layers and over the top. Sprinkle with a few extra walnuts to decorate."
    ],
    tip: "Grate the carrots finely. Big chunks make the cake heavy and uneven."
  },

  {
    id: 6,
    name: "Baked Cheesecake",
    category: "cheesecake",
    image: "images/cheesecake.jpg",
    description: "A creamy, smooth cheesecake on a crunchy biscuit base.",
    prepTime: "30 mins",
    bakeTime: "1 hour (plus 4 hours chilling)",
    servings: 10,
    difficulty: "Medium",
    ingredients: [
      { amount: 250, unit: "g", name: "digestive biscuits, crushed" },
      { amount: 100, unit: "g", name: "butter, melted" },
      { amount: 600, unit: "g", name: "full-fat cream cheese" },
      { amount: 150, unit: "g", name: "caster sugar" },
      { amount: 3, unit: "", name: "large eggs" },
      { amount: 150, unit: "ml", name: "sour cream" },
      { amount: 2, unit: "tsp", name: "vanilla extract" },
      { amount: 1, unit: "tbsp", name: "lemon juice" },
      { amount: 2, unit: "tbsp", name: "cornflour" }
    ],
    steps: [
      "Preheat the oven to 160°C (140°C fan). Grease and line the base of a 23cm springform tin.",
      "Mix the crushed biscuits with the melted butter until it looks like wet sand.",
      "Press the mixture firmly into the base of the tin and chill in the fridge while you make the filling.",
      "In a large bowl, beat the cream cheese and sugar on low speed until smooth. Do not over-beat.",
      "Add the eggs one at a time, mixing gently after each one.",
      "Mix in the sour cream, vanilla extract, lemon juice and cornflour until smooth.",
      "Pour the filling over the biscuit base and tap the tin on the counter to get rid of air bubbles.",
      "Bake for 55 to 60 minutes. The edges should be set but the middle should still wobble slightly.",
      "Turn the oven off, open the door slightly and leave the cheesecake inside for 1 hour. This helps stop it from cracking.",
      "Cool to room temperature, then chill in the fridge for at least 4 hours or overnight before slicing."
    ],
    tip: "Take the cream cheese out of the fridge 30 minutes before you start so it mixes smoothly."
  }
];