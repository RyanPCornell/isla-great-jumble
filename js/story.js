// ============================================================================
//  ISLA AND THE GREAT JUMBLE — THE STORY (game 3)
//  Spring, after the Bee. The first-ever Festival of Words is coming: every
//  world will host one round of a Grand Spelling Tour, ending at Thrum Park
//  with the Grand Bee. Then George opens a box marked "DO NOT OPEN. VERY EVIL,"
//  and out swirl the Jumblies, giggly little sprites that mix up every world
//  they touch. Somewhere behind them is a small gray sprite in a crooked crown
//  of toy blocks, who can't say a single real word...
// ============================================================================
window.STORY = (function () {
  var NAMES = {
    isla: "Isla", kuromi: "Kuromi", baku: "Baku", miffy: "Miffy", george: "George the Terrible", shoemi: "Shoe-mi",
    hermione: "Hermione", luna: "Luna", seven: "Seven", grace: "Dr. Grace", rocky: "Rocky", pikachu: "Pikachu",
    lionblaze: "Lionblaze", dovewing: "Dovewing", zero: "The Zero", bilbo: "Bilbo Baggins", ottoline: "Grandma Ottoline", weaver: "The Weaver",
    king: "The Jumble King", ziggy: "Ziggy", pip: "Pip", mom: "Mom", dad: "Dad", melody: "My Melody", firestar: "Firestar",
    jessie: "Jessie", james: "James", meowth: "Meowth", lapras: "Lapras", judge: "The Head Judge", announcer: "The Announcer",
  };
  var COLORS = {
    kuromi: "#ff4fa3", baku: "#a87aff", miffy: "#ff9a3a", george: "#ff7a2a", shoemi: "#b060ff", hermione: "#ffb84a", luna: "#9ad8ff",
    seven: "#7ad88a", grace: "#6ab0ff", rocky: "#ffb060", pikachu: "#ffe14a", lionblaze: "#ffd24a", dovewing: "#c8d8ff", zero: "#4a9aff", bilbo: "#8ad86a",
  };
  var CHEERS = {
    kuromi: ["K-U-R-O-M-I!", "Mwa-ha-ha!", "Too easy!", "That's MY girl!"], baku: ["Sorry! Yay!", "Slurp!", "Wonderful! Sorry!"],
    miffy: ["All right.", "That was lovely.", "Well done, Isla."], george: ["Tremble!", "That was EVIL! I mean... great!", "Mwa-ha-ha!"],
    shoemi: ["WHEEEEE!", "SOUP!", "BOUNCE!"], hermione: ["Brilliant!", "Textbook!", "Ten points to Isla!"], luna: ["How lovely.", "No Wrackspurts!", "Nicely done."],
    seven: ["Yes!", "Ravenskill rules!", "Pepper says croak!"], grace: ["Eureka!", "Fascinating!", "Science!"], rocky: ["Amaze! Amaze!", "Good, good!", "Fist my bump!"],
    pikachu: ["Pika pika!", "Pikaaa!", "Chu!"], lionblaze: ["ROAR!", "For the Clan!", "Gallop!"], dovewing: ["I heard that!", "Perfect!", "Yes!"],
    zero: ["Ten!", "Something!", "Hello, Isla."], bilbo: ["Marvelous!", "Splendid!", "Second breakfast!"],
  };
  var CLUES = {
    "arachnid": "A spider, a scorpion or a tick: anything with eight legs.", "solenodon": "A tiny Caribbean animal with a long nose.",
    "mysticetes": "The big baleen whales.", "porpoises": "Small cousins of the dolphins.", "stomatopods": "The mantis shrimp.", "annelids": "The worms.",
    "bogong moth": "A moth that flies across Australia by starlight.", "sensilla": "The tiny sensing hairs on insects.", "lactobacillus": "The good bacteria in yogurt.",
    "eponymous": "Named after a person.", "bioluminescence": "Light a living thing makes itself, like a firefly.", "chitinous": "Hard, like an insect's shell.",
    "vibrissae": "Whiskers.", "echolocation": "Finding things by listening to echoes, like a bat.", "euphemism": "A nice way of saying something not-so-nice.",
    "bildungsroman": "A story about a young person growing up.", "cerulean": "Deep sky blue.", "seminal": "Starting whole new kinds of ideas.",
    "phenomenon": "Something that happens that you can observe.", "hypothesis": "A scientist's best guess, ready to be tested.", "approximation": "A close guess, not exact.",
    "comprehensible": "Easy to understand.", "conspicuous": "Easy to notice.", "inanimate": "Not alive, like a chair.", "quizzically": "In a puzzled way.",
    "blithely": "Happily, without a care.", "persistent": "Never giving up.", "appetizing": "Tasty-looking.", "cuisine": "A style of cooking.",
    "enigmatic": "Mysterious.", "phantasmal": "Ghostly.", "innocuous": "Harmless.", "assemblage": "A collection gathered together.",
    "undulating": "Moving in waves.", "asymmetric": "Lopsided.", "torrential": "Pouring hard.", "panoramic": "A wide view of everything.",
    "perpendicular": "Meeting at a right angle.", "hemisphere": "Half of the Earth.", "increments": "Small steps.", "modish": "Fashionable.",
    "sauntered": "Walked in a slow, relaxed way.", "canter": "A horse's easy run.", "foliage": "Leaves.", "sentinels": "Guards who keep watch.",
    "credenza": "A low cabinet.", "settee": "A small sofa.", "chickadee": "A little round songbird.", "burnished": "Polished until it shines.",
    "finesse": "Skill and grace.", "generosity": "Being kind and giving.", "self-sufficient": "Not needing anybody's help.",
    "kelp": "A long seaweed.", "synthetic": "Made by people, not nature.", "marlin": "A big fish with a pointy nose.", "solidarity": "Standing together.",
    "integrity": "Doing the right thing, even when nobody is watching.", "cosmodrome": "A launch site for rockets.", "elliptical": "Shaped like a stretched circle.",
    "regolith": "The dusty soil on the moon.", "duende": "A wild, joyful spirit.", "persnickety": "Fussy about details.", "fickle": "Changing your mind a lot.",
    "jovial": "Cheerful.", "precedent": "Something that happened before, used as an example.", "elite": "The very best.", "woven": "Made by weaving threads.",
    "thimble": "A little metal cap for sewing.", "rendezvous": "A meeting place.", "meticulous": "Very careful about every detail.", "staccato": "Short, sharp notes.",
    "lunar": "About the moon.", "molten": "Melted by heat.", "rigid": "Stiff.", "reinstate": "To put something back the way it was.", "compromise": "Each side gives a little.",
    "initiation": "A ceremony to join a group.", "investment": "Putting something in now to get more later.", "pentathlete": "An athlete who does five events.",
    "hurdler": "A runner who jumps over hurdles.", "awning": "A cloth roof over a window or door.", "proclaim": "To announce loudly.", "compliment": "Something kind said about someone.",
    "lullaby": "A gentle song for sleeping.", "tissues": "Soft papers for your nose.", "granola": "Toasted oats, nuts and honey.", "butterflies": "Insects with big bright wings.",
    "cuddle": "A warm, snuggly hug.", "clever": "Quick at thinking.", "tiptoed": "Walked very quietly on your toes.", "wetlands": "Land that's soggy, like a marsh.",
    "fierce": "Wild and strong.", "laughter": "The sound of laughing.", "jubilant": "Bursting with happiness.",
  };
  // Chapter 1: Mom points out the first side quest (shown once, after Mixed-Up Breakfast)
  var QUEST_INTRO = [["mom", "Isla, sweetheart, look out the window. Mrs. Ortega is wandering up and down the street calling for tennis balls."], ["mom", "She looks like she could use a hand. See the gold mark over her head? That means somebody needs help."], ["isla", "I'll go see her! Helping is the best part of any adventure."]];
  // themed words: about half of each challenge's ten come from here (when they fit the word mix)
  var POOLS = {
    home: ["credenza", "settee", "juniper", "forsythia", "chickadee", "doberman", "shar-pei", "burnished", "crocheted", "subscription", "generator", "kerosene", "granola", "tissues", "buttons", "cuddle"],
    school: ["bildungsroman", "eponymous", "euphemism", "alphabetical", "comprehensible", "inanimate", "conspicuous", "quizzically", "pamphlet", "dictionary", "compliment", "truant", "hurdler", "pentathlete"],
    magic: ["phantasmal", "enigmatic", "innocuous", "frankincense", "censers", "brazier", "conflagration", "imperial", "palazzo", "alabaster", "aphrodite", "woven", "thimble"],
    bakery: ["appetizing", "cuisine", "prosciutto", "arugula", "quiche", "mayonnaise", "granola", "tortillas", "bratwurst", "cutlery", "generosity", "finesse"],
    forest: ["foliage", "embankment", "sentinels", "vibrissae", "endothermy", "thermotaxis", "echolocation", "odorant", "mewling", "lemmings", "gauntlets", "canter"],
    space: ["perpendicular", "hemisphere", "elliptical", "approximation", "increments", "cosmodrome", "megahertz", "lunar", "regolith", "molten", "exploratory", "singularity", "hypothesis", "phenomenon"],
    sea: ["mysticetes", "porpoises", "stomatopods", "bioluminescence", "marlin", "kelp", "haddock", "undulating", "torrential", "panoramic", "cerulean", "salamanders", "wetlands"],
    prank: ["jovial", "fickle", "duende", "sorceress", "persnickety", "snarkiness", "insurrection", "precedent", "elite", "initiation", "modish", "sauntered", "blithely", "pathologically"],
    festival: ["proclaim", "compliment", "laughter", "solidarity", "integrity", "rendezvous", "assemblage", "affinities", "embodiment", "reassurance", "generosity", "compromise", "reinstate"],
  };

  // ------------------------------------------------------------------ the people you can talk to (they wander around)
  // model: a person spec (TEAM.buildPerson), or a builder name; at: [x, z]; wander: how far they roam
  var NPCS = {
    home: [
      { id: "mom", name: "Mom", model: { hair: "wavy", hairColor: "#5a3a22", top: "#c84a6a", eyes: "#4a6a3a", scale: 1.2 }, at: [9, -3], wander: 2,
        lines: [["mom", "Isla, honey, I found my grocery list in the freezer. Next to the car keys. I think the ghost is back."], ["mom", "Whatever happens at the Festival, we're already proud of you. You know that, right?"], ["mom", "Your friend with the skull hood ate all the waffles again. I made more. I always make more now."]] },
      { id: "dad", name: "Dad", model: { hair: "messy", hairColor: "#4a3020", top: "#3a6a9a", glasses: "#2a2a2a", eyes: "#4a3a2a", scale: 1.25 }, at: [-1, 3], wander: 2,
        lines: [["dad", "The Jumblies hung my newspaper on the ceiling fan. I read the whole sports page going in circles."], ["dad", "I tried to make toast and found the toaster in the bathtub. It still made toast. Just... damper."], ["dad", "Go get 'em, champ. You're the best speller on the whole cul-de-sac. Maybe the universe."]] },
      { id: "ortega", name: "Mrs. Ortega", model: { hair: "curls", hairColor: "#2a1a14", top: "#e8a040", eyes: "#3a2a1a", skin: "#c89a6a", scale: 1.15 }, at: [-14, 12], wander: 3, quest: "balls",
        lines: [["ortega", "Isla! You're getting so tall. And so smart! I saw your picture in the school newsletter."]] },
      { id: "henderson", name: "Mr. Henderson", model: { hair: "messy", hairColor: "#c8c8c8", top: "#5a8a5a", glasses: "#6a4a2a", scale: 1.2 }, at: [8, 12], wander: 3, quest: "pages",
        lines: [["henderson", "My shar-pei is hiding under the porch again. She's very wrinkly and very sensible."]] },
    ],
    school: [
      { id: "mk", name: "Ms. K", model: { hair: "wavy", hairColor: "#2a1a14", top: "#4a8ab8", skin: "#e0b08a", scale: 1.2 }, at: [8, -2], wander: 2,
        lines: [["mk", "Our class is so proud that you're representing BASIS at the Festival, Isla!"], ["mk", "The Jumblies stacked every desk on top of my desk. Today's lesson is gravity, apparently."], ["mk", "Being brave enough to try is the first thing to celebrate. Everything else is a bonus."]] },
      { id: "diaz", name: "Mr. Diaz", model: { hair: "messy", hairColor: "#2a2a2a", top: "#3a5a8a", skin: "#c8946a", scale: 1.2 }, at: [-2, 8], wander: 4, quest: "keys",
        lines: [["diaz", "My knees always know when something strange is going on. Today they're doing the cha-cha."]] },
      { id: "fenwick", name: "Mrs. Fenwick", model: { hair: "bun", hairColor: "#c8c8d0", top: "#8a4a8a", glasses: "#8a6a2a", scale: 1.15 }, at: [-17, 0], wander: 2,
        lines: [["fenwick", "Shhh. The books keep hopping off the shelves to look out the window. It's very rude of them."], ["fenwick", "You've read every book in the animal section, Isla. Twice. I'm keeping track."]] },
      { id: "eli", name: "Eli", model: { hair: "curls", hairColor: "#6a4422", top: "#e85a4a", scale: 0.92 }, at: [4, 9], wander: 4, quest: "lunch",
        lines: [["eli", "It wasn't me! It's the ghost! It's always the ghost!"]] },
      { id: "maya", name: "Maya", model: { hair: "long", hairColor: "#1a1210", top: "#5ab8a0", skin: "#a8704a", scale: 0.92 }, at: [12, 8], wander: 4,
        lines: [["maya", "Can you teach me a Three Bee word? I want to say 'bioluminescence' to my grandma."], ["maya", "You're SO nice to everybody, Isla. Even Eli. Especially Eli."]] },
    ],
    hogwarts: [
      { id: "dumbledore", name: "Professor Dumbledore", model: { hair: "silver", hairColor: "#e8e8f0", top: "#5a3a9a", robe: true, scale: 1.3, eyes: "#5a8ad8", glasses: "#c8a040", half: true }, at: [-4, -8], wander: 2,
        lines: [["dumbledore", "Ah, Miss Isla. The Sorting Hat is wearing itself upside down today. I believe it is a Jumbly prank, but I am humoring it."], ["dumbledore", "Words, in my not-so-humble opinion, are our most inexhaustible source of magic."], ["dumbledore", "Kindness and courage, Isla. You carry both very lightly. That is the best way to carry them."]] },
      { id: "hagrid", name: "Hagrid", model: { hair: "curls", hairColor: "#2a1810", top: "#6a4a2a", scale: 1.75, eyes: "#1a1a1a" }, at: [14, 6], wander: 3, quest: "eggs",
        lines: [["hagrid", "Shouldn't've said tha'. Shouldn't've said tha'."]] },
      { id: "neville", name: "Neville", model: { hair: "messy", hairColor: "#5a3a22", top: "#1c1c26", robe: true, scarf: ["#a8202a", "#e8b030"], scale: 1.05 }, at: [-12, 10], wander: 4, quest: "toad",
        lines: [["neville", "Gran says I should be more like you, Isla. Gran is usually right."]] },
      { id: "ginny", name: "Ginny", model: { hair: "long", hairColor: "#c8401a", top: "#1c1c26", robe: true, scarf: ["#a8202a", "#e8b030"], scale: 1.0 }, at: [10, -4], wander: 4,
        lines: [["ginny", "My bat-bogey hex came out as bat-bubbles. Honestly? It's an improvement."], ["ginny", "You'd make an amazing Seeker. You never miss a detail."]] },
    ],
    ravenskill: [
      { id: "crumb", name: "Mr. Crumb", model: { hair: "bun", hairColor: "#d8d0c0", top: "#f4f0e8", apron: "#ffffff", scale: 1.25 }, at: [-8, 6], wander: 2, quest: "flour",
        lines: [["crumb", "Every loaf in Ravenskill is rising. That's what bread is supposed to do! Not like LAST time."]] },
      { id: "thea", name: "Thea", model: { hair: "curls", hairColor: "#c8783a", top: "#4a3a8a", eyes: "#3a6a3a", scale: 0.85 }, at: [6, 10], wander: 5, quest: "kites",
        lines: [["thea", "Is it true you spelled 'trichobothria' on the first try? Seven says you did."]] },
      { id: "mayor", name: "Mayor Wimbly", model: { hair: "messy", hairColor: "#8a8a8a", top: "#2a3a6a", scale: 1.2 }, at: [4, -2], wander: 3,
        lines: [["mayor", "Welcome to Ravenskill's market day! Our motto is 'Forward, Always Forward!' We had to add the second 'forward.' Long story."], ["mayor", "The whole town voted. You're our guest of honor. It was unanimous. Even the toads."]] },
    ],
    forest: [
      { id: "firestar", name: "Firestar", cat: { scale: 1.45, scar: true }, at: [-6, 14], wander: 3,
        lines: [["firestar", "Greeneyes. My old apprentice name for you still fits. You see everything clearly."], ["firestar", "ThunderClan will host the Festival round at the Gathering. Every Clan agreed. For once."]] },
      { id: "graystripe", name: "Graystripe", cat: { fur: "#8a8a92", stripe: "#5a5a62", white: "#d8d8e0", scale: 1.4 }, at: [8, 16], wander: 4, quest: "mice",
        lines: [["graystripe", "Is there going to be food at this Festival? I'm asking for a friend. The friend is me."]] },
      { id: "jayfeather", name: "Jayfeather", cat: { fur: "#7a7e88", stripe: "#5a5e68", white: "#c8ccd4", eye: "#b8d4f4", blind: true, scale: 1.05 }, at: [-14, 4], wander: 2, quest: "herbs",
        lines: [["jayfeather", "Don't make it weird."]] },
      { id: "kits", name: "The Kits", cat: { fur: "#e8a040", stripe: "#b8702a", scale: 0.65 }, at: [4, 4], wander: 5,
        lines: [["kits", "Are you the Keeper? Are you REALLY the Keeper? Can you spell 'mouse'? Can you spell 'BIG mouse'?"], ["kits", "When we grow up we want to be warriors. Or spellers. Or warrior spellers!"]] },
    ],
    starlab: [
      { id: "eripip", name: "Little Pip", rocky: true, at: [-8, 8], wander: 4, quest: "bolts",
        lines: [["eripip", "Pip counts! Pip counts very good now! One, two, three, four, five, TEN!"]] },
      { id: "tock", name: "Tock", rocky: true, at: [8, 6], wander: 4,
        lines: [["tock", "Tock likes human. Human is squishy. Human is brave. Good, good."], ["tock", "Tock made song for Festival. Song is very loud. Very good loud."]] },
      { id: "bell", name: "Bell", rocky: true, at: [0, 12], wander: 4, quest: "notes",
        lines: [["bell", "Bell sings high notes. Bell is best singer on station. Rocky says so. Rocky is correct."]] },
    ],
    sea: [
      { id: "lapras", name: "Lapras", builder: "lapras", at: [-11.2, -6.2], wander: 0,
        lines: [["lapras", "Laaaa... praaaas. (She hums the lullaby you heard once, on the night you found the fifth Number.)"]] },
      { id: "jessie", name: "Jessie", model: { hair: "long", hairColor: "#c8304a", top: "#f2f2f2", eyes: "#3a5aa8", scale: 1.2 }, at: [10, 6], wander: 3,
        lines: [["jessie", "Prepare for trouble! ...Actually, we're here for the beach games. Make it double!"], ["jessie", "Fine. FINE. You're a very good speller. Don't tell James I said that."]] },
      { id: "james", name: "James", model: { hair: "messy", hairColor: "#7a8ae0", top: "#f2f2f2", eyes: "#3a8a5a", scale: 1.2 }, at: [12, 8], wander: 3, quest: "shells",
        lines: [["james", "Team Rocket is turning over a new leaf! A NICE leaf! ...Mostly nice!"]] },
      { id: "ash", name: "Ash", model: { hair: "messy", hairColor: "#1a1210", top: "#3a6ac8", cap: "#e83a3a", scale: 1.05 }, at: [-6, 12], wander: 4, quest: "berries",
        lines: [["ash", "Pikachu talks about you all the time. Well. He says 'pika.' But I can tell it's about you."]] },
    ],
    mariland: [
      { id: "melody", name: "My Melody", builder: "melody", at: [4, 4], wander: 3, quest: "flowers",
        lines: [["melody", "Kuromi talks about you every single day! She says you're 'not totally annoying.' That's her nicest compliment!"]] },
      { id: "flat", name: "Flat", builder: "baku", at: [-8, 10], wander: 4,
        lines: [["flat", "I'm a blue mouse. You'd think that would be confusing. It is not."], ["flat", "My Melody baked cookies for the Festival. Kuromi already ate the frosting. Only the frosting."]] },
      { id: "kurominions", name: "Kuromi's Minions", builder: "minion", at: [10, -4], wander: 5, quest: "skulls",
        lines: [["kurominions", "We are Kuromi's five minions. We do evil for Kuromi. Mostly we sweep."]] },
    ],
    park: [
      { id: "ottoline", name: "Grandma Ottoline", builder: "ottoline", at: [-6, 18], wander: 2,
        lines: [["ottoline", "My darling girl. Every world came. Every single one. Because of you."], ["ottoline", "I put the Jumble Box in the decorations by mistake. It's been in the attic since 1662. I'm so sorry, dear."], ["ottoline", "Keepers open doors. You open hearts, too. That's rarer."]] },
      { id: "weaver", name: "The Weaver", builder: "weaver", at: [10, 4], wander: 1,
        lines: [["weaver", "I wove a banner for the Festival. It has every friend you've ever made on it. It's very long."], ["weaver", "I remember things now, instead of holding on to them. It's much lighter."]] },
      { id: "bilbo", name: "Bilbo", model: { hair: "curls", hairColor: "#6a4422", top: "#3f6a3a", waistcoat: "#e8c040", bottom: "#7a5a3a", shoes: "#e8b896", scale: 0.92 }, at: [-12, 6.4], wander: 3, quest: "snacks",
        lines: [["bilbo", "A festival! With a snack table! I've been here since breakfast. Second breakfast. And elevenses."]] },
      { id: "manya", name: "Madame Curie", model: { hair: "bun", hairColor: "#7a6248", skin: "#f2dcc8", top: "#18181e", robe: true, collar: "#18181e", eyes: "#8a949e", scale: 1.2 }, at: [4, 14], wander: 2,
        lines: [["manya", "Ottoline sent a door to Paris. Just for today. I kept the radium in the lead box, as you asked."], ["manya", "Katie is here too! She has already counted the chairs. Four hundred and ten."]] },
      { id: "katie", name: "Mrs. Johnson", model: { hair: "neat", hairColor: "#24201e", skin: "#7a4a30", top: "#2f5aa8", dress: true, collar: "#ffffff", glasses: "#2a2a2a", scale: 1.2 }, at: [6, 16], wander: 2, quest: "lanterns",
        lines: [["katie", "Four hundred and ten chairs, and one for the guest of honor. That's you, by the way."], ["katie", "Plain old hope, Isla. My favorite kind. You've got buckets of it."]] },
    ],
  };

  // ------------------------------------------------------------------ side quests: find lost things, bring them back
  var QUESTS = {
    balls: { world: "home", giver: "ortega", title: "Five Tennis Balls", item: "ball",
      ask: [["ortega", "Isla, dear, those little letter-creatures bounced off with my Doberman's tennis balls! Five of them. He's very upset. Well. He's a Doberman. He's very upset in a dignified way."]],
      remind: [["ortega", "Any luck with the tennis balls? He keeps sighing at me."]],
      thanks: [["ortega", "All five! Look at him, he's doing the happy dance. Here, take this. I found it in the garden. It looks like it belongs on a very clever head."]],
      spots: [[-18, 14], [-6, 13], [4, 14], [-15, 6], [10, 13]], reward: { hat: "flowercrown" } },
    pages: { world: "home", giver: "henderson", title: "The Runaway Newspaper", item: "page",
      ask: [["henderson", "My Sunday paper blew apart. The Jumblies were using it as kites! Could you find the four pages?"]],
      remind: [["henderson", "Still missing a page or two. The crossword is in there. It's the only reason I get up."]],
      thanks: [["henderson", "Wonderful! Let me read you the headline: 'ISLA SAVES SUNDAY.' I wrote that one in myself."]],
      spots: [[-10, 8], [6, 9], [12, 3], [-3, -6]], reward: { favor: true } },
    keys: { world: "school", giver: "diaz", title: "Mr. Diaz's Keys", item: "key",
      ask: [["diaz", "Isla! The Jumblies took my key ring and scattered the keys all over the school. Four keys. Without them, the cafeteria stays locked. Think of the quiche."]],
      remind: [["diaz", "Still need my keys. The cafeteria is starting to smell like a mystery."]],
      thanks: [["diaz", "My keys! You're a lifesaver. My knees have stopped doing the cha-cha. Here, a little thank-you from the lost and found."]],
      spots: [[-21, 6], [-4, -9], [10, -8], [22, 5]], reward: { hat: "chef" } },
    lunch: { world: "school", giver: "eli", title: "Eli's Lunch", item: "lunch",
      ask: [["eli", "The ghost stole my lunch! Okay, it wasn't the ghost. It was five letter-things. They took my sandwich, my apple, my cookie, my juice, and my napkin."]],
      remind: [["eli", "My stomach is growling in alphabetical order."]],
      thanks: [["eli", "My whole lunch! Even the napkin! You're the nicest person in the whole third grade. Everybody says so."]],
      spots: [[14, 6], [-14, 8], [20, -6], [2, 9], [-8, -6]], reward: { favor: true } },
    eggs: { world: "hogwarts", giver: "hagrid", title: "Hagrid's Hatchlings", item: "egg",
      ask: [["hagrid", "Isla! Thank goodness. I was lookin' after four eggs for the Festival petting zoo. Perfectly safe eggs. Mostly. The Jumblies rolled 'em all over the courtyard."]],
      remind: [["hagrid", "Still four eggs ter find. Don' worry, they're not the hatchin'-on-fire sort. Prob'ly."]],
      thanks: [["hagrid", "All four! Yeh're a great witch, Isla. Er, Keeper. Same thing, really, when yeh think about it. Here, Dumbledore said yeh should have this."]],
      spots: [[-18, 14], [18, 14], [-20, -4], [6, 8]], reward: { hat: "wizard" } },
    toad: { world: "hogwarts", giver: "neville", title: "Trevor the Toad", item: "toad",
      ask: [["neville", "I've lost Trevor. Again. He's a toad. He's got a little crown on now, because of the Jumblies. Could you find him? He likes fountains."]],
      remind: [["neville", "Trevor? TREVOR? ...Any sign of him?"]],
      thanks: [["neville", "Trevor! You found him! Gran's going to hear all about this. In a letter. A long one."]],
      spots: [[-15.5, 6.5]], reward: { favor: true } },
    flour: { world: "ravenskill", giver: "crumb", title: "Mr. Crumb's Flour Sacks", item: "sack",
      ask: [["crumb", "My flour sacks! The Jumblies rolled them off the cart and hid them all over town. I need four, or the Festival loaves will be very small festival loaves."]],
      remind: [["crumb", "Three loaves, two loaves, still not enough loaves..."]],
      thanks: [["crumb", "Every sack! You're a born baker's helper. Here: a proper baker's hat. Every great speller needs a great hat."]],
      spots: [[-14.5, 12], [14, 12], [-12, -2], [10, 0]], reward: { hat: "baker" } },
    kites: { world: "ravenskill", giver: "thea", title: "Thea's Kites", item: "kite",
      ask: [["thea", "My three Festival kites got loose! They're stuck on rooftops and lampposts. Can you get them? You're good at finding things."]],
      remind: [["thea", "Kites! Kites! (Sorry. I'm just excited about kites.)"]],
      thanks: [["thea", "All three! When I grow up I want to be just like you. But with more kites."]],
      spots: [[-18, 6], [16, 4], [-4, 18]], reward: { favor: true } },
    mice: { world: "forest", giver: "graystripe", title: "Graystripe's Snacks", item: "mouse",
      ask: [["graystripe", "The Jumblies scattered the Festival fresh-kill pile! Four mice, all over the forest. It's a tragedy. A delicious tragedy."]],
      remind: [["graystripe", "My stomach just meowed. That's never happened before."]],
      thanks: [["graystripe", "You found all of them! You'd make a great hunter. For a twoleg. A great twoleg hunter!"]],
      spots: [[-20, 18], [18, 22], [-16, -2], [20, 4]], reward: { favor: true } },
    herbs: { world: "forest", giver: "jayfeather", title: "Jayfeather's Herbs", item: "herb",
      ask: [["jayfeather", "The Jumblies scrambled my herb store. Marigold is in the poppy pile. Poppy is in the catmint. Find me three bundles. And hurry. I'm not getting any younger. Or nicer."]],
      remind: [["jayfeather", "I can smell that you haven't found them. Don't ask how."]],
      thanks: [["jayfeather", "...These are the right ones. Hmph. Thank you. Don't make it weird. Here. It's a hat. Of leaves. The kits made it. I had nothing to do with it."]],
      spots: [[-10, 24], [14, 10], [-22, 8]], reward: { hat: "leafcrown" } },
    bolts: { world: "starlab", giver: "eripip", title: "Pip's Bolts", item: "bolt",
      ask: [["eripip", "Pip building robot for Festival! Robot need four bolts! Bolts float away. Zero gravity. Very bad. Very fun."]],
      remind: [["eripip", "Robot sad. Robot has three legs. Robot need fourth bolt for fourth leg."]],
      thanks: [["eripip", "Robot works! Robot says 'HELLO ISLA.' Pip taught robot. Pip is good teacher. Isla is good finder."]],
      spots: [[-14, 12], [14, 10], [-16, 0], [12, -4]], reward: { hat: "antenna" } },
    notes: { world: "starlab", giver: "bell", title: "Bell's Music Notes", item: "note",
      ask: [["bell", "Bell's song notes ran away! Five notes, flying around station. Bell need notes back for Festival song."]],
      remind: [["bell", "Bell sings with missing notes. Sounds like 'la la ... la ... la.' Very sad song."]],
      thanks: [["bell", "Every note! Now song is 'la la la la LAAAA!' Bell will sing it for Isla at Festival!"]],
      spots: [[-10, 14], [10, 14], [-18, 6], [18, 4], [0, 4]], reward: { favor: true } },
    shells: { world: "sea", giver: "james", title: "James's Bottle Caps", item: "shell",
      ask: [["james", "I collect bottle caps. And now shells! The Jumblies stole my four best shells for the beach games. Team Rocket needs your help! That's a new sentence for me."]],
      remind: [["james", "Meowth says I'm crying about shells. I'm not crying. The ocean is just very sparkly."]],
      thanks: [["james", "My shells! You're a true friend, Isla. Maybe the truest. Jessie, write that down."]],
      spots: [[-14, 16], [14, 16], [-8, 2], [16, 0]], reward: { hat: "pirate" } },
    berries: { world: "sea", giver: "ash", title: "Oran Berries", item: "berry",
      ask: [["ash", "The Pokémon need Oran Berries for the beach games! Five of them. The Jumblies hid them in the sand."]],
      remind: [["ash", "Pikachu checked under every rock. Twice. Still missing some berries!"]],
      thanks: [["ash", "Five berries! You're an amazing trainer. Er. Speller. Both!"]],
      spots: [[-10, 18], [10, 20], [-16, 8], [14, 8], [0, 14]], reward: { favor: true } },
    flowers: { world: "mariland", giver: "melody", title: "My Melody's Flowers", item: "flower",
      ask: [["melody", "Oh dear! The Jumblies pulled up my Festival flowers and scattered them all over Mariland. Could you find four of them? Kuromi says she'll help, but she's sulking behind a tree."]],
      remind: [["melody", "Kuromi says she isn't looking for flowers. She's looking 'near' flowers. That counts!"]],
      thanks: [["melody", "Thank you, Isla! Here, a flower crown. Kuromi will say it's silly. Then she'll ask to borrow it."]],
      spots: [[-14, 12], [14, 14], [-10, -6], [12, -8]], reward: { hat: "melodyhood" } },
    skulls: { world: "mariland", giver: "kurominions", title: "The Minions' Skull Flags", item: "flag",
      ask: [["kurominions", "Kuromi's skull flags blew away! She'll be so grumpy. Grumpier. Please find the three flags. We'll sweep your house for free."]],
      remind: [["kurominions", "Still missing flags. We're sweeping nervously."]],
      thanks: [["kurominions", "The flags! Kuromi will be only a LITTLE grumpy now. We owe you one sweeping. Possibly two."]],
      spots: [[-18, 4], [18, 2], [0, 18]], reward: { favor: true } },
    snacks: { world: "park", giver: "bilbo", title: "Bilbo's Snack Table", item: "cake",
      ask: [["bilbo", "The Jumblies have scattered the snack table! Five cakes, all over the park. I'd look myself, but I'm guarding the remaining snacks. With my mouth."]],
      remind: [["bilbo", "Still five... four... still some cakes out there. I'm keeping count. Very carefully. Between bites."]],
      thanks: [["bilbo", "Every cake! You have the makings of a fine hobbit, Isla. Here: something I found in a dragon's hoard once. A little crown. It suits you far better than it suited Smaug."]],
      spots: [[-16, 7], [12, 10], [-20, -6], [16, -4], [4, 22]], reward: { hat: "goldcrown" } },
    lanterns: { world: "park", giver: "katie", title: "The Festival Lanterns", item: "lantern",
      ask: [["katie", "Four Festival lanterns went missing. I've calculated where the wind took them. Approximately. Want to check my math?"]],
      remind: [["katie", "My approximation says they're still out there. My approximation is usually right."]],
      thanks: [["katie", "Exactly where I calculated! Well. Within a few feet. Good teamwork, Isla."]],
      spots: [[-20, 2], [20, 8], [-3.5, 27], [12, 24]], reward: { favor: true } },
  };

  // ------------------------------------------------------------------ the chapters
  var WORLDS = [
    // ================================================================= 1. HOME
    {
      id: "home", num: 1, name: "Home Sweet Scottsdale", blurb: "An invitation, a box marked EVIL, and a very mixed-up breakfast.",
      letters: "SPRING", color: "#ffd36b", music: "home",
      arrive: [
        ["isla", "Pip! You're back! What's that in your beak?"],
        ["pip", "An invitation! For Isla, Keeper of the Five Worlds, and friends. The first-ever Festival of Words!"],
        ["isla", "A spelling tour through EVERY world? And a Grand Bee at Thrum Park? That's the best thing I've ever heard."],
        ["george", "And Grandma Ottoline sent a chest of decorations! Garlands! Lanterns! And this little box that says 'DO NOT OPEN. VERY EVIL.'"],
        ["isla", "George..."],
        ["george", "FINALLY. Something EVIL. I've waited my whole life for this. Which is about six months."],
      ],
      gotAll: [["isla", "S-P-R-I-N-G! The first Festival word!"], ["shoemi", "SPRING! LIKE A BOUNCE! I LOVE THIS WORD!"], ["isla", "Something's glowing at the end of the street. Let's go!"]],
      notYet: [["isla", "The Jumblies scattered the Festival letters all over the neighborhood. Let's find them first!"]],
      stages: [
        { team: ["george", "shoemi"],
          enc: { type: "battle", title: "The Box Marked Evil", foe: "The Jumblies", goal: "Giggly little Jumblies are bouncing all over the garage! Every word catches one in a jar.", done: "Ten Jumblies in ten jars!", pool: "home", music: "mischief", kind: "whack" },
          start: [["george", "Mwa-ha-ha! I opened it! It's EVIL! It's... giggling?"], ["shoemi", "LETTERS WITH LEGS! CAN I PUT THEM IN SOUP?"], ["isla", "No soup! But we can catch them. Tap the one that's glowing, and I'll spell the word it's carrying!"]],
          after: [["george", "I would like to formally apologize. Also: that was the most fun I have ever had being evil."], ["isla", "It's okay, George. Nobody got hurt, and now we know what we're dealing with."], ["shoemi", "THE ONES THAT GOT AWAY WENT INTO THE HOUSE! AND THROUGH THE BASEMENT DOORS AT SCHOOL!"]] },
        { team: ["george", "shoemi", "kuromi", "baku"], cine: "omirku",
          enc: { type: "puzzle", title: "Mixed-Up Breakfast", goal: "The Jumblies turned the whole kitchen topsy-turvy! Every word puts one thing back where it belongs.", done: "Breakfast is back in order!", pool: "home", music: "soup" },
          start: [["kuromi", "Isla! Look at my HOOD! The Jumblies stuck a giant pink BOW on it! Do I look like a pink-bow person?"], ["baku", "They gave me one too. I kind of like it. Sorry."], ["mom", "Honey, the milk is in the oven. And the cereal is in the fish tank."], ["isla", "Don't worry, Mom. I'll put everything back."]],
          after: [["mom", "Well! That's the tidiest kitchen I've had in years. Thank you, sweetheart."], ["kuromi", "My hood is bow-free. Everything is right with the world. Mostly. I'm still hungry."], ["isla", "Now the street! The Jumblies knocked every sign crooked out there."]] },
        { team: ["george", "shoemi", "kuromi", "baku"], gate: true,
          enc: { type: "puzzle", title: "The Topsy-Turvy Street", goal: "Every sign on the cul-de-sac is knocked crooked. Every word straightens one out!", done: "The street makes sense again!", pool: "home", music: "home" },
          start: [["dad", "Every street sign is pointing at the sky. I followed one and ended up on the roof. Nice view, honestly."], ["isla", "Ten signs. Ten words. Let's go, team!"]],
          after: [["isla", "That's the whole street! Now, school. The Jumblies went through the basement doors."], ["george", "To the school! For JUSTICE! ...Is that evil? I can't tell anymore."]] },
      ],
      end: ["festival"], hat: "cowboy",
    },
    // ================================================================= 2. SCHOOL
    {
      id: "school", num: 2, name: "BASIS Scottsdale", blurb: "Tumbled books, a recess rumble, and the six basement doors.",
      letters: "RECESS", color: "#9ad8ff", music: "school",
      arrive: [
        ["kuromi", "Ah, school. Still beige. I've missed it. Don't tell anyone."],
        ["miffy", "Hello, Isla. I came out of my book again. I heard there was a festival. I like festivals."],
        ["kuromi", "MIFFY. You're here. Great. Wonderful. I'm thrilled. (I'm actually a little thrilled.)"],
        ["miffy", "I know."],
      ],
      gotAll: [["isla", "R-E-C-E-S-S!"], ["miffy", "Recess is my favorite part of school. It's quiet when everyone is outside."], ["kuromi", "Recess is MY favorite part because it's loud. Let's GO."]],
      notYet: [["isla", "The basement doors can wait. First, the six Festival letters!"]],
      stages: [
        { team: ["kuromi", "baku", "miffy", "george", "shoemi"],
          enc: { type: "puzzle", title: "The Library Shuffle", goal: "The Jumblies knocked the books off the shelves! Every word puts one back.", done: "The library is in alphabetical order again!", pool: "school", music: "mischief" },
          start: [["fenwick", "The cookbooks are in Poetry. The atlases are in the fish tank. This is unacceptable."], ["isla", "Don't worry, Mrs. Fenwick. We'll fix every shelf."], ["miffy", "I will hold the books. Holding books is my favorite."]],
          after: [["fenwick", "Every title is correct. Isla, you've earned unlimited library privileges. You had them already. Now they're EXTRA unlimited."], ["shoemi", "WHERE DID THE JUMBLIES GO?"], ["kuromi", "Outside. To the playground. They're playing tag with the kindergarteners. And WINNING."]] },
        { team: ["kuromi", "baku", "miffy", "george", "shoemi"], kind: "whack",
          enc: { type: "battle", title: "Recess Rumble", foe: "The Playground Jumblies", goal: "Jumblies all over the playground! Tap the glowing one, then spell its word to catch it!", done: "Every Jumbly caught. Recess is saved!", pool: "school", music: "guards", kind: "whack" },
          start: [["maya", "Isla! The slide is upside down and the swings are tied in a bow! Everybody's confused!"], ["kuromi", "Leave this to me. I'm an expert in chaos. Professionally."], ["isla", "Let's do it together. Tap the glowing one!"]],
          after: [["eli", "That was AWESOME. Isla, you're like a superhero. A spelling superhero."], ["isla", "Thanks, Eli! But it was everybody. Kuromi caught three by herself!"], ["kuromi", "Four. I caught four. One was hiding in my hood."]] },
        { team: ["kuromi", "baku", "miffy", "george", "shoemi"], gate: true,
          enc: { type: "puzzle", title: "The Six Doors", goal: "The last Jumblies jammed the six doors' locks. Every word opens one lock, until the doors swing wide.", done: "All six doors are open!", pool: "school", music: "tangled" },
          start: [["isla", "The Jumblies went through the doors. Every door. To every world."], ["george", "Then we follow them! Every world! It's a TOUR! A Festival tour!"], ["isla", "That's exactly what it is. Ready, team?"]],
          after: [["hermione", "Isla! The Jumblies are at Hogwarts! The Sorting Hat is wearing itself upside down!"], ["luna", "Hello. I brought you a Quibbler. This issue is about Jumblies. Daddy says they're harmless, mostly. And very ticklish."], ["isla", "Then let's go to Hogwarts!"]] },
      ],
      end: [], hat: "goggles",
    },
    // ================================================================= 3. HOGWARTS
    {
      id: "hogwarts", num: 3, name: "Hogwarts in Spring", blurb: "Spells gone silly, bludgers with googly eyes, and gossiping portraits.",
      letters: "WANDS", color: "#e8eeff", music: "snow",
      arrive: [
        ["hermione", "The spring flowers are out! And so are the Jumblies. Neville's Herbology plants are growing upside down. Roots up, leaves down. They seem quite pleased about it."],
        ["luna", "The courtyard is lovely in spring. The Jumblies seem to like it too."],
        ["isla", "Then let's collect the Festival letters and help everyone."],
      ],
      gotAll: [["isla", "W-A-N-D-S!"], ["hermione", "The portraits in the corridor are whispering about where the last Jumblies are hiding. Let's ask them!"]],
      notYet: [["hermione", "The portraits won't talk to us until we've found all the Festival letters. Portraits are very particular."]],
      stages: [
        { team: ["hermione", "luna", "kuromi", "baku", "george", "shoemi", "miffy"],
          enc: { type: "puzzle", title: "Spells Gone Silly", goal: "The Jumblies are tickling everyone's wands, so every spell goes silly. Every word fixes one!", done: "Every spell is back to normal!", pool: "magic", music: "mischief" },
          start: [["ginny", "Wingardium Leviosa makes my feather turn into a FROG!"], ["neville", "And my Lumos makes my wand sneeze!"], ["hermione", "It's the Jumblies. They're tickling our wands. Isla, every word you spell, I'll fix one spell."]],
          after: [["ginny", "My feather is floating! And it's not a frog! I'm a little disappointed, honestly. The frog was cute."], ["hermione", "Ten spells, ten words. You make it look easy, Isla."], ["isla", "You did half the work, Hermione! What's that noise over the Quidditch pitch?"]] },
        { team: ["hermione", "luna", "kuromi", "baku", "george", "shoemi", "miffy"], kind: "whack",
          enc: { type: "battle", title: "Bludger Bonanza", foe: "The Jumbled Bludgers", goal: "The Jumblies are riding the bludgers! Tap the glowing one, then spell to knock it out of the sky!", done: "The pitch is safe!", pool: "magic", music: "guards", kind: "whack" },
          start: [["george", "Those bludgers have googly eyes! That's MY thing! I'm the one with the googly... wait, no, that's Shoe-mi."], ["shoemi", "GOOGLY EYES ARE FOR EVERYONE!"], ["isla", "Here they come! Tap the glowing one!"]],
          after: [["hermione", "That was brilliant flying. Er. Spelling. Brilliant spelling."], ["luna", "One Jumbly dropped a little crown made of toy blocks. It's very small. And a bit sad-looking."], ["isla", "A crown? Whose crown?"]] },
        { team: ["hermione", "luna", "kuromi", "baku", "george", "shoemi", "miffy"], gate: true, kind: "catch",
          enc: { type: "puzzle", title: "The Talking Portraits", goal: "The portraits whisper clues about where the last Jumblies are hiding. Read the clues, tap the right spot, then spell!", done: "Every Jumbly at Hogwarts is caught!", pool: "magic", music: "snow" },
          start: [["hermione", "The portraits saw everything. They LOVE gossip."], ["isla", "Then let's listen carefully. Clues first, then spelling!"]],
          after: [["dumbledore", "Hogwarts thanks you, Miss Isla. And I believe Ravenskill would like a word. Or several. Correctly spelled, ideally."], ["seven", "Isla! It's Seven! The Moon Clock is running SILLY! Not backward. SILLY! Come quick!"], ["isla", "We're on our way!"]] },
      ],
      end: ["crown"], hat: "pilgrim",
    },
    // ================================================================= 4. RAVENSKILL
    {
      id: "ravenskill", num: 4, name: "Ravenskill Market Day", blurb: "A bakery muddle, a silly Moon Clock, and the Toad Parade.",
      letters: "BREAD", color: "#c8d8ff", music: "forest",
      arrive: [
        ["seven", "Welcome back to Ravenskill! It's market day. Everything's running forward. Mostly. The Jumblies are making the clock go cuckoo."],
        ["isla", "Seven! And Pepper! Hi, Pepper!"],
        ["seven", "Pepper says 'croak.' That means 'hello, Isla, you're my favorite.' I'm pretty sure."],
      ],
      gotAll: [["isla", "B-R-E-A-D!"], ["seven", "The Toad Parade starts in the town square. The Jumblies are planning to turn it upside down. Let's go!"]],
      notYet: [["seven", "We'll need all the Festival letters before the parade can start. It's in the town rules. Rule forty-two."]],
      stages: [
        { team: ["seven", "hermione", "kuromi", "baku", "george", "shoemi"],
          enc: { type: "puzzle", title: "The Bakery Muddle", goal: "The Jumblies swapped the sugar and the salt and hid the raisins in the teapot! Every word bakes one loaf right.", done: "The whole bakery smells like fresh bread!", pool: "bakery", music: "soup" },
          start: [["crumb", "The Jumblies put the flour in the oven and the bread in the flour bin! Forty years a baker, and I've never seen such a muddle."], ["shoemi", "CAN I ADD A BEETLE?"], ["crumb", "No beetles in my bakery, young shoe."], ["isla", "Every word, one loaf. Let's bake!"]],
          after: [["crumb", "Ten perfect loaves! Isla, you're a natural. If the spelling doesn't work out, there's always bread."], ["kuromi", "I ate one. For quality control. It was very good quality."], ["seven", "The Moon Clock! It's doing loop-the-loops!"]] },
        { team: ["seven", "hermione", "kuromi", "baku", "george", "shoemi"], kind: "knot",
          enc: { type: "puzzle", title: "The Moon Clock Runs Silly", goal: "The Jumblies tied the clock's gears in a knot! Tap the gear with the biggest number, then spell to untangle it.", done: "Tick, tock, forward!", pool: "space", music: "tangled" },
          start: [["mayor", "The clock struck thirteen, then 'potato,' then 'flamingo.' This is not normal clock behavior."], ["isla", "Last tied, first untied. Biggest answer first!"]],
          after: [["mayor", "Forward, always forward! And on time! Thank you, Isla."], ["seven", "The parade! It's starting! The toads are lining up!"]] },
        { team: ["seven", "hermione", "kuromi", "baku", "george", "shoemi"], gate: true,
          enc: { type: "puzzle", title: "The Toad Parade", goal: "The Jumblies are hiding in the parade floats! Every word brings one float back into line.", done: "The best Toad Parade in Ravenskill history!", pool: "festival", music: "show" },
          start: [["seven", "Every toad in Ravenskill is marching. Pepper's family is leading! Pepper's very proud."], ["george", "I volunteer to lead the parade. As its EVIL GRAND MARSHAL."], ["seven", "...Sure, George."]],
          after: [["thea", "Best parade EVER! Isla, you're Ravenskill's honorary citizen. Forever!"], ["seven", "One of the Jumblies left a trail of toy blocks into the Silver Forest. Toward the Gathering."], ["isla", "Then we follow it!"]] },
      ],
      end: [], hat: "egypt",
    },
    // ================================================================= 5. THE FOREST
    {
      id: "forest", num: 5, name: "The Gathering", blurb: "Every Clan, one great rock, and the first real look at the Jumble King.",
      letters: "CLANS", color: "#ffe7a0", music: "forest",
      arrive: [
        ["lionblaze", "Isla! Firestar said you'd come. The Gathering is tonight. Every Clan is here for the Festival round."],
        ["dovewing", "I can hear the Jumblies giggling. They're everywhere. It's... honestly kind of cute."],
        ["isla", "Then let's gather the letters, and keep the Gathering happy!"],
      ],
      gotAll: [["isla", "C-L-A-N-S!"], ["dovewing", "Shh. Listen. Something's at Fourtrees. Something small, saying 'Blorf.'"], ["isla", "Blorf?"]],
      notYet: [["lionblaze", "Fourtrees is ahead. We should find all the Festival letters first."]],
      stages: [
        { team: ["lionblaze", "dovewing", "seven", "hermione", "kuromi", "baku", "george"],
          enc: { type: "puzzle", title: "The Gathering Stones", goal: "The Jumblies knocked the Gathering Stones crooked. Every word sets one right.", done: "Every Clan is in its rightful place!", pool: "forest", music: "forest" },
          start: [["firestar", "The Jumblies rolled every Clan's stone to the wrong side of the hollow. The Clans are very confused. And a little offended."], ["isla", "We'll set every stone right."]],
          after: [["firestar", "Well done, Greeneyes. Every Clan is happy. That has never happened before. Not once."], ["lionblaze", "The fresh-kill pile! The Jumblies are juggling the mice!"]] },
        { team: ["lionblaze", "dovewing", "seven", "hermione", "kuromi", "baku", "george"], kind: "whack",
          enc: { type: "battle", title: "The Fresh-Kill Frenzy", foe: "The Juggling Jumblies", goal: "Jumblies juggling the Festival feast! Tap the glowing one, spell, and save the snacks!", done: "The feast is saved!", pool: "forest", music: "guards", kind: "whack" },
          start: [["graystripe", "They're JUGGLING my DINNER. This is the worst day of my life. It's also kind of impressive juggling."], ["isla", "Tap the glowing one! Let's save dinner!"]],
          after: [["graystripe", "You saved dinner. I'll name a mouse after you. Then I'll eat it. It's a compliment. Trust me."], ["dovewing", "Fourtrees. Now. Something's there."]] },
        { team: ["lionblaze", "dovewing", "seven", "hermione", "kuromi", "baku", "george"], gate: true,
          enc: { type: "battle", title: "The Night at Fourtrees", foe: "The Jumble King", goal: "A little gray sprite in a crooked crown! Every word you spell chases the Jumblies off his crown.", done: "He got away!", pool: "forest", music: "web" },
          start: [["king", "Blorf! Snizzle-wump! GRAMBLE!"], ["isla", "Hello! I'm Isla! Are you okay? Who are you?"], ["king", "Wibbly... FLAMP! (He stamps his tiny foot. The toy blocks on his crown tumble.)"], ["kuromi", "He's the boss. I can tell. He has the crown. Crowns mean boss."]],
          after: [["isla", "He ran off. But he didn't seem mean. He seemed... frustrated. Like he really wanted to say something."], ["dovewing", "He was humming. Under all the 'blorfs.' Like a lullaby."], ["isla", "Let's ask Rocky and Grace. If anyone can find out where he went, it's them."]] },
      ],
      end: ["fourtrees"], hat: "lion",
    },
    // ================================================================= 6. STAR LAB
    {
      id: "starlab", num: 6, name: "The Star Laboratory", blurb: "Eridian music, zero-gravity Jumblies, and a telescope that sees the truth.",
      letters: "ORBIT", color: "#9fd0ff", music: "snow",
      arrive: [
        ["rocky", "Isla! Isla! Isla! Rocky happy happy happy! Festival round at station! Eridian style!"],
        ["grace", "The Jumblies got into the gravity controls. Half the deck is floating. Watch your step. Or your float."],
        ["isla", "Rocky! Dr. Grace! I missed you so much!"],
      ],
      gotAll: [["isla", "O-R-B-I-T!"], ["grace", "The big telescope is ready. If the little king is out there, we'll find him."]],
      notYet: [["grace", "The telescope needs all five Festival letters to power up. Don't ask me why. Ottoline designed the Festival."]],
      stages: [
        { team: ["rocky", "grace", "lionblaze", "hermione", "kuromi", "baku", "george", "shoemi"],
          enc: { type: "puzzle", title: "Eridian Music", goal: "The Jumblies hid the chords of the Eridian Festival song! Every word puts one chord back.", done: "The most beautiful song on the station!", pool: "space", music: "snow" },
          start: [["rocky", "Eridians talk in music. Jumblies hide the music. Rocky plays 'hello' and it comes out as a sneeze. Bad bad bad."], ["isla", "Then let's fix the song. Ten words, ten chords!"]],
          after: [["rocky", "Song fixed! Rocky cry happy tears. Eridians don't have tears. Rocky cry happy rocks."], ["grace", "The gravity's going haywire again! Jumblies in the zero-g section!"]] },
        { team: ["rocky", "grace", "lionblaze", "hermione", "kuromi", "baku", "george", "shoemi"],
          enc: { type: "battle", title: "Zero-G Jumblies", foe: "The Floating Jumblies", goal: "Jumblies floating everywhere! Every word sends one back down to the deck.", done: "Everything's back on the floor!", pool: "space", music: "guards" },
          start: [["kuromi", "I'm FLOATING. This is the best day of my life. Also I'm upside down. Also I'm going to throw up. Also this is the BEST day of my LIFE."], ["shoemi", "I CAN BOUNCE ON THE CEILING! I COULD ALWAYS DO THAT, BUT NOW IT'S EASIER!"], ["isla", "Hang on, everyone! Let's bring them down!"]],
          after: [["grace", "Gravity's back to normal. I'll write a paper about this. 'Jumblies: A Preliminary Study.' You'll be a co-author, Isla."], ["rocky", "Telescope! Telescope! Rocky want to see little king!"]] },
        { team: ["rocky", "grace", "lionblaze", "hermione", "kuromi", "baku", "george", "shoemi"], gate: true, kind: "knot",
          enc: { type: "puzzle", title: "The Big Telescope", goal: "The telescope's lenses are knotted up! Tap the lens with the biggest number, then spell to line it up.", done: "The telescope is focused!", pool: "space", music: "tangled" },
          start: [["grace", "The Jumblies tangled the lenses. If we untangle them in the right order..."], ["isla", "Last in, first out. Biggest answer first!"]],
          after: [["grace", "There. A tiny moon, out past Erid. And on it, one little gray figure. Sitting all alone."], ["rocky", "He is... sad? Rocky think little king is sad."], ["isla", "He's not a villain. He's lonely. Let's find a way to talk to him."]] },
      ],
      end: ["telescope"], hat: "space",
    },
    // ================================================================= 7. THE SEVENTH SEA
    {
      id: "sea", num: 7, name: "The Seventh Sea", blurb: "Beach games, Team Rocket's jumble machine, and the Lighthouse Square.",
      letters: "WAVES", color: "#7fe0ff", music: "show",
      arrive: [
        ["pikachu", "Pika pika! PIKAAA!"],
        ["isla", "Pikachu! I missed you! Are you ready for the beach games?"],
        ["pikachu", "Pi-ka-chu!"],
        ["kuromi", "He said yes. I speak Pikachu now. I've been practicing."],
      ],
      gotAll: [["isla", "W-A-V-E-S!"], ["pikachu", "Pika! (He points at the lighthouse.)"], ["isla", "The Lighthouse Square! Let's go!"]],
      notYet: [["pikachu", "Pika pika. (He points at the sand. Letters first!)"]],
      stages: [
        { team: ["pikachu", "rocky", "grace", "seven", "kuromi", "baku", "george", "shoemi"], kind: "catch",
          enc: { type: "puzzle", title: "Pokémon Beach Games", goal: "The Jumblies are hiding in the beach games! Read the Pokémon's clues, tap the right spot, then spell!", done: "Every game won!", pool: "sea", music: "show" },
          start: [["ash", "The Pokémon can sense where the Jumblies are hiding! Listen to their clues!"], ["isla", "Clues first, then spelling. Let's play!"]],
          after: [["ash", "That was the best beach games EVER! And Pikachu didn't even shock anybody. Much."], ["pikachu", "Pika! (Proudly.)"], ["jessie", "Prepare for trouble!"], ["james", "And make it double!"], ["meowth", "Meowth, dat's right! We built a JUMBLE MACHINE!"]] },
        { team: ["pikachu", "rocky", "grace", "seven", "kuromi", "baku", "george", "shoemi"],
          enc: { type: "battle", title: "Team Rocket's Jumble Machine", foe: "The Jumble Machine", goal: "Team Rocket's machine is sucking up Jumblies! Every word knocks one gear loose!", done: "Team Rocket's blasting off again!", pool: "sea", music: "guards" },
          start: [["jessie", "With this machine, we'll capture every Jumbly and use them to mess up the boss's office!"], ["james", "It's a very specific plan."], ["george", "Ooh. A machine. With FLAMES. I'm jealous. I'm SO jealous."], ["isla", "Let's take it apart. Nicely!"]],
          after: [["jessie", "Team Rocket's blasting off agaaaaaain!"], ["james", "Goodbye, Isla! You're a very good speller!"], ["meowth", "We'll be back for the Festival! We bought tickets!"], ["isla", "See you there! Now, the Lighthouse Square!"]] },
        { team: ["pikachu", "rocky", "grace", "seven", "kuromi", "baku", "george", "shoemi"], gate: true,
          enc: { type: "puzzle", title: "The Lighthouse Square", goal: "Ten stones lead up to the lighthouse, all gone dark. Every word lights one!", done: "The lighthouse shines all the way to Mariland!", pool: "sea", music: "tangled" },
          start: [["isla", "When the lighthouse lights, it points to the next door. Every word lights one tile!"]],
          after: [["kuromi", "The lighthouse is pointing at... MARILAND. My HOME. The Jumblies went to MY HOUSE."], ["kuromi", "This is a declaration of war. A cute one. But WAR."], ["isla", "We'll go together. It's your turn to show us your world, Kuromi!"]] },
      ],
      end: [], hat: "pizza",
    },
    // ================================================================= 8. MARILAND
    {
      id: "mariland", num: 8, name: "Mariland", blurb: "Kuromi's home: My Melody's garden, Kuromi's castle, and a nice prank war.",
      letters: "PRANK", color: "#ff9ad0", music: "mischief",
      arrive: [
        ["kuromi", "Welcome to Mariland! It's very pink. Too pink. Except my castle. My castle is black. With skulls. Tasteful skulls."],
        ["melody", "Kuromi! You brought your friends! And Isla! Kuromi talks about you every day!"],
        ["kuromi", "I do NOT. I talk about you OCCASIONALLY. Weekly. Daily. FINE."],
      ],
      gotAll: [["isla", "P-R-A-N-K!"], ["kuromi", "PRANK. My favorite word. Let's settle this the Mariland way. With a NICE prank war."]],
      notYet: [["kuromi", "A prank war requires all five Festival letters. That's the rule. I just made it up. It's still the rule."]],
      stages: [
        { team: ["kuromi", "baku", "miffy", "pikachu", "george", "shoemi", "hermione", "luna"],
          enc: { type: "puzzle", title: "My Melody's Garden", goal: "The Jumblies swapped the garden labels around. Every word plants one flower in the right bed.", done: "The garden is blooming!", pool: "prank", music: "home" },
          start: [["melody", "The tulips think they're daisies and the daisies think they're sunflowers. Everyone's having a crisis."], ["miffy", "I will water. Watering is calming."], ["isla", "Ten flowers, ten words!"]],
          after: [["melody", "It's beautiful! Kuromi, look!"], ["kuromi", "It's... okay. It's nice. It's VERY nice. I'm going to go stand by my castle now."], ["melody", "She's crying a little. She does that when things are pretty."], ["kuromi", "I'M NOT CRYING. My castle! The Jumblies are in my CASTLE!"]] },
        { team: ["kuromi", "baku", "miffy", "pikachu", "george", "shoemi", "hermione", "luna"], kind: "whack",
          enc: { type: "battle", title: "Kuromi's Castle Chaos", foe: "The Castle Jumblies", goal: "Jumblies redecorating Kuromi's castle with PINK! Tap the glowing one, then spell to stop it!", done: "The castle is properly gloomy again!", pool: "prank", music: "guards", kind: "whack" },
          start: [["kuromi", "They painted my skulls PINK. They put FLOWERS in my gargoyles. This is the most evil thing anyone has ever done."], ["george", "...Respect."], ["isla", "Let's get them out. Tap the glowing one!"]],
          after: [["kuromi", "My castle! My beautiful, gloomy castle! Isla, I owe you. I owe you SO much. Don't tell anyone."], ["miffy", "I left one pink flower in the window. It looks nice."], ["kuromi", "...It does look nice. Leave it."]] },
        { team: ["kuromi", "baku", "miffy", "pikachu", "george", "shoemi", "hermione", "luna"], gate: true,
          enc: { type: "puzzle", title: "The Nice Prank War", goal: "Kuromi vs. My Melody: who can pull the NICEST prank? Every word sets up one surprise!", done: "Everybody wins!", pool: "prank", music: "show" },
          start: [["kuromi", "The rules: every prank has to make someone happy. I invented that. Miffy helped."], ["miffy", "I invented it. Kuromi helped."], ["melody", "Ready, set, PRANK!"]],
          after: [["melody", "Confetti cake, a surprise picnic, ten birthday songs for nobody's birthday... it's a tie!"], ["kuromi", "It's a tie. I'm fine with a tie. I'm the BEST at ties."], ["pip", "A letter! From Grandma Ottoline! The Festival is ready at Thrum Park. And the little king... has been seen there."], ["isla", "Then that's where we're going. Everybody, to the Festival!"]] },
      ],
      end: ["invite"], hat: "laurel",
    },
    // ================================================================= 9. THRUM PARK
    {
      id: "park", num: 9, name: "The Festival of Words", blurb: "Thrum Park, every friend from every world, a Jumble Storm, and the Grand Bee.",
      letters: "QUILL", color: "#ffe68a", music: "bee", finale: true,
      arrive: [
        ["ottoline", "Welcome, welcome, all of you! Every world came. Every single one."],
        ["zero", "Hello, Isla. I wore my mustache. For the Festival."],
        ["weaver", "I wove the banner. It took me a while. I enjoyed every stitch."],
        ["isla", "It's beautiful. It's all of us."],
      ],
      gotAll: [["isla", "Q-U-I-L-L!"], ["ottoline", "The Golden Quill is waiting on the stage. But first... look at the sky."], ["isla", "It's him. The Jumble King."]],
      notYet: [["ottoline", "Find the five Festival letters first, dear. Then the Grand Bee can begin."]],
      stages: [
        { team: ["kuromi", "baku", "miffy", "george", "shoemi", "hermione", "luna", "rocky", "grace", "seven", "pikachu", "zero"],
          enc: { type: "puzzle", title: "The Festival Gates", goal: "The Jumblies have locked the Festival gates with giggle-locks! Every word opens one gate!", done: "The Festival is open!", pool: "festival", music: "show" },
          start: [["announcer", "Ladies and gentlemen, cats and Pokémon, wizards and Eridians: welcome to the first-ever Festival of Words!"], ["george", "The Jumblies locked the gates with giggle-locks. Locks that GIGGLE. Which is EVIL. I'm so proud of them."], ["isla", "Let's open them up!"]],
          after: [["announcer", "The Festival is OPEN!"], ["kuromi", "There's cake. There's a stage. There's a WHOLE TABLE of snacks. This is the best day of my life."], ["dovewing", "Wait. Listen. Something's coming. It sounds like... a thousand giggles. And one very loud 'BLORF.'"]] },
        { team: ["kuromi", "baku", "miffy", "george", "shoemi", "hermione", "luna", "rocky", "grace", "seven", "pikachu", "zero"],
          enc: { type: "battle", title: "The Jumble Storm", foe: "The Jumble Storm", goal: "The Jumble King whipped up a storm of letters! Every word calms one swirl of the storm.", done: "The storm settles...", pool: "festival", music: "guards" },
          start: [["king", "BLORF! GRAMBLE SNIZZLE WUMP!"], ["isla", "Everyone, stay together! Spell with me!"], ["kuromi", "I'll protect the snack table! With my LIFE!"]],
          after: [["king", "Flamp... wibble... (He's sitting in the middle of the field now. His crown has slipped over his eyes.)"],
            ["?", "The little king looks so small. What should Isla do?", [
              ["Chase him away", [["george", "Let's chase him! For the Festival!"], ["isla", "Wait, George. Look at him. He's not trying to wreck anything. He's trying to TALK."]], false],
              ["Kneel down and ask his name", [["isla", "Hi. I'm Isla. I don't think you want to ruin the Festival. I think you want to join it. What's your name?"], ["king", "...Blorf. (Very quietly.)"], ["isla", "You don't have one, do you? A name. A real word of your own."], ["king", "(He shakes his head. A tiny glittery tear rolls down.)"]], true]]]] },
        { team: ["kuromi", "baku", "miffy", "george", "shoemi", "hermione", "luna", "rocky", "grace", "seven", "pikachu", "zero"],
          enc: { type: "puzzle", title: "A Name for the King", goal: "Every friend gives one letter. Every word you spell adds a letter to his very own name!", done: "Z-I-G-G-Y!", pool: "festival", music: "goodbye" },
          start: [["ottoline", "He's the very first Jumbly. He tumbled out of the Jumble Box the day it was made, back in 1662. All these years, he's never had a name."], ["zero", "I know how that feels. Isla, may I give him a letter? I'd like to give him a Z."], ["george", "And I'll give him a G. The best letter. Because George."], ["kuromi", "Y. Why? Because I SAID so."], ["isla", "And I'll give him an I. For Isla. And we'll spell the rest together!"]],
          after: [["ziggy", "Z... I... G... G... Y. ZIGGY! My name! MY NAME! I said a WORD!"], ["isla", "Hi, Ziggy. Welcome to the Festival."], ["ziggy", "Thank you, Isla. I'm sorry I jumbled everything. I just... wanted somebody to hear me."], ["kuromi", "I get it. Trust me. I totally get it. You can sit with us. Bring snacks."], ["ziggy", "Jumblies! Put everything back! Every sign, every garden, every castle!"]] },
        { team: [], gate: true, bee: true,
          enc: { type: "puzzle", title: "The Grand Bee", goal: "The first-ever Grand Bee of the Festival of Words. Ten rounds. Just spell, and have fun.", done: "The Golden Quill!", music: "bee", mix: { one: 0, two: 30, three: 70 } },
          start: [["announcer", "And now: the Grand Bee! Our first speller, representing Scottsdale, Arizona, and every world she's ever helped: Isla!"], ["ziggy", "GO ISLA! (I can say that now!)"], ["isla", "(Deep breath. Win or lose, this is already the best day ever.)"]],
          after: [["judge", "Correct. And with that, the Golden Quill of the Festival of Words goes to Isla, for spelling, and for kindness."], ["mom", "That's our girl!"], ["ziggy", "Isla! Isla! Isla! I can say your name a hundred times now!"], ["isla", "This isn't just mine. It's everyone's. Every friend, from every world. Thank you."]] },
      ],
      end: ["finale"], hat: "bee",
    },
  ];

  // ------------------------------------------------------------------ cutscene captions
  var CINE = {
    intro: [
      "It was the first warm week of spring in Scottsdale. The palo verde trees were blooming yellow, and Isla had a brand-new spelling list.",
      "Since the Bee, Isla had been studying even harder. Not because she had to. Because words were like doors, and she loved opening them.",
      "One morning, a paper bird tapped on her window. It was Pip, and in his beak was an invitation, sealed with a golden quill.",
      "The first-ever Festival of Words! Every world would host one round of a Grand Spelling Tour. And at the end, at Thrum Park, the Grand Bee.",
      "And from the notebook on her desk, two old friends popped out to say hello. \"FESTIVAL? IS THERE SOUP?\" \"Is there EVIL?\"",
      "In the garage, a chest from Grandma Ottoline: garlands, lanterns, streamers. And at the very bottom, a tiny box. DO NOT OPEN. VERY EVIL.",
    ],
    omirku: [
      "Through the window came a familiar voice. \"ISLA! Emergency! The worst thing in the history of Mariland has happened!\"",
      "It was Kuromi, with Baku flapping behind her. On her hood, tied very tightly, was an enormous, sparkly, pink bow.",
      "\"Do I LOOK like a pink-bow person? Do I?\" \"You look like Kuromi,\" said Isla, untying it. \"The best Kuromi.\" Kuromi sniffed. \"Correct.\"",
      "\"Sorry,\" said Baku, still wearing his. \"I kind of like mine. Is that bad? Sorry.\"",
    ],
    festival: [
      "That night, every sign on the street stood straight again. Mom made waffles for everyone, even the ones nobody could see.",
      "\"Tomorrow, school,\" said Isla, as she tucked her notebook under her pillow. \"Then Hogwarts. Then every world. We'll un-jumble all of it.\"",
      "\"And then the Festival,\" whispered George from the notebook. \"Where I will be EVIL.\" \"Where you will be HELPFUL,\" said Shoe-mi. \"That's what I said.\"",
      "Far away, on a tiny moon past every world, someone small and gray adjusted a crooked crown of toy blocks, and said a single, lonely word: \"Blorf.\"",
    ],
    crown: [
      "Luna held up the little crown the Jumbly had dropped. It was made of little toy blocks, stacked every which way, and it was very, very crooked.",
      "\"Daddy says a crown means someone is in charge,\" said Luna. \"But this one looks like it belongs to someone who isn't in charge of anything at all.\"",
      "Isla turned it over in her hands. On the inside, scratched very small, was a little drawing: a face, smiling, waiting for someone to smile back.",
      "\"Whoever this belongs to,\" said Isla, \"I want to meet them.\"",
    ],
    fourtrees: [
      "Under the four great oaks, the little gray sprite sat on the Great Rock, swinging his feet, saying \"Blorf\" to nobody in particular.",
      "When the cats came, he jumped up and waved his arms, and the leaves swirled and the Clan stones wobbled. \"FLAMP!\" he cried, and vanished in a puff of sparkles.",
      "\"He was trying to say something,\" said Dovewing softly. \"I could hear it. Under the blorfs. It sounded like 'please.'\"",
      "\"Then we'll keep listening,\" said Isla. \"Everyone deserves to be heard.\"",
    ],
    telescope: [
      "Through the great telescope, past the rust-and-honey clouds of Erid, was a tiny moon. And on it, one small gray figure, sitting all alone.",
      "He was building a tower of toy blocks. Every time it got almost tall enough to see the other worlds, it fell down. And he started again.",
      "\"He is not bad,\" said Rocky, very quietly. \"He is lonely. Rocky know lonely. Before Grace, Rocky was lonely forty-six years.\"",
      "\"Then we'll make sure he's never lonely again,\" said Isla. And Grace wrote it down in her notebook, and underlined it twice.",
    ],
    invite: [
      "The lighthouse beam swept across the sea, and the sky over Mariland filled with lanterns. Ottoline's letter said: The Festival is ready. Come home, all of you.",
      "Through every door they came. Hogwarts and Ravenskill, ThunderClan and the Star Laboratory, the Seventh Sea and Mariland. Even Team Rocket, with tickets.",
      "And at the edge of the crowd, half-hidden behind a lantern post, a little gray figure in a crooked crown, watching everyone, wishing.",
    ],
    finale: [
      "That evening, Thrum Park glowed with every color in every world. The Weaver's banner stretched from one end of the sky to the other.",
      "Ziggy taught the Jumblies to tidy up. They were very good at it. They put every world back just right, and then hung up the Festival streamers upside down as a joke, and everyone laughed.",
      "Kuromi and Miffy shared a slice of cake, very politely. George lit the Festival lanterns by accident. Shoe-mi made Festival soup. It had a beetle in it.",
      "Isla held the Golden Quill, and looked around at every friend she had ever made. \"How was your day, sweetheart?\" Mom would ask later.",
      "And Isla would smile, and say: \"It was the best day. And everybody was there.\"",
    ],
  };
  var SCENES = [["intro", "The Invitation"], ["omirku", "The Pink Bow"], ["festival", "One Word at a Time"], ["crown", "The Little Crown"], ["fourtrees", "Blorf"], ["telescope", "A Tiny Moon"], ["invite", "Come Home, All of You"], ["finale", "Everybody Was There"]];

  // clue puzzles: where the last Jumblies are hiding (Hogwarts portraits; Pokémon beach games)
  var CATCH = {
    hogwarts: [
      { at: "fountain", clues: [["portrait1", "I saw one splashing! In something round, with water!"], ["portrait2", "Not near the tower. I'd know, I hang right next to it."]] },
      { at: "statue", clues: [["portrait1", "It's hiding behind someone who never moves. Stone-faced, you might say."], ["portrait2", "Near a bench, I'd wager. On the left."]] },
      { at: "tower", clues: [["portrait1", "This one climbed UP. As high as it could."], ["portrait2", "The tallest place in the castle! The one with twenty-one landings!"]] },
    ],
    sea: [
      { at: "sandcastle", clues: [["pikachu", "Pika! (Pikachu draws a castle in the sand.)"], ["ash", "Something with towers. Made of sand!"]] },
      { at: "surf", clues: [["lapras", "Laaa... (She looks at the waves.)"], ["ash", "Lapras says it's in the water. Right where the waves break!"]] },
      { at: "lighthouse", clues: [["pikachu", "Pika pika! (Points up. Way up.)"], ["seven", "Somewhere tall that shines!"]] },
    ],
  };

  // everyone you can talk to gets a name for the dialog box
  Object.keys(NPCS).forEach(function (w) { NPCS[w].forEach(function (n) { if (!NAMES[n.id]) NAMES[n.id] = n.name; }); });
  NAMES.portrait1 = "Sir Cadogan (a portrait)"; NAMES.portrait2 = "The Fat Lady (a portrait)"; NAMES.meowth = "Meowth";
  return { WORLDS: WORLDS, NAMES: NAMES, COLORS: COLORS, CHEERS: CHEERS, CLUES: CLUES, POOLS: POOLS, NPCS: NPCS, QUESTS: QUESTS, QUEST_INTRO: QUEST_INTRO, CINE: CINE, SCENES: SCENES, CATCH: CATCH };
})();

// Spelling-bee words, wherever they turn up in the story, are shown bigger, bold and in colour.
window.beeHTML = (function () {
  var one = {}, multi = [];
  [].concat(TIERS.one, TIERS.two, TIERS.three).forEach(function (w) { w = w.toLowerCase().trim(); if (/\s/.test(w)) multi.push(w); else one[w] = true; });
  multi.sort(function (a, b) { return b.length - a.length; });
  function esc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  return function (text) {
    var s = esc(String(text)), marks = [];
    multi.forEach(function (ph) { var re = new RegExp("(^|[^A-Za-zÀ-ÿ])(" + ph.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")(?![A-Za-zÀ-ÿ])", "gi"); s = s.replace(re, function (m, pre, w) { marks.push(w); return pre + "\u0001" + (marks.length - 1) + "\u0002"; }); });
    s = s.replace(/[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ'\-]*/g, function (w) { var k = w.toLowerCase(); if (one[k]) return '<span class="bee">' + w + "</span>"; if (/'s$/.test(k) && one[k.slice(0, -2)]) return '<span class="bee">' + w.slice(0, -2) + "</span>" + w.slice(-2); return w; });
    return s.replace(/\u0001(\d+)\u0002/g, function (m, i) { return '<span class="bee">' + marks[+i] + "</span>"; });
  };
})();
