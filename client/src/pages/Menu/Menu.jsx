/**
 * Americana Brunch & Cake - Menu page (single React component).
 * WordPress: mount with ReactDOM.createRoot(document.getElementById('menu-root')).render(<Menu />).
 * Ensure images are served from the same origin or set image base URL in familyImages/familyIcons paths.
 */
import { useState, useEffect } from 'react';
import './Menu.css';

const baseUrl = (import.meta.env.BASE_URL || '/').replace(/\/$/, '') || '';
const asset = (path) => (path ? encodeURI(baseUrl + (path.startsWith('/') ? path : '/' + path)) : '');

const categories = [
  { key: 'boissons', label: 'Boissons' },
  { key: 'petit-dejeuner-brunch', label: 'Petit-déjeuner & Brunch' },
  { key: 'dejeuner-diner', label: 'Déjeuner & Dîner' },
  { key: 'menu-ramadan', label: 'Menu Ramadan' },
  { key: 'gouter', label: 'Goûter' },
  { key: 'sucres', label: 'Sucrés' },
];

const familyImages = {
  cafes: '/boissons/cafes-chauds-glaces-famille.png',
  chocolats: '/boissons/CHOCOLATS CHAUDS.png',
  matcha: '/boissons/IMG_1465.png',
  infusions: '/boissons/Infusions.png',
  frappes: '/boissons/frappes-famille.png',
  mocktails: '/boissons/MOCKTAILS.png',
  bobaDrinks: '/boissons/BOBA DRINKS.png',
  milkTea: '/boissons/MILK TEA.png',
  smoothies: '/boissons/SMOOTHIES.png',
  detox: '/boissons/detox-famille.png',
  jus: '/boissons/Jus.png',
  sodas: '/boissons/Soda&eaux.png',
  milkShake: '/boissons/IMG_1473.png',
  orangeShake: '/boissons/ORANGE SHAKE.png',
  bubbleThe: '/boissons/BUBBLE TEA.png',
  petitDejeuner: '/Petit_dejeuner.png',
  brunchs: '/brunch.png',
  salade: '/salade.png',
  entrees: '/Entrees.png',
  specialiteMarocaine: '/specialites.png',
  grillades: '/grillades.png',
  poulet: '/poulet_frit.png',
  poisson: '/poisson.png',
  pizza: '/pizza.png',
  patesRiz: '/spaghetti.png',
  menuEnfant: '/Menu_enfant.png',
  crepesGaufres: '/Crepes_Gaufres .png',
  glaces: '/Glaces.png',
  sucres: '/Crepes_Gaufres .png',
  volaille: '/poulet_frit.png',
  viandes: '/grillades.png',
  burgers: '/pizza.png',
  desserts: '/Glaces.png',
  specialites: '/speciality.png',
  bubbleWaffle: '/Bubble_Cones.png',
  crepes: '/Crepes_Gaufres .png',
  pancakes: '/pancake.png',
  puffPastry: '/cake.png',
  menuRamadan: '/Ramadan.jpeg',
  toShare: '/pizza.png',
  sticks: '/pizza.png',
  brookie: '/cake.png',
  cups: '/Glaces.png',
  cakes: '/cake.png'
};

// Mapping des icônes pour la navigation
const familyIcons = {
  cafes: '/boissons/icons/cafes-chauds-glaces.png',
  chocolats: '/boissons/icons/chocolat-chaud.png',
  matcha: '/boissons/icons/MATCHA.png',
  infusions: '/boissons/icons/INFUSIONS.png',
  frappes: '/boissons/icons/frappes.png',
  mocktails: '/boissons/icons/mocktails.png',
  bobaDrinks: '/boissons/icons/bubble-tea.png',
  milkTea: '/boissons/icons/milk-tea.png',
  smoothies: '/boissons/icons/SMOOTHIES.png',
  detox: '/boissons/icons/detox.png',
  jus: '/boissons/icons/sodas-eaux.png',
  sodas: '/boissons/icons/sodas-eaux.png',
  milkShake: '/boissons/icons/sodas-eaux.png',
  orangeShake: '/boissons/icons/sodas-eaux.png',
  bubbleThe: '/boissons/icons/bubble-tea.png',
  petitDejeuner: '/Petit_dejeuner.png',
  brunchs: '/brunch.png',
  salade: '/salade.png',
  entrees: '/Entrees.png',
  specialiteMarocaine: '/specialites.png',
  grillades: '/grillades.png',
  poulet: '/poulet_frit.png',
  poisson: '/poisson.png',
  pizza: '/pizza.png',
  patesRiz: '/spaghetti.png',
  menuEnfant: '/Menu_enfant.png',
  crepesGaufres: '/Crepes_Gaufres .png',
  glaces: '/Glaces.png',
  sucres: '/Crepes_Gaufres .png',
  volaille: '/poulet_frit.png',
  viandes: '/grillades.png',
  burgers: '/pizza.png',
  desserts: '/Glaces.png',
  specialites: '/speciality.png',
  bubbleWaffle: '/Bubble_Cones.png',
  crepes: '/Crepes_Gaufres .png',
  pancakes: '/pancake.png',
  puffPastry: '/cake.png',
  toShare: '/pizza.png',
  sticks: '/pizza.png',
  brookie: '/cake.png',
  cups: '/Glaces.png',
  cakes: '/cake.png'
};

const boissonsData = {
  cafes: {
    title: 'CAFÉS CHAUDS & GLACÉS',
    items: [
      { name: 'ESPRESSO', price: '25 DHS', description: 'Café pur et intense, parfait pour commencer la journée' },
      { name: 'AMERICANO', price: '30 DHS', description: 'Espresso allongé avec de l\'eau chaude' },
      { name: 'DOUBLE ESPRESSO', price: '35 DHS', description: 'Double dose d\'intensité café' },
      { name: 'NESPRESSO', price: '30 DHS', description: 'Café capsule premium' },
      { name: 'ESPRESSO MACCHIATO', price: '30 DHS', description: 'Espresso avec une touche de mousse de lait' },
      { name: 'CAFÉ CORTADO', price: '30 DHS', description: 'Espresso avec lait chaud à parts égales' },
      { name: 'CAFÉ CRÈME', price: '35 DHS', description: 'Espresso 30%, Lait 70%' },
      { name: 'CAPPUCCINO', price: '35 DHS', description: 'Espresso, lait chaud et mousse de lait' },
      { name: 'CAFÉ LATTÉ', price: '35 DHS', description: 'Espresso avec beaucoup de lait chaud' },
      { name: 'LATTE CARAMEL', price: '40 DHS', description: 'Latté avec sirop de caramel' },
      { name: 'MOCCA LATTE', price: '40 DHS', description: 'Latté avec chocolat et café' },
      { name: 'CAFÉ ROYAL', price: '40 DHS', description: 'Avec crème fraîche' },
      { name: 'ICE CAPPUCCINO', price: '45 DHS', description: 'Cappuccino glacé (caramel, chocolat, vanille)' },
      { name: 'ICE COFFEE LATTE', price: '45 DHS', description: 'Latté glacé rafraîchissant' },
      { name: 'ICE SPANISH LATTE', price: '45 DHS', description: 'Latté glacé à l\'espagnole' },
      { name: 'FRAPPUCCINO', price: '45 DHS', description: 'Boisson glacée (chocolat, vanille, caramel, fraise)' },
      { name: 'BETTERAVE LATTE', price: '55 DHS', description: 'Lait onctueux et douceur de betterave pour une boisson colorée, saine et réconfortante' },
    ]
  },
  chocolats: {
    title: 'CHOCOLATS CHAUDS',
    items: [
      { name: 'CHOCOLAT AU LAIT', price: '35 DHS', description: 'Chocolat au lait' },
      { name: 'CHOCOLAT À L\'ANCIENNE', price: '50 DHS', description: 'Recette traditionnelle' },
      { name: 'CHOCOLAT BLANC', price: '50 DHS', description: 'Chocolat blanc crémeux' },
      { name: 'CHOCOLAT NUTELLA', price: '55 DHS', description: 'Chocolat avec Nutella' },
      { name: 'CHOCOLAT KITKAT', price: '55 DHS', description: 'Chocolat avec KitKat' },
      { name: 'CHOCOLAT KINDER', price: '55 DHS', description: 'Chocolat avec Kinder', isNew: true },
      { name: 'CHOCOLAT LOTUS', price: '55 DHS', description: 'Chocolat avec spéculoos Lotus' },
      { name: 'CHOCOLAT OREO', price: '55 DHS', description: 'Chocolat avec biscuits Oreo' },
      { name: 'CHOCOLAT MARSHMALLOW', price: '60 DHS', description: 'Avec guimauves fondantes' },
      { name: 'RUBY PINKY CHOCOLATE', price: '70 DHS', description: 'Chocolat rubis unique' },
    ]
  },
  matcha: {
    title: 'MATCHA - BIO',
    items: [
      { name: 'VIRGIN MATCHA', price: '95 DHS', description: 'Matcha pur traditionnel' },
      { name: 'HOT or ICED MATCHA LATTE', price: '95 DHS', description: 'Thé vert matcha avec lait ou boisson végétale' },
      { name: 'STRAWBERRY MATCHA LATTE', price: '95 DHS', description: 'Une base de purée de fraise, du lait (ou boisson végétale) et de poudre de matcha vert fouettée' },
      { name: 'MATCHA VANILLA LATTE', price: '95 DHS', description: 'Matcha avec vanille' },
      { name: 'MATCHA COCO LATTE', price: '95 DHS', description: 'Matcha avec noix de coco' },
      { name: 'DIRTY MATCHA', price: '95 DHS', description: 'Matcha + Espresso' },
      { name: 'MANGO MATCHA LATTE', price: '95 DHS', description: 'Ice matcha combine la douceur fruitée de la mangue' },
      { name: 'OREO MATCHA LATTE', price: '95 DHS', description: 'Combine les saveurs terreuses et végétales du matcha avec le goût sucré et chocolaté des biscuits OREO' },
      { name: 'YUZU MATCHA LATTE', price: '95 DHS', description: 'mélangeant les saveurs légèrement amères du thé matcha avec les notes vives, florales et acidulées de l\'agrume japonais, le yuzu' },
    ]
  },
  infusions: {
    title: 'INFUSIONS',
    items: [
      { name: 'THÉ MAROCAIN', price: '30 DHS', description: 'Thé à la menthe traditionnel' },
      { name: 'TISANE', price: '35 DHS', description: 'Infusion aux herbes' },
      { name: 'INFUSION HIBISCUS', price: '35 DHS', description: 'Hibiscus rafraîchissant' },
    ]
  },
  frappes: {
    title: 'FRAPPÉS',
    items: [
      { name: 'FRAPPÉ CAFÉ', price: '45 DHS', description: 'Café glacé mixé' },
      { name: 'FRAPPÉ CARAMEL', price: '47 DHS', description: 'Frappé au caramel' },
      { name: 'FRAPPÉ OREO', price: '50 DHS', description: 'Frappé aux biscuits Oreo' },
      { name: 'FRAPPÉ NUTELLA', price: '50 DHS', description: 'Frappé au Nutella' },
      { name: 'FRAPPÉ VANILLE', price: '50 DHS', description: 'Frappé à la vanille' },
      { name: 'FRAPPÉ KINDER', price: '55 DHS', description: 'Frappé Kinder', isNew: true },
      { name: 'FRAPPÉ LOTUS', price: '55 DHS', description: 'Frappé aux spéculoos' },
      { name: 'FRAPPÉ HIBISCUS FRAISE', price: '50 DHS', description: 'Frappé hibiscus-fraise' },
    ]
  },
  mocktails: {
    title: 'MOCKTAILS',
    items: [
      { name: 'AMERICANA SIGNATURE', price: '50 DHS', description: 'Création signature du restaurant' },
      { name: 'MOJITO CLASSIQUE', price: '40 DHS', description: 'Mojito sans alcool' },
      { name: 'MOJITO FRAISE', price: '45 DHS', description: 'Mojito à la fraise' },
      { name: 'MOJITO PASSION', price: '45 DHS', description: 'Mojito à la passion' },
      { name: 'VIRGIN COLADA', price: '48 DHS', description: 'Pina colada sans alcool' },
      { name: 'LITCHI BLOSSOM', price: '48 DHS', description: 'Cocktail litchi floral' },
      { name: 'SUNSHINE BREEZE', price: '50 DHS', description: 'Mangue et fruits rouges' },
      { name: 'HIBISCUS SUNSET', price: '50 DHS', description: 'Cocktail hibiscus' },
    ]
  },
  bobaDrinks: {
    title: 'BOBA DRINKS',
    items: [
      { name: 'LITCHI ROSE', price: '48 DHS', description: 'Litchi et rose' },
      { name: 'MANGUE PASSION', price: '48 DHS', description: 'Mangue et passion' },
      { name: 'FRAISE KIWI', price: '48 DHS', description: 'Fraise et kiwi' },
      { name: 'COCO ANANAS', price: '50 DHS', description: 'Noix de coco et ananas' },
      { name: 'PASTÈQUE MENTHE', price: '50 DHS', description: 'Pastèque et menthe' },
      { name: 'HIBISCUS FRUITS ROUGES', price: '50 DHS', description: 'Hibiscus et fruits rouges' },
    ]
  },
  milkTea: {
    title: 'MILK TEA',
    items: [
      { name: 'CLASSIQUE', price: '45 DHS', description: 'Milk tea traditionnel' },
      { name: 'THÉ VERT JASMIN', price: '47 DHS', description: 'Thé vert jasmin' },
      { name: 'VANILLE', price: '47 DHS', description: 'Milk tea vanille' },
      { name: 'CARAMEL', price: '47 DHS', description: 'Milk tea caramel' },
      { name: 'NOISETTE', price: '48 DHS', description: 'Milk tea noisette' },
      { name: 'LAVANDE', price: '50 DHS', description: 'Milk tea lavande' },
      { name: 'HIBISCUS', price: '50 DHS', description: 'Milk tea hibiscus' },
    ]
  },
  smoothies: {
    title: 'SMOOTHIES',
    items: [
      { name: 'FRAISE BANANE', price: '48 DHS', description: 'Fraise et banane' },
      { name: 'MANGUE ANANAS', price: '48 DHS', description: 'Mangue et ananas' },
      { name: 'FRUITS ROUGES', price: '50 DHS', description: 'Mélange de fruits rouges' },
      { name: 'GREEN BOOST', price: '52 DHS', description: 'Kiwi, pomme et menthe' },
      { name: 'PROTÉINÉ', price: '55 DHS', description: 'Banane, beurre de cacahuète, lait d\'amande' },
      { name: 'HIBISCUS FRAMBOISE', price: '52 DHS', description: 'Hibiscus et framboise' },
    ]
  },
  detox: {
    title: 'DÉTOX',
    items: [
      { name: 'GREEN', price: '45 DHS', description: 'Concombre, citron, gingembre, menthe' },
      { name: 'ENERGY', price: '45 DHS', description: 'Carotte, pomme, gingembre' },
      { name: 'IMMUNITÉ', price: '45 DHS', description: 'Orange, curcuma, citron' },
      { name: 'FRAÎCHEUR', price: '45 DHS', description: 'Pastèque, menthe, citron vert' },
      { name: 'HIBISCUS & MENTHE', price: '45 DHS', description: 'Hibiscus et menthe' },
    ]
  },
  jus: {
    title: 'JUS',
    items: [
      { name: 'Jus d\'orange', price: '30 DHS', description: 'Jus d\'orange frais pressé' },
      { name: 'Jus de carotte', price: '35 DHS', description: 'Jus de carotte naturel' },
      { name: 'Jus de citron', price: '35 DHS', description: 'Jus de citron frais' },
      { name: 'Jus de concombre', price: '35 DHS', description: 'Jus de concombre rafraîchissant' },
      { name: 'Jus de banane', price: '40 DHS', description: 'Jus de banane crémeux' },
      { name: 'Jus de pomme', price: '45 DHS', description: 'Jus de pomme naturel' },
      { name: 'Jus de fraise', price: '40 DHS', description: 'Jus de fraise sucré' },
      { name: 'Jus de passion', price: '40 DHS', description: 'Jus de fruit de la passion' },
      { name: 'Avocat fruits secs', price: '60 DHS', description: 'Smoothie avocat aux fruits secs' },
      { name: 'Jus de kiwi', price: '45 DHS', description: 'Jus de kiwi vitaminé' },
      { name: 'Citronnade gingembre', price: '45 DHS', description: 'Citronnade au gingembre' },
      { name: 'Jus d\'avocat', price: '45 DHS', description: 'Jus d\'avocat crémeux' },
      { name: 'Jus d\'ananas', price: '45 DHS', description: 'Jus d\'ananas tropical' },
      { name: 'Jus de mangue', price: '45 DHS', description: 'Jus de mangue exotique' },
    ]
  },
  milkShake: {
    title: 'MILK SHAKE',
    items: [
      { name: 'MILK SHAKE OREO', price: '65 DHS', description: 'Milk shake aux biscuits Oreo' },
      { name: 'MILK SHAKE CHOCOLAT', price: '65 DHS', description: 'Milk shake au chocolat' },
      { name: 'MILK SHAKE CARAMEL', price: '65 DHS', description: 'Milk shake au caramel' },
      { name: 'MILK SHAKE KINDER', price: '65 DHS', description: 'Milk shake Kinder' },
      { name: 'MILK SHAKE SNICKERS', price: '65 DHS', description: 'Milk shake Snickers' },
      { name: 'MILK SHAKE RAFFAELLO', price: '65 DHS', description: 'Milk shake Raffaello' },
      { name: 'MILK SHAKE FERRERO', price: '65 DHS', description: 'Milk shake Ferrero' },
      { name: 'MILK SHAKE MANGUE', price: '65 DHS', description: 'Milk shake à la mangue' },
      { name: 'MILK SHAKE FRAISE', price: '65 DHS', description: 'Milk shake à la fraise' },
      { name: 'MILK SHAKE FRAMBOISE', price: '65 DHS', description: 'Milk shake à la framboise' },
      { name: 'MILK SHAKE BLUE BERRY', price: '65 DHS', description: 'Milk shake aux myrtilles' },
    ]
  },
  orangeShake: {
    title: 'ORANGE SHAKE',
    items: [
      { name: 'ORANGE SHAKE FRAISE', price: '70 DHS', description: 'Orange shake à la fraise' },
      { name: 'ORANGE SHAKE FRAMBOISE', price: '70 DHS', description: 'Orange shake à la framboise' },
      { name: 'ORANGE SHAKE MANGUE', price: '70 DHS', description: 'Orange shake à la mangue' },
      { name: 'ORANGE SHAKE BLUE BERRY', price: '70 DHS', description: 'Orange shake aux myrtilles' },
    ]
  },
  bubbleThe: {
    title: 'BUBBLE THE',
    items: [
      { name: 'THÉ NOIR CLASSIQUE', price: '45 DHS', description: 'Thé noir classique' },
      { name: 'BLACK THE MATCHA', price: '95 DHS', description: 'Thé noir matcha' },
      { name: 'VANILLE CARAMEL', price: '47 DHS', description: 'Vanille caramel' },
      { name: 'FRAISE LITCHI', price: '47 DHS', description: 'Fraise litchi' },
      { name: 'CHOCOLAT', price: '47 DHS', description: 'Bubble tea chocolat' },
      { name: 'HIBISCUS LITCHI', price: '47 DHS', description: 'Hibiscus litchi' },
      { name: 'FRUIT PASSION', price: '47 DHS', description: 'Fruit de la passion' },
      { name: 'MANGUE', price: '47 DHS', description: 'Bubble tea mangue' },
      { name: 'FRAISE', price: '47 DHS', description: 'Bubble tea fraise' },
      { name: 'PEACHE', price: '47 DHS', description: 'Bubble tea pêche' },
      { name: 'BLUEBERRY', price: '47 DHS', description: 'Bubble tea myrtille' },
      { name: 'LITCHI', price: '47 DHS', description: 'Bubble tea litchi' },
    ]
  },
  sodas: {
    title: 'SODAS & EAUX',
    items: [
      { name: 'COCA-COLA / ZERO / SPRITE / SCHWEPPES CITRON / TONIC', price: '25 DHS', description: 'Boissons gazeuses classiques' },
      { name: 'RED BULL', price: '45 DHS', description: 'Boisson énergisante' },
      { name: 'SIDI ALI 75 CL', price: '25 DHS', description: 'Eau minérale 75cl' },
      { name: 'SIDI ALI 50 CL', price: '20 DHS', description: 'Eau minérale 50cl' },
      { name: 'OULMÉS 25 CL', price: '20 DHS', description: 'Eau minérale 25cl' },
      { name: 'OULMÉS 1 L', price: '30 DHS', description: 'Eau minérale 1L' },
      { name: 'SAN PELLEGRINO 33 CL', price: '35 DHS', description: 'Eau pétillante italienne' },
      { name: 'EAU PÉTILLANTE HIBISCUS', price: '35 DHS', description: 'Eau pétillante aromatisée' },
    ]
  }
};
const dejeunerDinerData = {
  salade: {
    title: 'SALADES FRAÎCHES & GOURMANDES',
    items: [
      { 
        name: 'César au Poulet Croustillant', 
        price: '85 MAD', 
        components: 'Poulet croustillant, parmesan, croûtons, sauce maison',
        description: 'Traditional Caesar salad with crispy chicken, Parmesan, croutons, and homemade dressing.',
        image: '/Plats/Cesar_poulet.PNG'
      },
      { 
        name: 'César aux Gambas Grillées', 
        price: '95 MAD', 
        components: 'Gambas grillées marinées, citron, parmesan',
        description: 'Caesar salad with marinated grilled prawns, lemon, and parmesan.',
        image: '/Plats/Cesar_gambas.PNG'
      },
      { 
        name: 'Burrata & Fruits de Saison', 
        price: '90 MAD', 
        components: 'Burrata, roquette, fruits frais, fruits secs, vinaigrette',
        description: 'Creamy burrata served with arugula, fresh fruits, and dried fruits with vinaigrette dressing.',
        image: '/Plats/Burrata_fruits.PNG'
      },
      { 
        name: 'Salade quinoa', 
        price: '85 MAD', 
        components: 'Quinoa, mangue, avocat, tomates, vinaigrette miel moutarde, fruits secs',
        description: 'Quinoa salad with mango, avocado, tomatoes, and honey mustard dressing with dried fruits.',
        image: '/Plats/Salade_quinoa.PNG'
      },
      { 
        name: 'Salade Bistrot', 
        price: '85 MAD', 
        components: 'Mesclun, thon, tomate, avocat, roquette, parmesan',
        description: 'Bistro salad with mixed greens, tuna, tomato, avocado, arugula, and Parmesan.',
        image: '/Plats/Salade_bistrot.PNG'
      },
      { 
        name: 'Salade Marocaine', 
        price: '75 MAD', 
        components: 'Tomates, poivrons, oignons rouges, olives',
        description: 'Traditional Moroccan salad with tomatoes, bell peppers, red onions, and olives.',
        image: '/Plats/Salade_marocaine.PNG'
      }
    ]
  },
    entrees: {
    title: 'ENTRÉES / APÉRITIFS',
    items: [
      { 
        name: 'Assortiment de Salades Marocaines', 
        price: '1PAX: 95 MAD / 2PAX: 160 MAD', 
        components: 'Zaalouk, taktouka, carottes au cumin, poivrons grillés, lentilles mijotées, haricots blancs',
        description: 'Assortment of traditional Moroccan salads with zaalouk, taktouka, cumin-spiced carrots, grilled peppers, stewed lentils with dried meat, and white beans flavored with cumin and preserved lemon.',
        image: '/Plats/Assortiment_Salades_Marocaines.PNG'
      },
      { 
        name: 'Assortiment Oriental', 
        price: '1PAX: 80 MAD / 2PAX: 150 MAD', 
        components: 'Houmous, labneh, muhammara, kébbé, baba ghanouch, feuilles de vigne, houmous betterave',
        description: 'Oriental assortment with hummus, labneh, muhammara, kibbeh, baba ganoush, vine leaves stuffed with rice, and beet hummus.',
        image: '/Plats/Assortiment_Oriental.PNG'
      },
      { 
        name: 'Assortiment de Briouates Maison', 
        price: '1PAX: 105 MAD / 2PAX: 190 MAD', 
        components: 'Viande hachée, fromage, légumes, épinards-saumon, poulet-ananas',
        description: 'Assortment of homemade briouates stuffed with minced meat, cheese, vegetables, spinach-salmon, and chicken-pineapple.',
        image: '/Plats/Assortiment_briouates.PNG'
      },
      { 
        name: 'Assortiment des Rouleaux de Printemps Tex-Mex', 
        price: '95 MAD', 
        components: 'Rouleaux croustillants, légumes Tex-Mex, avocat, poulet, bœuf haché, crevettes',
        description: 'Crispy, golden-brown egg rolls stuffed with a savory mix of Tex-Mex vegetables, avocado, chicken, ground beef, and shrimp, served with a tangy dipping sauce.',
        image: '/New/Rouleaux croustillants.webp'
      },
      { 
        name: 'Ailes de Poulet Buffalo', 
        price: '85 MAD', 
        components: 'Ailes épicées, sauce buffalo, ranch ou fromage bleu',
        description: 'Spicy, crispy wings coated in tangy buffalo sauce, served with a side of creamy ranch or blue cheese dipping sauce.',
        image: '/New/buffalowings.webp'
      },
      { 
        name: 'Aiguillettes de Poulet', 
        price: '90 MAD', 
        components: 'Filets panés, moutarde au miel, sauce barbecue',
        description: 'Juicy chicken tenders, lightly breaded and fried until golden. Served with honey mustard and BBQ sauce.',
        image: '/New/Aiguillettes_de_Poulet.webp'
      },
      { 
        name: 'Pulpo a la Gallega', 
        price: '85 MAD', 
        components: 'Poulpe, pommes de terre, paprika fumé',
        description: 'Tender Galician-style octopus with potatoes and smoked paprika.',
        image: '/Plats/Pulpo_la_gallega.png'
      },
      { 
        name: 'Gambas al Ajillo', 
        price: '70 MAD', 
        components: 'Crevettes, ail, huile d’olive, tomate cerise, basilic, crème fraîche',
        description: 'Garlic prawns with shrimp, garlic, olive oil, cherry tomatoes, basil, and fresh cream.',
        image: '/Plats/Gambas_jilio.png'
      },
      { 
        name: 'Gambas Pil Pil', 
        price: '70 MAD', 
        components: 'Crevettes, ail, huile d’olive, piment',
        description: 'Gambas pil pil with shrimp sautéed in olive oil, garlic, and chili.',
        image: '/Plats/Gambas_pil_pil.png'
      },
      { 
        name: 'Harira Maison', 
        price: '65 MAD', 
        components: 'Soupe traditionnelle, dattes, chebakia, œuf',
        description: 'Harira maison, traditional Moroccan soup served with dates, chebakia, and egg.',
        image: '/Plats/Harira.png'
      },
      { 
        name: 'Bâtonnets de Mozzarella', 
        price: '65 MAD', 
        components: 'Mozzarella panée, sauce marinara',
        description: 'Golden, crispy mozzarella sticks served with a side of marinara sauce for dipping.',
        image: '/New/Batonnets_de_Mozzarella.webp'
      },
      { 
        name: 'Guacamole & Chips', 
        price: '65 MAD', 
        components: 'Guacamole maison, chips tortilla',
        description: 'Fresh guacamole made with ripe avocados, tomatoes, onions, cilantro, and lime, served with crispy tortilla chips.',
        image: '/New/Guacamole_Chips.webp'
      },
      { 
        name: 'Dip Chaud aux Épinards et Fromages', 
        price: '75 MAD', 
        components: 'Épinards, artichauts, échalotes, ail, fromages fondants, chips tortilla',
        description: 'Warm spinach and cheese dip made with spinach, artichoke hearts, shallots, garlic, and a blend of melted cheeses. Served piping hot with tortilla chips and salsa.',
        image: '/New/Dip_Chaud_Fromages.webp'
      }
    ]
  },
  poulet: {
    title: 'VOLAILLE',
    items: [
      { 
        name: 'Émincés de Poulet aux Champignons', 
        price: '110 MAD', 
        components: 'Poulet tendre, champignons sautés',
        description: 'Sliced tender chicken with sautéed mushrooms.',
        image: '/New/eminces_de_Poulet.webp'
      },
      { 
        name: 'Poulet à la Florentine (épinards & mozzarella)', 
        price: '140 MAD', 
        components: 'Poulet pané, épinards, mozzarella',
        description: 'Breaded chicken with spinach and melted mozzarella.',
        image: '/New/Pouleta_la_Florentine.webp'
      },
      { 
        name: 'Suprême de Poulet à la crème du Truffe', 
        price: '140 MAD', 
        components: 'Suprême de poulet, crème de truffe',
        description: 'Supreme of chicken topped with a delicate truffle cream.',
        image: '/New/Pouleta_la_Florentine.webp'
      },
      { 
        name: 'Poulet Parmigiana gratiné', 
        price: '140 MAD', 
        components: 'Poulet pané, sauce tomate, mozzarella, parmesan',
        description: 'Breaded chicken gratin with Parmesan.',
        image: '/Plats/Poulet_pamigiana_gratine.png'
      },
      { 
        name: 'Escalope Milanaise', 
        price: '125 MAD', 
        components: 'Escalope de poulet, chapelure, parmesan',
        description: 'Milanese-style breaded chicken cutlet.',
        image: '/Plats/Escalope_milanaise.png'
      }
    ]
  },
  viandes: {
    title: 'VIANDES',
    items: [
      { 
        name: 'Filet de Bœuf grillé, sauce au choix', 
        price: '240 MAD', 
        components: 'Filet de bœuf grillé, sauce au choix (gorgonzola, poivre vert, champignon ou morilles)',
        description: 'Grilled beef fillet with a choice of sauce: gorgonzola, green pepper, mushroom, or morel.',
        image: '/Plats/Fillet_de_boeur_grille.png'
      },
      { 
        name: 'Entrecôte de Bœuf, sauce au choix', 
        price: '165 MAD', 
        components: 'Entrecôte de bœuf grillée, sauce au choix',
        description: 'Grilled rib-eye steak with a choice of sauce.',
        image: '/Plats/Entrecote_de_boeuf.png'
      },
      { 
        name: 'Émincé de Filet de Bœuf', 
        price: '150 MAD', 
        components: 'Filet de bœuf, champignons',
        description: 'Sliced beef tenderloin with morel mushrooms.',
        image: '/Plats/Emincer_de_boeuf.png'
      }
    ]
  },

  poissons: {
    title: 'POISSONS',
    items: [
      { 
        name: 'Pavé de Saumon au four, crème de bisque', 
        price: '190 MAD', 
        components: 'Pavé de saumon, crème de bisque',
        description: 'Oven-baked salmon fillet with bisque cream.',
        image: '/New/Pave_saumon_grille.webp'
      },
      { 
        name: "Saumon à l'orange & zestes", 
        price: '190 MAD', 
        components: 'Saumon, orange, zestes',
        description: 'Orange salmon with zest.',
        image: '/Plats/Pave_saumon_aux_citron.png'
      },
      { 
        name: 'Saumon sauce épinards & citron', 
        price: '190 MAD', 
        components: 'Saumon, sauce épinards, citron',
        description: 'Salmon with spinach and lemon sauce.',
        image: '/Plats/Saumon_sauce_epinard_zestes.png'
      },
      { 
        name: 'Filet de Loup aux citron, orange, yuzu & pesto de roquette', 
        price: '160 MAD', 
        components: 'Filet de loup, agrumes, pesto de roquette',
        description: 'Wolf fish fillet with citrus and arugula pesto.',
        image: '/Plats/Filet_de_loup_citron.png'
      },
      { 
        name: 'Loup bar entier farci aux épinards, champignons et fruits de mer', 
        price: '250 MAD', 
        components: 'Loup bar entier, épinards, champignons, fruits de mer',
        description: 'Whole sea bass stuffed with spinach, mushrooms, and seafood.',
        image: '/Plats/Loup_bar_entier.png'
      },
      { 
        name: 'Loup bar en cuisson "al cartoccio"', 
        price: '250 MAD', 
        components: 'Loup bar, papillote, herbes',
        description: 'Sea bass baked in parchment.',
        image: '/Plats/Loup_Bar_en_cuisson_cartoccio.png'
      }
    ]
  },
    grillades: {
    title: 'GRILLADES',
    items: [
      { 
        name: 'Brochettes de Poulet à la Marocaine', 
        price: 'Plat 105 MAD', 
        components: 'Poulet mariné, épices marocaines',
        description: 'Chicken skewers marinated with Moroccan spices.',
        image: '/Plats/Brochet_de_poulet.png'
      },
      { 
        name: 'Brochettes de Viande', 
        price: 'Plat 150 MAD', 
        components: 'Viande de bœuf marinée, épices',
        description: 'Beef skewers marinated in spices.',
        image: '/New/Brochettes_de_viande.webp'
      },
      { 
        name: 'Brochettes de Saucisse de Viande', 
        price: 'Plat 120 MAD', 
        components: 'Saucisse de viande aux épices',
        description: 'Spiced meat sausage skewers.',
        image: '/Plats/Brochettes_de_Saucisses.png'
      },
      { 
        name: 'Mix Grill Viandes', 
        price: '180 MAD', 
        components: 'Poulet, kefta, bœuf, merguez',
        description: 'Mixed grill with chicken, kefta, beef, and merguez.',
        image: '/New/Brochette_mixte.webp'
      }
    ]
  },
  le_marocain: {
  title: 'LE MAROCAIN',
  items: [
    { 
      name: 'Tajine Poulet Citron & Olives', 
      price: '130 MAD', 
      components: 'Poulet, citron confit, olives, épices marocaines',
      description: 'Traditional chicken tagine with lemon and olives simmered with Moroccan spices.',
      image: '/New/Tajine_poulet_citron.webp'
    },
    { 
      name: 'Tajine Kefta aux Œufs', 
      price: '110 MAD', 
      components: 'Kefta, œufs, sauce tomate épicée',
      description: 'Kefta tagine with eggs in a spicy tomato sauce.',
      image: '/Plats/Tajine_viend_hacher_oeufs.png'
    },
    { 
      name: 'Tajine Mrouzia', 
      price: '150 MAD', 
      components: 'Épaule de bœuf, miel, raisins secs, amandes, épices marocaines',
      description: 'Tender beef shoulder, slowly simmered with Moroccan spices, honey, raisins, and toasted almonds.',
      image: '/New/mrouzia.webp'
    },
    { 
      name: 'Tajine MESLALlA', 
      price: '150 MAD', 
      components: 'Viande, olives meslalla, épices traditionnelles',
      description: 'Traditional Moroccan meat and olive tagine.',
      image: '/New/Tajine_meslalla.webp'
    },
    { 
      name: 'Tajine Végétarienne', 
      price: '120 MAD', 
      components: 'Légumes de saison, épices marocaines',
      description: 'Vegetarian tagine with seasonal vegetables and Moroccan spices.',
      image: '/Plats/Tagine_vegetarienne.png'
    },
    { 
      name: 'Couscous aux Sept Légumes', 
      price: 'Poulet 110 MAD / Bœuf 130 MAD', 
      components: 'Semoule, sept légumes, poulet ou bœuf',
      description: 'Couscous with seven vegetables with a choice of chicken or beef.',
      image: '/New/Couscous_Royale.webp'
    },
    { 
      name: 'Tangia Marrakchia', 
      price: '140 MAD', 
      components: 'Viande mijotée, cumin, citron confit',
      description: 'Traditional Marrakchi tangia with slow-cooked meat, cumin, and preserved lemon.',
      image: '/Plats/Tanjia_Marrakechia.png'
    },
    { 
      name: 'Rfissa Traditionnelle', 
      price: '150 MAD', 
      components: 'Poulet, lentilles, msemen',
      description: 'Traditional rfissa with chicken, lentils, and msemen.',
      image: '/Plats/Tride_Poulet.png'
    },
    { 
      name: 'Saffa aux Fruits Secs', 
      price: '95 MAD / Avec Poulet 130 MAD', 
      components: 'Cheveux d’ange, fruits secs, poulet optionnel',
      description: 'Saffa with dried fruits, with or without chicken according to your choice.',
      image: '/Plats/Safa.png'
    },
    { 
      name: 'Pastilla Poulet, Amandes & Ananas', 
      price: '140 MAD', 
      components: 'Pâte filo, poulet, amandes, ananas',
      description: 'Chicken pastilla with almonds and pineapple wrapped in filo pastry.',
      image: '/Plats/Pastilla_amende_ananas.png'
    },
    { 
      name: 'Pastilla Fruits de Mer *Sur commande*', 
      price: '150 MAD', 
      components: 'Pâte filo, fruits de mer frais, épices marocaines',
      description: 'Seafood pastilla with fresh seafood and Moroccan spices.',
      image: '/New/Pastilla_aux_Fruits_de_Mer.webp'
    },
    { 
      name: 'Pastilla Végétarienne', 
      price: '110 MAD', 
      components: 'Pâte filo, légumes, épices marocaines',
      description: 'Vegetarian pastilla with vegetables and Moroccan spices.',
      image: '/New/Pastilla_Vegetarienne.webp'
    },
    { 
      name: 'Pastilla Quatre Saison', 
      price: '180 MAD', 
      components: 'Légumes croquants, viande hachée, poulet ananas, poisson mariné',
      description: 'Golden puff pastry filled with four homemade creations: crunchy vegetables, fragrant minced meat, shredded chicken with pineapple, and herb-marinated fish.',
      image: '/New/pastilla4saison.webp'
      }
    ]
  },
texmex: {
  title: 'TEXMEX',
  items: [
    {
      name: 'Tacos',
      price: 'Poulet 120 MAD │ Bœuf 130 MAD │ Crevettes 150 MAD',
      components: 'Tortillas, poulet ou bœuf ou crevettes, laitue, tomates, ananas, cheddar, crème sure, sauce aji verde',
      description: 'Crunchy or soft tortillas filled with your choice of chicken, beef, or shrimp, crisp lettuce, fresh tomatoes, pineapple, shredded cheddar cheese, and a dollop of sour cream. Served with a side of spicy aji verde sauce.',
      image: '/New/tacos.webp'
    },
    {
      name: 'Quesadillas',
      price: 'Poulet 120 MAD │ Bœuf 130 MAD │ Crevettes 150 MAD',
      components: 'Tortilla grillée, poulet ou bœuf ou crevettes, fromage fondu, oignons sautés, guacamole, crème sure, salsa',
      description: 'Grilled flour tortilla loaded with your choice of chicken, beef, or shrimp, melted cheese, and sautéed onions. Served with guacamole, sour cream, and salsa on the side.',
      image: '/New/quesadillas.webp'
    },
    {
      name: 'Birria tacos',
      price: '180 MAD',
      components: 'Bœuf mijoté, mélange de piments et épices, tortillas de maïs, consommé',
      description: 'Slow-cooked, tender beef marinated in a blend of chilies and aromatic spices, served in corn tortillas dipped and fried in birria consommé. Accompanied by a side of rich consommé for dipping.',
      image: '/New/biria.webp'
    },
    {
      name: 'Burrito',
      price: 'Poulet 110 MAD │ Bœuf 130 MAD │ Crevettes 150 MAD',
      components: 'Grande tortilla, poulet ou bœuf ou crevettes, riz espagnol, haricots noirs, queso, salsa roja, fromage fondu, crème sure',
      description: 'A giant flour tortilla stuffed with your choice of grilled chicken, beef, or shrimp, Spanish rice, black beans, and queso. Topped with salsa roja and melted cheese, served with sour cream.',
      image: '/New/burrito.webp'
    },
    {
      name: 'Fajitas',
      price: 'Poulet 160 MAD │ Bœuf 180 MAD │ Crevettes 190 MAD │ Mixte 200 MAD',
      components: 'Poulet ou bœuf ou crevettes marinés, poivrons, oignons, tortillas chaudes, guacamole, crème sure, fromage râpé, pico de gallo',
      description: 'Your choice of marinated chicken, beef, or shrimp grilled to perfection, served on a hot skillet with bell peppers and onions. Accompanied by warm tortillas, guacamole, sour cream, shredded cheese, and pico de gallo.',
      image: '/New/fajitas.webp'
      }
    ]
  },
  burgers: {
    title: 'BURGERS',
    items: [
      {
        name: 'Classic Queen',
        price: '95 MAD',
        components: 'Pain brioché, viande hachée, cheddar, salade iceberg, tomate, oignons caramélisés',
        description: 'Classic burger with brioche bun, minced beef, cheddar, iceberg lettuce, tomato, and caramelized onions.',
        image: '/Plats/CLASSIC_QUEEN.png'
      },
      {
        name: 'Crunchy Chick',
        price: '90 MAD',
        components: 'Bun, poulet croustillant, emmental, tomate, salade iceberg',
        description: 'Crispy chicken burger with bun, Emmental cheese, tomato, and iceberg lettuce.',
        image: '/New/Crunchy_Chick.webp'
      },
      {
        name: 'American double burger',
        price: '140 MAD',
        components: 'Deux steaks, cheddar, oignon rouge, mayo à la truffe, frites',
        description: 'Two juicy beef patties with melted cheddar, red onion, and truffle mayo. Served with spicy fries.',
        image: '/New/americanburger.webp'
      },
      {
        name: 'Korean bbq burger',
        price: '125 MAD',
        components: 'Steak de bœuf, sauce BBQ coréenne, kimchi, concombres marinés, mayo gochujang',
        description: 'Beef patty glazed with sweet and savory Korean BBQ sauce, topped with tangy kimchi slaw, pickled cucumbers, and creamy gochujang mayo.',
        image: '/New/korean_burger.webp'
      },
      {
        name: 'Ribs burger',
        price: '140 MAD',
        components: 'Bœuf effiloché épicé, guacamole, salsa, jalapeños, chipotle mayo',
        description: 'Shredded spicy beef topped with creamy guacamole, fresh salsa, jalapeños, and smoky chipotle mayo.',
        image: '/New/ribs_burger.webp'
      },
      {
        name: 'Extase Cheese',
        price: '120 MAD',
        components: 'Pain brioché, bœuf haché, brie pané, champignons, mozzarella, roquette, tomates',
        description: 'Cheeseburger with brioche bun, ground beef, breaded brie, mushrooms, mozzarella, arugula, and tomatoes.',
        image: '/Plats/Burger_Extase_cheese.png'
      },
      {
        name: 'TRUFFE BURGER',
        price: '125 MAD',
        components: 'Steak de bœuf, champignons truffés, oignons caramélisés, emmental, sauce à l’ail',
        description: 'A juicy beef steak topped with sautéed truffle mushrooms, caramelized onions, Emmental cheese, and garlic sauce.',
        image: '/Plats/Truffle_Burger.png'
      },
      {
        name: 'majorelle',
        price: '115 MAD',
        components: 'Pain khabzat, kafta marocaine, œuf au plat, emmental, taktouka, frite mima',
        description: 'Moroccan-style burger with khabzat bread, kafta, fried egg, Emmental cheese, taktouka, and fries.',
        image: '/Plats/majorelle.png'
      },
      {
        name: 'PHILADELPHIA CHEESE STEAK SANDWICH',
        price: 'BŒUF 130 MAD / POULET 115 MAD',
        components: 'Émincé de poulet ou bœuf, oignons, poivrons, champignons, fromage fondu',
        description: 'Sliced chicken or beef with onions, peppers, and mushrooms covered in melted cheese.',
        image: '/New/PHILADELPHIA_CHEESE_STEAK_SANDWICH.webp'
      }
    ]
  },
    pates_risottos: {
    title: 'PÂTES & RISOTTOS',
    items: [
      {
        name: 'Bolognaise',
        price: '130 MAD',
        components: 'Sauce tomate maison, viande hachée',
        description: 'Pasta with homemade Bolognese sauce and minced meat.',
        image: '/New/spaghetti-bolognaise.webp'
      },
      {
        name: 'Carbonara',
        price: '130 MAD',
        components: 'Œufs, parmesan, pancetta',
        description: 'Classic Italian pasta dish with a rich sauce made from eggs, Parmesan, and crispy pancetta.',
        image: '/New/spaghetti-carbonara.webp'
      },
      {
        name: 'Penne Arrabbiata',
        price: '130 MAD',
        components: 'Sauce tomate épicée, ail, piment',
        description: 'Penne pasta in a spicy tomato sauce with garlic, chili flakes, and fresh herbs.',
        image: '/New/spaghetti-arabiata.webp'
      },
      {
        name: 'Pâtes au saumon',
        price: '180 MAD',
        components: 'Saumon frais, crème, aneth',
        description: 'Creamy pasta tossed with fresh, flaky salmon, garlic, and a touch of dill.',
        image: '/New/spaghetti-saumon.webp'
      },
      {
        name: 'Fruits de Mer',
        price: '160 MAD',
        components: 'Crevettes, calamars, moules',
        description: 'Pasta with seafood including shrimp, squid, and mussels.',
        image: '/New/Pattes_Fruits_de_Mer.webp'
      },
      {
        name: 'ALFREDO - Poulet & Champignons',
        price: '120 MAD',
        components: 'Poulet, champignons, sauce alfredo',
        description: 'Alfredo pasta with chicken and mushrooms.',
        image: '/New/Alfredo_poulet_champignons.webp'
      },
      {
        name: 'Crème de Truffe & Champignons',
        price: '150 MAD',
        components: 'Crème de truffe, champignons',
        description: 'Pasta with truffle cream and mushrooms.',
        image: '/New/Penne_a_la_Creme_de_Truffe.webp'
      },
      {
        name: 'Lasagne Maison Bolognaise gratinée',
        price: '130 MAD',
        components: 'Bolognaise, béchamel, épinards, fromage',
        description: 'Homemade lasagna with Bolognese, béchamel, spinach, and cheese.',
        image: '/Plats/Lasagne.png'
      },
      {
        name: 'Risotto au Poulet & Sésame',
        price: '160 MAD',
        components: 'Poulet croustillant recouvert d\'un glaçage sucré au sésame, servi sur un lit de riz cuit à la vapeur, garni de graines de sésame et de ciboules.',
        description: 'Crispy chicken coated in a sweet sesame glaze, served on a bed of steamed rice, garnished with sesame seeds and scallions.',
        image: '/New/pouletsesame.webp'
      },
      {
        name: 'Risotto au Poulet Épicé avec Noix de Cajou',
        price: '150 MAD',
        components: 'poulet sautés dans une sauce épicée au piment, avec des noix de cajou et des légumes, servis avec du riz parfumé.',
        description: 'Juicy chicken pieces stir-fried with spicy chili sauce, cashews, and vegetables, served with fragrant rice.',
        image: '/New/ricespicy.webp'
      },
      {
        name: 'Risotto au bœuf caramélisé et graine de sésame',
        price: '160 MAD',
        components: 'Riz au bouf caramélisé et graine de sésame',
        description: 'Rice with caramelized beef and sesame seeds',
        image: '/New/beefsesame.webp'
      },
            {
        name: 'Risotto aux Fruits de Mer',
        price: '160 MAD',
        components: 'Risotto, fruits de mer, crème de bisque',
        description: 'Seafood risotto with bisque cream.',
        image: '/New/Risotto_fruits_de_mer.webp'
      },
      {
        name: 'Risotto à la Crème de Truffe & Champignons',
        price: '150 MAD',
        components: 'Risotto, crème de truffe, champignons',
        description: 'Risotto with truffle cream and mushrooms.',
        image: '/New/Risotto_truffe_champignons.webp'
      }
    ]
  },

    pizzas: {
    title: 'PIZZAS',
    items: [
      {
        name: 'LA PROVENÇALE',
        price: '120 DH',
        components: 'Base tomate, mozzarella, fromage bleu, légumes grillés, herbes de Provence',
        description: 'Homemade mild tomato base, mozzarella, blue cheese, grilled vegetables, and Herbes de Provence.',
        image: '/New/LA_PROVENCALE.webp'
      },
      {
        name: 'LA TOSCANE',
        price: '150 DH',
        components: 'Base tomate, mozzarella, coppa de bœuf, champignons, parmesan',
        description: 'Tomato base, mozzarella, thinly sliced beef coppa, mushrooms, caramelized onions, and parmesan.',
        image: '/New/LA_TOSCANE.webp'
      },
      {
        name: 'LA PASTRAMI ROYALE',
        price: '175 DH',
        components: 'Base crème légère à la moutarde douce, mozzarella fior di latte, pastrami de bœuf halal, oignons rouges confits, roquette fraîche, Grana Padano',
        description: 'Light creamy mustard base, fior di latte mozzarella, halal beef pastrami, red onions, fresh arugula, and Grana Padano cheese.',
        image: '/New/LA_PASTRAMI.webp'
      },
      {
        name: 'HONEY & SALT',
        price: '145 DH',
        components: 'Base crème légère, mozzarella fior di latte, brie fondant, miel, Figue confite, noix croquantes, amandes grillées',
        description: 'Light cream base, fior di latte mozzarella, melted brie, honey, candied fig, crunchy walnuts, and toasted almonds.',
        image: '/New/LA_GOURMANDE.webp'
      },
      {
        name: 'LA TRUFFeé',
        price: '175 DH',
        components: 'Base crème légère à la moutarde douce, mozzarella fior di latte, pastrami de bœuf halal, oignons rouges confits, roquette fraîche, Grana Padano',
        description: 'Light creamy mustard base, fior di latte mozzarella, halal beef pastrami, red onions, fresh arugula, and Grana Padano cheese.',
        image: '/New/LA_TRUFFEE.webp'
      },
      {
        name: 'AMERICANA',
        price: '220 DH',
        components: 'Pizza gourmande à partager en six quartiers : Épinards fondants et fromage gorgonzola / Viande hachée, Champignons sautés et black olives/ Poulet BBQ / fruits de mer / Figue confite, noix croquantes, amandes grillées/ quatre fromages',
        description: 'Gourmet pizza to share in six wedges: Melted spinach and gorgonzola cheese / Minced beef, sautéed mushrooms and black olives / BBQ chicken / Seafood /Candied fig, crunchy walnuts, and toasted almonds / four cheese',
        image: '/New/AMericana.webp'
      },
      {
        name: 'DOLCE Americana',
        price: '120 DH',
        components: 'Pizza sucrée dessert, pâte fine croustillante, crème de noisette & Nutella, banane caramélisée ou fruits rouges, éclats de noisettes torréfiées, sucre glace',
        description: 'Thin, crispy crust topped with hazelnut cream & Nutella, caramelized banana or red berries, roasted hazelnut pieces, and a dusting of powdered sugar',
        image: '/New/DOLCE_MADELEINE.webp'
      }
    ]
  },

    desserts: {
    title: 'DESSERTS',
    items: [
      {
        name: 'Assortiment de Gâteaux Marocains',
        price: '100 MAD',
        components: 'Gâteaux marocains variés',
        description: 'Assortment of traditional Moroccan pastries.',
        image: '/New/Gateaux_marocains.webp'
      },
      {
        name: 'Cigares Pastilla Riz & Cannelle',
        price: '80 MAD',
        components: 'Pâte filo, riz, cannelle',
        description: 'Pastilla cigars filled with rice and cinnamon.',
        image: '/New/Cigares_pastilla.webp'
      },
      {
        name: 'Coupe Glacée Marocaine',
        price: '75 MAD',
        components: 'Amlou, kaab ghzal, chebakia, orange cannelle',
        description: 'Moroccan ice cream sundae with amlou, kaab ghzal, chebakia, and orange cinnamon.',
        image: '/New/Coupe_glacee_marocaine.webp'
      },
      {
        name: 'Brookie',
        price: '90 MAD',
        components: 'Brownie, cookie, boule de glace',
        description: 'Brownie and cookie mix served with a scoop of ice cream.',
        image: '/New/Brookie.webp'
      }
    ]
  },

  menu_enfant: {
    title: 'MENU ENFANT',
    items: [
      {
        name: 'Deux mini-burgers poulet pané + frites',
        price: '60 MAD',
        components: 'Mini burgers poulet, frites',
        description: 'Two mini breaded chicken burgers with fries.',
        image: '/New/Mini_burgers_poulet.webp'
      },
      {
        name: 'Deux mini-burgers viande hachée + frites',
        price: '70 MAD',
        components: 'Mini burgers bœuf, frites',
        description: 'Two mini beef burgers with fries.',
        image: '/New/Mini_burgers_poulet.webp'
      },
      {
        name: 'Nuggets & frites',
        price: '60 MAD',
        components: 'Nuggets de poulet, frites',
        description: 'Chicken nuggets with fries.',
        image: '/New/Mini_burgers_poulet.webp'
      },
      {
        name: 'Pizza Margherita',
        price: '50 MAD',
        components: 'Tomate, mozzarella',
        description: 'Children’s Margherita pizza.',
        image: '/Plats/Pizzas/Margherita.png'
      }
    ]
  }
};

const menuRamadanData = {
  atable: {
    title: 'À TABLE',
    items: [
      { name: 'Base 75 DH', price: '75 DH' },
      { name: 'Formules: 2 CHOIX à 50 DH / 3 CHOIX à 70 DH / au-delà de 3, 20DH par choix supplémentaire' },
      { name: 'Harira' },
      { name: 'Soupe chinoise' },
      { name: 'Soupe courgette' },
      { name: 'Illane' },
      { name: 'Baddaz' },
      { name: 'Bissara' },
      { name: 'Salade César au Poulet Croustillant' },
      { name: 'Salade Bistrot' },
      { name: 'Salade Marocaine' },
      { name: 'Zaalouk' },
      { name: 'Taktouka' },
      { name: 'Carotte au cumin' },
      { name: 'Poivrons grillés' },
      { name: 'Lentilles mijotées avec de la viande séchée' },
      { name: 'Haricots blancs au cumin et au citron confit' },
      { name: 'Houmous' },
      { name: 'Labneh' },
      { name: 'Muhammara' },
      { name: 'Kébbé' },
      { name: 'Baba ghanouch' },
      { name: 'Houmous de betterave' },
      { name: 'Potatoes' },
      { name: 'Waraq 3inab' },
      { name: 'Sandwich poulet / végétarien / thon / fromage' },
      { name: 'Burrito poulet' },
      { name: 'Pain au chocolat' },
      { name: 'Croissant (nature / suisse / schneck)' },
      { name: 'Sachet de Madeleines au citron' },
      { name: "Harcha à l'orange et coco" },
      { name: 'Msamen' },
      { name: 'Basboussa' },
      { name: 'Rghaif ketta' },
      { name: 'Meloui au khlii' },
      { name: 'Rziza' },
      { name: 'Bghrir' },
      { name: 'Quiche aux 3 Fromages' },
      { name: 'Quiche aux Saumons et épinards' },
      { name: 'Quiche lauraine' },
      { name: 'Quiche viande hachée' },
      { name: 'Quiche aux champignons' },
      { name: 'Pizza végétarienne / thon / saumon / viande hachée' },
      { name: 'Nems asiatique (crevette)' },
      { name: 'Betbout farci' },
      { name: 'Briouate poulet / viande hachée' },
      { name: 'Briouate végétarien' },
      { name: 'Croissant au fromage / charcuterie' },
      { name: 'Choux farcis' },
      { name: 'Mini pastilla fruit de mer (8cm)' },
      { name: 'Mini pastilla poulet (8cm)' },
      { name: 'Tartine flat croissant ratatouille' },
      { name: 'Tartine flat croissant au thon' },
      { name: 'Tartine flat croissant au Rosbeef' },
      { name: 'Tacos (viande hachée / poulet / végétarien / thon)' }
    ]
  },
  plats: {
    title: 'PLATS AU CHOIX',
    items: [
      { name: 'Tagine kefta et oeufs / kabab maghdour' },
      { name: 'Tagine poulet citron / maslala' },
      { name: 'Tagine viande prunes / masiala' },
      { name: 'Tagine boulettes de sardines / friture' },
      { name: 'Tagine légumes berbère' },
      { name: 'Tagine hargma' },
      { name: 'Seffa' },
      { name: 'Riz basmati et poulet indien' },
      { name: 'Pastilla poulet' },
      { name: 'Pastilla viande hachée' },
      { name: 'Pastilla saumon épinard' },
      { name: 'Grillades: Ailes de poulet' },
      { name: 'Grillades: Viande hachée' },
      { name: 'Grillades: Merguez' },
      { name: 'Grillades: Côtelettes' },
      { name: 'Grillades: Poulet' }
    ]
  },
  desserts: {
    title: 'DESSERT AU CHOIX',
    items: [
      { name: 'Jawhara' },
      { name: 'Cheesecake' },
      { name: 'Salade de fruits' },
      { name: 'Ice cream cake / Crêpe Suzette / Chocolat / Citron' },
      { name: 'Pancake chocolat' },
      { name: 'Barkoukch amlou' }
    ]
  }
};
const gouterData = {
  formulesTeaTime: {
    title: 'FORMULES TEA TIME',
    subtitle: 'De 15h à 19h',
    items: [
      { 
        name: 'Douce Pause', 
        price: '90 DH', 
        components: 'Crêpe Sucrée ou gauffre ou pancake chocolat, Nuttela, Miel, Beurro & Miel, Caramel Bourro Salá, Jus frais ou Boisson chaude au choix'
      },
      { 
        name: 'Sweet Illusion', 
        price: '95 DH', 
        components: 'Trompe l\'oeil, Milk Shake ou Smoothie au Choix'
      },
      { 
        name: 'Gourmet Break', 
        price: '90 DH', 
        components: 'Cheese Cake < Lotus, Framboise>, Milk Shake ou Smoothie au Choix'
      },
      { 
        name: 'Thé & Pastilla', 
        price: '130 DH', 
        components: 'Pastilla Poulet, Boisson chaude au choix'
      },
      { 
        name: 'Saveurs Du Bled', 
        price: '75 DH', 
        components: 'Assortiment Marocain Msemen (Nature & Khlii), Harcha, Boisson chaude au choix'
      },
      { 
        name: 'Délice Salé', 
        price: '120 DH', 
        components: 'Crêpe salée <Fromage, Jambon, Poulet Champignon >, Jus frais ou Boisson chaude au choix'
      },
      { 
        name: 'Tarte Time', 
        price: '95 DH', 
        components: 'Tarte au Choix <Citron, Chocolat, Framboise, Amande >, Milk Shake ou Smoothie au Choix'
      },
      { 
        name: 'Douceur Parisienne', 
        price: '95 DH', 
        components: 'Assortiment de 5 Macarons, Milk Shake ou Smoothie au Choix'
      },
      { 
        name: 'Cake Time', 
        price: '90 DH', 
        components: 'Red Velvet ou Cake aux Carottes, Milk Shake ou Smoothie au Choix'
      },
      { 
        name: 'ALL YOU CAN EAT PIZZA', 
        price: '150 DH', 
        components: 'Savourez une sélection de pizzas fraîchement préparées et cuites au four, servies bien chaudes tout au long de votre repas. Des recettes classiques aux créations du Chef, laissez-vous tenter par une variété de saveurs, à déguster sans limite, dans une ambiance conviviale et gourmande.Idéal pour partager un moment entre amis, en famille ou entre collègues. BOISSON: Thé, café, chocolat chaud,OU Jus frais & smoothies'
      }
    ]
  }
};

const sucresData = {
  bubbleWaffle: {
    title: 'CÔNE BUBBLE SIGNATURE',
    items: [
      { 
        name: 'UNICORN DREAM', 
        price: '90 DH', 
        components: 'Vanilla Bubble, Bubble gum gelato, Marshmallows, Strawberry syrup, M&M\'s, Multicolor sprinkles, Whipped cream, White Caprice',
        description: 'Cône bubble licorne avec M&M\'s, glace bubble gum et guimauves colorées.',
        image: '/Sucre/CONEBUBBLE.webp'
      },
      { 
        name: 'COOKIE RUSH', 
        price: '95 DH', 
        components: 'Vanilla Bubble with chocolate chips, Stracciatella gelato, Oreo biscuits, Chocolate syrup, Chocolate pearls, Whipped cream, Mikado sticks',
        description: 'Cône bubble cookies avec pépites de chocolat, glace stracciatella et biscuits Oreo.',
        image: '/Sucre/CONEBUBBLE.webp'
      },
      { 
        name: 'GOLDEN TROPIC', 
        price: '100 DH', 
        components: 'Double chocolate Bubble, Butter biscuits with chocolate chips, Butter caramel, Banoffee gelato, Whipped cream, Banana, Chocolate caprice, Hazelnut praline',
        description: 'Cône bubble tropical avec double chocolat, banane et glace banoffee.',
        image: '/Sucre/CONEBUBBLE.webp'
      },
      { 
        name: 'CRUMBLE KING', 
        price: '100 DH', 
        components: 'Vanilla Bubble, Biscuit syrup, Biscuit gelato, Chocolate caprice, Brownies, Gofretino, Whipped cream, Dark chocolate & vanilla chocolate cookies',
        description: 'Cône bubble crumble avec brownies, gofretino et chocolat noir et vanille.',
        image: '/Sucre/CONEBUBBLE.webp'
      },
      { 
        name: 'VELVET CRUNCH', 
        price: '100 DH', 
        components: 'Vanilla Bubble, Bueno gelato, Bueno choco bar, Whipped cream, Bueno praline, Gofretino Praline, Meringue, Mikado sticks',
        description: 'Cône bubble velvet avec praliné Bueno, glace Bueno et meringue.',
        image: '/Sucre/CONEBUBBLE.webp'
      },
      { 
        name: 'CHOCOBERRY', 
        price: '100 DH', 
        components: 'Vanilla Bubble, Cookie caramel crunch gelato, Oreo biscuits, Whipped cream, White hot chocolate, Fresh strawberries, White caprice',
        description: 'Cône bubble chocolat-fraise avec glace caramel crunch et chocolat chaud blanc.',
        image: '/Sucre/CONEBUBBLE.webp'
      },
      { 
        name: 'BERRY BLOOM', 
        price: '105 DH', 
        components: 'Vanilla Bubble, Milk hot chocolate, Lila gelato, Strawberries pearls, Fresh strawberries, White caprice, Lila Pause choco bar, Whipped cream',
        description: 'Cône bubble aux fruits rouges avec fraises fraîches et chocolat chaud au lait.',
        image: '/Sucre/CONEBUBBLE.webp'
      },
      { 
        name: 'CITY SWEET', 
        price: '105 DH', 
        components: 'Double chocolate Bubble, Caramelized with chocolate chips Almond, Belgium Choco Noir, Chocolate icecream, Mikado sticks, Chocolate cream, Whipped cream',
        description: 'Cône bubble city sweet avec double chocolat et amandes caramélisées.',
        image: '/Sucre/CONEBUBBLE.webp'
      },
      { 
        name: 'SWEET & SALTY CRUMBLE', 
        price: '110 DH', 
        components: 'Vanilla Bubble with pecan, Pecan, Salted caramel & pecan, Brownies cubes gelato, Mikado sticks, Butter caramel, Whipped cream',
        description: 'Cône bubble sucré-salé avec pacanes, caramel beurre et cubes de brownies.',
        image: '/Sucre/CONEBUBBLE.webp'
      }
    ]
  },
  crepes: {
    title: 'CRÊPES SIGNATURE',
    items: [
      { 
        name: 'SNICKERS', 
        price: '95 DH', 
        components: 'Crepe, Hazelnut Praline, Butter Biscuit',
        description: 'Crêpe Snickers avec praliné aux noisettes et biscuits au beurre.',
        image: '/Sucre/SNICKERS.webp'
      },
      { 
        name: 'CINNAPLE', 
        price: '95 DH', 
        components: 'Crepe, Bugatsa cream, Crispy filo, Powdered sugar',
        description: 'Crêpe aux saveurs de cannelle avec crème bugatsa et filo croustillant.',
        image: '/Sucre/CINNAPLE.webp'
      },
      { 
        name: 'DUBAI', 
        price: '95 DH', 
        components: 'Crepe, Pistachio Cream,Pistachio Nuts,Lotus Crumb',
        description: 'Freshly Baked Crepe Topped With Pistachio Cream,Pistachio Nuts,Lotus Crumb.',
        image: '/Sucre/DUBAI.webp'
      },
      { 
        name: 'RAFFAELLO', 
        price: '95 DH', 
        components: 'Crepe, Coconut, Hazelnut, White chocolate, Raffaello choco sauce',
        description: 'Crêpe Raffaello avec chocolat blanc, sauce chocolat Raffaello, noix de coco et noisettes.',
        image: '/Sucre/RAFFAELLO.webp'
      },
      { 
        name: 'SALTED CARAMEL BROWNIES', 
        price: '95 DH', 
        components: 'Crepe, Brownies, Walnuts, Salted caramel',
        description: 'Crêpe caramel salé avec brownies et noix.',
        image: '/Sucre/SALTED-CARAMEL-BROWNIES.webp'
      },
      { 
        name: 'OREO', 
        price: '105 DH', 
        components: 'Crepe, Oreo biscuit, Hazelnut praline bueno',
        description: 'Crêpe Cinnaple avec biscuits Oreo et praliné aux noisettes Bueno.',
        image: '/Sucre/OREO.webp'
      },
      { 
        name: 'BANANA NUTS', 
        price: '95 DH', 
        components: 'Crepe, Banana, Butter biscuit, Hazelnut praline',
        description: 'Crêpe banane noix avec praliné aux noisettes et biscuits au beurre.',
        image: '/Sucre/BANANA-NUTS.webp'
      },
      { 
        name: 'STRAWBABY', 
        price: '105 DH', 
        components: 'Crepe, White chocolate, Fresh strawberries, Oreo biscuits, Strawberry chocolate pearls',
        description: 'Crêpe aux fraises avec chocolat blanc, fraises fraîches et perles de chocolat à la fraise.',
        image: '/Sucre/STRAWBABY.webp'
      },
      { 
        name: 'TWIX', 
        price: '105 DH', 
        components: 'Crepe, Milk chocolate, Miranda biscuits, Twix choco bar, Dulce de leche',
        description: 'Crêpe Twix avec chocolat au lait, biscuits Miranda et dulce de leche.',
        image: '/Sucre/TWIX.webp'
      },
      { 
        name: 'MOSAIC', 
        price: '105 DH', 
        components: 'Crepe, White chocolate, Whipped cream, Crema Madagascar gelato, Chocolate gelato, Oreo biscuit, Premium praline',
        description: 'Crêpe mosaïque avec chocolat blanc, crème fouettée et glaces premium.',
        image: '/Sucre/MOSAIC.webp'
      },
      { 
        name: 'CREPE SALEE FERMIERE', 
        price: '115 DH', 
        components: 'Chicken and mushroom béchamel crepe',
        description: 'Crêpe poulet, béchamel et champignon',
        image: '/Sucre/crepefermiere.webp'
      },
      ,
      { 
        name: 'CREPE SALEE AU THON et au fromage', 
        price: '105 DH', 
        components: 'Savory crepe filled with tasty tuna and melted cheese, delicately browned in a minute.',
        description: 'Crêpe salée garnie de thon savoureux et de fromage fondant, délicatement dorée à la minute.',
        image: '/Sucre/CREPETHON.webp'
      },
      ,
      { 
        name: 'CREPE SALEE charcuterie', 
        price: '110 DH', 
        components: 'Beef ham crepe, egg, cheese',
        description: 'Crêpe jambon, oeuf, fromage',
        image: '/Sucre/CREPECHARCUTERIE.webp'
      },
      { 
        name: 'CREPE SALEE OCEAN', 
        price: '120 DH', 
        components: 'A generous savory crepe with seafood, topped with melted cheese, for a rich and refined marine flavor.',
        description: 'Crêpe salée généreuse aux fruits de mer, nappée de fromage fondant, pour une saveur marine riche et raffinée.',
        image: '/Sucre/CREPEOCEANE.webp'
      }
    ]
  },
  pancakes: {
    title: 'PANCAKES SIGNATURE',
    items: [
      { 
        name: 'NUTELLA', 
        price: '105 DH', 
        components: '4 Pancakes, Hazelnut praline, Caprice, Banana, Butter biscuits',
        description: 'Pancakes signature avec Nutella, praliné aux noisettes, caprice, banane et biscuits au beurre.',
        image: '/Sucre/NUTELLA.webp'
      },
      { 
        name: 'CINNAMON ROLL', 
        price: '105 DH', 
        components: '4 Pancakes, Bueno choco bar, Bueno praline, Gofretino praline, Chocolate pearls',
        description: 'Pancakes cannelle avec barre chocolat Bueno, praliné Bueno et perles de chocolat.',
        image: '/Sucre/CINNAMON-ROLL.webp'
      },
      { 
        name: 'CHEESE CAKE', 
        price: '105 DH', 
        components: '4 Pancakes, Fresh strawberries, Cream cheese, Strawberry syrup, Whipped cream',
        description: 'Pancakes cheesecake avec fraises fraîches, fromage à la crème et sirop de fraise.',
        image: '/Sucre/NUTELLA.webp'
      },
      { 
        name: 'CARAMEL CREAM', 
        price: '105 DH', 
        components: '4 Pancakes, Butter vanilla cream, Banana, Salted caramel, Caramelized almonds',
        description: 'Pancakes avec crème vanille beurre, banane, caramel salé et amandes caramélisées.',
        image: '/Sucre/NUTELLA.webp'
      },
      { 
        name: 'BUENO BOMB', 
        price: '105 DH', 
        components: '4 Pancakes, Bueno choco bar, Bueno praline, Gofretino praline, Chocolate pearls',
        description: 'Explosion de saveurs Bueno avec barre chocolat, praliné et perles de chocolat.',
        image: '/Sucre/NUTELLA.webp'
      },
      { 
        name: 'CEREAL', 
        price: '105 DH', 
        components: '4 Pancakes, Bitter chocolate, White chocolate, Oreo cereal, Oreo biscuit',
        description: 'Pancakes aux céréales avec chocolat noir et blanc, céréales Oreo et biscuits.',
        image: '/Sucre/NUTELLA.webp'
      },
      { 
        name: 'WHITE OREO BERRY', 
        price: '105 DH', 
        components: '4 Pancakes, Butter vanilla cream, Banana, Salted caramel, Caramelized almonds',
        description: 'Pancakes aux Oreo blancs avec crème vanille beurre, banane et caramel salé.',
        image: '/Sucre/NUTELLA.webp'
      },
      { 
        name: 'RED VELVET', 
        price: '105 DH', 
        components: '4 Pancakes, Red velvet cake, Cheesecake cream, Red velvet fruit sauce',
        description: 'Pancakes red velvet avec gâteau red velvet, crème cheesecake et sauce aux fruits.',
        image: '/Sucre/NUTELLA.webp'
      },
      { 
        name: 'DARK CHOCOLATE', 
        price: '105 DH', 
        components: '4 Chocolate pancakes with fresh strawberries, Dark chocolate, Oreo biscuits, Nuts',
        description: 'Pancakes au chocolat noir avec fraises fraîches, chocolat noir, biscuits Oreo et noix.',
        image: '/Sucre/DARK-CHOCOLATE.webp'
      }
    ]
  },
  puffPastry: {
    title: 'SPÉCIALITÉ PÂTE FEUILLETÉE',
    items: [
      { 
        name: 'CLASSIC WITH CREAM', 
        price: '85 MAD', 
        components: 'Pâte feuilletée, crème pâtissière',
        description: 'Pâte feuilletée classique avec crème pâtissière.',
        image: '/Sucre/CLASSICPUFPASTRY.webp'
      },
      { 
        name: 'PISTACHIO PUFF PASTRY', 
        price: '90 MAD', 
        components: 'Pâte feuilletée, pistaches, crème',
        description: 'Pâte feuilletée aux pistaches avec crème.',
        image: '/Sucre/PISTACHIOPUFFPASTRY.webp'
      },
      { 
        name: 'DARK CHOCOLATE PUFF PASTRY', 
        price: '90 MAD', 
        components: 'Pâte feuilletée, chocolat noir, crème',
        description: 'Pâte feuilletée au chocolat noir avec crème.',
        image: '/Sucre/DARKCHOCOLATEPUFF.webp'
      },
      { 
        name: 'LOTUS SPECULOOS WITH CREAM', 
        price: '90 MAD', 
        components: 'Pâte feuilletée, Lotus Speculoos, crème',
        description: 'Pâte feuilletée Lotus Speculoos avec crème.',
        image: '/Sucre/LOTUSPUFFPASTRY.webp'
      },
      { 
        name: 'OREO WITH CREAM', 
        price: '90 MAD', 
        components: 'Pâte feuilletée, Oreo, crème',
        description: 'Pâte feuilletée Oreo avec crème.',
        image: '/Sucre/OREOPUFFPASTRY.webp'
      },
      { 
        name: 'BANANA PUFF PASTRY', 
        price: '90 MAD', 
        components: 'Pâte feuilletée, banane, crème',
        description: 'Pâte feuilletée à la banane avec crème.',
        image: '/Sucre/BANANAPUFFPASTRY.webp'
      },
      { 
        name: 'PUFF PASTRY SAMPLES', 
        price: '120 MAD', 
        components: 'Assortiment de pâtes feuilletées',
        description: 'Assortiment de différentes pâtes feuilletées.',
        image: '/Sucre/PUFFPASTRYSAMPLES.webp'
      }
    ]
  },
  toShare: {
    title: 'À PARTAGER',
    items: [
      { 
        name: 'SPECIAL BUBBLES', 
        price: '125 MAD', 
        components: 'Bubbles spéciales à partager',
        description: 'Bubbles spéciales pour partager entre amis.'
      },
      { 
        name: 'MINI PANCAKES', 
        price: '125 MAD', 
        components: 'Mini pancakes à partager',
        description: 'Mini pancakes pour partager.'
      },
      { 
        name: 'MINI ROLLS', 
        price: '125 MAD', 
        components: 'Mini rolls à partager',
        description: 'Mini rolls pour partager.'
      },
      { 
        name: 'DELUXE MINI PANCAKES', 
        price: '125 MAD', 
        components: 'Mini pancakes deluxe à partager',
        description: 'Mini pancakes deluxe pour partager.'
      },
      { 
        name: 'ASSIETTE MIX', 
        price: '185 MAD', 
        components: 'Assiette mixte à partager',
        description: 'Assiette mixte pour partager.'
      },
      { 
        name: 'MEGA MIXING PLATE', 
        price: '240 MAD', 
        components: 'Méga assiette mixte à partager',
        description: 'Méga assiette mixte pour partager.'
      }
    ]
  },
  brookie: {
    title: 'SPÉCIALITÉ BROOKIE',
    items: [
      { 
        name: 'DARK CHOCOLATE BROOKIE', 
        price: '95 MAD / 120 MAD', 
        components: 'Brookie chocolat noir',
        description: 'Brookie au chocolat noir - Petit: 95 MAD / Grand: 120 MAD.'
      },
      { 
        name: 'WHITE CHOCOLATE', 
        price: '95 MAD / 120 MAD', 
        components: 'Brookie chocolat blanc',
        description: 'Brookie au chocolat blanc - Petit: 95 MAD / Grand: 120 MAD.'
      },
      { 
        name: 'KIT KAT', 
        price: '95 MAD / 120 MAD', 
        components: 'Brookie Kit Kat',
        description: 'Brookie Kit Kat - Petit: 95 MAD / Grand: 120 MAD.'
      },
      { 
        name: 'PISTACHIO BROOKIE', 
        price: '95 MAD / 120 MAD', 
        components: 'Brookie pistache',
        description: 'Brookie à la pistache - Petit: 95 MAD / Grand: 120 MAD.'
      },
      { 
        name: 'OREO BROOKIE', 
        price: '95 MAD / 120 MAD', 
        components: 'Brookie Oreo',
        description: 'Brookie Oreo - Petit: 95 MAD / Grand: 120 MAD.'
      },
      { 
        name: 'BROOKIE LOTUS', 
        price: '95 MAD / 120 MAD', 
        components: 'Brookie Lotus',
        description: 'Brookie Lotus - Petit: 95 MAD / Grand: 120 MAD.'
      },
      { 
        name: 'M&M\'S BROOKIE', 
        price: '95 MAD / 120 MAD', 
        components: 'Brookie M&M\'s',
        description: 'Brookie M&M\'s - Petit: 95 MAD / Grand: 120 MAD.'
      },
      { 
        name: 'KINDER', 
        price: '95 MAD / 120 MAD', 
        components: 'Brookie Kinder',
        description: 'Brookie Kinder - Petit: 95 MAD / Grand: 120 MAD.'
      },
      { 
        name: 'BROOKIE RED FRUITS', 
        price: '95 MAD / 120 MAD', 
        components: 'Brookie fruits rouges',
        description: 'Brookie aux fruits rouges - Petit: 95 MAD / Grand: 120 MAD.'
      },
      { 
        name: 'BROWNIE BROOKIE', 
        price: '95 MAD / 120 MAD', 
        components: 'Brookie brownie',
        description: 'Brookie brownie - Petit: 95 MAD / Grand: 120 MAD.'
      },
      { 
        name: 'SPECIALE PAN BROOKIE', 
        price: '95 MAD / 120 MAD', 
        components: 'Brookie spéciale pan',
        description: 'Brookie spéciale pan - Petit: 95 MAD / Grand: 120 MAD.'
      }
    ]
  },
  cups: {
    title: 'COUPES',
    items: [
      { 
        name: 'HAWAIIAN BREEZE', 
        price: '90 MAD', 
        components: 'Fruits tropicaux, crème',
        description: 'Cup aux fruits tropicaux avec crème.',
        image: '/Sucre/HAWAIIANBREEZE.webp'
      },
      { 
        name: 'BANANA SPLIT', 
        price: '80 MAD', 
        components: 'Banane, glace, chocolat',
        description: 'Banana split classique.',
        image: '/Sucre/BANANASPLIT.webp'
      },
      { 
        name: 'AMERICANA', 
        price: '85 MAD', 
        components: 'Fruits, crème, chocolat',
        description: 'Cup Americana aux fruits.',
        image: '/Sucre/AMERICANA.webp'
      },
      { 
        name: 'LOTUS FRUIT BOWL', 
        price: '95 MAD', 
        components: 'Fruits, Lotus, crème',
        description: 'Bowl aux fruits avec Lotus.',
        image: '/Sucre/LOTUSFRUIT.webp'
      },
      { 
        name: 'OREO FRUIT BOWL', 
        price: '95 MAD', 
        components: 'Fruits, Oreo, crème',
        description: 'Bowl aux fruits avec Oreo.',
        image: '/Sucre/OREOFRUIT.webp'
      },
      { 
        name: 'KITKAT FRUIT BOWL', 
        price: '95 MAD', 
        components: 'Fruits, KitKat, crème',
        description: 'Bowl aux fruits avec KitKat.',
        image: '/Sucre/KITKATFRUIT.webp'
      },
      { 
        name: 'KINDAR FRUIT BOWL', 
        price: '95 MAD', 
        components: 'Fruits, Kindar, crème',
        description: 'Bowl aux fruits avec Kindar.',
        image: '/Sucre/KINDARFRUIT.webp'
      },
      { 
        name: 'NUTELLA FRUIT BOWL', 
        price: '95 MAD', 
        components: 'Fruits, Nutella, crème',
        description: 'Bowl aux fruits avec Nutella.',
        image: '/Sucre/'
      },
      { 
        name: 'DIET FRUIT CUP', 
        price: '80 MAD', 
        components: 'Fruits, crème légère',
        description: 'Cup aux fruits diététique.'
      },
      { 
        name: 'AVOCADO FRUIT CUP', 
        price: '95 MAD', 
        components: 'Avocat, fruits, crème',
        description: 'Cup aux fruits avec avocat.'
      },
      { 
        name: 'KIDSPOT', 
        price: '60 MAD', 
        components: 'Fruits, crème, chocolat',
        description: 'Cup spéciale enfants.'
      },
      { 
        name: 'WHITE CHOCOLAT', 
        price: '95 MAD', 
        components: 'Fruits, chocolat blanc, crème',
        description: 'Cup aux fruits avec chocolat blanc.'
      },
      { 
        name: 'FERRERO ROCHER', 
        price: '95 MAD', 
        components: 'Fruits, Ferrero Rocher, crème',
        description: 'Cup aux fruits avec Ferrero Rocher.'
      }
    ]
  },
  cakes: {
    title: 'GÂTEAUX',
    items: [
      { 
        name: 'CHOCOLATE TRUFFLE CAKE', 
        price: '65 MAD', 
        components: 'Gâteau chocolat truffe, crème',
        description: 'Gâteau au chocolat truffe avec crème.'
      },
      { 
        name: 'CARROT CAKE', 
        price: '65 MAD', 
        components: 'Gâteau carotte, crème cheese',
        description: 'Gâteau à la carotte avec crème cheese.'
      },
      { 
        name: 'CHEESECAKE CLASSIC', 
        price: '65 MAD', 
        components: 'Cheesecake classique, crème',
        description: 'Cheesecake classique avec crème.'
      },
      { 
        name: 'RED VELVET CAKE', 
        price: '65 MAD', 
        components: 'Gâteau red velvet, crème cheese',
        description: 'Gâteau red velvet avec crème cheese.'
      },
      { 
        name: 'CHEESECAKE LOTUS', 
        price: '65 MAD', 
        components: 'Cheesecake Lotus, crème',
        description: 'Cheesecake Lotus avec crème.'
      },
      { 
        name: 'CHEESECAKE COCONUT PIE', 
        price: '65 MAD', 
        components: 'Cheesecake coco, noix de coco',
        description: 'Cheesecake à la noix de coco.'
      },
      { 
        name: 'CHEESECAKE TIRAMISU', 
        price: '65 MAD', 
        components: 'Cheesecake tiramisu, café',
        description: 'Cheesecake tiramisu au café.'
      },
      { 
        name: 'CHEESECAKE PEANUT BUTTER', 
        price: '65 MAD', 
        components: 'Cheesecake beurre de cacahuète',
        description: 'Cheesecake au beurre de cacahuète.'
      },
      { 
        name: 'CHEESECAKE 3 CHOCOLATS', 
        price: '65 MAD', 
        components: 'Cheesecake 3 chocolats',
        description: 'Cheesecake aux 3 chocolats.'
      },
      { 
        name: 'CHEESECAKE PISTACHIO', 
        price: '65 MAD', 
        components: 'Cheesecake pistache',
        description: 'Cheesecake à la pistache.'
      },
      { 
        name: 'CHEESECAKE LEMON MERINGUE', 
        price: '65 MAD', 
        components: 'Cheesecake citron meringue',
        description: 'Cheesecake citron meringue.'
      }
    ]
  }
};

const petitDejeunerBrunchData = {
  petitDejeuner: {
    title: 'PETIT-DÉJEUNER SIGNATURE AMERICANA',
    subtitle: '(Servis de 7h30 à 13h)',
    items: [
      { 
        name: 'Petit Déjeuner Express', 
        price: '55 DHS', 
        components: 'Boisson chaude & jus d\'orange, Corbeille de pain, beurre, confiture, Deux Mini viennoiseries',
        description: 'Hot drink and orange juice, bread basket, butter, jam, two mini pastries.',
          image: '/Petitdéjeuner_Brunch/Express.png'
      },
      { 
        name: 'Continental', 
        price: '85 DHS', 
        components: 'Boisson chaude & jus d\'orange, Corbeille de pain, beurre, confiture, Omelette nature, Mini-viennoiseries, Yaourt au miel et fruits frais',
        description: 'Hot drink and orange juice, bread basket, butter, jam, plain omelet, mini pastries, yogurt with honey and fresh fruit',
        image: '/Petitdéjeuner_Brunch/Continental.png'
      },
      { 
        name: 'Koutoubia', 
        price: '85 DHS', 
        components: 'Boisson chaude & jus d\'orange, Harbal, Œuf au plat, Batbout, harcha, msemen, churro, Fromage blanc, Beurre & miel, Raib et fruits secs',
        description: 'Hot drink and orange juice, Harbal, egg of your choice, Batbout, Harcha, Msemen, Churro, White cheese, Butter & honey, Raib and dried fruit.',
        image: '/Petitdéjeuner_Brunch/Koutoubia.png'
      },
      { 
        name: 'Haouz', 
        price: '85 DHS', 
        components: 'Boisson chaude & jus d\'orange, Barkoukch, Harcha au lait & Amlou, Pain grillé, Beurre & Olive noir, Œufs aux herbes fraîches',
        description: 'Hot drink and orange juice, Berkoukech, Harcha with milk & Amlou, Toasted bread, Butter & black olives, Eggs with fresh herbs.',
        image: '/Petitdéjeuner_Brunch/Haouz.png'
      },
      { 
        name: 'Nature', 
        price: '85 DHS', 
        components: 'Boisson chaude & jus détox, Pain complet grillé, Omelette aux herbes fraîches, Bowl de yaourt nature, granola maison et fruits frais, Verrine de graines de chia',
        description: 'Hot drink and detox juice, Toasted bread, Omelette with fresh herbs, Bowl of plain yogurt, homemade granola and fresh fruit, Chi seed verrine.',
        image: '/Petitdéjeuner_Brunch/Nature.png'
      },
      { 
        name: 'Tangis', 
        price: '85 DHS', 
        components: 'Boisson chaude & jus détox, Churros, Poêle œuf tomate, Mini Baghrir servi avec amlou et fruits frais, Paissar (purée de fèves et petit pois), Pain, Fromage frais, tomates confites',
        description: 'Hot drinks and detox juices, Churros, Egg and tomato pan, Mini Baghrir served with amlou and fresh fruit, Paissar (broad bean and pea puree), Bread, Fresh cheese, Confit tomatoes.',
        image: '/Petitdéjeuner_Brunch/Tangis.png'
      },
      { 
        name: 'Renne Pancake', 
        price: '50 DHS', 
        components: 'Une boisson chaude au chocolat au lait, jus d\'orange frais, pancakes à la banane et bœuf fumé',
        description: 'A hot chocolate milk drink, served with fresh orange juice, banana pancakes, and smoked beef.',
        image: '/Petitdéjeuner_Brunch/RennePancake.webp'
      }
    ]
  },
  brunchs: {
    title: 'LES BRUNCHS SIGNATURE LA MADELEINE',
    subtitle: '(Servis de 7h30 à 16h)',
    items: [
      {
        name: 'Brunch Andalou',
        price: '120 DHS',
        components: 'Boisson chaude & jus d\'orange, Pain grillé, Tortilla, Fromage et charcuterie, Purée de tomate aux herbes fines, Huile d\'olive & ail, Fromage blanc au thym, Salade de fruits, Cake du jour',
        description: 'Hot drink and orange juice, Toast, Tortilla, Cheese and cold cuts, Tomato puree with herbs, Olive oil & garlic, Cottage cheese with thyme, Fruit salad, Cake of the day.',
        image: '/Petitdéjeuner_Brunch/Andalou.png'
      },
      {
        name: 'Le Croissant Bénédictin',
        price: '125 DHS',
        components: 'Boisson chaude & jus d\'orange, Croissant salé artisanal, Œufs brouillés, Jambon de dinde, Cream cheese, Cake du jour, Quiche aux épinards, Yaourt & fruits frais',
        description: 'Hot drink and orange juice, artisanal savory croissant, scrambled eggs, turkey ham, cream cheese, cake of the day, spinach quiche, yogurt & fresh fruit',
        image: '/Petitdéjeuner_Brunch/Croissant_Benidictain.png'
      },
      {
        name: 'Brunch Soleil du Sud',
        price: '130 DHS',
        components: 'Boisson chaude & jus d\'orange, Bissara, Tajine de khlii, Assortiment de pains et galettes : batbout, harcha, msemen, churro, Beurre & miel, Baghrir servi avec amlou et fruits frais, Raib à l\'huile d\'argan et fruits secs',
        description: 'Hot drink & orange juice, Bissara, Khlii tajine, Assortment of breads and flatbreads: batbout, harcha, msemen, churro, Butter & honey, Baghrir served with amlou and fresh fruit, Raib with argan oil and dried fruit.',
        image: '/Petitdéjeuner_Brunch/Brunch_Soleil_du_Sud.PNG'
      },
      {
        name: '🇺🇸 La Belle Américaine',
        price: '135 DHS',
        components: 'Boisson chaude & jus d\'orange, Salade Cobb, Toast gratiné avec bacon halal, saucisse, œufs au plat, champignons poêlés, tomates confites et hash browns, Pancakes au sirop d\'érable, Yaourt au granola & fruits frais',
        description: 'Hot drink & orange juice, Cobb salad, toast with halal bacon, sausage, fried eggs, sautéed mushrooms, sun-dried tomatoes and hash browns, pancakes with maple syrup, yogurt with granola & fresh fruit.',
        image: '/breakfast-americaine.jpg'
      },
      {
        name: 'Brunch Évasion Nordique',
        price: '135 DHS',
        components: 'Boisson chaude & jus d\'orange frais, Tartine aux graines garnie de cream cheese, saumon fumé, guacamole maison, œufs pochés et sauce hollandaise, Quiche aux épinards, Yaourt grec accompagné de granola et de fruits frais',
        description: 'Hot drink & fresh orange juice, Seeded toast topped with cream cheese, smoked salmon, homemade guacamole, poached eggs and hollandaise sauce, Spinach quiche, Greek yogurt with granola and fresh fruit',
        image: '/breakfast_nordique.jpg'
      },
      {
        name: 'Fiesta Latina',
        price: '135 DHS',
        components: 'Boisson chaude accompagnée d\'un jus d\'orange frais, un trio de tacos, burrito ou quesadillas aux œufs, généreusement garnis de viande hachée, fromage fondant, haricots rouges et avocat, soupe de tomate légèrement épicée, pancakes façon tacos, verrine sucrée',
        description: 'Hot beverage and fresh orange juice, a trio of tacos, burrito or quesadillas filled with eggs, seasoned minced meat, melted cheese, red beans and avocado. This flavorful selection is enhanced with a mildly spiced tomato soup, taco-style pancakes topped with seasonal fruits and whipped cream, and a sweet dessert verrine to finish on a delicious note.',
        image: '/Fiesta_Latina.webp'
      },
      {
        name: 'Mkila Royale aux fruits de mer',
        price: '140 DHS',
        components: 'Boisson chaude & jus d\'orange, Une mkila généreuse revisitée en version marine: crevettes, calamars et moules sautés délicatement aux herbes fraîches, laitue, trois petits choux salés, Yaourt maison & fruits frais',
        description: 'Hot drink & orange juice, A generous mkila revisited in a seafood version: prawns, squid and mussels delicately sautéed with fresh herbs, lettuce, three small savory choux pastry, Homemade yogurt &Fresh fruit.',
        image: '/brunch-mkila.webp'
      },
      {
        name: 'Brunch Duo Americana',
        price: '220 DHS',
        components: 'Un brunch généreux et élégant, composé d\'un club sandwich au poulet rôti et bacon, des choux salés, accompagné d\'un pancake salé nappé de sirop d\'érable et servi avec des œufs au plat. Le tout s\'accompagne d\'une salade verte à l\'avocat, relevée d\'une vinaigrette maison, ainsi qu\'une verrine de graines de chia et cake à la banane. Boissons incluses: deux boissons chaudes au choix, deux eaux minérales 33cl et deux jus d\'orange frais.',
        description: 'A generous and elegant brunch, featuring a roast chicken and bacon club sandwich, savory cabbage rolls, a savory pancake drizzled with maple syrup, and fried eggs. This is accompanied by a green salad with avocado, dressed with homemade vinaigrette, and a small glass of chia seeds and banana cake for a light and refreshing touch.Drinks included: two hot beverages of your choice, two 33cl bottles of mineral water, and two fresh orange juices.',
        image: '/brunch-duo.webp'
      }
    ]
  }
};

function Menu() {
  const [selectedCategory, setSelectedCategory] = useState('boissons');
  const [showScrollButton, setShowScrollButton] = useState(false);

  // Effet pour détecter le scroll et afficher/masquer le bouton
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      
      // Afficher le bouton quand l'utilisateur a scrollé vers le bas de plus de 300px
      setShowScrollButton(scrollTop > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

    // Fonction pour rendre les boissons avec design famille
  const renderDrinksMenuItems = (data) => {
    const scrollToFamily = (familyKey) => {
      const element = document.getElementById(`family-${familyKey}`);
      if (element) {
        element.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
      }
    };

    return (
      <div className="boissons-container">
        {/* Navigation rapide des familles */}
        <div className="family-navigation">
          <h3 className="family-nav-title">Navigation Rapide</h3>
          <div className="family-nav-grid">
            {Object.entries(data).map(([key, category]) => (
              <button
                key={key}
                className="family-nav-btn"
                onClick={() => scrollToFamily(key)}
                title={category.title}
              >
                <img 
                  src={asset(familyIcons[key])} 
                  alt={category.title}
                  className="family-nav-icon"
                />
                <span>{category.title}</span>
              </button>
            ))}
          </div>
        </div>

        <ul className="boissons-list">
          {Object.entries(data).map(([key, category]) => (
            <li key={key} id={`family-${key}`} className="drink-family">
              {/* Header de la famille avec image */}
              <div className="family-header">
                <div className="family-content">
                  <h2 className="family-title">{category.title}</h2>
                  <p className="family-subtitle">
                    {category.items.length} boisson{category.items.length > 1 ? 's' : ''} disponible{category.items.length > 1 ? 's' : ''}
                  </p>
                </div>
                <img 
                  src={asset(familyImages[key])} 
                  alt={category.title}
                  className="family-bg-image"
                />
              </div>
              
              {/* Menu des boissons de la famille */}
              <div className="family-menu">
                <div className="family-items-grid">
                  {category.items.map((item, index) => (
                    <div key={index} className="family-item">
                      {item.isNew && <div className="new-badge">NEW</div>}
                      <div className="family-item-name">{item.name}</div>
                      <div className="family-item-price">{item.price}</div>
                      <div className="family-item-description">{item.description}</div>
                    </div>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    );
  };

  // Fonction pour rendre le menu Petit-déjeuner & Brunch avec sous-catégories
  const renderPetitDejeunerBrunchMenu = (data) => {
    const scrollToFamily = (familyKey) => {
      const element = document.getElementById(`family-${familyKey}`);
      if (element) {
        element.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
      }
    };

    return (
      <div className="boissons-container">
        {/* Navigation rapide */}
        <div className="boissons-navigation petit-dejeuner-brunch">
          <div className="boissons-families">
            {Object.entries(data).map(([key, family]) => (
              <button
                key={key}
                className="boissons-family-btn"
                onClick={() => scrollToFamily(key)}
              >
                <div className="family-icon">
                  <img src={asset(familyIcons[key])} alt={family.title} />
                </div>
                <span className="family-name">
                  {key === 'brunchs' ? 'Brunchs' : 
                   key === 'menuEnfant' ? 'Menu Enfant' : 
                   family.title.split(' ')[0]}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Contenu des familles */}
        {Object.entries(data).map(([key, family]) => (
          <div key={key} id={`family-${key}`} className="boissons-category">
            <h3 className="boissons-category-title">{family.title}</h3>
            {family.subtitle && <p className="boissons-category-subtitle">{family.subtitle}</p>}
            <ul className="boissons-list">
              {family.items.map((item, index) => (
                <li key={index} className="boissons-item">
                  {item.isNew && <div className="new-badge">NEW</div>}
                  <div className="item-main">
                    {item.image && (
                    <div className="item-image">
                      <img src={asset(item.image)} alt={item.name} />
                    </div>
                    )}
                    <div className="item-content">
                      <div className="item-content-main">
                        <div className="item-name">{item.name}</div>
                        {item.components && <div className="item-components">{item.components}</div>}
                        <div className="item-description">{item.description}</div>
                      </div>
                      <div className="item-price">{item.price}</div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    );
  };

  // Fonction pour rendre le menu Déjeuner & Dîner avec navigation rapide
  const renderDejeunerDinerMenu = (data) => {
    const scrollToFamily = (familyKey) => {
      const element = document.getElementById(`family-${familyKey}`);
      if (element) {
        element.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
      }
    };

    return (
      <div className="boissons-container">
        {/* Navigation rapide */}
        <div className="boissons-navigation">
          <div className="boissons-families">
            {Object.entries(data).map(([key, family]) => (
              <button
                key={key}
                className="boissons-family-btn"
                onClick={() => scrollToFamily(key)}
              >
                <div className="family-icon">
                  <img src={asset(familyIcons[key])} alt={family.title} />
                </div>
                <span className="family-name">
                  {key === 'menuEnfant' ? 'Menu Enfant' : family.title.split(' ')[0]}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Contenu des familles */}
        {Object.entries(data).map(([key, family]) => (
          <div key={key} id={`family-${key}`} className="boissons-category">
            <h3 className="boissons-category-title">{family.title}</h3>
            {family.subtitle && <p className="boissons-category-subtitle">{family.subtitle}</p>}
            <ul className="boissons-list">
              {family.items.map((item, index) => (
                <li key={index} className="boissons-item">
                  {item.isNew && <div className="new-badge">NEW</div>}
                  <div className="item-main">
                    {item.image && (
                    <div className="item-image">
                      <img src={asset(item.image)} alt={item.name} />
                    </div>
                    )}
                    <div className="item-content">
                      <div className="item-content-main">
                        <div className="item-name">{item.name}</div>
                        {item.components && <div className="item-components">{item.components}</div>}
                        <div className="item-description">{item.description}</div>
                      </div>
                      <div className="item-price">{item.price}</div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    );
  };

  // Fonction pour rendre le menu Goûter
  const renderMenuRamadan = (data) => {
    return (
      <div className="menu-ramadan-container ramadan-decor">
        <div className="ramadan-inner">
          <div className="ramadan-header">
            <div className="ramadan-ornament" aria-hidden="true">
              <svg width="86" height="86" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2c.9 0 1.77.19 2.55.54C15.88 3.1 16.8 3 17.76 3c1.35 0 2.66.26 3.85.75C20.98 6.06 22 8.45 22 11c0 5.52-4.48 10-10 10S2 16.52 2 11c0-2.55 1.02-4.94 2.39-6.25C5.59 3.26 6.9 3 8.24 3c.97 0 1.89.1 2.67.54C10.23 2.19 11.1 2 12 2z" fill="#0a5a7a"/>
                <circle cx="17" cy="7" r="1.8" fill="#fff" opacity="0.9"/>
              </svg>
            </div>
            <div className="ramadan-arabic" dir="rtl">رمضان مبارك مع أمريكانا</div>
          </div>
          <h2 className="ramadan-title">À TABLE</h2>
          <br />
          <br />
          <div className="ramadan-subtitle"><strong>Base 75 DH</strong></div>
          <p className="ramadan-text">Les classiques du ramadan: Sellou, Chebaki, Dattes, Confiture, Jben, Miel, Briouate amandes, Grissat, Cigares au riz, Pain. Les incontournables: Lait, jus d'orange, boisson chaude au choix, bouteille d'eau</p>
          <p className="ramadan-choices"><strong>2 CHOIX à 50 DH / 3 CHOIX à 70 DH / au-delà de 3, 20DH par choix supplémentaire</strong></p>

          <div className="ramadan-lists">
            {Object.entries(data).map(([sectionKey, section]) => (
              <div key={sectionKey} className={`ramadan-section`} id={`family-${sectionKey}`}>
                <h3 className="ramadan-section-title">{section.title}</h3>
                <ul className="ramadan-items">
                  {section.items.map((it, idx) => (
                    <li key={idx} className="ramadan-item">{it.name}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="ramadan-image-wrap">
            <img src={asset('/Ramadan.jpeg')} alt="Menu Ramadan" className="ramadan-image" />
          </div>
        </div>
      </div>
    );
  };

  const renderGouterMenu = (data) => {
    return (
      <div className="boissons-container">
        <ul className="boissons-list">
          {Object.entries(data).map(([key, category]) => (
            <li key={key} id={`family-${key}`} className="drink-family">
              {/* Header de la famille */}
              <div className="family-header">
                <div className="family-content">
                  <h2 className="family-title">{category.title}</h2>
                  {category.subtitle && (
                    <p className="family-subtitle">{category.subtitle}</p>
                  )}
                  <p className="family-subtitle">
                    {category.items.length} formule{category.items.length > 1 ? 's' : ''} disponible{category.items.length > 1 ? 's' : ''}
                  </p>
                </div>
              </div>
              
              {/* Menu des formules */}
              <div className="family-menu">
                <div className="family-items-grid">
                  {category.items.map((item, index) => (
                    <div key={index} className="family-item">
                      <div className="family-item-name">{item.name}</div>
                      <div className="family-item-price">{item.price}</div>
                      <div className="family-item-description">{item.components}</div>
                    </div>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    );
  };

  // Fonction pour rendre le menu Sucrés avec navigation rapide
  const renderSucresMenu = (data) => {
    const scrollToFamily = (familyKey) => {
      const element = document.getElementById(`family-${familyKey}`);
      if (element) {
        element.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
      }
    };

    return (
      <div className="boissons-container">
        {/* Navigation rapide */}
        <div className="boissons-navigation">
          <div className="boissons-families">
            {Object.entries(data).map(([key, family]) => (
              <button
                key={key}
                className="boissons-family-btn"
                onClick={() => scrollToFamily(key)}
              >
                <div className="family-icon">
                  <img src={asset(familyIcons[key])} alt={family.title} />
                </div>
                <span className="family-name">
                  {key === 'bubbleWaffle' ? 'Cône Bubble' : 
                   key === 'crepes' ? 'Crêpes' : 
                   key === 'pancakes' ? 'Pancakes' : 
                   key === 'puffPastry' ? 'Pâte Feuilletée' : 
                   key === 'toShare' ? 'À Partager' : 
                   key === 'sticks' ? 'Sticks' : 
                   key === 'brookie' ? 'Brookie' : 
                   key === 'cups' ? 'Coupes' : 
                   key === 'cakes' ? 'Gâteaux' : 
                   family.title.split(' ')[0]}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Contenu des familles */}
        {Object.entries(data).map(([key, family]) => (
          <div key={key} id={`family-${key}`} className="boissons-category">
            <h3 className="boissons-category-title">{family.title}</h3>
            {family.subtitle && <p className="boissons-category-subtitle">{family.subtitle}</p>}
            <ul className="boissons-list">
              {family.items.map((item, index) => (
                <li key={index} className="boissons-item">
                  {item.isNew && <div className="new-badge">NEW</div>}
                  <div className="item-main">
                    {item.image && (
                    <div className="item-image">
                      <img src={asset(item.image)} alt={item.name} />
                    </div>
                    )}
                    <div className="item-content">
                      <div className="item-content-main">
                        <div className="item-name">{item.name}</div>
                        {item.components && <div className="item-components">{item.components}</div>}
                        <div className="item-description">{item.description}</div>
                      </div>
                      <div className="item-price">{item.price}</div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="page-content">
      <div className="menu-header">
        <div className="menu-brand">Americana</div>
        <h1 className="menu-title">OUR MENU</h1>
      </div>
      
      <div className="menu-categories-bar sticky-navigation">
        {categories.map((cat) => (
          <button
            key={cat.key}
            className={`menu-category-btn${selectedCategory === cat.key ? ' selected' : ''}`}
            onClick={() => setSelectedCategory(cat.key)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Navigation rapide sticky pour toutes les catégories */}
      {selectedCategory === 'boissons' && (
        <div className="sticky-family-navigation">
          <div className="sticky-family-nav-content">
            <h4 className="sticky-family-nav-title">Navigation Rapide</h4>
            <div className="sticky-family-nav-grid">
              {Object.entries(boissonsData).map(([key, category]) => (
                <button
                  key={key}
                  className="sticky-family-nav-btn"
                  onClick={() => {
                    const element = document.getElementById(`family-${key}`);
                    if (element) {
                      element.scrollIntoView({ 
                        behavior: 'smooth',
                        block: 'start'
                      });
                    }
                  }}
                  title={category.title}
                >
                  <img 
                    src={asset(familyIcons[key])} 
                    alt={category.title}
                    className="sticky-family-nav-icon"
                  />
                  <span>{category.title}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {selectedCategory === 'petit-dejeuner-brunch' && (
        <div className="sticky-family-navigation">
          <div className="sticky-family-nav-content">
            <h4 className="sticky-family-nav-title">Navigation Rapide</h4>
            <div className="sticky-family-nav-grid">
              {Object.entries(petitDejeunerBrunchData).map(([key, category]) => (
                <button
                  key={key}
                  className="sticky-family-nav-btn"
                  onClick={() => {
                    const element = document.getElementById(`family-${key}`);
                    if (element) {
                      element.scrollIntoView({ 
                        behavior: 'smooth',
                        block: 'start'
                      });
                    }
                  }}
                  title={category.title}
                >
                  <img 
                    src={asset(familyIcons[key])} 
                    alt={category.title}
                    className="sticky-family-nav-icon"
                  />
                  <span>{category.title}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {selectedCategory === 'dejeuner-diner' && (
        <div className="sticky-family-navigation">
          <div className="sticky-family-nav-content">
            <h4 className="sticky-family-nav-title">Navigation Rapide</h4>
            <div className="sticky-family-nav-grid">
              {Object.entries(dejeunerDinerData).map(([key, category]) => (
                <button
                  key={key}
                  className="sticky-family-nav-btn"
                  onClick={() => {
                    const element = document.getElementById(`family-${key}`);
                    if (element) {
                      element.scrollIntoView({ 
                        behavior: 'smooth',
                        block: 'start'
                      });
                    }
                  }}
                  title={category.title}
                >
                  <img 
                    src={asset(familyIcons[key])} 
                    alt={category.title}
                    className="sticky-family-nav-icon"
                  />
                  <span>{category.title}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* No sticky navigation for Menu Ramadan - simple presentation only */}

      {selectedCategory === 'gouter' && (
        <div className="sticky-family-navigation">
          <div className="sticky-family-nav-content">
            <h4 className="sticky-family-nav-title">Navigation Rapide</h4>
            <div className="sticky-family-nav-grid">
              {Object.entries(gouterData).map(([key, category]) => (
                <button
                  key={key}
                  className="sticky-family-nav-btn"
                  onClick={() => {
                    const element = document.getElementById(`family-${key}`);
                    if (element) {
                      element.scrollIntoView({ 
                        behavior: 'smooth',
                        block: 'start'
                      });
                    }
                  }}
                  title={category.title}
                >
                  <img 
                    src={asset(familyIcons[key])} 
                    alt={category.title}
                    className="sticky-family-nav-icon"
                  />
                  <span>{category.title}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {selectedCategory === 'sucres' && (
        <div className="sticky-family-navigation">
          <div className="sticky-family-nav-content">
            <h4 className="sticky-family-nav-title">Navigation Rapide</h4>
            <div className="sticky-family-nav-grid">
              {Object.entries(sucresData).map(([key, category]) => (
                <button
                  key={key}
                  className="sticky-family-nav-btn"
                  onClick={() => {
                    const element = document.getElementById(`family-${key}`);
                    if (element) {
                      element.scrollIntoView({ 
                        behavior: 'smooth',
                        block: 'start'
                      });
                    }
                  }}
                  title={category.title}
                >
                  <img 
                    src={asset(familyIcons[key])} 
                    alt={category.title}
                    className="sticky-family-nav-icon"
                  />
                  <span>{category.title}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
      
      <div className="menu-category-content">
        {selectedCategory === 'boissons' && renderDrinksMenuItems(boissonsData)}
        {selectedCategory === 'petit-dejeuner-brunch' && renderPetitDejeunerBrunchMenu(petitDejeunerBrunchData)}
        {selectedCategory === 'dejeuner-diner' && renderDejeunerDinerMenu(dejeunerDinerData)}
        {selectedCategory === 'menu-ramadan' && renderMenuRamadan(menuRamadanData)}
        {selectedCategory === 'gouter' && renderGouterMenu(gouterData)}
        {selectedCategory === 'sucres' && renderSucresMenu(sucresData)}
      </div>
      
      {/* Bouton de retour vers le haut */}
      {showScrollButton && (
        <button 
          className="scroll-to-top-btn"
          onClick={() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          title="Retour vers le haut"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M12 19V5M5 12L12 5L19 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      )}
    </div>
  );
}

export default Menu; 
