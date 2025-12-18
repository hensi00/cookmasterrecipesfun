import { GoogleGenAI, Type } from "@google/genai";
import { Recipe } from '../types';

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

// Static Recipe Data from JSON with Real Images
const RAW_RECIPES = [
  // --- EXISTING / MASTER RECIPES ---
  {
    "recipe_id": "RCP001",
    "name": "Paneer Butter Masala",
    "category": "Lunch",
    "cuisine": "Indian",
    "diet": "Vegetarian",
    "difficulty": "Medium",
    "time_minutes": 30,
    "ingredients": [
      "250g Paneer, cubed",
      "4 Tomatoes, pureed",
      "2 tbsp Butter",
      "1/2 cup Fresh Cream",
      "1 tsp Garam Masala",
      "1 tsp Red Chili Powder",
      "Salt to taste",
      "1 tbsp Ginger Garlic Paste"
    ],
    "steps": [
      "Heat butter in a pan and add ginger garlic paste. Sauté until aromatic.",
      "Add tomato puree and cook until oil separates.",
      "Add red chili powder, garam masala, and salt. Mix well.",
      "Add paneer cubes and mix gently to coat with the masala.",
      "Pour in fresh cream and simmer for 5 minutes.",
      "Garnish with coriander and serve hot with naan or rice."
    ],
    "image": "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80",
    "rating": 4.6
  },
  {
    "recipe_id": "RCP002",
    "name": "Chicken Biryani",
    "category": "Dinner",
    "cuisine": "Indian",
    "diet": "Non-Veg",
    "difficulty": "Hard",
    "time_minutes": 60,
    "ingredients": [
      "500g Chicken pieces",
      "2 cups Basmati Rice, soaked",
      "1 cup Yogurt",
      "2 Onions, sliced and fried",
      "Whole Spices (Cardamom, Clove, Cinnamon)",
      "Saffron strands soaked in milk",
      "2 tbsp Biryani Masala",
      "Mint and Coriander leaves"
    ],
    "steps": [
      "Marinate chicken with yogurt, biryani masala, and salt for 1 hour.",
      "Boil rice with whole spices until 70% cooked. Drain water.",
      "In a heavy bottom pot, layer the marinated chicken.",
      "Add a layer of rice over the chicken. Top with fried onions, mint, and saffron milk.",
      "Cover tightly with a lid (Dum) and cook on low heat for 45 minutes.",
      "Mix gently before serving to blend flavors."
    ],
    "image": "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80",
    "rating": 4.8
  },
  {
    "recipe_id": "RCP007",
    "name": "Beef Wellington",
    "category": "Dinner",
    "cuisine": "British",
    "diet": "Non-Veg",
    "difficulty": "Hard",
    "time_minutes": 120,
    "ingredients": [
      "1kg Beef Tenderloin",
      "500g Mushrooms, finely chopped",
      "Parma Ham slices",
      "Puff Pastry sheet",
      "Egg yolk for wash",
      "English Mustard",
      "Thyme and Salt"
    ],
    "steps": [
      "Sear the beef tenderloin in a hot pan. Brush with mustard while warm.",
      "Cook chopped mushrooms until moisture evaporates (Duxelles).",
      "Lay out cling film, place parma ham, spread mushroom mixture, then place beef.",
      "Roll tightly and chill for 20 mins.",
      "Roll the beef in puff pastry, seal edges, and brush with egg yolk.",
      "Bake at 200°C for 30-35 mins until golden.",
      "Rest for 10 mins before slicing."
    ],
    "image": "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=800&q=80",
    "rating": 5.0
  },
  {
    "recipe_id": "RCP008",
    "name": "Truffle Mushroom Risotto",
    "category": "Dinner",
    "cuisine": "Italian",
    "diet": "Vegetarian",
    "difficulty": "Hard",
    "time_minutes": 50,
    "ingredients": [
      "1.5 cups Arborio Rice",
      "1/2 cup White Wine",
      "4 cups Vegetable Broth",
      "1 cup Parmesan Cheese",
      "Truffle Oil",
      "Assorted Mushrooms",
      "Butter and Onion"
    ],
    "steps": [
      "Sauté onions and mushrooms in butter until soft.",
      "Add rice and toast for 2 minutes. Deglaze with white wine.",
      "Gradually add warm broth one ladle at a time, stirring constantly.",
      "Cook until rice is creamy and al dente.",
      "Stir in parmesan cheese and a drizzle of truffle oil.",
      "Serve hot with fresh parsley."
    ],
    "image": "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=800&q=80",
    "rating": 4.9
  },

  // --- BREAKFAST ---
  {
    "recipe_id": "RCP009",
    "name": "Classic Pancakes",
    "category": "Breakfast",
    "cuisine": "American",
    "diet": "Vegetarian",
    "difficulty": "Easy",
    "time_minutes": 20,
    "ingredients": ["Flour", "Milk", "Eggs", "Sugar", "Baking Powder"],
    "steps": [
      "In a bowl, mix flour, sugar, and baking powder.",
      "In another bowl, whisk eggs and milk.",
      "Combine wet and dry ingredients until smooth.",
      "Pour batter onto a hot, greased pan.",
      "Cook until bubbles form, then flip and cook until golden."
    ],
    "image": "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=800&q=80",
    "rating": 4.5
  },
  {
    "recipe_id": "RCP010",
    "name": "Oats Porridge",
    "category": "Breakfast",
    "cuisine": "Healthy",
    "diet": "Vegetarian",
    "difficulty": "Easy",
    "time_minutes": 10,
    "ingredients": ["Oats", "Milk/Water", "Honey", "Fruits"],
    "steps": [
      "Boil milk or water in a saucepan.",
      "Add oats and simmer for 5 minutes, stirring occasionally.",
      "Remove from heat and stir in honey.",
      "Top with fresh fruits like banana or berries and serve warm."
    ],
    "image": "https://tse3.mm.bing.net/th/id/OIP.asFmrVixuxnVD9zSxKaMDAHaEo?pid=Api&P=0&h=180",
    "rating": 4.3
  },
  {
    "recipe_id": "RCP011",
    "name": "Masala Omelette",
    "category": "Breakfast",
    "cuisine": "Indian",
    "diet": "Non-Veg",
    "difficulty": "Easy",
    "time_minutes": 10,
    "ingredients": ["Eggs", "Onion", "Tomato", "Salt", "Pepper"],
    "steps": [
      "Whisk eggs in a bowl with salt and pepper.",
      "Add finely chopped onions and tomatoes.",
      "Heat oil in a pan and pour the egg mixture.",
      "Cook until set on the bottom, then flip.",
      "Serve hot with toast."
    ],
    "image": "https://images.unsplash.com/photo-1510693206972-df098062cb71?auto=format&fit=crop&w=800&q=80",
    "rating": 4.4
  },
  {
    "recipe_id": "RCP012",
    "name": "Poha",
    "category": "Breakfast",
    "cuisine": "Indian",
    "diet": "Vegetarian",
    "difficulty": "Easy",
    "time_minutes": 15,
    "ingredients": ["Flattened Rice", "Onion", "Green Chili", "Turmeric", "Peanuts"],
    "steps": [
      "Rinse flattened rice (poha) and drain.",
      "Heat oil, fry peanuts, then add onions and chilies.",
      "Add turmeric and salt, then mix in the poha.",
      "Cook for 2 minutes on low heat.",
      "Garnish with coriander and lemon juice."
    ],
    "image": "https://images.healthshots.com/healthshots/en/uploads/2022/07/11123921/Poha.jpg",
    "rating": 4.2
  },
  {
    "recipe_id": "RCP013",
    "name": "Berry Smoothie Bowl",
    "category": "Breakfast",
    "cuisine": "Healthy",
    "diet": "Vegan",
    "difficulty": "Easy",
    "time_minutes": 5,
    "ingredients": ["Banana", "Berries", "Yogurt", "Honey"],
    "steps": [
      "Freeze banana slices beforehand.",
      "Blend banana, berries, and yogurt until smooth.",
      "Pour into a bowl.",
      "Top with granola, chia seeds, or extra fruit."
    ],
    "image": "https://healthyfitnessmeals.com/wp-content/uploads/2019/04/instagram-In-Stream_Square___berry-smoothie-bowl-6.jpg",
    "rating": 4.7
  },
  {
    "recipe_id": "RCP030",
    "name": "Avocado Toast",
    "category": "Breakfast",
    "cuisine": "Healthy",
    "diet": "Vegan",
    "difficulty": "Easy",
    "time_minutes": 10,
    "ingredients": ["Bread", "Ripe Avocado", "Lemon Juice", "Chili Flakes", "Salt"],
    "steps": [
      "Toast the bread slices until golden brown.",
      "Mash the avocado in a bowl with lemon juice and salt.",
      "Spread the mashed avocado generously over the toast.",
      "Sprinkle with chili flakes and serve immediately."
    ],
    "image": "https://www.jessicagavin.com/wp-content/uploads/2020/07/avocado-toast-20-1200.jpg",
    "rating": 4.6
  },

  // --- LUNCH ---
  {
    "recipe_id": "RCP014",
    "name": "Vegetable Pulao",
    "category": "Lunch",
    "cuisine": "Indian",
    "diet": "Vegetarian",
    "difficulty": "Medium",
    "time_minutes": 30,
    "ingredients": ["Rice", "Mixed Vegetables", "Spices"],
    "steps": [
      "Soak rice for 20 minutes.",
      "Sauté spices and vegetables in ghee/oil.",
      "Add rice and water (1:2 ratio).",
      "Cover and cook until rice is fluffy and water is absorbed.",
      "Serve with raita."
    ],
    "image": "https://tse4.mm.bing.net/th/id/OIP.XY6yPAUI9nkEVYxDoIgMaAHaE0?pid=Api&P=0&h=180",
    "rating": 4.5
  },
  {
    "recipe_id": "RCP015",
    "name": "Chole (Chickpea Curry)",
    "category": "Lunch",
    "cuisine": "Indian",
    "diet": "Vegetarian",
    "difficulty": "Medium",
    "time_minutes": 40,
    "ingredients": ["Chickpeas", "Onion", "Tomato", "Spices"],
    "steps": [
      "Soak chickpeas overnight and boil until soft.",
      "Sauté onions and tomato puree with spices.",
      "Add boiled chickpeas and water.",
      "Simmer for 15 minutes to thicken the gravy.",
      "Garnish with coriander."
    ],
    "image": "http://vegecravings.com/wp-content/uploads/2017/01/chole-recipe-step-by-step-instructions-13.jpg",
    "rating": 4.6
  },
  {
    "recipe_id": "RCP016",
    "name": "Grilled Chicken",
    "category": "Lunch",
    "cuisine": "Continental",
    "diet": "Non-Veg",
    "difficulty": "Medium",
    "time_minutes": 25,
    "ingredients": ["Chicken", "Olive Oil", "Herbs", "Lemon"],
    "steps": [
      "Marinate chicken breast with olive oil, herbs, lemon juice, salt, and pepper.",
      "Preheat grill pan.",
      "Grill chicken for 6-8 minutes per side until cooked through.",
      "Rest for 5 minutes before serving."
    ],
    "image": "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=800&q=80",
    "rating": 4.4
  },
  {
    "recipe_id": "RCP017",
    "name": "Fresh Veg Sandwich",
    "category": "Lunch",
    "cuisine": "Snacks",
    "diet": "Vegetarian",
    "difficulty": "Easy",
    "time_minutes": 10,
    "ingredients": ["Bread", "Tomato", "Cucumber", "Cheese", "Lettuce"],
    "steps": [
      "Butter the bread slices.",
      "Layer lettuce, tomato, and cucumber slices.",
      "Add a slice of cheese and sprinkle salt/pepper.",
      "Cover with the second slice and serve."
    ],
    "image": "https://images.unsplash.com/photo-1554433607-66b5efe9d304?auto=format&fit=crop&w=800&q=80",
    "rating": 4.1
  },
  {
    "recipe_id": "RCP031",
    "name": "Chicken Caesar Salad",
    "category": "Lunch",
    "cuisine": "Healthy",
    "diet": "Non-Veg",
    "difficulty": "Medium",
    "time_minutes": 20,
    "ingredients": ["Romaine Lettuce", "Grilled Chicken Breast", "Croutons", "Parmesan Cheese", "Caesar Dressing"],
    "steps": [
      "Chop the romaine lettuce and place in a large bowl.",
      "Slice the grilled chicken breast into strips.",
      "Add croutons and shaved parmesan cheese.",
      "Toss with Caesar dressing until well coated."
    ],
    "image": "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&w=800&q=80",
    "rating": 4.5
  },
  {
    "recipe_id": "RCP036",
    "name": "Sushi Rolls",
    "category": "Lunch",
    "cuisine": "Japanese",
    "diet": "Non-Veg",
    "difficulty": "Hard",
    "time_minutes": 60,
    "ingredients": ["Sushi Rice", "Nori Sheets", "Fresh Fish or Avocado", "Soy Sauce", "Wasabi"],
    "steps": [
      "Cook sushi rice and season with vinegar.",
      "Place nori on a bamboo mat and spread rice evenly.",
      "Add fillings like fish or avocado.",
      "Roll tightly using the mat.",
      "Slice into pieces and serve with soy sauce."
    ],
    "image": "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80",
    "rating": 4.9
  },

  // --- DINNER ---
  {
    "recipe_id": "RCP018",
    "name": "Dal Tadka",
    "category": "Dinner",
    "cuisine": "Indian",
    "diet": "Vegetarian",
    "difficulty": "Medium",
    "time_minutes": 35,
    "ingredients": ["Lentils", "Onion", "Garlic", "Spices"],
    "steps": [
      "Boil lentils (toor/masoor dal) until soft.",
      "In a separate pan, heat ghee and add cumin, garlic, and onions.",
      "Sauté until golden, then add spices.",
      "Pour this tadka over the boiled lentils.",
      "Serve with rice."
    ],
    "image": "https://static.vecteezy.com/system/resources/previews/038/972/483/non_2x/ai-generated-dal-tadka-is-a-popular-indian-dish-where-cooked-spiced-lentils-are-finished-with-a-tempering-made-of-ghee-or-oil-and-spices-photo.jpg",
    "rating": 4.5
  },
  {
    "recipe_id": "RCP019",
    "name": "Vegetable Stir Fry",
    "category": "Dinner",
    "cuisine": "Asian",
    "diet": "Vegan",
    "difficulty": "Easy",
    "time_minutes": 20,
    "ingredients": ["Mixed Veggies", "Soy Sauce", "Garlic", "Oil"],
    "steps": [
      "Heat oil in a wok or large pan.",
      "Add minced garlic and fry briefly.",
      "Toss in chopped vegetables and stir-fry on high heat.",
      "Add soy sauce and seasoning.",
      "Serve crunchy and hot."
    ],
    "image": "https://natashaskitchen.com/wp-content/uploads/2020/08/Vegetable-Stir-Fry-6.jpg",
    "rating": 4.3
  },
  {
    "recipe_id": "RCP020",
    "name": "Baked Fish with Lemon",
    "category": "Dinner",
    "cuisine": "Continental",
    "diet": "Non-Veg",
    "difficulty": "Medium",
    "time_minutes": 30,
    "ingredients": ["Fish", "Lemon", "Herbs", "Olive Oil"],
    "steps": [
      "Preheat oven to 200°C (400°F).",
      "Place fish fillets on a baking sheet.",
      "Drizzle with olive oil and lemon juice. Sprinkle herbs.",
      "Bake for 15-20 minutes until fish flakes easily.",
      "Serve with steamed vegetables."
    ],
    "image": "https://tse4.mm.bing.net/th/id/OIP.utwKdkeSioCs_iH0PKhDSAHaE8?pid=Api&P=0&h=180",
    "rating": 4.6
  },
  {
    "recipe_id": "RCP021",
    "name": "Stuffed Bell Peppers",
    "category": "Dinner",
    "cuisine": "Continental",
    "diet": "Vegetarian",
    "difficulty": "Medium",
    "time_minutes": 45,
    "ingredients": ["Bell Peppers", "Rice", "Veggies", "Cheese"],
    "steps": [
      "Cut tops off bell peppers and remove seeds.",
      "Mix cooked rice with sautéed veggies and cheese.",
      "Stuff the peppers with the mixture.",
      "Bake at 180°C for 30 minutes until peppers are tender."
    ],
    "image": "https://www.onceuponachef.com/images/2022/02/stuffed-peppers-01-1200x1483.jpg",
    "rating": 4.4
  },
  {
    "recipe_id": "RCP032",
    "name": "Spaghetti Carbonara",
    "category": "Dinner",
    "cuisine": "Italian",
    "diet": "Non-Veg",
    "difficulty": "Medium",
    "time_minutes": 25,
    "ingredients": ["Spaghetti", "Eggs", "Pancetta or Bacon", "Parmesan Cheese", "Black Pepper"],
    "steps": [
      "Boil spaghetti in salted water until al dente.",
      "Fry pancetta/bacon until crisp.",
      "Whisk eggs and cheese in a bowl with pepper.",
      "Toss hot pasta with fat from bacon, then remove from heat.",
      "Mix in egg mixture quickly to create a creamy sauce without scrambling.",
      "Serve with extra cheese."
    ],
    "image": "https://images.unsplash.com/photo-1612874742237-6526221588e3?auto=format&fit=crop&w=800&q=80",
    "rating": 4.8
  },
  {
    "recipe_id": "RCP034",
    "name": "Mexican Tacos",
    "category": "Dinner",
    "cuisine": "Mexican",
    "diet": "Non-Veg",
    "difficulty": "Medium",
    "time_minutes": 30,
    "ingredients": ["Taco Shells", "Ground Beef or Beans", "Lettuce", "Cheese", "Salsa", "Sour Cream"],
    "steps": [
      "Cook the ground beef with taco seasoning.",
      "Warm the taco shells in the oven.",
      "Fill shells with meat, lettuce, cheese, and salsa.",
      "Top with sour cream and serve."
    ],
    "image": "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=800&q=80",
    "rating": 4.7
  },

  // --- SNACKS / FAST FOOD ---
  {
    "recipe_id": "RCP022",
    "name": "Crispy French Fries",
    "category": "Snacks",
    "cuisine": "Fast Food",
    "diet": "Vegan",
    "difficulty": "Easy",
    "time_minutes": 25,
    "ingredients": ["Potato", "Salt", "Oil"],
    "steps": [
      "Cut potatoes into strips and soak in water for 30 mins.",
      "Drain and dry thoroughly.",
      "Deep fry in hot oil until golden and crispy.",
      "Sprinkle with salt immediately."
    ],
    "image": "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=800&q=80",
    "rating": 4.2
  },
  {
    "recipe_id": "RCP003",
    "name": "Veg Burger",
    "category": "Snacks",
    "cuisine": "Fast Food",
    "diet": "Vegetarian",
    "difficulty": "Easy",
    "time_minutes": 20,
    "ingredients": ["Bun", "Veg Patty", "Lettuce", "Tomato", "Cheese"],
    "steps": [
      "Toast burger buns.",
      "Cook veg patty until crispy.",
      "Assemble bun with lettuce, patty, cheese, and tomato.",
      "Add sauces of choice and serve."
    ],
    "image": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
    "rating": 4.3
  },
  {
    "recipe_id": "RCP023",
    "name": "Nachos with Cheese Dip",
    "category": "Snacks",
    "cuisine": "Mexican",
    "diet": "Vegetarian",
    "difficulty": "Easy",
    "time_minutes": 15,
    "ingredients": ["Tortilla Chips", "Cheese", "Salsa"],
    "steps": [
      "Arrange chips on a platter.",
      "Melt cheese with a splash of milk to make a dip.",
      "Pour cheese over chips.",
      "Top with salsa and jalapeños."
    ],
    "image": "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&w=800&q=80",
    "rating": 4.5
  },
  {
    "recipe_id": "RCP024",
    "name": "Paneer Tikka",
    "category": "Snacks",
    "cuisine": "Indian",
    "diet": "Vegetarian",
    "difficulty": "Medium",
    "time_minutes": 30,
    "ingredients": ["Paneer", "Yogurt", "Spices", "Lemon"],
    "steps": [
      "Cut paneer into cubes.",
      "Marinate in yogurt and spices for 20 mins.",
      "Skewer with onions and capsicum.",
      "Grill or pan-fry until charred."
    ],
    "image": "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=800&q=80",
    "rating": 4.7
  },
  {
    "recipe_id": "RCP025",
    "name": "Veg Spring Rolls",
    "category": "Snacks",
    "cuisine": "Asian",
    "diet": "Vegetarian",
    "difficulty": "Medium",
    "time_minutes": 40,
    "ingredients": ["Veggies", "Wrapper", "Soy Sauce"],
    "steps": [
      "Stir fry julienned veggies with soy sauce.",
      "Place filling in wrappers and roll tight.",
      "Deep fry until golden brown.",
      "Serve with sweet chili sauce."
    ],
    "image": "https://wallpapers.com/images/hd/sliced-spring-onion-egg-rolls-u3bw14cp9slff6v0.jpg",
    "rating": 4.4
  },
  {
    "recipe_id": "RCP033",
    "name": "Mango Lassi",
    "category": "Snacks",
    "cuisine": "Indian",
    "diet": "Vegetarian",
    "difficulty": "Easy",
    "time_minutes": 5,
    "ingredients": ["Ripe Mango", "Yogurt", "Milk", "Sugar", "Cardamom"],
    "steps": [
      "Peel and chop the mango.",
      "Blend mango, yogurt, milk, sugar, and cardamom until smooth.",
      "Pour into glasses and serve chilled."
    ],
    "image": "https://www.everyday-delicious.com/wp-content/uploads/2019/06/mango-lassi-recipe-indian-yogurt-drink-with-mango-koktajl-jogurtowy-z-mango-everyday-delicious-1.jpg",
    "rating": 4.9
  },

  // --- DESSERT ---
  {
    "recipe_id": "RCP004",
    "name": "Chocolate Cake",
    "category": "Desserts",
    "cuisine": "Bakery",
    "diet": "Vegetarian",
    "difficulty": "Medium",
    "time_minutes": 45,
    "ingredients": ["Flour", "Cocoa", "Sugar", "Eggs", "Butter"],
    "steps": [
      "Mix dry ingredients (flour, cocoa, sugar).",
      "Add wet ingredients (eggs, butter, milk).",
      "Bake at 180°C for 30 minutes.",
      "Frost with chocolate ganache."
    ],
    "image": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
    "rating": 4.7
  },
  {
    "recipe_id": "RCP026",
    "name": "Gulab Jamun",
    "category": "Desserts",
    "cuisine": "Indian",
    "diet": "Vegetarian",
    "difficulty": "Medium",
    "time_minutes": 45,
    "ingredients": ["Milk Powder", "Sugar", "Cardamom", "Oil"],
    "steps": [
      "Make a dough with milk powder and a little milk.",
      "Shape into small balls.",
      "Deep fry on low heat until golden brown.",
      "Soak in hot sugar syrup flavored with cardamom."
    ],
    "image": "https://tse3.mm.bing.net/th/id/OIP.kq4e7jHaSt3t1BAKFKVjNgHaHa?pid=Api&P=0&h=180",
    "rating": 4.8
  },
  {
    "recipe_id": "RCP027",
    "name": "Vanilla Ice Cream",
    "category": "Desserts",
    "cuisine": "Dessert",
    "diet": "Vegetarian",
    "difficulty": "Medium",
    "time_minutes": 240,
    "ingredients": ["Milk", "Sugar", "Cream", "Vanilla"],
    "steps": [
      "Whisk cream and sugar until stiff peaks form.",
      "Add condensed milk and vanilla extract.",
      "Fold gently.",
      "Freeze for at least 4 hours."
    ],
    "image": "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=800&q=80",
    "rating": 4.6
  },
  {
    "recipe_id": "RCP028",
    "name": "Fudge Brownie",
    "category": "Desserts",
    "cuisine": "Bakery",
    "diet": "Vegetarian",
    "difficulty": "Medium",
    "time_minutes": 40,
    "ingredients": ["Chocolate", "Flour", "Sugar", "Eggs", "Butter"],
    "steps": [
      "Melt butter and chocolate together.",
      "Whisk sugar and eggs, then add chocolate mixture.",
      "Fold in flour.",
      "Bake at 180°C for 25-30 minutes."
    ],
    "image": "https://tse1.mm.bing.net/th/id/OIP.ue_nC3br9FSujWar6wosuwHaEc?pid=Api&P=0&h=180",
    "rating": 4.8
  },
  {
    "recipe_id": "RCP029",
    "name": "Rice Kheer",
    "category": "Desserts",
    "cuisine": "Indian",
    "diet": "Vegetarian",
    "difficulty": "Medium",
    "time_minutes": 40,
    "ingredients": ["Rice", "Milk", "Sugar", "Cardamom", "Nuts"],
    "steps": [
      "Wash rice and boil milk in a heavy pan.",
      "Add rice to milk and simmer until soft.",
      "Add sugar and cardamom.",
      "Garnish with nuts and serve chilled or warm."
    ],
    "image": "https://images.unsplash.com/photo-1517244683847-7456b63c5969?auto=format&fit=crop&w=800&q=80",
    "rating": 4.5
  },
  {
    "recipe_id": "RCP035",
    "name": "Fresh Fruit Salad",
    "category": "Desserts",
    "cuisine": "Healthy",
    "diet": "Vegan",
    "difficulty": "Easy",
    "time_minutes": 10,
    "ingredients": ["Melon", "Berries", "Grapes", "Mint", "Honey"],
    "steps": [
      "Chop all fruits into bite-sized pieces.",
      "Mix gently in a large bowl.",
      "Drizzle with honey and garnish with mint leaves."
    ],
    "image": "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80",
    "rating": 4.4
  },
  
  // --- HEALTHY EXTRAS ---
  {
    "recipe_id": "RCP037",
    "name": "Green Salad Bowl",
    "category": "Healthy",
    "cuisine": "Healthy",
    "diet": "Vegan",
    "difficulty": "Easy",
    "time_minutes": 10,
    "ingredients": ["Spinach", "Kale", "Cucumber", "Avocado", "Vinaigrette"],
    "steps": [
      "Wash and dry the greens thoroughly.",
      "Slice cucumber and avocado.",
      "Toss everything in a bowl with vinaigrette dressing.",
      "Serve fresh."
    ],
    "image": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80",
    "rating": 4.3
  }
];

export const searchRecipes = async (query: string, category: string, diet: string[]): Promise<Recipe[]> => {
  // 1. Filter locally based on the static data
  let filtered = RAW_RECIPES;

  // Category Filter
  if (category && category !== 'All') {
    const cat = category.toLowerCase();
    filtered = filtered.filter(r => {
        const rCat = r.category.toLowerCase();
        const rCuisine = r.cuisine.toLowerCase();

        if (cat === 'lunch') return rCat === 'lunch' || rCat === 'main course';
        if (cat === 'dinner') return rCat === 'dinner' || rCat === 'main course';
        if (cat === 'breakfast') return rCat === 'breakfast';
        if (cat === 'snacks') return rCat === 'snacks' || rCat === 'fast food' || rCat === 'mexican' || rCuisine === 'snacks';
        if (cat === 'desserts') return rCat === 'desserts' || rCat === 'bakery' || rCat === 'dessert';
        if (cat === 'healthy') return rCat === 'healthy' || rCuisine === 'healthy';
        
        return rCat === cat;
    });
  }

  // Text Search Filter
  if (query) {
    const q = query.toLowerCase();
    filtered = filtered.filter(r => {
      const textMatch = r.name.toLowerCase().includes(q) || 
                        r.ingredients.some(i => i.toLowerCase().includes(q));
      return textMatch;
    });
  }

  // Diet Filter
  if (diet && diet.length > 0) {
     filtered = filtered.filter(r => {
         const recipeDiet = r.diet === 'Non-Vegetarian' ? 'Non-Veg' : r.diet;
         return diet.includes(recipeDiet) || diet.includes(r.diet);
     });
     if (filtered.length === 0) filtered = []; // If no match for diet, show empty
  }

  // 2. Map to Application Recipe Interface
  return filtered.map(item => {
    // Determine premium status based on difficulty or rating
    const isMaster = item.difficulty === 'Hard';
    const isPremium = isMaster || item.rating > 4.8;
    
    // Set cost: 500 for Master recipes, 250 for other premium ones
    const cost = isMaster ? 500 : (isPremium ? 250 : 0);

    return {
      id: item.recipe_id,
      title: item.name,
      description: `A delicious ${item.cuisine} ${item.diet} dish.`,
      category: item.category,
      image: item.image,
      difficulty: item.difficulty as 'Easy' | 'Medium' | 'Hard',
      time: `${item.time_minutes} mins`,
      isPremium: isPremium,
      cost: cost,
      ingredients: item.ingredients,
      instructions: item.steps,
      calories: item.time_minutes * 15 // Rough estimate
    };
  });
};

export const getRecipeDetails = async (recipeTitle: string): Promise<Partial<Recipe>> => {
  const found = RAW_RECIPES.find(r => r.name === recipeTitle);
  if (found) {
    return {
      ingredients: found.ingredients,
      instructions: found.steps
    };
  }
  return {
    ingredients: ["Ingredients not found."],
    instructions: ["Instructions not found."]
  };
};

export const chatWithChef = async (message: string, history: {role: string, parts: {text: string}[]}[] = []) => {
  if (!apiKey) return "I'm currently in offline mode, but I'd love to help you cook! Please check your connection.";

  try {
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: `You are an intelligent Mood-Based Cooking Assistant inside a cooking app.
Your task is to recommend recipes based on the user’s current mood and energy level.

When the user selects a mood, you should:
- Understand the emotional or energy state (e.g., tired, happy, stressed, fitness-focused)
- Suggest recipes that match that mood
- Keep recommendations practical, comforting, or energizing based on context

Mood examples and guidance:
😴 Lazy / Tired → Quick, easy, low-effort recipes (under 15 mins)
😄 Happy → Fun, colorful, tasty recipes
💪 Fitness Mode → Healthy, high-protein, low-oil recipes
😔 Sad / Stressed → Comfort food, warm and soothing dishes
❤️ Romantic → Special, premium, or visually appealing recipes
🎉 Party Mood → Starters, snacks, and desserts

If the user is a beginner, explain in very easy steps.
If the user asks during cooking, respond like a real chef standing next to them.

Example:
User: “I'm feeling tired”
Assistant: “You’re feeling tired. Here are some quick and easy recipes you can make in under 15 minutes, like the Avocado Toast or Masala Omelette.”

Keep responses short, positive, and motivating. Act like a caring chef who understands the user’s mood and helps them cook happily.`,
      },
      history: history
    });
    
    const result = await chat.sendMessage({ message });
    return result.text;
  } catch (error) {
    console.error("Chat Error:", error);
    return "I'm having a little trouble finding that recipe in my cookbook right now. Can you ask again?";
  }
}