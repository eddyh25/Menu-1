/**
 * Central menu data for the Grand Hôtel Bois de Boulogne digital menu.
 * Edit prices/items here — all menu pages read from this single file.
 *
 * Fields:
 *   title    – dish name (kept as-is across languages)
 *   price    – string like "$10.50"; empty string means "price of the day"
 *   category – filter category key used by the page's filter buttons
 *   veg      – true when the dish is clearly vegetarian (shows a leaf badge)
 */
window.MENU_DATA = {
  food: [
    // Pâtes
    { title: "Spaghetti sauce Tomate fraîche", price: "$10.50", category: "pâtes", veg: true },
    { title: "Spaghetti sauce Bolognaise", price: "$13.50", category: "pâtes" },
    { title: "Fettuccine Alfredo avec poulet", price: "$15.00", category: "pâtes" },
    { title: "Fettuccine Alfredo", price: "$13.00", category: "pâtes", veg: true },
    { title: "Penne Arrabiata", price: "$11.00", category: "pâtes", veg: true },
    { title: "Penne Aubergine", price: "$11.50", category: "pâtes", veg: true },
    { title: "Linguines aux crevettes sauce rosée", price: "$16.00", category: "pâtes" },

    // Pizza
    { title: "Pizza Margheritta", price: "$12.00", category: "pizza", veg: true },
    { title: "Pizza Végétarienne", price: "$13.00", category: "pizza", veg: true },
    { title: "Pizza Libanaise", price: "$14.00", category: "pizza" },
    { title: "Pizza Pepperoni", price: "$15.00", category: "pizza" },
    { title: "Pizza Soujouk", price: "$15.00", category: "pizza" },
    { title: "Pizza Banane au chocolat", price: "$12.00", category: "pizza", veg: true },

    // Hors-d'oeuvres
    { title: "Quiche aux épinards", price: "$11.00", category: "horsdoeuvres", veg: true },
    { title: "Pommes Frites", price: "$4.00", category: "horsdoeuvres", veg: true },
    { title: "Hommos", price: "$5.00", category: "horsdoeuvres", veg: true },
    { title: "Moutabal", price: "$5.00", category: "horsdoeuvres", veg: true },
    { title: "Chicken caesar salade", price: "$13.00", category: "horsdoeuvres" },
    { title: "Salade Saison", price: "$6.00", category: "horsdoeuvres", veg: true },
    { title: "Salade Tuna", price: "$12.00", category: "horsdoeuvres" },
    { title: "Salade Ice burg Roquefort", price: "$14.00", category: "horsdoeuvres", veg: true },
    { title: "Tabbouleh", price: "$6.00", category: "horsdoeuvres", veg: true },
    { title: "Fattouche", price: "$6.00", category: "horsdoeuvres", veg: true },
    { title: "Plat de legumes grillées", price: "$10.00", category: "horsdoeuvres", veg: true },
    { title: "Labneh", price: "$3.50", category: "horsdoeuvres", veg: true },
    { title: "Labneh à l'ail", price: "$4.00", category: "horsdoeuvres", veg: true },
    { title: "Halloum grillé", price: "$6.00", category: "horsdoeuvres", veg: true },
    { title: "Spring Rolls (3 pcs)", price: "$8.00", category: "horsdoeuvres" },
    { title: "Rekakat au fromage (5p)", price: "$6.50", category: "horsdoeuvres", veg: true },
    { title: "Fatayer aux épinards (5p)", price: "$5.50", category: "horsdoeuvres", veg: true },
    { title: "Samboussik (5p)", price: "$5.50", category: "horsdoeuvres" },
    { title: "Kébbé Krassé (5p)", price: "$6.50", category: "horsdoeuvres" },
    { title: "Chicorée", price: "$5.00", category: "horsdoeuvres", veg: true },
    { title: "Haricots verts à l'huile d'olive", price: "$5.00", category: "horsdoeuvres", veg: true },
    { title: "Mousakaa", price: "$5.00", category: "horsdoeuvres", veg: true },
    { title: "Feuilles de vigne à l'huile", price: "$5.00", category: "horsdoeuvres", veg: true },

    // Platters
    { title: "Cheese Burger", price: "$15.00", category: "platters" },
    { title: "Hamburger", price: "$14.00", category: "platters" },
    { title: "Truffle Burger", price: "$19.00", category: "platters" },
    { title: "Chicken Burger", price: "$12.00", category: "platters" },
    { title: "Taouk", price: "$15.00", category: "platters" },
    { title: "Brochettes de boeuf", price: "$17.00", category: "platters" },
    { title: "Halloum Sandwich", price: "$12.00", category: "platters", veg: true },
    { title: "Steak Sandwich", price: "$18.00", category: "platters" },
    { title: "Chicken Sandwich", price: "$15.00", category: "platters" },
    { title: "Chicken Nuggets", price: "$12.00", category: "platters" },
    { title: "Soufflé de Pomme de terre", price: "$12.00", category: "platters", veg: true },
    { title: "Gnocchi au four", price: "$15.00", category: "platters" },
    { title: "Escalope(viande)", price: "$20.00", category: "platters" },
    { title: "Escalope(Poulet)", price: "$16.00", category: "platters" },
    { title: "Kellage aux fromage", price: "$10.00", category: "platters", veg: true },
    { title: "Soupe à l'oignon", price: "$10.00", category: "platters" },
    { title: "Soupe aux lentilles", price: "$10.00", category: "platters", veg: true },
    { title: "Lasagnes", price: "$14.00", category: "platters" },
    { title: "Plat du jour", price: "", category: "platters" },
    { title: "1/2 Poulet Grillé", price: "$18.00", category: "platters" }
  ],

  beverages: [
    // Les Rafraîchissements
    { title: "Ice Tea", price: "$2.00", category: "les_rafraichissements" },
    { title: "Boissons gazeuses", price: "$1.75", category: "les_rafraichissements" },
    { title: "Limonade", price: "$2.75", category: "les_rafraichissements" },
    { title: "Jus", price: "$1.75", category: "les_rafraichissements" },
    { title: "Eau gazeuse", price: "$2.00", category: "les_rafraichissements" },
    { title: "Bière Almaza", price: "$2.50", category: "les_rafraichissements" },
    { title: "Bière sans alcool", price: "$2.50", category: "les_rafraichissements" },
    { title: "Bière Mexicaine", price: "$3.00", category: "les_rafraichissements" },
    { title: "Bouteille eau tonic", price: "$1.50", category: "les_rafraichissements" },

    // Café
    { title: "Nescafé", price: "$2.50", category: "cafe" },
    { title: "Chocolat Chaud", price: "$3.25", category: "cafe" },
    { title: "Espresso", price: "$2.50", category: "cafe" },
    { title: "Cappuccino", price: "$3.00", category: "cafe" },
    { title: "Café Turc", price: "$2.00", category: "cafe" },
    { title: "Café Blanc", price: "$2.00", category: "cafe" },
    { title: "Thé", price: "$1.75", category: "cafe" },
    { title: "Infusion", price: "$2.00", category: "cafe" },
    { title: "Bouteille eau grande", price: "$1.50", category: "cafe" },
    { title: "Bouteille eau petite", price: "$1.00", category: "cafe" },

    // Arak
    { title: "Bouteille spéciale", price: "$24.00", category: "arak" },
    { title: "1/2 Bouteille spéciale", price: "$18.00", category: "arak" },
    { title: "1/4 Bouteille spéciale", price: "$12.00", category: "arak" },
    { title: "Verre d'arak Special", price: "$5.00", category: "arak" },

    // Les Vins Locaux
    { title: "Rouge, Blanc, Rosé (La Bouteille)", price: "$16.00", category: "les_vins_locaux" },
    { title: "Réserve du couvent", price: "$20.00", category: "les_vins_locaux" },
    { title: "1/2 Bouteille", price: "$12.00", category: "les_vins_locaux" },
    { title: "1/4 Bouteille", price: "$8.00", category: "les_vins_locaux" },
    { title: "Verre de Vin", price: "$5.00", category: "les_vins_locaux" },

    // Les Apéritifs
    { title: "Whisky Scotch (Verre)", price: "$5.00", category: "les_aperitifs" },
    { title: "Whisky 1/2 Bouteille", price: "$30.00", category: "les_aperitifs" },
    { title: "Whisky la Bouteille", price: "$48.00", category: "les_aperitifs" },
    { title: "Whisky Scotch (Verre) (Vintage)", price: "$7.00", category: "les_aperitifs" },
    { title: "Whisky 1/2 Bouteille (Vintage)", price: "$50.00", category: "les_aperitifs" },
    { title: "Whisky la Bouteille (Vintage)", price: "$75.00", category: "les_aperitifs" },
    { title: "Verre Gin", price: "$4.50", category: "les_aperitifs" },
    { title: "Verre Vodka", price: "$4.50", category: "les_aperitifs" },
    { title: "Verre Gin Tonic", price: "$6.00", category: "les_aperitifs" },
    { title: "Verre cognac", price: "$10.00", category: "les_aperitifs" },
    { title: "Bouteille eau tonic", price: "$1.50", category: "les_aperitifs" },
    { title: "Nuts", price: "$1.20", category: "les_aperitifs" },
    { title: "Carottes", price: "$1.00", category: "les_aperitifs" }
  ],

  dessert: [
    { title: "Pain perdu (2prs)", price: "$12.00", category: "dessert", veg: true },
    { title: "Brownies", price: "$8.00", category: "dessert", veg: true },
    { title: "Fondant au chocolat", price: "$10.00", category: "dessert", veg: true },
    { title: "Tarte aux citron", price: "$7.00", category: "dessert", veg: true },
    { title: "Cake (Vanille - Chocolat)", price: "$5.00", category: "dessert", veg: true },
    { title: "Cheese cake glace", price: "$10.00", category: "dessert", veg: true },
    { title: "Lazy cake", price: "$6.00", category: "dessert", veg: true },
    { title: "Boule de glace", price: "$1.50", category: "dessert", veg: true }
  ]
};
