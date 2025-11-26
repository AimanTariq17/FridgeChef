
import { Language, Recipe } from './types';
import React from 'react';

// SVG Icons
export const Icons = {
  Camera: () => React.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", strokeWidth: 1.5, stroke: "currentColor", className: "w-6 h-6" }, React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" }), React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z" })),
  Book: () => React.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", strokeWidth: 1.5, stroke: "currentColor", className: "w-6 h-6" }, React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" })),
  Globe: () => React.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", strokeWidth: 1.5, stroke: "currentColor", className: "w-6 h-6" }, React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M12.75 3.03v.568c0 .334.148.65.405.864l1.068.89c.442.369.535 1.01.216 1.49l-.51.766a2.25 2.25 0 01-1.161.886l-.143.048a1.107 1.107 0 00-.57 1.664c.369.555.169 1.307-.413 1.68l-1.225.956a1.263 1.263 0 01-1.21-1.798l.696-1.348a1.583 1.583 0 011.838-.766l.328.09c.478.13.987-.16 1.138-.646l.266-.856a.82.82 0 00-.73-1.048l-.427-.03a.5.5 0 01-.41-.837l.453-.68a.5.5 0 00.088-.415.5.5 0 00-.148-.255l-2.094-1.928M12 2.25c5.385 0 9.75 4.365 9.75 9.75s-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12 6.615 2.25 12 2.25z" })),
  Fire: () => React.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", strokeWidth: 1.5, stroke: "currentColor", className: "w-5 h-5 text-orange-500" }, React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" }), React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M12 18a3.75 3.75 0 00.495-7.467 5.99 5.99 0 00-1.925 3.546 5.974 5.974 0 01-2.133-1A3.75 3.75 0 0012 18z" })),
  Map: () => React.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", strokeWidth: 1.5, stroke: "currentColor", className: "w-5 h-5" }, React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" }), React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" })),
  ArrowLeft: () => React.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", strokeWidth: 1.5, stroke: "currentColor", className: "w-6 h-6" }, React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" })),
  Plus: () => React.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", strokeWidth: 1.5, stroke: "currentColor", className: "w-6 h-6" }, React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M12 4.5v15m7.5-7.5h-15" })),
  Close: () => React.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", strokeWidth: 1.5, stroke: "currentColor", className: "w-6 h-6" }, React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M6 18L18 6M6 6l12 12" })),
};

export const UI_TEXT = {
  [Language.ENGLISH]: {
    appTitle: "FridgeChef AI",
    scanTitle: "Scan",
    libraryTitle: "Cookbook",
    uploadBtn: "Snap or Upload Fridge Photo",
    analyzing: "Analyzing your fridge...",
    generating: "Cooking up a recipe...",
    calories: "Calories",
    protein: "Protein",
    carbs: "Carbs",
    fat: "Fat",
    ingredients: "Ingredients",
    instructions: "Instructions",
    findNearby: "Order Nearby",
    findingRestaurants: "Finding restaurants...",
    noRestaurants: "No restaurants found nearby matching this dish.",
    viewRecipe: "View Recipe",
    homeWelcome: "What's in your fridge?",
    homeSubtitle: "Let AI create a recipe for you.",
    startCooking: "Start Cooking",
    language: "Language",
    back: "Back",
    emptyLibrary: "No scanned recipes yet.",
    myScans: "My Scans",
    explore: "Explore Desi",
    exploreSubtitle: "Curated South Asian classics",
    addRecipe: "Add Recipe",
    allRegions: "All Regions",
    save: "Save Recipe",
    enterDetails: "Enter Details",
    recipeTitlePlaceholder: "Recipe Title (e.g. Chicken Biryani)",
    descPlaceholder: "Short description...",
    ingPlaceholder: "Rice, Chicken, Spices (comma separated)",
    instPlaceholder: "Step 1... Step 2...",
    cancel: "Cancel"
  },
  [Language.URDU]: {
    appTitle: "FridgeChef AI",
    scanTitle: "Scan",
    libraryTitle: "Cookbook",
    uploadBtn: "Fridge ki Tasveer Lein",
    analyzing: "Fridge check ho raha hai...",
    generating: "Recipe ban rahi hai...",
    calories: "Calories",
    protein: "Protein",
    carbs: "Carbs",
    fat: "Fat",
    ingredients: "Ajzaa",
    instructions: "Tarkeeb",
    findNearby: "Order Karein",
    findingRestaurants: "Restaurants dhoond rahe hain...",
    noRestaurants: "Is khanay ke qareebi restaurants nahi milay.",
    viewRecipe: "Recipe Dekhein",
    homeWelcome: "Fridge mein kya hai?",
    homeSubtitle: "AI aapko recipe batayega.",
    startCooking: "Shuru Karein",
    language: "Zaban",
    back: "Wapis",
    emptyLibrary: "Koi recipe nahi hai.",
    myScans: "Meri Scans",
    explore: "Desi Khanay",
    exploreSubtitle: "Mashhoor Pakwan",
    addRecipe: "Nayi Recipe",
    allRegions: "Sab Khanay",
    save: "Save Karein",
    enterDetails: "Tafseelat Likhein",
    recipeTitlePlaceholder: "Recipe ka naam (e.g. Chicken Biryani)",
    descPlaceholder: "Mukhtasir tafseel...",
    ingPlaceholder: "Chawal, Murghi, Masalay (comma lagayen)",
    instPlaceholder: "Step 1... Step 2...",
    cancel: "Band Karein"
  }
};

export const CATEGORIES = {
  PUNJAB: "Punjab",
  SINDH: "Sindh",
  KPK: "KPK",
  BALOCHISTAN: "Balochistan",
  KASHMIR: "Kashmir",
  GB: "Gilgit-Baltistan",
  MUGHLAI: "Mughlai",
  SOUTH_INDIA: "South Indian",
  BENGAL: "Bengali",
  SRI_LANKA: "Sri Lankan",
  NEPAL: "Nepali",
  STREET: "Street Food",
  DRINKS: "Drinks"
};

// --- DATA & RECIPE TEMPLATES ---

const RAW_DATA = [
  // PUNJAB
  { c: CATEGORIES.PUNJAB, n: "Chicken Karahi" },
  { c: CATEGORIES.PUNJAB, n: "Mutton Karahi" },
  { c: CATEGORIES.PUNJAB, n: "Butter Chicken" },
  { c: CATEGORIES.PUNJAB, n: "Sarson ka Saag" },
  { c: CATEGORIES.PUNJAB, n: "Makki di Roti" },
  { c: CATEGORIES.PUNJAB, n: "Murgh Cholay" },
  { c: CATEGORIES.PUNJAB, n: "Chana Masala" },
  { c: CATEGORIES.PUNJAB, n: "Aloo Matar" },
  { c: CATEGORIES.PUNJAB, n: "Punjabi Kadhi Pakora" },
  { c: CATEGORIES.PUNJAB, n: "Lahori Chargha" },
  { c: CATEGORIES.PUNJAB, n: "Lahori Fry Fish" },
  { c: CATEGORIES.PUNJAB, n: "Bhindi Masala" },
  { c: CATEGORIES.PUNJAB, n: "Tawa Chicken" },
  { c: CATEGORIES.PUNJAB, n: "Tawa Qeema" },
  // SINDH
  { c: CATEGORIES.SINDH, n: "Sindhi Biryani" },
  { c: CATEGORIES.SINDH, n: "Sindhi Pulao" },
  { c: CATEGORIES.SINDH, n: "Sai Bhaji" },
  { c: CATEGORIES.SINDH, n: "Sindhi Kadhi" },
  { c: CATEGORIES.SINDH, n: "Bhugal Gosht" },
  { c: CATEGORIES.SINDH, n: "Seyal Mani" },
  { c: CATEGORIES.SINDH, n: "Taryal Patata" },
  { c: CATEGORIES.SINDH, n: "Koki" },
  { c: CATEGORIES.SINDH, n: "Pallo Machi" },
  { c: CATEGORIES.SINDH, n: "Kutti Roti" },
  // KPK
  { c: CATEGORIES.KPK, n: "Chapli Kebab" },
  { c: CATEGORIES.KPK, n: "Kabuli Pulao" },
  { c: CATEGORIES.KPK, n: "Peshawari Charsi Karahi" },
  { c: CATEGORIES.KPK, n: "Shinwari Karahi" },
  { c: CATEGORIES.KPK, n: "Namkeen Gosht" },
  { c: CATEGORIES.KPK, n: "Dum Pukht" },
  { c: CATEGORIES.KPK, n: "Rosh" },
  { c: CATEGORIES.KPK, n: "Kabuli Mantu" },
  { c: CATEGORIES.KPK, n: "Lamb Tikka" },
  { c: CATEGORIES.KPK, n: "Afghani Boti" },
  // BALOCHISTAN
  { c: CATEGORIES.BALOCHISTAN, n: "Sajji" },
  { c: CATEGORIES.BALOCHISTAN, n: "Kaak Roti" },
  { c: CATEGORIES.BALOCHISTAN, n: "Landhi" },
  { c: CATEGORIES.BALOCHISTAN, n: "Balochi Tikka" },
  { c: CATEGORIES.BALOCHISTAN, n: "Balochi Pilaf" },
  { c: CATEGORIES.BALOCHISTAN, n: "Batair Fry" },
  // KASHMIR
  { c: CATEGORIES.KASHMIR, n: "Rogan Josh" },
  { c: CATEGORIES.KASHMIR, n: "Gushtaba" },
  { c: CATEGORIES.KASHMIR, n: "Yakhni" },
  { c: CATEGORIES.KASHMIR, n: "Kabab Kashmiri" },
  { c: CATEGORIES.KASHMIR, n: "Harissa" },
  { c: CATEGORIES.KASHMIR, n: "Dum Aloo" },
  { c: CATEGORIES.KASHMIR, n: "Kashmiri Biryani" },
  // GILGIT
  { c: CATEGORIES.GB, n: "Chapshuro" },
  { c: CATEGORIES.GB, n: "Mamtu" },
  { c: CATEGORIES.GB, n: "Gyal" },
  { c: CATEGORIES.GB, n: "Yak Meat Karahi" },
  { c: CATEGORIES.GB, n: "Diram Fitti" },
  // MUGHLAI
  { c: CATEGORIES.MUGHLAI, n: "Chicken Tikka" },
  { c: CATEGORIES.MUGHLAI, n: "Seekh Kebab" },
  { c: CATEGORIES.MUGHLAI, n: "Tandoori Chicken" },
  { c: CATEGORIES.MUGHLAI, n: "Mutton Korma" },
  { c: CATEGORIES.MUGHLAI, n: "Shahi Paneer" },
  { c: CATEGORIES.MUGHLAI, n: "Dal Makhani" },
  { c: CATEGORIES.MUGHLAI, n: "Rajma Masala" },
  { c: CATEGORIES.MUGHLAI, n: "Aloo Paratha" },
  { c: CATEGORIES.MUGHLAI, n: "Palak Paneer" },
  { c: CATEGORIES.MUGHLAI, n: "Malai Kofta" },
  { c: CATEGORIES.MUGHLAI, n: "Chicken Handi" },
  { c: CATEGORIES.MUGHLAI, n: "Murgh Musallam" },
  { c: CATEGORIES.MUGHLAI, n: "Naan" },
  { c: CATEGORIES.MUGHLAI, n: "Tandoori Roti" },
  // SOUTH INDIA
  { c: CATEGORIES.SOUTH_INDIA, n: "Masala Dosa" },
  { c: CATEGORIES.SOUTH_INDIA, n: "Idli" },
  { c: CATEGORIES.SOUTH_INDIA, n: "Sambar" },
  { c: CATEGORIES.SOUTH_INDIA, n: "Coconut Chutney" },
  { c: CATEGORIES.SOUTH_INDIA, n: "Chicken Chettinad" },
  { c: CATEGORIES.SOUTH_INDIA, n: "Hyderabadi Biryani" },
  { c: CATEGORIES.SOUTH_INDIA, n: "Rasam" },
  // BENGAL
  { c: CATEGORIES.BENGAL, n: "Bhuna Khichuri" },
  { c: CATEGORIES.BENGAL, n: "Kacchi Biryani" },
  { c: CATEGORIES.BENGAL, n: "Hilsa Fish Curry" },
  { c: CATEGORIES.BENGAL, n: "Aloor Dom" },
  { c: CATEGORIES.BENGAL, n: "Chingri Malai Curry" },
  // SRI LANKA
  { c: CATEGORIES.SRI_LANKA, n: "Kottu Roti" },
  { c: CATEGORIES.SRI_LANKA, n: "Pol Sambol" },
  { c: CATEGORIES.SRI_LANKA, n: "Sri Lankan Fish Curry" },
  { c: CATEGORIES.SRI_LANKA, n: "Egg Hoppers" },
  // NEPAL
  { c: CATEGORIES.NEPAL, n: "Dal Bhat" },
  { c: CATEGORIES.NEPAL, n: "Momo" },
  { c: CATEGORIES.NEPAL, n: "Gundruk Soup" },
  { c: CATEGORIES.NEPAL, n: "Sel Roti" },
  { c: CATEGORIES.NEPAL, n: "Aloo Tama" },
  // STREET FOOD
  { c: CATEGORIES.STREET, n: "Bun Kebab" },
  { c: CATEGORIES.STREET, n: "Chana Chat" },
  { c: CATEGORIES.STREET, n: "Dahi Baray" },
  { c: CATEGORIES.STREET, n: "Roll Paratha" },
  { c: CATEGORIES.STREET, n: "Chicken Shawarma" },
  { c: CATEGORIES.STREET, n: "Anday Wala Burger" },
  { c: CATEGORIES.STREET, n: "Fries with Masala" },
  { c: CATEGORIES.STREET, n: "Samosa" },
  { c: CATEGORIES.STREET, n: "Gol Gappay" },
  { c: CATEGORIES.STREET, n: "Dahi Bhalla" },
  { c: CATEGORIES.STREET, n: "Kulfi Falooda" },
  { c: CATEGORIES.STREET, n: "Jalebi" },
  { c: CATEGORIES.STREET, n: "Gola Ganda" },
  // DRINKS
  { c: CATEGORIES.DRINKS, n: "Masala Chai" },
  { c: CATEGORIES.DRINKS, n: "Doodh Patti" },
  { c: CATEGORIES.DRINKS, n: "Cardamom Milk" },
  { c: CATEGORIES.DRINKS, n: "Rooh Afza Sharbat" },
  { c: CATEGORIES.DRINKS, n: "Sattu Drink" },
  { c: CATEGORIES.DRINKS, n: "Sugarcane Juice" },
  { c: CATEGORIES.DRINKS, n: "Mango Lassi" },
  { c: CATEGORIES.DRINKS, n: "Falooda" },
  { c: CATEGORIES.DRINKS, n: "Badam Doodh" },
  { c: CATEGORIES.DRINKS, n: "Lemon Mint Soda" },
  { c: CATEGORIES.DRINKS, n: "Sweet Lassi" },
  { c: CATEGORIES.DRINKS, n: "Salted Lassi" },
  { c: CATEGORIES.DRINKS, n: "Rabri Doodh" },
  { c: CATEGORIES.DRINKS, n: "Thadal" },
  { c: CATEGORIES.DRINKS, n: "Kahwa" },
  { c: CATEGORIES.DRINKS, n: "Sheer Chai" },
  { c: CATEGORIES.DRINKS, n: "Balochi Kahwa" },
  { c: CATEGORIES.DRINKS, n: "Noon Chai" },
  { c: CATEGORIES.DRINKS, n: "Butter Tea" },
];

const generateImageUrl = (name: string) => {
  // Using Pollinations AI for reliable generative images based on the name. 
  // Adding random seed to avoid caching same image for different items with similar names if needed
  return `https://image.pollinations.ai/prompt/professional%20food%20photography%20of%20delicious%20${encodeURIComponent(name)}%20dish,%204k,%20highly%20detailed,%20soft%20lighting?width=800&height=600&nologo=true&seed=${Math.floor(Math.random()*1000)}`;
};

// Helper function to provide detailed instructions based on keywords
const getRecipeDetails = (name: string, category: string, isUrdu: boolean) => {
  const n = name.toLowerCase();
  
  const commonIngredients = isUrdu 
    ? ["Namak (Hasb-e-zaiqa)", "Lal Mirch Powder (1 tbsp)", "Haldi (1/2 tsp)", "Garam Masala (1 tsp)"] 
    : ["Salt (to taste)", "Red Chili Powder (1 tbsp)", "Turmeric (1/2 tsp)", "Garam Masala (1 tsp)"];

  // 1. BIRYANI / PULAO / RICE
  if (n.includes('biryani') || n.includes('pulao') || n.includes('rice') || n.includes('bhat')) {
    if (isUrdu) {
      return {
        ing: ["Basmati Chawal (2 cup, bheegay huay)", "Gosht/Chicken (1/2 kg)", "Dahi (1 cup)", "Tali hui pyaz (1 cup)", "Podina/Dhaniya", ...commonIngredients],
        inst: [
          "Chawalon ko 70% ubaal kar side par rakh dein.",
          "Aik alag pateelay mein tail garam karein aur gosht ko adrak lehsan paste ke sath fry karein.",
          "Dahi, masalay, aur tali hui pyaz shamil karein aur gosht galnay tak pakayen (Qorma tayyar karein).",
          "Ab teh (layer) lagayen: Pehlay Qorma, phir ublay huay chawal, phir podina aur zarda rang.",
          "Dhakkan band karke halki aanch par 20 minute dam dein.",
          "Garam garam raita ke sath paish karein."
        ]
      };
    }
    return {
      ing: ["Basmati Rice (2 cups, soaked)", "Meat/Chicken (1/2 kg)", "Yogurt (1 cup)", "Fried Onions (1 cup)", "Mint/Coriander", ...commonIngredients],
      inst: [
        "Boil soaked rice with whole spices until 70% cooked. Drain and set aside.",
        "In a separate pot, heat oil and fry meat with ginger-garlic paste until golden.",
        "Add yogurt, spices, and fried onions. Cook until meat is tender and oil separates (make the Korma).",
        "Layer the rice over the Korma. Top with mint leaves and saffron milk/food color.",
        "Cover tightly and steam cook (Dum) on very low heat for 20 minutes.",
        "Mix gently before serving hot with raita."
      ]
    };
  }

  // 2. KARAHI / KORMA / CURRY / HANDI
  if (n.includes('karahi') || n.includes('korma') || n.includes('handi') || n.includes('butter') || n.includes('gosht') || n.includes('chicken') || n.includes('masala')) {
    if (isUrdu) {
      return {
        ing: ["Gosht/Chicken (1 kg)", "Tamatar (4-5 adad)", "Adrak Lehsan Paste (2 tbsp)", "Hari Mirchein (4-5)", "Kasoori Methi", "Makhan/Cream (optional)", ...commonIngredients],
        inst: [
          "Wok ya Karahi mein tail garam karke gosht ko fry karein jab tak rang tabdeel na hojaye.",
          "Adrak lehsan paste shamil karein aur mazeed 2 minute bhunain.",
          "Tamatar aur masalay shamil karein. Dhak kar pakayen jab tak tamatar gal jayen.",
          "Tez aanch par pani khushk karein aur tail alag honay tak bhunain.",
          "Akhir mein hari mirchein, adrak aur kasoori methi se garnish karein.",
          "Naan ya roti ke sath garam paish karein."
        ]
      };
    }
    return {
      ing: ["Meat/Chicken (1 kg)", "Tomatoes (4-5 chopped)", "Ginger Garlic Paste (2 tbsp)", "Green Chilies (4-5)", "Dried Fenugreek Leaves", "Butter/Cream (optional)", ...commonIngredients],
      inst: [
        "Heat oil in a wok (Karahi) and fry the meat on high heat until it changes color.",
        "Add ginger-garlic paste and sauté for 2 minutes.",
        "Add chopped tomatoes and spices. Cover and cook until tomatoes soften.",
        "Cook on high heat to evaporate excess water until oil separates from the gravy.",
        "Garnish with julienne ginger, green chilies, and fenugreek leaves.",
        "Serve hot with fresh Naan or Roti."
      ]
    };
  }

  // 3. KEBAB / TIKKA / BBQ
  if (n.includes('kebab') || n.includes('tikka') || n.includes('boti') || n.includes('chargha') || n.includes('sajji') || n.includes('fish')) {
    if (isUrdu) {
      return {
        ing: ["Gosht/Chicken/Fish", "Dahi (1/2 cup)", "Lemon Juice (2 tbsp)", "Adrak Lehsan", "Tikka/Kebab Masala", "Tail/Makhan"],
        inst: [
          "Gosht par cuts lagayen aur tamam masalay, dahi aur lemon juice laga kar 2 ghantay marinate karein.",
          "BBQ grill par ya pan mein thora tail daal kar pakayen.",
          "Dono taraf se golden brown aur galnay tak pakayen.",
          "Agar pan mein bana rahay hain to koylay ka dhuwan (smoke) dein BBQ flavor ke liye.",
          "Chatni aur salad ke sath paish karein."
        ]
      };
    }
    return {
      ing: ["Meat/Chicken/Fish", "Yogurt (1/2 cup)", "Lemon Juice (2 tbsp)", "Ginger Garlic Paste", "Tikka/Kebab Masala", "Oil/Butter"],
      inst: [
        "Make cuts on the meat and marinate with yogurt, lemon juice, and all spices for at least 2 hours.",
        "Grill over charcoal or cook in a pan with a little oil.",
        "Cook until fully done and charred on the outside.",
        "If cooking in a pan, give coal smoke for an authentic BBQ flavor.",
        "Serve hot with mint chutney and fresh salad."
      ]
    };
  }

  // 4. BREAD (ROTI/NAAN)
  if (n.includes('roti') || n.includes('naan') || n.includes('paratha') || n.includes('kulcha')) {
    if (isUrdu) {
      return {
        ing: ["Atta/Maida (2 cup)", "Namak", "Pani (goondhnay ke liye)", "Ghee/Makkhan", "Dahi/Yeast (agar naan ho)"],
        inst: [
          "Attay mein namak aur pani mila kar naram goondh lein. 15 minute rest dein.",
          "Peda banayen aur roti bail lein.",
          "Garam taway par dalain aur dono taraf se sek lein.",
          "Parathay ke liye paraton mein ghee lagayen.",
          "Garam garam makkhan laga kar paish karein."
        ]
      };
    }
    return {
      ing: ["Wheat Flour/All-purpose Flour (2 cups)", "Salt", "Water (for kneading)", "Ghee/Butter", "Yogurt/Yeast (for Naan)"],
      inst: [
        "Mix flour and salt. Add water gradually to knead a soft dough. Rest for 15 mins.",
        "Divide into balls and roll out flat.",
        "Cook on a hot griddle (Tawa) until bubbles appear, then flip.",
        "For Parathas, apply ghee between layers before rolling.",
        "Brush with butter and serve immediately."
      ]
    };
  }

  // 5. DRINKS / CHAI / LASSI
  if (n.includes('chai') || n.includes('tea') || n.includes('kahwa') || n.includes('lassi') || n.includes('sharbat') || n.includes('juice') || n.includes('soda')) {
    if (isUrdu) {
      return {
        ing: ["Doodh/Pani", "Cheeni/Gur", "Patti/Tea Bags (Chai ke liye)", "Dahi (Lassi ke liye)", "Elaichi", "Baraf"],
        inst: [
          "Chai ke liye: Pani ubalain, patti aur elaichi dalain. Rang anay par doodh shamil karein aur pakayen.",
          "Lassi ke liye: Dahi, doodh aur cheeni ko blender mein baraf ke sath blend karein.",
          "Kahwa ke liye: Pani mein green tea aur elaichi daal kar ubalain.",
          "Thanda ya garam hasb-e-khwahish paish karein."
        ]
      };
    }
    return {
      ing: ["Milk/Water", "Sugar/Jaggery", "Tea Leaves (for Chai)", "Yogurt (for Lassi)", "Cardamom", "Ice"],
      inst: [
        "For Chai: Boil water with cardamom. Add tea leaves. Add milk and simmer until creamy.",
        "For Lassi: Blend yogurt, milk, and sugar with plenty of ice until frothy.",
        "For Kahwa: Boil water with green tea leaves and spices. Serve with nuts.",
        "Serve hot or chilled depending on the drink."
      ]
    };
  }

  // 6. SNACKS / STREET FOOD
  if (n.includes('samosa') || n.includes('chat') || n.includes('chaat') || n.includes('gol gappay') || n.includes('pakora') || n.includes('roll') || n.includes('burger')) {
    if (isUrdu) {
      return {
        ing: ["Aloo/Chana", "Puri/Papdi", "Imli ki Chatni", "Dahi", "Chaats Masala", "Pyaz/Tamatar"],
        inst: [
          "Filling tayyar karein (Aloo, chana, masalay mix karein).",
          "Platter mein base (Papdi/Samosa/Bhalla) rakhain.",
          "Upar se dahi, imli ki chatni aur hari chatni dalain.",
          "Chaat masala aur kati hui pyaz chirak dein.",
          "Fauran paish karein taakay soggy na ho."
        ]
      };
    }
    return {
      ing: ["Potatoes/Chickpeas", "Crispy Puris/Papdi", "Tamarind Chutney", "Yogurt", "Chaat Masala", "Onions/Tomatoes"],
      inst: [
        "Prepare the filling (boil potatoes/chickpeas and mix with spices).",
        "Arrange the base (Papdi, Samosa, or Bhalla) on a plate.",
        "Top generously with yogurt, tamarind chutney, and green chutney.",
        "Sprinkle chaat masala, chopped onions, and fresh coriander.",
        "Serve immediately for the best crunch."
      ]
    };
  }
  
  // DEFAULT GENERIC
  if (isUrdu) {
    return {
      ing: ["Main Ingredient (Gosht/Sabzi)", "Pyaz", "Tamatar", "Lehsan Adrak", ...commonIngredients],
      inst: [
        "Pateelay mein tail garam karein.",
        "Pyaz aur masalay fry karein.",
        "Main ingredient shamil karein aur galnay tak pakayen.",
        "Dhakkan dhak kar halki aanch par dam dein.",
        "Garam paish karein."
      ]
    };
  }
  return {
    ing: ["Main Ingredient (Meat/Veg)", "Onion", "Tomato", "Ginger Garlic", ...commonIngredients],
    inst: [
      "Heat oil in a pan.",
      "Sauté onions and spices until fragrant.",
      "Add the main ingredient and cook until tender.",
      "Simmer on low heat to blend flavors.",
      "Serve hot."
    ]
  };
};

const createStaticRecipe = (title: string, category: string, imageUrl: string, idSuffix: number): Recipe => {
  const details = getRecipeDetails(title, category, false);
  return {
    id: `static_${category}_${idSuffix}`,
    title,
    category,
    description: `Experience the authentic taste of ${title}, a beloved gem from the ${category} region. Rich in flavor and tradition.`,
    ingredients: details.ing,
    instructions: details.inst,
    nutrition: { calories: '450', protein: '25g', carbs: '40g', fat: '20g' },
    language: Language.ENGLISH,
    createdAt: 1700000000000,
    imageUrl
  };
};

const createStaticRecipeUrdu = (title: string, category: string, imageUrl: string, idSuffix: number): Recipe => {
  const details = getRecipeDetails(title, category, true);
  return {
    id: `static_${category}_${idSuffix}_ur`,
    title,
    category,
    description: `Asli zaiqa chakhein ${title} ka, jo ${category} ki pehchan hai.`,
    ingredients: details.ing,
    instructions: details.inst,
    nutrition: { calories: '450', protein: '25g', carbs: '40g', fat: '20g' },
    language: Language.URDU,
    createdAt: 1700000000000,
    imageUrl
  };
};

const EN_RECIPES = RAW_DATA.map((item, index) => 
  createStaticRecipe(
    item.n, 
    item.c, 
    generateImageUrl(item.n), 
    index
  )
);

const UR_RECIPES = RAW_DATA.map((item, index) => 
  createStaticRecipeUrdu(
    item.n, 
    item.c, 
    generateImageUrl(item.n), 
    index
  )
);

export const STATIC_RECIPES = {
  [Language.ENGLISH]: EN_RECIPES,
  [Language.URDU]: UR_RECIPES
};
