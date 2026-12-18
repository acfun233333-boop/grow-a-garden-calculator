window.GAG_DATA = {
  crops: [
    { id: "candy_blossom", name: "Candy Blossom", rarity: "Divine", baseValue: 100000, baseWeight: 3.0, category: "Event" },
    { id: "bone_blossom", name: "Bone Blossom", rarity: "Transcendent", baseValue: 175000, baseWeight: 3.0, category: "Event" },
    { id: "sunflower", name: "Sunflower", rarity: "Divine", baseValue: 160000, baseWeight: 16.5, category: "Flower" },
    { id: "dragon_pepper", name: "Dragon Pepper", rarity: "Divine", baseValue: 88888, baseWeight: 6.0, category: "Event" },
    { id: "honeysuckle", name: "Honeysuckle", rarity: "Mythical", baseValue: 100000, baseWeight: 12.0, category: "Flower" },
    { id: "elephant_ears", name: "Elephant Ears", rarity: "Prismatic", baseValue: 77000, baseWeight: 18.0, category: "Summer" },
    { id: "moon_blossom", name: "Moon Blossom", rarity: "Divine", baseValue: 66666, baseWeight: 3.0, category: "Night" },
    { id: "hive_fruit", name: "Hive Fruit", rarity: "Divine", baseValue: 62000, baseWeight: 8.0, category: "Event" },
    { id: "sugar_apple", name: "Sugar Apple", rarity: "Prismatic", baseValue: 48000, baseWeight: 9.0, category: "Shop" },
    { id: "ember_lily", name: "Ember Lily", rarity: "Prismatic", baseValue: 66666, baseWeight: 12.0, category: "Shop" },
    { id: "beanstalk", name: "Beanstalk", rarity: "Prismatic", baseValue: 28000, baseWeight: 10.0, category: "Shop" },
    { id: "moon_mango", name: "Moon Mango", rarity: "Celestial", baseValue: 50000, baseWeight: 15.0, category: "Night" },
    { id: "moon_melon", name: "Moon Melon", rarity: "Mythical", baseValue: 18000, baseWeight: 8.0, category: "Night" },
    { id: "mushroom", name: "Mushroom", rarity: "Divine", baseValue: 151000, baseWeight: 25.0, category: "Shop" },
    { id: "cacao", name: "Cacao", rarity: "Divine", baseValue: 12000, baseWeight: 8.0, category: "Shop" },
    { id: "pepper", name: "Pepper", rarity: "Divine", baseValue: 8000, baseWeight: 5.0, category: "Shop" },
    { id: "grape", name: "Grape", rarity: "Divine", baseValue: 7850, baseWeight: 3.0, category: "Shop" },
    { id: "mango", name: "Mango", rarity: "Mythical", baseValue: 6500, baseWeight: 15.0, category: "Shop" },
    { id: "dragon_fruit", name: "Dragon Fruit", rarity: "Mythical", baseValue: 4750, baseWeight: 12.0, category: "Shop" },
    { id: "feijoa", name: "Feijoa", rarity: "Divine", baseValue: 13000, baseWeight: 10.0, category: "Summer" },
    { id: "loquat", name: "Loquat", rarity: "Divine", baseValue: 8000, baseWeight: 6.5, category: "Summer" },
    { id: "rosy_delight", name: "Rosy Delight", rarity: "Divine", baseValue: 69000, baseWeight: 10.0, category: "Summer" },
    { id: "travelers_fruit", name: "Traveler's Fruit", rarity: "Divine", baseValue: 59000, baseWeight: 15.0, category: "Summer" },
    { id: "cactus", name: "Cactus", rarity: "Mythical", baseValue: 3400, baseWeight: 7.0, category: "Shop" },
    { id: "coconut", name: "Coconut", rarity: "Mythical", baseValue: 400, baseWeight: 14.0, category: "Shop" },
    { id: "peach", name: "Peach", rarity: "Mythical", baseValue: 300, baseWeight: 2.0, category: "Shop" },
    { id: "pineapple", name: "Pineapple", rarity: "Mythical", baseValue: 2000, baseWeight: 3.0, category: "Summer" },
    { id: "bamboo", name: "Bamboo", rarity: "Legendary", baseValue: 4000, baseWeight: 4.0, category: "Shop" },
    { id: "watermelon", name: "Watermelon", rarity: "Legendary", baseValue: 3000, baseWeight: 7.0, category: "Shop" },
    { id: "pumpkin", name: "Pumpkin", rarity: "Legendary", baseValue: 3400, baseWeight: 8.0, category: "Shop" },
    { id: "apple", name: "Apple", rarity: "Legendary", baseValue: 275, baseWeight: 3.0, category: "Shop" },
    { id: "corn", name: "Corn", rarity: "Rare", baseValue: 40, baseWeight: 2.0, category: "Shop" },
    { id: "tomato", name: "Tomato", rarity: "Rare", baseValue: 30, baseWeight: 0.5, category: "Shop" },
    { id: "daffodil", name: "Daffodil", rarity: "Rare", baseValue: 1000, baseWeight: 0.2, category: "Flower" },
    { id: "orange_tulip", name: "Orange Tulip", rarity: "Uncommon", baseValue: 850, baseWeight: 0.05, category: "Flower" },
    { id: "blueberry", name: "Blueberry", rarity: "Uncommon", baseValue: 20, baseWeight: 0.2, category: "Shop" },
    { id: "strawberry", name: "Strawberry", rarity: "Common", baseValue: 15, baseWeight: 0.3, category: "Shop" },
    { id: "carrot", name: "Carrot", rarity: "Common", baseValue: 20, baseWeight: 0.275, category: "Shop" }
  ],

  variants: [
    { id: "normal", name: "Normal", mult: 1 },
    { id: "gold", name: "Gold", mult: 20 },
    { id: "rainbow", name: "Rainbow", mult: 50 }
  ],

  // group defines mutually exclusive environmental mutations in-game
  mutations: [
    { id: "dawnbound", name: "Dawnbound", mult: 150, source: "Sun God (Sunflower)", group: null },
    { id: "voidtouched", name: "Voidtouched", mult: 135, source: "Black Hole Admin Event", group: null },
    { id: "disco", name: "Disco", mult: 125, source: "Disco Admin / Disco Bee", group: null },
    { id: "meteoric", name: "Meteoric", mult: 125, source: "Meteor Strike Event", group: null },
    { id: "celestial", name: "Celestial", mult: 120, source: "Meteor Shower", group: null },
    { id: "shocked", name: "Shocked", mult: 100, source: "Thunderstorm / Lightning Rod", group: null },
    { id: "paradisal", name: "Paradisal", mult: 100, source: "Verdant + Sundried", group: "heat" },
    { id: "sundried", name: "Sundried", mult: 85, source: "Heatwave Weather", group: "heat" },
    { id: "alienlike", name: "Alienlike", mult: 100, source: "Alien Invasion Event", group: null },
    { id: "galactic", name: "Galactic", mult: 120, source: "Space Travel Event", group: null },
    { id: "aurora", name: "Aurora", mult: 90, source: "Aurora Borealis Weather", group: null },
    { id: "ancientamber", name: "AncientAmber", mult: 50, source: "Aged Amber Mutation", group: "amber" },
    { id: "zombified", name: "Zombified", mult: 25, source: "Chicken Zombie Pet", group: null },
    { id: "molten", name: "Molten", mult: 25, source: "Volcano Admin Event", group: null },
    { id: "oldamber", name: "OldAmber", mult: 20, source: "Aged Amber (24h)", group: "amber" },
    { id: "tempestuous", name: "Tempestuous", mult: 12, source: "Windstruck + Twisted", group: "wind" },
    { id: "frozen", name: "Frozen", mult: 10, source: "Wet + Chilled / Frost", group: "water" },
    { id: "cooked", name: "Cooked", mult: 10, source: "Cooked Owl Pet", group: "cook" },
    { id: "amber", name: "Amber", mult: 10, source: "Amber Spray / Raptor", group: "amber" },
    { id: "plasma", name: "Plasma", mult: 5, source: "Laser Admin Event", group: null },
    { id: "heavenly", name: "Heavenly", mult: 5, source: "Floating Jandel Event", group: null },
    { id: "honeyglazed", name: "HoneyGlazed", mult: 5, source: "Honey Sprinkler / Bear Bee", group: null },
    { id: "twisted", name: "Twisted", mult: 5, source: "Tornado Weather", group: "wind" },
    { id: "burnt", name: "Burnt", mult: 4, source: "Cooked Owl (Burn)", group: "cook" },
    { id: "bloodlit", name: "Bloodlit", mult: 4, source: "Blood Moon Event", group: null },
    { id: "pollinated", name: "Pollinated", mult: 3, source: "Bee Swarm / Bee Pets", group: null },
    { id: "wet", name: "Wet", mult: 2, source: "Rain / Sprinkler", group: "water" },
    { id: "chilled", name: "Chilled", mult: 2, source: "Frost Weather", group: "water" },
    { id: "moonlit", name: "Moonlit", mult: 2, source: "Night Event", group: null },
    { id: "choc", name: "Choc", mult: 2, source: "Chocolate Sprinkler", group: null },
    { id: "windstruck", name: "Windstruck", mult: 2, source: "Windy Weather", group: "wind" }
  ],

  presets: [
    {
      id: "candy_god",
      label: "🍬 Max Candy Blossom",
      crop: "candy_blossom",
      weight: 18,
      variant: "rainbow",
      mutations: ["shocked", "celestial", "disco", "voidtouched", "frozen", "honeyglazed"]
    },
    {
      id: "sunflower_dawn",
      label: "🌻 Dawnbound Sunflower",
      crop: "sunflower",
      weight: 45,
      variant: "rainbow",
      mutations: ["dawnbound", "shocked", "celestial", "aurora", "frozen"]
    },
    {
      id: "bone_blossom",
      label: "🦴 God Bone Blossom",
      crop: "bone_blossom",
      weight: 22,
      variant: "rainbow",
      mutations: ["shocked", "celestial", "disco", "voidtouched", "paradisal", "ancientamber"]
    },
    {
      id: "moon_blossom",
      label: "🌙 Huge Moon Blossom",
      crop: "moon_blossom",
      weight: 15,
      variant: "gold",
      mutations: ["shocked", "celestial", "molten", "frozen", "bloodlit"]
    }
  ]
};
