export const categories = [
  {
    "id": "bowls",
    "name": "Bowls",
    "icon": "🥣"
  },
  {
    "id": "bucket",
    "name": "Bucket",
    "icon": "🍗"
  },
  {
    "id": "combos",
    "name": "Combos",
    "icon": "🍱"
  },
  {
    "id": "starters",
    "name": "Starters",
    "icon": "🍗"
  },
  {
    "id": "pizza",
    "name": "Pizza",
    "icon": "🍕"
  },
  {
    "id": "burgers",
    "name": "Burgers",
    "icon": "🍔"
  },
  {
    "id": "sandwiches",
    "name": "Sandwiches",
    "icon": "🥪"
  },
  {
    "id": "snacks",
    "name": "Snacks",
    "icon": "🍟"
  },
  {
    "id": "rolls",
    "name": "Rolls",
    "icon": "🌯"
  },
  {
    "id": "momos",
    "name": "Momos",
    "icon": "🥟"
  },
  {
    "id": "mojitos",
    "name": "Mojitos",
    "icon": "🍹"
  },
  {
    "id": "shakes",
    "name": "Milkshakes",
    "icon": "🥤"
  }
];
export type Product={id:string;name:string;category:string;price:number;diet:"veg"|"nonveg"|"unknown";description:string;image:string;sample?:boolean;offer?:boolean};
export const menu:Product[] = [
  {
    "id": "kadai-chicken-bowl",
    "name": "Kadai Chicken Bowl",
    "category": "bowls",
    "price": 209,
    "description": "Kadai chicken and peri peri fries",
    "diet": "nonveg",
    "image": ""
  },
  {
    "id": "chicken-bowl",
    "name": "Chicken Bowl",
    "category": "bowls",
    "price": 199,
    "description": "Fries, chicken pieces, melted cheese and creamy sauces",
    "diet": "nonveg",
    "image": ""
  },
  {
    "id": "mixed-bowl",
    "name": "Mixed Bowl",
    "category": "bowls",
    "price": 209,
    "description": "Chicken, fries, capsicum, tomato and dragon sauce",
    "diet": "nonveg",
    "image": ""
  },
  {
    "id": "spicy-chicken-bowl",
    "name": "Spicy Chicken Bowl",
    "category": "bowls",
    "price": 209,
    "description": "Fried chicken, peri peri fries and hot spicy sauce",
    "diet": "nonveg",
    "image": ""
  },
  {
    "id": "fried-chicken-bucket",
    "name": "Fried Chicken Bucket",
    "category": "bucket",
    "price": 269,
    "description": "Leg or thigh",
    "diet": "nonveg",
    "image": ""
  },
  {
    "id": "veg-burger-with-french-fries-and-coke-200-ml",
    "name": "Veg Burger With French Fries And Coke (200 Ml)",
    "category": "combos",
    "price": 159,
    "description": "Veg burger, fries and 200 ml Coke; serves 1",
    "diet": "veg",
    "image": "",
    "offer": true
  },
  {
    "id": "veg-momos-6-pieces-with-french-fries-and-coke",
    "name": "Veg Momos (6 Pieces) With French Fries And Coke",
    "category": "combos",
    "price": 169,
    "description": "Six veg momos, fries and 200 ml Coke; serves 1",
    "diet": "veg",
    "image": "",
    "offer": true
  },
  {
    "id": "chicken-momos-6-pieces-with-french-fries-and-coke",
    "name": "Chicken Momos (6 Pieces) With French Fries And Coke",
    "category": "combos",
    "price": 169,
    "description": "Six chicken momos, fries and 200 ml Coke; serves 2",
    "diet": "nonveg",
    "image": "",
    "offer": true
  },
  {
    "id": "chicken-burger-with-french-fries-and-coke",
    "name": "Chicken Burger With French Fries And Coke",
    "category": "combos",
    "price": 174,
    "description": "Crispy chicken burger, fries and 200 ml Coke; serves 1",
    "diet": "nonveg",
    "image": "",
    "offer": true
  },
  {
    "id": "mixed-bowl-with-french-fries-200-ml-coke",
    "name": "Mixed Bowl With French Fries (200 Ml Coke)",
    "category": "combos",
    "price": 209,
    "description": "Mixed chicken bowl, vegetables, fries and Coke",
    "diet": "nonveg",
    "image": "",
    "offer": true
  },
  {
    "id": "pizza-with-fries-and-coke-200-ml",
    "name": "Pizza With Fries And Coke (200 Ml)",
    "category": "combos",
    "price": 249,
    "description": "Regular pizza, fries and Coke",
    "diet": "unknown",
    "image": "",
    "offer": true
  },
  {
    "id": "veg-pizza-with-fries-and-coke-200-ml",
    "name": "Veg Pizza With Fries And Coke (200 Ml)",
    "category": "combos",
    "price": 249,
    "description": "Vegetable pizza, cheese, fries and Coke",
    "diet": "veg",
    "image": "",
    "offer": true
  },
  {
    "id": "chicken-sandwich-with-fries-and-mojito",
    "name": "Chicken Sandwich With Fries And Mojito",
    "category": "combos",
    "price": 239,
    "description": "Chicken sandwich, fries and non-alcoholic mojito",
    "diet": "nonveg",
    "image": "",
    "offer": true
  },
  {
    "id": "veg-sandwich-with-fries-and-mint-mojito",
    "name": "Veg Sandwich With Fries And Mint Mojito",
    "category": "combos",
    "price": 239,
    "description": "Vegetable sandwich, fries and non-alcoholic mint mojito",
    "diet": "veg",
    "image": "",
    "offer": true
  },
  {
    "id": "chicken-popcorn-with-fries-and-coke-200-ml",
    "name": "Chicken Popcorn With Fries And Coke (200 Ml)",
    "category": "combos",
    "price": 229,
    "description": "Chicken popcorn, fries and Coke",
    "diet": "nonveg",
    "image": "",
    "offer": true
  },
  {
    "id": "fried-chicken-leg-with-fries-and-coke-200-ml",
    "name": "Fried Chicken Leg With Fries And Coke (200 Ml)",
    "category": "combos",
    "price": 199,
    "description": "Fried chicken leg, fries and Coke",
    "diet": "nonveg",
    "image": "",
    "offer": true
  },
  {
    "id": "chicken-twister-with-fries-and-mojito",
    "name": "Chicken Twister With Fries And Mojito",
    "category": "combos",
    "price": 239,
    "description": "Chicken wrap, fries and non-alcoholic mojito",
    "diet": "nonveg",
    "image": "",
    "offer": true
  },
  {
    "id": "veg-twister-with-fries-and-mojito",
    "name": "Veg Twister With Fries And Mojito",
    "category": "combos",
    "price": 239,
    "description": "Vegetable wrap, fries and non-alcoholic mojito",
    "diet": "veg",
    "image": "",
    "offer": true
  },
  {
    "id": "pizza-party-chicken-combo",
    "name": "Pizza Party Chicken Combo",
    "category": "combos",
    "price": 579,
    "description": "Two regular chicken pizzas, large fries and two lime mint mojitos",
    "diet": "nonveg",
    "image": "",
    "offer": true
  },
  {
    "id": "veg-pizza-party-combo",
    "name": "Veg Pizza Party Combo",
    "category": "combos",
    "price": 579,
    "description": "Two regular veg pizzas, large fries and two mojitos",
    "diet": "veg",
    "image": "",
    "offer": true
  },
  {
    "id": "family-chicken-combo",
    "name": "Family Chicken Combo",
    "category": "combos",
    "price": 646,
    "description": "Two chicken burgers, six fried momos, large fries and two mojitos",
    "diet": "nonveg",
    "image": "",
    "offer": true
  },
  {
    "id": "crispy-chicken-mega-bucket-combo",
    "name": "Crispy Chicken Mega Bucket Combo",
    "category": "combos",
    "price": 340,
    "description": "One leg, one thigh, two lollipops, two wings, two strips and 200 ml Coke",
    "diet": "nonveg",
    "image": "",
    "offer": true
  },
  {
    "id": "fried-chicken-wings",
    "name": "Fried Chicken Wings",
    "category": "starters",
    "price": 174,
    "description": "Six crispy wings",
    "diet": "nonveg",
    "image": ""
  },
  {
    "id": "fried-chicken-thigh",
    "name": "Fried Chicken Thigh",
    "category": "starters",
    "price": 79,
    "description": "One piece",
    "diet": "nonveg",
    "image": ""
  },
  {
    "id": "lollipop",
    "name": "Lollipop",
    "category": "starters",
    "price": 174,
    "description": "Six crunchy pieces",
    "diet": "nonveg",
    "image": ""
  },
  {
    "id": "fried-chicken-strips",
    "name": "Fried Chicken Strips",
    "category": "starters",
    "price": 174,
    "description": "Crispy chicken strips with dipping sauce",
    "diet": "nonveg",
    "image": ""
  },
  {
    "id": "fried-leg-1-pcs",
    "name": "Fried Leg 1 Pcs",
    "category": "starters",
    "price": 89,
    "description": "One marinated crispy chicken leg",
    "diet": "nonveg",
    "image": ""
  },
  {
    "id": "tandoori-chicken-pizza",
    "name": "Tandoori Chicken Pizza",
    "category": "pizza",
    "price": 199,
    "description": "Tandoori chicken, cheese, capsicum and onions",
    "diet": "nonveg",
    "image": ""
  },
  {
    "id": "spicy-chicken-pizza",
    "name": "Spicy Chicken Pizza",
    "category": "pizza",
    "price": 179,
    "description": "Spicy chicken, cheese, capsicum and onions",
    "diet": "nonveg",
    "image": ""
  },
  {
    "id": "fried-chicken-pizza",
    "name": "Fried Chicken Pizza",
    "category": "pizza",
    "price": 179,
    "description": "Crispy fried chicken, cheese and toppings",
    "diet": "nonveg",
    "image": ""
  },
  {
    "id": "chicken-pizza",
    "name": "Chicken Pizza",
    "category": "pizza",
    "price": 179,
    "description": "Chicken, cheese and fresh toppings",
    "diet": "nonveg",
    "image": ""
  },
  {
    "id": "kadai-chicken-pizza",
    "name": "Kadai Chicken Pizza",
    "category": "pizza",
    "price": 199,
    "description": "Kadai chicken, capsicum, onions and cheese",
    "diet": "nonveg",
    "image": ""
  },
  {
    "id": "cheese-chicken-pizza",
    "name": "Cheese Chicken Pizza",
    "category": "pizza",
    "price": 279,
    "description": "Chicken, cheese and fresh toppings",
    "diet": "nonveg",
    "image": ""
  },
  {
    "id": "double-chicken-pizza",
    "name": "Double Chicken Pizza",
    "category": "pizza",
    "price": 279,
    "description": "10-inch pizza with extra chicken and cheese",
    "diet": "nonveg",
    "image": ""
  },
  {
    "id": "chicken-burst-pizza",
    "name": "Chicken Burst Pizza",
    "category": "pizza",
    "price": 279,
    "description": "Chicken, melted cheese and toppings",
    "diet": "nonveg",
    "image": ""
  },
  {
    "id": "double-cheese-chicken-pizza",
    "name": "Double Cheese Chicken Pizza",
    "category": "pizza",
    "price": 289,
    "description": "Double cheese and chicken",
    "diet": "nonveg",
    "image": ""
  },
  {
    "id": "cafe-special-veg-pizza",
    "name": "Cafe Special Veg Pizza",
    "category": "pizza",
    "price": 239,
    "description": "Vegetarian preparation",
    "diet": "veg",
    "image": ""
  },
  {
    "id": "cheese-veg-margherita-pizza",
    "name": "Cheese Veg Margherita Pizza",
    "category": "pizza",
    "price": 179,
    "description": "Full cheese pizza",
    "diet": "veg",
    "image": ""
  },
  {
    "id": "double-cheese-veg-pizza",
    "name": "Double Cheese Veg Pizza",
    "category": "pizza",
    "price": 209,
    "description": "Full double cheese",
    "diet": "veg",
    "image": ""
  },
  {
    "id": "veg-pizza",
    "name": "Veg Pizza",
    "category": "pizza",
    "price": 119,
    "description": "Capsicum, onions, tomatoes and cheese",
    "diet": "veg",
    "image": ""
  },
  {
    "id": "paneer-pizza",
    "name": "Paneer Pizza",
    "category": "pizza",
    "price": 119,
    "description": "Paneer, vegetables and cheese",
    "diet": "veg",
    "image": ""
  },
  {
    "id": "golden-corn-pizza",
    "name": "Golden Corn Pizza",
    "category": "pizza",
    "price": 119,
    "description": "Sweet corn, vegetables and cheese",
    "diet": "veg",
    "image": ""
  },
  {
    "id": "mushroom-pizza",
    "name": "Mushroom Pizza",
    "category": "pizza",
    "price": 129,
    "description": "Mushrooms, cheese and herbs",
    "diet": "veg",
    "image": ""
  },
  {
    "id": "kadai-paneer-pizza",
    "name": "Kadai Paneer Pizza",
    "category": "pizza",
    "price": 129,
    "description": "Paneer, capsicum, onions, cheese and kadai spices",
    "diet": "veg",
    "image": ""
  },
  {
    "id": "mixed-veg-pizza",
    "name": "Mixed Veg Pizza",
    "category": "pizza",
    "price": 129,
    "description": "Capsicum, onions, tomatoes, corn and cheese",
    "diet": "veg",
    "image": ""
  },
  {
    "id": "fried-chicken-burger",
    "name": "Fried Chicken Burger",
    "category": "burgers",
    "price": 99,
    "description": "Fried chicken fillet, lettuce, mayonnaise and sauces",
    "diet": "nonveg",
    "image": ""
  },
  {
    "id": "cheese-chicken-burger",
    "name": "Cheese Chicken Burger",
    "category": "burgers",
    "price": 119,
    "description": "Chicken patty, cheese, vegetables and sauces",
    "diet": "nonveg",
    "image": ""
  },
  {
    "id": "tandoori-chicken-burger",
    "name": "Tandoori Chicken Burger",
    "category": "burgers",
    "price": 119,
    "description": "Tandoori chicken, vegetables and mayonnaise",
    "diet": "nonveg",
    "image": ""
  },
  {
    "id": "chicken-burger",
    "name": "Chicken Burger",
    "category": "burgers",
    "price": 99,
    "description": "Chicken patty, vegetables and sauces",
    "diet": "nonveg",
    "image": ""
  },
  {
    "id": "special-double-decker-chicken-burger",
    "name": "Special Double Decker Chicken Burger",
    "category": "burgers",
    "price": 139,
    "description": "Double chicken patties, vegetables and cheese",
    "diet": "nonveg",
    "image": ""
  },
  {
    "id": "special-double-decker-chicken-cheese-burger",
    "name": "Special Double Decker Chicken Cheese Burger",
    "category": "burgers",
    "price": 169,
    "description": "Double chicken patties and extra cheese",
    "diet": "nonveg",
    "image": ""
  },
  {
    "id": "new-honey-burger",
    "name": "New Honey Burger",
    "category": "burgers",
    "price": 119,
    "description": "Sweet, spicy and tangy Korean-style honey gochujang sauce",
    "diet": "nonveg",
    "image": ""
  },
  {
    "id": "veg-burger",
    "name": "Veg Burger",
    "category": "burgers",
    "price": 99,
    "description": "Vegetable patty, lettuce, tomatoes, onions and sauces",
    "diet": "veg",
    "image": ""
  },
  {
    "id": "special-double-decker-veg-cheese-burger",
    "name": "Special Double Decker Veg Cheese Burger",
    "category": "burgers",
    "price": 144,
    "description": "Double vegetable patties, extra cheese and vegetables",
    "diet": "veg",
    "image": ""
  },
  {
    "id": "paneer-burger",
    "name": "Paneer Burger",
    "category": "burgers",
    "price": 129,
    "description": "Paneer patty, vegetables and mayonnaise",
    "diet": "veg",
    "image": ""
  },
  {
    "id": "cheese-veg-burger",
    "name": "Cheese Veg Burger",
    "category": "burgers",
    "price": 119,
    "description": "Vegetable patty, cheese and sauces",
    "diet": "veg",
    "image": ""
  },
  {
    "id": "special-double-decker-veg-sandwich",
    "name": "Special Double Decker Veg Sandwich",
    "category": "sandwiches",
    "price": 159,
    "description": "Double-layer grilled vegetable sandwich",
    "diet": "veg",
    "image": ""
  },
  {
    "id": "paneer-sandwich",
    "name": "Paneer Sandwich",
    "category": "sandwiches",
    "price": 129,
    "description": "Grilled paneer, vegetables and mayonnaise",
    "diet": "veg",
    "image": ""
  },
  {
    "id": "cheese-veg-sandwich",
    "name": "Cheese Veg Sandwich",
    "category": "sandwiches",
    "price": 119,
    "description": "Grilled vegetables, cheese and mayonnaise",
    "diet": "veg",
    "image": ""
  },
  {
    "id": "veg-sandwich",
    "name": "Veg Sandwich",
    "category": "sandwiches",
    "price": 99,
    "description": "Grilled vegetables and creamy sauces",
    "diet": "veg",
    "image": ""
  },
  {
    "id": "special-double-decker-chicken-cheese-sandwich",
    "name": "Special Double Decker Chicken Cheese Sandwich",
    "category": "sandwiches",
    "price": 169,
    "description": "Double-layer chicken sandwich with extra cheese",
    "diet": "nonveg",
    "image": ""
  },
  {
    "id": "special-double-decker-chicken-sandwich",
    "name": "Special Double Decker Chicken Sandwich",
    "category": "sandwiches",
    "price": 169,
    "description": "Double-layer seasoned chicken and vegetables",
    "diet": "nonveg",
    "image": ""
  },
  {
    "id": "cheese-chicken-sandwich",
    "name": "Cheese Chicken Sandwich",
    "category": "sandwiches",
    "price": 129,
    "description": "Chicken, cheese, vegetables and sauces",
    "diet": "nonveg",
    "image": ""
  },
  {
    "id": "chicken-sandwich",
    "name": "Chicken Sandwich",
    "category": "sandwiches",
    "price": 119,
    "description": "Seasoned chicken, vegetables and mayonnaise",
    "diet": "nonveg",
    "image": ""
  },
  {
    "id": "crunchy-veg-nuggets-6-pieces",
    "name": "Crunchy Veg Nuggets (6 Pieces)",
    "category": "snacks",
    "price": 139,
    "description": "Six crunchy vegetable nuggets with dipping sauce",
    "diet": "veg",
    "image": ""
  },
  {
    "id": "fried-veg-nuggets-6-pieces",
    "name": "Fried Veg Nuggets (6 Pieces)",
    "category": "snacks",
    "price": 129,
    "description": "Six fried vegetable nuggets with dipping sauce",
    "diet": "veg",
    "image": ""
  },
  {
    "id": "cheese-fries",
    "name": "Cheese Fries",
    "category": "snacks",
    "price": 129,
    "description": "Regular fries topped with melted cheese",
    "diet": "veg",
    "image": ""
  },
  {
    "id": "masala-fries",
    "name": "Masala Fries",
    "category": "snacks",
    "price": 119,
    "description": "Fries tossed in Indian masala spices",
    "diet": "veg",
    "image": ""
  },
  {
    "id": "peri-peri-fries",
    "name": "Peri Peri Fries",
    "category": "snacks",
    "price": 119,
    "description": "Fries with peri peri seasoning",
    "diet": "veg",
    "image": ""
  },
  {
    "id": "classic-french-fries",
    "name": "Classic French Fries",
    "category": "snacks",
    "price": 99,
    "description": "Lightly salted golden fries",
    "diet": "veg",
    "image": ""
  },
  {
    "id": "cheese-chicken-loaded-fries",
    "name": "Cheese Chicken Loaded Fries",
    "category": "snacks",
    "price": 219,
    "description": "Fries with chicken, cheese and creamy sauces",
    "diet": "nonveg",
    "image": ""
  },
  {
    "id": "fried-chicken-nuggets-6-pieces",
    "name": "Fried Chicken Nuggets (6 Pieces)",
    "category": "snacks",
    "price": 129,
    "description": "Six crispy chicken nuggets with dipping sauce",
    "diet": "nonveg",
    "image": ""
  },
  {
    "id": "crunchy-chicken-nuggets-6-pieces",
    "name": "Crunchy Chicken Nuggets (6 Pieces)",
    "category": "snacks",
    "price": 129,
    "description": "Six crunchy chicken nuggets with dipping sauce",
    "diet": "nonveg",
    "image": ""
  },
  {
    "id": "chicken-popcorn",
    "name": "Chicken Popcorn",
    "category": "snacks",
    "price": 119,
    "description": "Crispy bite-sized chicken with dipping sauce",
    "diet": "nonveg",
    "image": ""
  },
  {
    "id": "paneer-twister-roll",
    "name": "Paneer Twister Roll",
    "category": "rolls",
    "price": 129,
    "description": "Paneer, vegetables and creamy sauces",
    "diet": "veg",
    "image": ""
  },
  {
    "id": "cheese-veg-twister-roll",
    "name": "Cheese Veg Twister Roll",
    "category": "rolls",
    "price": 129,
    "description": "Vegetables, cheese and mayonnaise",
    "diet": "veg",
    "image": ""
  },
  {
    "id": "veg-twister-roll",
    "name": "Veg Twister Roll",
    "category": "rolls",
    "price": 119,
    "description": "Vegetables, onions, capsicum and sauces",
    "diet": "veg",
    "image": ""
  },
  {
    "id": "special-chicken-cheese-twister-roll",
    "name": "Special Chicken Cheese Twister Roll",
    "category": "rolls",
    "price": 189,
    "description": "Crispy chicken, cheese and vegetables",
    "diet": "nonveg",
    "image": ""
  },
  {
    "id": "special-chicken-twister-roll",
    "name": "Special Chicken Twister Roll",
    "category": "rolls",
    "price": 169,
    "description": "Crispy chicken strips, vegetables and sauces",
    "diet": "nonveg",
    "image": ""
  },
  {
    "id": "cheese-chicken-twister-roll",
    "name": "Cheese Chicken Twister Roll",
    "category": "rolls",
    "price": 159,
    "description": "Chicken, cheese and creamy sauces",
    "diet": "nonveg",
    "image": ""
  },
  {
    "id": "tandoori-chicken-twister-roll",
    "name": "Tandoori Chicken Twister Roll",
    "category": "rolls",
    "price": 139,
    "description": "Tandoori chicken, vegetables and sauces",
    "diet": "nonveg",
    "image": ""
  },
  {
    "id": "spicy-chicken-twister-roll",
    "name": "Spicy Chicken Twister Roll",
    "category": "rolls",
    "price": 139,
    "description": "Spicy chicken, vegetables and sauces",
    "diet": "nonveg",
    "image": ""
  },
  {
    "id": "fried-chicken-twister-roll",
    "name": "Fried Chicken Twister Roll",
    "category": "rolls",
    "price": 129,
    "description": "Fried chicken strips, vegetables and sauces",
    "diet": "nonveg",
    "image": ""
  },
  {
    "id": "chicken-fried-momos-6-pieces",
    "name": "Chicken Fried Momos (6 Pieces)",
    "category": "momos",
    "price": 139,
    "description": "Six fried chicken momos with dipping sauce",
    "diet": "nonveg",
    "image": ""
  },
  {
    "id": "chicken-crunchy-momos-6-pieces",
    "name": "Chicken Crunchy Momos (6 Pieces)",
    "category": "momos",
    "price": 159,
    "description": "Six crunchy seasoned chicken momos",
    "diet": "nonveg",
    "image": ""
  },
  {
    "id": "veg-fried-momos-6-pieces",
    "name": "Veg Fried Momos (6 Pieces)",
    "category": "momos",
    "price": 129,
    "description": "Six fried vegetable momos with spicy dipping sauce",
    "diet": "veg",
    "image": ""
  },
  {
    "id": "golden-corn-momos-6-pieces",
    "name": "Golden Corn Momos (6 Pieces)",
    "category": "momos",
    "price": 139,
    "description": "Six sweet corn momos with dipping sauce",
    "diet": "veg",
    "image": ""
  },
  {
    "id": "paneer-momos-6-pieces",
    "name": "Paneer Momos (6 Pieces)",
    "category": "momos",
    "price": 139,
    "description": "Six paneer momos with spicy dipping sauce",
    "diet": "veg",
    "image": ""
  },
  {
    "id": "green-apple-mojito",
    "name": "Green Apple Mojito",
    "category": "mojitos",
    "price": 82,
    "description": "Green apple syrup, mint, lemon and soda; 300 ml",
    "diet": "veg",
    "image": ""
  },
  {
    "id": "vanilla-milkshake",
    "name": "Vanilla Milkshake",
    "category": "shakes",
    "price": 89,
    "description": "Vanilla flavour and chilled milk",
    "diet": "veg",
    "image": ""
  },
  {
    "id": "mango-milkshake",
    "name": "Mango Milkshake",
    "category": "shakes",
    "price": 89,
    "description": "Mango flavour and chilled milk",
    "diet": "veg",
    "image": ""
  },
  {
    "id": "strawberry-milkshake",
    "name": "Strawberry Milkshake",
    "category": "shakes",
    "price": 89,
    "description": "Strawberry flavour and chilled milk",
    "diet": "veg",
    "image": ""
  },
  {
    "id": "rose-milk",
    "name": "Rose Milk",
    "category": "shakes",
    "price": 89,
    "description": "Rose flavour and chilled milk",
    "diet": "veg",
    "image": ""
  },
  {
    "id": "chilled-badam-milk",
    "name": "Chilled Badam Milk",
    "category": "shakes",
    "price": 89,
    "description": "Almond flavour and chilled milk",
    "diet": "veg",
    "image": ""
  },
  {
    "id": "chocolate-milkshake",
    "name": "Chocolate Milkshake",
    "category": "shakes",
    "price": 109,
    "description": "Chocolate flavour and chilled milk",
    "diet": "veg",
    "image": ""
  },
  {
    "id": "butterscotch-milkshake",
    "name": "Butterscotch Milkshake",
    "category": "shakes",
    "price": 109,
    "description": "Butterscotch and caramel notes",
    "diet": "veg",
    "image": ""
  },
  {
    "id": "plain-pista-milkshake",
    "name": "Plain Pista Milkshake",
    "category": "shakes",
    "price": 109,
    "description": "Pistachio flavour and chilled milk",
    "diet": "veg",
    "image": ""
  },
  {
    "id": "blackcurrant-milkshake",
    "name": "Blackcurrant Milkshake",
    "category": "shakes",
    "price": 119,
    "description": "Blackcurrant flavour and chilled milk",
    "diet": "veg",
    "image": ""
  },
  {
    "id": "oreo-milkshake",
    "name": "Oreo Milkshake",
    "category": "shakes",
    "price": 119,
    "description": "Oreo cookies, milk and chocolate flavour",
    "diet": "veg",
    "image": ""
  },
  {
    "id": "kitkat-milkshake",
    "name": "KitKat Milkshake",
    "category": "shakes",
    "price": 119,
    "description": "KitKat chocolate and chilled milk",
    "diet": "veg",
    "image": ""
  },
  {
    "id": "snickers-milkshake",
    "name": "Snickers Milkshake",
    "category": "shakes",
    "price": 119,
    "description": "Snickers, peanut flavour, caramel and milk",
    "diet": "veg",
    "image": ""
  },
  {
    "id": "cafe-special-milkshake",
    "name": "Cafe Special Milkshake",
    "category": "shakes",
    "price": 159,
    "description": "Signature blend of rich flavours and chilled milk",
    "diet": "veg",
    "image": ""
  }
];
export const gallery:{src:string;alt:string;category:string}[]=[];
