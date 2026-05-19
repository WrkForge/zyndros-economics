// spell-components-data.js — ALL material spell components from D&D 5e
// Sources: 2024 PHB (sc-001–sc-180), XGtE (sc-181–sc-207), TCoE (sc-208–sc-218),
//          SCC (sc-219), FToD (sc-220–sc-224), EGtW/Dunamancy (sc-225–sc-233),
//          SjAiS (sc-234), PAtM (sc-235–sc-236), TBoMT (sc-237–sc-239)
// Prices in copper pieces (1 GP = 100 CP). spellUses lists every spell that uses each item.
var SPELL_COMPONENTS_DATA = [

  // ============================================================
  // CANTRIPS
  // ============================================================
  {id:'sc-001',name:'Copper Wire',category:'Spell Components',rarity:'Common',basePriceCP:1,
   description:'A short length of fine copper wire. The conducting thread that carries magical messages across any distance.',
   uses:['Message (M)','Sending (M)'],
   spellUses:[{spell:'Message',level:0,consumed:false,minGP:0,classes:['Bard','Druid','Sorcerer','Wizard']},{spell:'Sending',level:3,consumed:false,minGP:0,classes:['Bard','Cleric','Wizard']}],
   tags:['Plains'],source:'General store',shopAvailable:true,shopChance:0.80},

  {id:'sc-002',name:'Bit of Fleece',category:'Spell Components',rarity:'Common',basePriceCP:2,
   description:'A small tuft of soft sheep wool. The material of imagination made real — used in nearly all illusion spells.',
   uses:['Minor Illusion (M)','Phantasmal Force (M)','Major Image (M)'],
   spellUses:[{spell:'Minor Illusion',level:0,consumed:false,minGP:0,classes:['Bard','Sorcerer','Warlock','Wizard']},{spell:'Phantasmal Force',level:2,consumed:false,minGP:0,classes:['Bard','Sorcerer','Wizard']},{spell:'Major Image',level:3,consumed:false,minGP:0,classes:['Bard','Sorcerer','Warlock','Wizard']}],
   tags:['Plains'],source:'Shepherd / General store',shopAvailable:true,shopChance:0.80},

  {id:'sc-003',name:'Sunburst Token',category:'Spell Components',rarity:'Common',basePriceCP:10,
   description:'A small token bearing a sunburst symbol, blessed by a cleric. Required for the Word of Radiance cantrip.',
   uses:['Word of Radiance (M)'],
   spellUses:[{spell:'Word of Radiance',level:0,consumed:false,minGP:0,classes:['Cleric']}],
   tags:['Plains'],source:'Temple',shopAvailable:true,shopChance:0.80},

  // ============================================================
  // LEVEL 1
  // ============================================================
  {id:'sc-004',name:'Bell & Silver Wire',category:'Spell Components',rarity:'Common',basePriceCP:20,
   description:'A tiny bell and a length of fine silver wire. Set the magical Alarm on an area.',
   uses:['Alarm (M)'],
   spellUses:[{spell:'Alarm',level:1,consumed:false,minGP:0,classes:['Ranger','Wizard']}],
   tags:['Plains'],source:'General store',shopAvailable:true,shopChance:0.80},

  {id:'sc-005',name:'Morsel of Food',category:'Spell Components',rarity:'Common',basePriceCP:1,
   description:'A small tasty morsel — seed, berry, or bit of jerky. Used to befriend or summon animal messengers.',
   uses:['Animal Friendship (M)','Animal Messenger (M)'],
   spellUses:[{spell:'Animal Friendship',level:1,consumed:false,minGP:0,classes:['Bard','Druid','Ranger']},{spell:'Animal Messenger',level:2,consumed:false,minGP:0,classes:['Bard','Druid','Ranger']}],
   tags:['Forest','Plains'],source:'Any market',shopAvailable:true,shopChance:0.80},

  {id:'sc-006',name:'Shard of Blue Glass',category:'Spell Components',rarity:'Common',basePriceCP:5,
   description:'A small shard of deep blue glass. Channels the icy protective magic of Armor of Agathys.',
   uses:['Armor of Agathys (M)'],
   spellUses:[{spell:'Armor of Agathys',level:1,consumed:false,minGP:0,classes:['Warlock']}],
   tags:['Mountain','Coastal'],source:'Glassblower / Coastal finds',shopAvailable:true,shopChance:0.80},

  {id:'sc-007',name:'Drop of Blood',category:'Spell Components',rarity:'Common',basePriceCP:2,
   description:'A tiny sealed vial with a single drop of blood. The binding material of Bane.',
   uses:['Bane (M)'],
   spellUses:[{spell:'Bane',level:1,consumed:false,minGP:0,classes:['Bard','Cleric','Warlock']}],
   tags:['Plains'],source:'Apothecary',shopAvailable:true,shopChance:0.80},

  {id:'sc-008',name:'Holy Symbol (5 GP)',category:'Spell Components',rarity:'Uncommon',basePriceCP:500,
   description:'A quality holy symbol worth at least 5 GP. Required as the material component for Bless.',
   uses:['Bless (M) — holy symbol 5+ GP'],
   spellUses:[{spell:'Bless',level:1,consumed:false,minGP:5,classes:['Cleric','Paladin']}],
   tags:['Plains'],source:'Temple / Religious vendor',shopAvailable:true,shopChance:0.40},

  {id:'sc-009',name:'Diamond (50 GP)',category:'Spell Components',rarity:'Uncommon',basePriceCP:5000,
   description:'A diamond worth at least 50 GP. Held when casting Chromatic Orb — not consumed.',
   uses:['Chromatic Orb (M) — diamond 50+ GP'],
   spellUses:[{spell:'Chromatic Orb',level:1,consumed:false,minGP:50,classes:['Sorcerer','Wizard']}],
   tags:['Mountain'],source:'Gemstone shop',shopAvailable:true,shopChance:0.40},

  {id:'sc-010',name:'Pinch of Colorful Sand',category:'Spell Components',rarity:'Common',basePriceCP:3,
   description:'A small packet of brightly dyed sand used to produce a Color Spray.',
   uses:['Color Spray (M)'],
   spellUses:[{spell:'Color Spray',level:1,consumed:false,minGP:0,classes:['Bard','Sorcerer','Wizard']}],
   tags:['Desert','Coastal'],source:'Alchemist',shopAvailable:true,shopChance:0.80},

  {id:'sc-011',name:'Pinch of Soot & Salt',category:'Spell Components',rarity:'Common',basePriceCP:2,
   description:'A small packet containing a pinch of soot and coarse salt. Required to Comprehend Languages.',
   uses:['Comprehend Languages (M)'],
   spellUses:[{spell:'Comprehend Languages',level:1,consumed:false,minGP:0,classes:['Bard','Sorcerer','Warlock','Wizard']}],
   tags:['Plains'],source:'Market',shopAvailable:true,shopChance:0.80},

  {id:'sc-012',name:'Mix of Water & Sand',category:'Spell Components',rarity:'Common',basePriceCP:2,
   description:'A vial mixing water and sand. The elemental pairing for Create or Destroy Water.',
   uses:['Create or Destroy Water (M)'],
   spellUses:[{spell:'Create or Destroy Water',level:1,consumed:false,minGP:0,classes:['Cleric','Druid']}],
   tags:['Plains','Coastal'],source:'Anywhere',shopAvailable:true,shopChance:0.80},

  {id:'sc-013',name:'Yew Leaf',category:'Spell Components',rarity:'Common',basePriceCP:5,
   description:'A fresh leaf from a yew tree. Used to detect poison and disease in creatures and objects.',
   uses:['Detect Poison and Disease (M)'],
   spellUses:[{spell:'Detect Poison and Disease',level:1,consumed:false,minGP:0,classes:['Cleric','Druid','Paladin','Ranger']}],
   tags:['Forest','Plains'],source:'Herbalist',shopAvailable:true,shopChance:0.80},

  {id:'sc-014',name:'Small Feather or Down',category:'Spell Components',rarity:'Common',basePriceCP:2,
   description:'A light feather or piece of down. Channels the floating magic of Feather Fall.',
   uses:['Feather Fall (M)','Fly (M)'],
   spellUses:[{spell:'Feather Fall',level:1,consumed:false,minGP:0,classes:['Bard','Sorcerer','Wizard']},{spell:'Fly',level:3,consumed:false,minGP:0,classes:['Sorcerer','Warlock','Wizard']}],
   tags:['Forest','Plains'],source:'Bird market / Forest',shopAvailable:true,shopChance:0.80},

  {id:'sc-015',name:'Burning Incense (Find Familiar)',category:'Spell Components',rarity:'Uncommon',basePriceCP:1000,
   description:'Special incense worth 10 GP burned during the ritual to summon a familiar. Consumed in casting.',
   uses:['Find Familiar (M, consumed) — 10+ GP'],
   spellUses:[{spell:'Find Familiar',level:1,consumed:true,minGP:10,classes:['Wizard']}],
   tags:['Plains'],source:'Arcane supplier',shopAvailable:true,shopChance:0.40},

  {id:'sc-016',name:'Sprig of Mistletoe',category:'Spell Components',rarity:'Common',basePriceCP:5,
   description:'A fresh sprig of mistletoe, sacred to druids. Used in Goodberry, Shillelagh, and as ashes in Pass without Trace.',
   uses:['Goodberry (M)','Shillelagh (M)','Pass without Trace (burned ashes) (M)'],
   spellUses:[{spell:'Goodberry',level:1,consumed:false,minGP:0,classes:['Druid','Ranger']},{spell:'Pass without Trace',level:2,consumed:false,minGP:0,classes:['Druid','Ranger']}],
   tags:['Forest'],source:'Druid / Herbalist',shopAvailable:true,shopChance:0.80},

  {id:'sc-017',name:'Bit of Pork Rind or Butter',category:'Spell Components',rarity:'Common',basePriceCP:2,
   description:'A greasy bit of pork rind or a dollop of butter — the slippery essence of the Grease spell.',
   uses:['Grease (M)'],
   spellUses:[{spell:'Grease',level:1,consumed:false,minGP:0,classes:['Sorcerer','Wizard']}],
   tags:['Plains'],source:'Butcher / Grocer',shopAvailable:true,shopChance:0.80},

  {id:'sc-018',name:'Pearl (100 GP)',category:'Spell Components',rarity:'Rare',basePriceCP:10000,
   description:'A natural pearl worth at least 100 GP. The primary component for the Identify spell — not consumed.',
   uses:['Identify (M) — pearl 100+ GP'],
   spellUses:[{spell:'Identify',level:1,consumed:false,minGP:100,classes:['Bard','Wizard']}],
   tags:['Ocean','Coastal'],source:'Jeweler / Ocean merchant',shopAvailable:true,shopChance:0.08},

  {id:'sc-019',name:'Lead-Based Ink (Illusory Script)',category:'Spell Components',rarity:'Uncommon',basePriceCP:1000,
   description:'A vial of alchemical ink with lead compounds worth 10 GP. Consumed when writing Illusory Script.',
   uses:['Illusory Script (M, consumed) — 10+ GP'],
   spellUses:[{spell:'Illusory Script',level:1,consumed:true,minGP:10,classes:['Bard','Warlock','Wizard']}],
   tags:['Plains'],source:'Scribe / Alchemist',shopAvailable:true,shopChance:0.40},

  {id:'sc-020',name:'Grasshopper\'s Hind Leg',category:'Spell Components',rarity:'Common',basePriceCP:1,
   description:'A single dried hind leg from a grasshopper. Channels the leaping magic of the Jump spell.',
   uses:['Jump (M)'],
   spellUses:[{spell:'Jump',level:1,consumed:false,minGP:0,classes:['Druid','Ranger','Sorcerer','Wizard']}],
   tags:['Plains','Forest'],source:'Fields / Herbalist',shopAvailable:true,shopChance:0.80},

  {id:'sc-021',name:'Pinch of Dirt',category:'Spell Components',rarity:'Common',basePriceCP:1,
   description:'A small pinch of ordinary earth. Grounds the caster to the earth in the Longstrider spell.',
   uses:['Longstrider (M)'],
   spellUses:[{spell:'Longstrider',level:1,consumed:false,minGP:0,classes:['Bard','Druid','Ranger','Wizard']}],
   tags:['Plains'],source:'Anywhere',shopAvailable:true,shopChance:0.80},

  {id:'sc-022',name:'Piece of Cured Leather',category:'Spell Components',rarity:'Common',basePriceCP:10,
   description:'A small piece of tanned leather. Provides the magical scaffold for Mage Armor.',
   uses:['Mage Armor (M)'],
   spellUses:[{spell:'Mage Armor',level:1,consumed:false,minGP:0,classes:['Sorcerer','Wizard']}],
   tags:['Plains'],source:'Leatherworker',shopAvailable:true,shopChance:0.80},

  {id:'sc-023',name:'Flask of Holy Water (25 GP)',category:'Spell Components',rarity:'Uncommon',basePriceCP:2500,
   description:'A flask of holy water worth 25 GP. Consumed when casting Protection from Evil and Good.',
   uses:['Protection from Evil and Good (M, consumed) — 25+ GP'],
   spellUses:[{spell:'Protection from Evil and Good',level:1,consumed:true,minGP:25,classes:['Cleric','Druid','Paladin','Warlock','Wizard']}],
   tags:['Plains'],source:'Temple',shopAvailable:true,shopChance:0.40},

  {id:'sc-024',name:'Shard of Mirror Glass',category:'Spell Components',rarity:'Common',basePriceCP:5,
   description:'A small shard of reflective glass from a mirror. Used in the Sanctuary spell.',
   uses:['Sanctuary (M)'],
   spellUses:[{spell:'Sanctuary',level:1,consumed:false,minGP:0,classes:['Cleric']}],
   tags:['Plains'],source:'Glassblower / Market',shopAvailable:true,shopChance:0.80},

  {id:'sc-025',name:'Pinch of Sand or Rose Petals',category:'Spell Components',rarity:'Common',basePriceCP:2,
   description:'A pinch of fine sand or dried rose petals. Used to lull creatures to Sleep.',
   uses:['Sleep (M)'],
   spellUses:[{spell:'Sleep',level:1,consumed:false,minGP:0,classes:['Bard','Sorcerer','Wizard']}],
   tags:['Plains','Desert','Forest'],source:'Market / Garden',shopAvailable:true,shopChance:0.80},

  {id:'sc-026',name:'Tart & Feather',category:'Spell Components',rarity:'Common',basePriceCP:5,
   description:'A small pastry tart and a bright feather. The absurdist components of Tasha\'s Hideous Laughter.',
   uses:['Tasha\'s Hideous Laughter (M)'],
   spellUses:[{spell:'Tasha\'s Hideous Laughter',level:1,consumed:false,minGP:0,classes:['Bard','Warlock','Wizard']}],
   tags:['Plains'],source:'Bakery / Market',shopAvailable:true,shopChance:0.80},

  {id:'sc-027',name:'Drop of Mercury',category:'Spell Components',rarity:'Common',basePriceCP:30,
   description:'A tiny sealed vial with a drop of mercury. Used in Tenser\'s Floating Disk and as part of True Polymorph.',
   uses:['Tenser\'s Floating Disk (M)','True Polymorph (M — with gum arabic & smoke)'],
   spellUses:[{spell:'Tenser\'s Floating Disk',level:1,consumed:false,minGP:0,classes:['Wizard']},{spell:'True Polymorph',level:9,consumed:false,minGP:0,classes:['Bard','Warlock','Wizard']}],
   tags:['Volcanic','Underground'],source:'Alchemist',shopAvailable:true,shopChance:0.80},

  {id:'sc-028',name:'Bit of String & Wood',category:'Spell Components',rarity:'Common',basePriceCP:1,
   description:'A length of hemp twine and a small wooden peg — the binding of the Unseen Servant.',
   uses:['Unseen Servant (M)'],
   spellUses:[{spell:'Unseen Servant',level:1,consumed:false,minGP:0,classes:['Bard','Warlock','Wizard']}],
   tags:['Plains'],source:'Any market',shopAvailable:true,shopChance:0.80},

  {id:'sc-029',name:'Lightning-Struck Twig',category:'Spell Components',rarity:'Common',basePriceCP:15,
   description:'A twig taken from a tree struck by real lightning. Channels the electrical energy of Witch Bolt.',
   uses:['Witch Bolt (M)'],
   spellUses:[{spell:'Witch Bolt',level:1,consumed:false,minGP:0,classes:['Sorcerer','Warlock','Wizard']}],
   tags:['Plains','Forest'],source:'Storm site / Forest',shopAvailable:true,shopChance:0.80},

  // ============================================================
  // LEVEL 2
  // ============================================================
  {id:'sc-030',name:'Strip of White Cloth',category:'Spell Components',rarity:'Common',basePriceCP:3,
   description:'A clean strip of white linen. Wrapped around a wrist, it channels the Aid spell\'s fortifying magic.',
   uses:['Aid (M)'],
   spellUses:[{spell:'Aid',level:2,consumed:false,minGP:0,classes:['Bard','Cleric','Druid','Paladin','Ranger']}],
   tags:['Plains'],source:'Tailor / Market',shopAvailable:true,shopChance:0.80},

  {id:'sc-031',name:'Gold Dust (25 GP)',category:'Spell Components',rarity:'Uncommon',basePriceCP:2500,
   description:'25 GP worth of finely powdered gold. Consumed when casting Arcane Lock on a door or container.',
   uses:['Arcane Lock (M, consumed) — 25+ GP'],
   spellUses:[{spell:'Arcane Lock',level:2,consumed:true,minGP:25,classes:['Wizard']}],
   tags:['Mountain'],source:'Goldsmith / Alchemist',shopAvailable:true,shopChance:0.40},

  {id:'sc-032',name:'Augury Divination Tokens (25 GP)',category:'Spell Components',rarity:'Uncommon',basePriceCP:2500,
   description:'Carved sticks, polished bones, or illustrated cards worth 25 GP. Used for Augury.',
   uses:['Augury (M) — 25+ GP'],
   spellUses:[{spell:'Augury',level:2,consumed:false,minGP:25,classes:['Cleric','Druid','Wizard']}],
   tags:['Plains'],source:'Divination shop',shopAvailable:true,shopChance:0.40},

  {id:'sc-033',name:'Handful of Bark',category:'Spell Components',rarity:'Common',basePriceCP:2,
   description:'A small handful of rough tree bark. Channels the hardening magic of Barkskin.',
   uses:['Barkskin (M)'],
   spellUses:[{spell:'Barkskin',level:2,consumed:false,minGP:0,classes:['Druid','Ranger']}],
   tags:['Forest'],source:'Forest / Herbalist',shopAvailable:true,shopChance:0.80},

  {id:'sc-034',name:'Sliver of Glass',category:'Spell Components',rarity:'Common',basePriceCP:3,
   description:'A thin sliver of glass. Used in the Cloud of Daggers spell to summon spinning magical blades.',
   uses:['Cloud of Daggers (M)'],
   spellUses:[{spell:'Cloud of Daggers',level:2,consumed:false,minGP:0,classes:['Bard','Sorcerer','Warlock','Wizard']}],
   tags:['Plains'],source:'Glassblower',shopAvailable:true,shopChance:0.80},

  {id:'sc-035',name:'Ruby Dust (50 GP)',category:'Spell Components',rarity:'Uncommon',basePriceCP:5000,
   description:'Ruby ground to powder worth 50 GP. Consumed when creating a Continual Flame.',
   uses:['Continual Flame (M, consumed) — ruby dust 50+ GP'],
   spellUses:[{spell:'Continual Flame',level:2,consumed:true,minGP:50,classes:['Cleric','Druid','Wizard']}],
   tags:['Mountain','Volcanic'],source:'Gemstone shop / Alchemist',shopAvailable:true,shopChance:0.40},

  {id:'sc-036',name:'Ornamental Braid',category:'Spell Components',rarity:'Common',basePriceCP:20,
   description:'A decorative cord or braid tied between arrows. Used to set a Cordon of Arrows trap.',
   uses:['Cordon of Arrows (M)'],
   spellUses:[{spell:'Cordon of Arrows',level:2,consumed:false,minGP:0,classes:['Ranger']}],
   tags:['Forest','Plains'],source:'Tailor / Market',shopAvailable:true,shopChance:0.80},

  {id:'sc-037',name:'Bat Fur & Coal',category:'Spell Components',rarity:'Common',basePriceCP:10,
   description:'A pinch of bat fur and a small piece of coal. Combines darkness and shadow in the Darkness spell. Also used for Arcane Eye.',
   uses:['Darkness (M)','Arcane Eye (M — bat fur)'],
   spellUses:[{spell:'Darkness',level:2,consumed:false,minGP:0,classes:['Sorcerer','Warlock','Wizard']},{spell:'Arcane Eye',level:4,consumed:false,minGP:0,classes:['Wizard']}],
   tags:['Underground','Mountain'],source:'Cave / Bat roost',shopAvailable:true,shopChance:0.80},

  {id:'sc-038',name:'Dried Carrot',category:'Spell Components',rarity:'Common',basePriceCP:2,
   description:'A dried carrot — the humble component that channels night vision in Darkvision.',
   uses:['Darkvision (M)'],
   spellUses:[{spell:'Darkvision',level:2,consumed:false,minGP:0,classes:['Druid','Ranger','Sorcerer','Wizard']}],
   tags:['Plains'],source:'Market / Grocer',shopAvailable:true,shopChance:0.80},

  {id:'sc-039',name:'Hot Pepper',category:'Spell Components',rarity:'Common',basePriceCP:3,
   description:'A fresh hot pepper. The fiery component for Dragon\'s Breath.',
   uses:['Dragon\'s Breath (M)'],
   spellUses:[{spell:'Dragon\'s Breath',level:2,consumed:false,minGP:0,classes:['Sorcerer','Wizard']}],
   tags:['Plains','Desert'],source:'Spice market',shopAvailable:true,shopChance:0.80},

  {id:'sc-040',name:'Fur or Feather (Enhance Ability)',category:'Spell Components',rarity:'Common',basePriceCP:5,
   description:'A tuft of fur or a feather from a beast. The animalistic component of Enhance Ability.',
   uses:['Enhance Ability (M)'],
   spellUses:[{spell:'Enhance Ability',level:2,consumed:false,minGP:0,classes:['Bard','Cleric','Druid','Ranger','Sorcerer','Wizard']}],
   tags:['Forest','Plains'],source:'Hunter / Market',shopAvailable:true,shopChance:0.80},

  {id:'sc-041',name:'Pinch of Powdered Iron',category:'Spell Components',rarity:'Common',basePriceCP:5,
   description:'A pinch of iron filings or powdered iron. Channels the sizing magic of Enlarge/Reduce.',
   uses:['Enlarge/Reduce (M)'],
   spellUses:[{spell:'Enlarge/Reduce',level:2,consumed:false,minGP:0,classes:['Bard','Druid','Sorcerer','Wizard']}],
   tags:['Mountain','Plains'],source:'Blacksmith / Alchemist',shopAvailable:true,shopChance:0.80},

  {id:'sc-042',name:'Ball of Wax',category:'Spell Components',rarity:'Common',basePriceCP:4,
   description:'A small ball of beeswax. Melted by the caster\'s will into a rolling Flaming Sphere.',
   uses:['Flaming Sphere (M)'],
   spellUses:[{spell:'Flaming Sphere',level:2,consumed:false,minGP:0,classes:['Druid','Sorcerer','Wizard']}],
   tags:['Plains'],source:'Chandler / Market',shopAvailable:true,shopChance:0.80},

  {id:'sc-043',name:'Two Copper Pieces (Gentle Repose)',category:'Spell Components',rarity:'Common',basePriceCP:2,
   description:'Two copper coins placed over the eyes of the dead — a funeral tradition. Consumed in Gentle Repose.',
   uses:['Gentle Repose (M, consumed)'],
   spellUses:[{spell:'Gentle Repose',level:2,consumed:true,minGP:0,classes:['Cleric','Paladin','Wizard']}],
   tags:['Plains'],source:'Coin',shopAvailable:true,shopChance:0.80},

  {id:'sc-044',name:'Piece of Iron & Flame',category:'Spell Components',rarity:'Common',basePriceCP:8,
   description:'A small piece of iron and a lit candle or torch. Used to superheat metal objects in Heat Metal.',
   uses:['Heat Metal (M)'],
   spellUses:[{spell:'Heat Metal',level:2,consumed:false,minGP:0,classes:['Bard','Druid']}],
   tags:['Mountain','Plains'],source:'Blacksmith',shopAvailable:true,shopChance:0.80},

  {id:'sc-045',name:'Straight Piece of Iron',category:'Spell Components',rarity:'Common',basePriceCP:5,
   description:'A perfectly straight iron rod. Used to magically hold a creature in place — Hold Person and Hold Monster.',
   uses:['Hold Person (M)','Hold Monster (M)'],
   spellUses:[{spell:'Hold Person',level:2,consumed:false,minGP:0,classes:['Bard','Cleric','Druid','Sorcerer','Warlock','Wizard']},{spell:'Hold Monster',level:5,consumed:false,minGP:0,classes:['Bard','Sorcerer','Warlock','Wizard']}],
   tags:['Plains'],source:'Blacksmith',shopAvailable:true,shopChance:0.80},

  {id:'sc-046',name:'Eyelash in Gum Arabic',category:'Spell Components',rarity:'Common',basePriceCP:5,
   description:'A single eyelash encased in a bead of gum arabic resin. The concealing component for Invisibility.',
   uses:['Invisibility (M)','Greater Invisibility (M)'],
   spellUses:[{spell:'Invisibility',level:2,consumed:false,minGP:0,classes:['Bard','Sorcerer','Warlock','Wizard']}],
   tags:['Plains'],source:'Alchemist',shopAvailable:true,shopChance:0.80},

  {id:'sc-047',name:'Fur from a Bloodhound',category:'Spell Components',rarity:'Common',basePriceCP:15,
   description:'A tuft of fur from a bloodhound, famed for tracking. Used in all Locate spells.',
   uses:['Locate Animals or Plants (M)','Locate Object (M)','Locate Creature (M)'],
   spellUses:[{spell:'Locate Animals or Plants',level:2,consumed:false,minGP:0,classes:['Bard','Druid','Ranger']},{spell:'Locate Object',level:2,consumed:false,minGP:0,classes:['Bard','Cleric','Druid','Paladin','Ranger','Wizard']},{spell:'Locate Creature',level:4,consumed:false,minGP:0,classes:['Bard','Cleric','Druid','Paladin','Ranger','Wizard']}],
   tags:['Plains'],source:'Dog kennel / Hunter',shopAvailable:true,shopChance:0.80},

  {id:'sc-048',name:'Jade Dust (10 GP)',category:'Spell Components',rarity:'Uncommon',basePriceCP:1000,
   description:'Fine powdered jade worth 10 GP. Consumed when binding a Magic Mouth to an object.',
   uses:['Magic Mouth (M, consumed) — jade dust 10+ GP'],
   spellUses:[{spell:'Magic Mouth',level:2,consumed:true,minGP:10,classes:['Bard','Wizard']}],
   tags:['Mountain'],source:'Gemstone shop / Alchemist',shopAvailable:true,shopChance:0.40},

  {id:'sc-049',name:'Moonseed Leaf',category:'Spell Components',rarity:'Common',basePriceCP:10,
   description:'A leaf from the moonseed plant, associated with lunar magic. Used for the Moonbeam spell.',
   uses:['Moonbeam (M)'],
   spellUses:[{spell:'Moonbeam',level:2,consumed:false,minGP:0,classes:['Druid']}],
   tags:['Forest','Plains'],source:'Herbalist / Druid',shopAvailable:true,shopChance:0.80},

  {id:'sc-050',name:'Small Square of Silk',category:'Spell Components',rarity:'Common',basePriceCP:20,
   description:'A tiny silk square used in Nystul\'s Magic Aura to cloak or falsify the magical nature of an object.',
   uses:['Nystul\'s Magic Aura (M)'],
   spellUses:[{spell:'Nystul\'s Magic Aura',level:2,consumed:false,minGP:0,classes:['Wizard']}],
   tags:['Plains'],source:'Tailor / Market',shopAvailable:true,shopChance:0.80},

  {id:'sc-051',name:'Ashes of Burned Mistletoe',category:'Spell Components',rarity:'Common',basePriceCP:8,
   description:'The ash from burned mistletoe. Sprinkled underfoot to Pass without Trace.',
   uses:['Pass without Trace (M)'],
   spellUses:[{spell:'Pass without Trace',level:2,consumed:false,minGP:0,classes:['Druid','Ranger']}],
   tags:['Forest'],source:'Druid / Herbalist',shopAvailable:true,shopChance:0.80},

  {id:'sc-052',name:'Platinum Rings (Pair, 50 GP each)',category:'Spell Components',rarity:'Uncommon',basePriceCP:10000,
   description:'A matched pair of platinum rings worth 50+ GP each. Worn by both participants in Warding Bond.',
   uses:['Warding Bond (M) — pair of rings 50+ GP each'],
   spellUses:[{spell:'Warding Bond',level:2,consumed:false,minGP:50,classes:['Cleric','Paladin']}],
   tags:['Mountain'],source:'Jeweler',shopAvailable:true,shopChance:0.40},

  {id:'sc-053',name:'Pinch of Talc',category:'Spell Components',rarity:'Common',basePriceCP:3,
   description:'A pinch of fine talcum powder rubbed over the eyes to perceive invisible creatures via See Invisibility.',
   uses:['See Invisibility (M)'],
   spellUses:[{spell:'See Invisibility',level:2,consumed:false,minGP:0,classes:['Bard','Sorcerer','Wizard']}],
   tags:['Plains','Mountain'],source:'Alchemist / Market',shopAvailable:true,shopChance:0.80},

  {id:'sc-054',name:'Chip of Mica',category:'Spell Components',rarity:'Common',basePriceCP:5,
   description:'A thin chip of mica mineral. Its crystalline resonance powers the Shatter spell.',
   uses:['Shatter (M)'],
   spellUses:[{spell:'Shatter',level:2,consumed:false,minGP:0,classes:['Bard','Sorcerer','Wizard']}],
   tags:['Mountain'],source:'Mining / Alchemist',shopAvailable:true,shopChance:0.80},

  {id:'sc-055',name:'Drop of Bitumen & Spider',category:'Spell Components',rarity:'Common',basePriceCP:8,
   description:'A drop of sticky bitumen and a live spider in a small vial. Allows the caster to Spider Climb.',
   uses:['Spider Climb (M)'],
   spellUses:[{spell:'Spider Climb',level:2,consumed:false,minGP:0,classes:['Sorcerer','Warlock','Wizard']}],
   tags:['Underground','Forest'],source:'Alchemist / Cave',shopAvailable:true,shopChance:0.80},

  {id:'sc-056',name:'Seven Thorns',category:'Spell Components',rarity:'Common',basePriceCP:2,
   description:'Seven sharp thorns from wild rose or hawthorn. Scattered on the ground for Spike Growth.',
   uses:['Spike Growth (M)'],
   spellUses:[{spell:'Spike Growth',level:2,consumed:false,minGP:0,classes:['Druid','Ranger']}],
   tags:['Forest','Plains'],source:'Hedgerow / Forest',shopAvailable:true,shopChance:0.80},

  {id:'sc-057',name:'Drop of Honey',category:'Spell Components',rarity:'Common',basePriceCP:3,
   description:'A single drop of pure honey in a tiny vial. The sweetness that makes a Suggestion irresistible.',
   uses:['Suggestion (M)'],
   spellUses:[{spell:'Suggestion',level:2,consumed:false,minGP:0,classes:['Bard','Sorcerer','Warlock','Wizard']}],
   tags:['Plains','Forest'],source:'Market / Beekeeper',shopAvailable:true,shopChance:0.80},

  {id:'sc-058',name:'Gilded Acorn (200 GP)',category:'Spell Components',rarity:'Rare',basePriceCP:20000,
   description:'A small gilded acorn containing a feather, tuft of fur, and fish tail. The summon bond for Summon Beast. Not consumed.',
   uses:['Summon Beast (M) — gilded acorn 200+ GP'],
   spellUses:[{spell:'Summon Beast',level:2,consumed:false,minGP:200,classes:['Druid','Ranger']}],
   tags:['Forest'],source:'Druidic supplier / Artisan',shopAvailable:true,shopChance:0.08},

  {id:'sc-059',name:'Bit of Spiderweb',category:'Spell Components',rarity:'Common',basePriceCP:3,
   description:'A sticky strand of real spiderweb. The obvious material component for the Web spell.',
   uses:['Web (M)'],
   spellUses:[{spell:'Web',level:2,consumed:false,minGP:0,classes:['Sorcerer','Wizard']}],
   tags:['Forest','Underground'],source:'Cave / Forest',shopAvailable:true,shopChance:0.80},

  {id:'sc-060',name:'Withered Vine Loop',category:'Spell Components',rarity:'Common',basePriceCP:5,
   description:'A dried vine twisted into a loop — the cycle of bloom and decay used in Wither and Bloom.',
   uses:['Wither and Bloom (M)'],
   spellUses:[{spell:'Wither and Bloom',level:2,consumed:false,minGP:0,classes:['Druid','Sorcerer','Wizard']}],
   tags:['Forest','Swamp'],source:'Herbalist / Forest floor',shopAvailable:true,shopChance:0.80},

  // ============================================================
  // LEVEL 3
  // ============================================================
  {id:'sc-061',name:'Animate Dead Components Kit',category:'Spell Components',rarity:'Common',basePriceCP:15,
   description:'A ritual packet: a dried drop of blood, a scrap of flesh, and a pinch of bone dust.',
   uses:['Animate Dead (M)'],
   spellUses:[{spell:'Animate Dead',level:3,consumed:false,minGP:0,classes:['Cleric','Wizard']}],
   tags:['Underground','Plains'],source:'Necromantic supplier',shopAvailable:true,shopChance:0.80},

  {id:'sc-062',name:'Jeweled Focus (100 GP)',category:'Spell Components',rarity:'Rare',basePriceCP:10000,
   description:'A jeweled horn for hearing or a glass eye for seeing, worth 100+ GP. Used for Clairvoyance.',
   uses:['Clairvoyance (M) — jeweled focus 100+ GP'],
   spellUses:[{spell:'Clairvoyance',level:3,consumed:false,minGP:100,classes:['Bard','Cleric','Sorcerer','Wizard']}],
   tags:['Plains'],source:'Jeweler / Artisan',shopAvailable:true,shopChance:0.08},

  {id:'sc-063',name:'White Feather (Fear)',category:'Spell Components',rarity:'Common',basePriceCP:5,
   description:'A pure white feather. Its whiteness mocks courage and channels the Fear spell.',
   uses:['Fear (M)'],
   spellUses:[{spell:'Fear',level:3,consumed:false,minGP:0,classes:['Bard','Sorcerer','Warlock','Wizard']}],
   tags:['Plains','Forest'],source:'Bird market',shopAvailable:true,shopChance:0.80},

  {id:'sc-064',name:'Pinch of Graveyard Dirt',category:'Spell Components',rarity:'Common',basePriceCP:5,
   description:'A small amount of earth scooped from a graveyard. Used to simulate death in the Feign Death spell.',
   uses:['Feign Death (M)'],
   spellUses:[{spell:'Feign Death',level:3,consumed:false,minGP:0,classes:['Bard','Cleric','Druid','Wizard']}],
   tags:['Plains','Underground'],source:'Graveyard',shopAvailable:true,shopChance:0.80},

  {id:'sc-065',name:'Bat Guano & Sulfur Ball',category:'Spell Components',rarity:'Common',basePriceCP:15,
   description:'A compressed ball of bat droppings and sulfur. The legendary component for Fireball and Delayed Blast Fireball.',
   uses:['Fireball (M)','Delayed Blast Fireball (M)'],
   spellUses:[{spell:'Fireball',level:3,consumed:false,minGP:0,classes:['Sorcerer','Wizard']},{spell:'Delayed Blast Fireball',level:7,consumed:false,minGP:0,classes:['Sorcerer','Wizard']}],
   tags:['Underground','Mountain','Volcanic'],source:'Cave / Alchemist',shopAvailable:true,shopChance:0.80},

  {id:'sc-066',name:'Bit of Gauze',category:'Spell Components',rarity:'Common',basePriceCP:5,
   description:'A wisp of transparent gauze fabric. Transforms a creature into mist with Gaseous Form.',
   uses:['Gaseous Form (M)'],
   spellUses:[{spell:'Gaseous Form',level:3,consumed:false,minGP:0,classes:['Sorcerer','Warlock','Wizard']}],
   tags:['Plains'],source:'Tailor / Apothecary',shopAvailable:true,shopChance:0.80},

  {id:'sc-067',name:'Diamond Dust (200 GP)',category:'Spell Components',rarity:'Rare',basePriceCP:20000,
   description:'Powdered diamond worth 200 GP. Consumed when inscribing a Glyph of Warding.',
   uses:['Glyph of Warding (M, consumed) — diamond dust 200+ GP'],
   spellUses:[{spell:'Glyph of Warding',level:3,consumed:true,minGP:200,classes:['Bard','Cleric','Wizard']}],
   tags:['Mountain'],source:'Gemstone shop / Alchemist',shopAvailable:true,shopChance:0.08},

  {id:'sc-068',name:'Pickled Tentacle',category:'Spell Components',rarity:'Uncommon',basePriceCP:200,
   description:'A preserved tentacle in brine. Used to summon the Hunger of Hadar from the void.',
   uses:['Hunger of Hadar (M)'],
   spellUses:[{spell:'Hunger of Hadar',level:3,consumed:false,minGP:0,classes:['Warlock']}],
   tags:['Ocean','Coastal','Underdark'],source:'Dark market / Coastal vendor',shopAvailable:true,shopChance:0.40},

  {id:'sc-069',name:'Pinch of Confetti',category:'Spell Components',rarity:'Common',basePriceCP:2,
   description:'A pinch of brightly colored confetti. The festive-yet-hypnotic component for Hypnotic Pattern.',
   uses:['Hypnotic Pattern (M)'],
   spellUses:[{spell:'Hypnotic Pattern',level:3,consumed:false,minGP:0,classes:['Bard','Sorcerer','Warlock','Wizard']}],
   tags:['Plains'],source:'Market',shopAvailable:true,shopChance:0.80},

  {id:'sc-070',name:'Crystal Bead',category:'Spell Components',rarity:'Common',basePriceCP:25,
   description:'A small crystal bead. Expands into the dome of Leomund\'s Tiny Hut when cast.',
   uses:['Leomund\'s Tiny Hut (M)'],
   spellUses:[{spell:'Leomund\'s Tiny Hut',level:3,consumed:false,minGP:0,classes:['Bard','Wizard']}],
   tags:['Mountain','Plains'],source:'Gemstone shop / Market',shopAvailable:true,shopChance:0.80},

  {id:'sc-071',name:'Bit of Fur & Crystal Rod',category:'Spell Components',rarity:'Common',basePriceCP:20,
   description:'A bit of animal fur and a short glass or crystal rod. Channels the Lightning Bolt.',
   uses:['Lightning Bolt (M)'],
   spellUses:[{spell:'Lightning Bolt',level:3,consumed:false,minGP:0,classes:['Sorcerer','Wizard']}],
   tags:['Plains','Mountain'],source:'Alchemist / Gem shop',shopAvailable:true,shopChance:0.80},

  {id:'sc-072',name:'Powdered Silver (100 GP)',category:'Spell Components',rarity:'Rare',basePriceCP:10000,
   description:'Salt and powdered silver worth 100 GP. Consumed when inscribing a Magic Circle.',
   uses:['Magic Circle (M, consumed) — 100+ GP'],
   spellUses:[{spell:'Magic Circle',level:3,consumed:true,minGP:100,classes:['Cleric','Paladin','Warlock','Wizard']}],
   tags:['Mountain'],source:'Alchemist / Silversmith',shopAvailable:true,shopChance:0.08},

  {id:'sc-073',name:'Diamond Dust (25 GP)',category:'Spell Components',rarity:'Uncommon',basePriceCP:2500,
   description:'A pinch of powdered diamond worth 25 GP. Consumed when casting Nondetection.',
   uses:['Nondetection (M, consumed) — 25+ GP'],
   spellUses:[{spell:'Nondetection',level:3,consumed:true,minGP:25,classes:['Bard','Ranger','Wizard']}],
   tags:['Mountain'],source:'Gemstone shop / Alchemist',shopAvailable:true,shopChance:0.40},

  {id:'sc-074',name:'Diamond (300 GP)',category:'Spell Components',rarity:'Rare',basePriceCP:30000,
   description:'A diamond worth at least 300 GP. Consumed when casting Revivify to restore life.',
   uses:['Revivify (M, consumed) — 300+ GP'],
   spellUses:[{spell:'Revivify',level:3,consumed:true,minGP:300,classes:['Artificer','Cleric','Druid','Paladin','Ranger']}],
   tags:['Mountain'],source:'Gemstone shop',shopAvailable:true,shopChance:0.08},

  {id:'sc-075',name:'Burning Incense (Speak with Dead)',category:'Spell Components',rarity:'Common',basePriceCP:50,
   description:'Fragrant incense burned during Speak with Dead and Commune. No GP minimum required.',
   uses:['Speak with Dead (M)','Commune (M)','Control Weather (M)'],
   spellUses:[{spell:'Speak with Dead',level:3,consumed:false,minGP:0,classes:['Bard','Cleric','Wizard']},{spell:'Commune',level:5,consumed:false,minGP:0,classes:['Cleric']},{spell:'Control Weather',level:8,consumed:false,minGP:0,classes:['Cleric','Druid','Wizard']}],
   tags:['Plains'],source:'Temple / Incense seller',shopAvailable:true,shopChance:0.80},

  {id:'sc-076',name:'Prayer Scroll',category:'Spell Components',rarity:'Common',basePriceCP:50,
   description:'A scroll inscribed with prayers to the divine. The material anchor for Spirit Guardians.',
   uses:['Spirit Guardians (M)'],
   spellUses:[{spell:'Spirit Guardians',level:3,consumed:false,minGP:0,classes:['Cleric']}],
   tags:['Plains'],source:'Temple / Scriptorium',shopAvailable:true,shopChance:0.80},

  {id:'sc-077',name:'Rotten Egg',category:'Spell Components',rarity:'Common',basePriceCP:1,
   description:'A thoroughly rotten egg. The disgusting component for Stinking Cloud.',
   uses:['Stinking Cloud (M)'],
   spellUses:[{spell:'Stinking Cloud',level:3,consumed:false,minGP:0,classes:['Bard','Sorcerer','Wizard']}],
   tags:['Plains'],source:'Farm / Market',shopAvailable:true,shopChance:0.80},

  {id:'sc-078',name:'Gilded Flower (300 GP)',category:'Spell Components',rarity:'Rare',basePriceCP:30000,
   description:'A flower dipped in gold worth 300 GP. The fey bond for Summon Fey. Not consumed.',
   uses:['Summon Fey (M) — gilded flower 300+ GP'],
   spellUses:[{spell:'Summon Fey',level:3,consumed:false,minGP:300,classes:['Druid','Ranger','Warlock','Wizard']}],
   tags:['Forest','Feywilds'],source:'Fey-touched artisan',shopAvailable:true,shopChance:0.08},

  {id:'sc-079',name:'Gilded Skull (300 GP)',category:'Spell Components',rarity:'Rare',basePriceCP:30000,
   description:'A small skull coated in gold worth 300 GP. The death bond for Summon Undead. Not consumed.',
   uses:['Summon Undead (M) — gilded skull 300+ GP'],
   spellUses:[{spell:'Summon Undead',level:3,consumed:false,minGP:300,classes:['Warlock','Wizard']}],
   tags:['Underground'],source:'Necromantic supplier',shopAvailable:true,shopChance:0.08},

  {id:'sc-080',name:'Drop of Molasses',category:'Spell Components',rarity:'Common',basePriceCP:2,
   description:'A thick drop of molasses in a sealed vial. Symbolizes the magical slowing of the Slow spell.',
   uses:['Slow (M)'],
   spellUses:[{spell:'Slow',level:3,consumed:false,minGP:0,classes:['Bard','Sorcerer','Wizard']}],
   tags:['Plains'],source:'Market / Grocer',shopAvailable:true,shopChance:0.80},

  {id:'sc-081',name:'Miniature Ziggurat',category:'Spell Components',rarity:'Uncommon',basePriceCP:150,
   description:'A small clay or carved stone ziggurat model. Allows the caster to speak any language via Tongues.',
   uses:['Tongues (M)'],
   spellUses:[{spell:'Tongues',level:3,consumed:false,minGP:0,classes:['Bard','Cleric','Sorcerer','Warlock','Wizard']}],
   tags:['Plains','Desert'],source:'Artisan / Exotic merchant',shopAvailable:true,shopChance:0.40},

  {id:'sc-082',name:'Short Reed or Straw',category:'Spell Components',rarity:'Common',basePriceCP:1,
   description:'A hollow reed or straw. The simple breathing component for Water Breathing.',
   uses:['Water Breathing (M)'],
   spellUses:[{spell:'Water Breathing',level:3,consumed:false,minGP:0,classes:['Druid','Ranger','Sorcerer','Wizard']}],
   tags:['Coastal','Swamp'],source:'Riverside / Market',shopAvailable:true,shopChance:0.80},

  {id:'sc-083',name:'Piece of Cork',category:'Spell Components',rarity:'Common',basePriceCP:2,
   description:'A piece of cork — because corks float. Allows creatures to walk on water.',
   uses:['Water Walk (M)'],
   spellUses:[{spell:'Water Walk',level:3,consumed:false,minGP:0,classes:['Cleric','Druid','Ranger','Sorcerer']}],
   tags:['Coastal','Plains'],source:'Tavern / Market',shopAvailable:true,shopChance:0.80},

  {id:'sc-084',name:'Fan & Exotic Feather',category:'Spell Components',rarity:'Uncommon',basePriceCP:200,
   description:'A small fan and a feather from an exotic bird. Used to create a Wall of Wind.',
   uses:['Wind Wall (M)'],
   spellUses:[{spell:'Wind Wall',level:3,consumed:false,minGP:0,classes:['Druid','Ranger']}],
   tags:['Plains','Coastal'],source:'Exotic bird market / Artisan',shopAvailable:true,shopChance:0.40},

  {id:'sc-085',name:'Miniature Umbrella',category:'Spell Components',rarity:'Common',basePriceCP:30,
   description:'A tiny carved or folded umbrella. Used to call down a Sleet Storm from the sky.',
   uses:['Sleet Storm (M)'],
   spellUses:[{spell:'Sleet Storm',level:3,consumed:false,minGP:0,classes:['Druid','Sorcerer','Wizard']}],
   tags:['Plains'],source:'Artisan / Market',shopAvailable:true,shopChance:0.80},

  // ============================================================
  // LEVEL 4
  // ============================================================
  {id:'sc-086',name:'Pentacle Symbol',category:'Spell Components',rarity:'Common',basePriceCP:100,
   description:'A small engraved pentacle used to focus Banishment magic. Not consumed.',
   uses:['Banishment (M)'],
   spellUses:[{spell:'Banishment',level:4,consumed:false,minGP:0,classes:['Cleric','Paladin','Sorcerer','Warlock','Wizard']}],
   tags:['Plains'],source:'Religious supplier / Artisan',shopAvailable:true,shopChance:0.80},

  {id:'sc-087',name:'Three Nut Shells',category:'Spell Components',rarity:'Common',basePriceCP:2,
   description:'Three empty nutshells — the shell game in spell form. Used for the Confusion spell.',
   uses:['Confusion (M)'],
   spellUses:[{spell:'Confusion',level:4,consumed:false,minGP:0,classes:['Bard','Druid','Sorcerer','Wizard']}],
   tags:['Forest','Plains'],source:'Forest / Market',shopAvailable:true,shopChance:0.80},

  {id:'sc-088',name:'Water & Dust Mixture',category:'Spell Components',rarity:'Common',basePriceCP:3,
   description:'A vial mixing water and earth dust. Used to control natural bodies of water with Control Water.',
   uses:['Control Water (M)'],
   spellUses:[{spell:'Control Water',level:4,consumed:false,minGP:0,classes:['Cleric','Druid','Wizard']}],
   tags:['Coastal','Plains'],source:'Anywhere',shopAvailable:true,shopChance:0.80},

  {id:'sc-089',name:'Incense (Divination)',category:'Spell Components',rarity:'Uncommon',basePriceCP:2500,
   description:'Sacred incense worth 25 GP. Consumed when casting Divination to receive divine guidance.',
   uses:['Divination (M, consumed) — 25+ GP'],
   spellUses:[{spell:'Divination',level:4,consumed:true,minGP:25,classes:['Cleric','Druid','Wizard']}],
   tags:['Plains'],source:'Temple / Religious vendor',shopAvailable:true,shopChance:0.40},

  {id:'sc-090',name:'Preserved Tentacle',category:'Spell Components',rarity:'Uncommon',basePriceCP:150,
   description:'A jar-preserved tentacle from an aquatic creature. Summons Evard\'s Black Tentacles.',
   uses:['Evard\'s Black Tentacles (M)'],
   spellUses:[{spell:'Evard\'s Black Tentacles',level:4,consumed:false,minGP:0,classes:['Wizard']}],
   tags:['Ocean','Coastal'],source:'Coastal market / Fishmonger',shopAvailable:true,shopChance:0.40},

  {id:'sc-091',name:'Bit of Phosphorus or Firefly',category:'Spell Components',rarity:'Common',basePriceCP:5,
   description:'A pinch of phosphorescent material or a captured firefly. The glowing component for Fire Shield.',
   uses:['Fire Shield (M)'],
   spellUses:[{spell:'Fire Shield',level:4,consumed:false,minGP:0,classes:['Druid','Sorcerer','Wizard']}],
   tags:['Forest','Plains'],source:'Alchemist / Summer fields',shopAvailable:true,shopChance:0.80},

  {id:'sc-092',name:'Leather Strap',category:'Spell Components',rarity:'Common',basePriceCP:5,
   description:'A short leather strap. Bound around a limb to channel the Freedom of Movement spell.',
   uses:['Freedom of Movement (M)'],
   spellUses:[{spell:'Freedom of Movement',level:4,consumed:false,minGP:0,classes:['Bard','Cleric','Druid','Ranger']}],
   tags:['Plains'],source:'Leatherworker',shopAvailable:true,shopChance:0.80},

  {id:'sc-093',name:'Mushroom (Hallucinatory Terrain)',category:'Spell Components',rarity:'Common',basePriceCP:5,
   description:'A fresh or dried mushroom, particularly one with mind-altering properties. Used for Hallucinatory Terrain.',
   uses:['Hallucinatory Terrain (M)'],
   spellUses:[{spell:'Hallucinatory Terrain',level:4,consumed:false,minGP:0,classes:['Bard','Druid','Warlock','Wizard']}],
   tags:['Forest','Underground'],source:'Herbalist / Forest',shopAvailable:true,shopChance:0.80},

  {id:'sc-094',name:'Leomund\'s Secret Chest (5,000 GP)',category:'Spell Components',rarity:'Very Rare',basePriceCP:500000,
   description:'A masterwork chest of rare materials worth 5,000 GP, matched to a Tiny replica worth 50 GP.',
   uses:['Leomund\'s Secret Chest (M) — chest 5,000+ GP & replica 50+ GP'],
   spellUses:[{spell:'Leomund\'s Secret Chest',level:4,consumed:false,minGP:5000,classes:['Wizard']}],
   tags:['Plains'],source:'Master artisan',shopAvailable:false,shopChance:0},

  {id:'sc-095',name:'Leomund\'s Chest Replica (50 GP)',category:'Spell Components',rarity:'Uncommon',basePriceCP:5000,
   description:'A Tiny replica chest of the same rare materials as the full-sized version, worth 50 GP.',
   uses:['Leomund\'s Secret Chest (M — Tiny replica component)'],
   spellUses:[{spell:'Leomund\'s Secret Chest',level:4,consumed:false,minGP:50,classes:['Wizard']}],
   tags:['Plains'],source:'Artisan / Jeweler',shopAvailable:true,shopChance:0.40},

  {id:'sc-096',name:'Silver Whistle',category:'Spell Components',rarity:'Uncommon',basePriceCP:300,
   description:'A small silver whistle. Calls the invisible Faithful Hound of Mordenkainen\'s spell.',
   uses:['Mordenkainen\'s Faithful Hound (M)'],
   spellUses:[{spell:'Mordenkainen\'s Faithful Hound',level:4,consumed:false,minGP:0,classes:['Wizard']}],
   tags:['Plains'],source:'Silversmith',shopAvailable:true,shopChance:0.40},

  {id:'sc-097',name:'Thin Sheet of Lead',category:'Spell Components',rarity:'Common',basePriceCP:20,
   description:'A thin sheet of hammered lead. Blocks magical detection in Mordenkainen\'s Private Sanctum.',
   uses:['Mordenkainen\'s Private Sanctum (M)'],
   spellUses:[{spell:'Mordenkainen\'s Private Sanctum',level:4,consumed:false,minGP:0,classes:['Wizard']}],
   tags:['Mountain'],source:'Metal shop',shopAvailable:true,shopChance:0.80},

  {id:'sc-098',name:'Caterpillar Cocoon',category:'Spell Components',rarity:'Common',basePriceCP:10,
   description:'A silk cocoon — the symbol of transformation. Required for both Polymorph and True Polymorph.',
   uses:['Polymorph (M)','True Polymorph (M)'],
   spellUses:[{spell:'Polymorph',level:4,consumed:false,minGP:0,classes:['Bard','Druid','Sorcerer','Wizard']},{spell:'True Polymorph',level:9,consumed:false,minGP:0,classes:['Bard','Warlock','Wizard']}],
   tags:['Forest','Plains'],source:'Herbalist / Forest',shopAvailable:true,shopChance:0.80},

  {id:'sc-099',name:'Soft Clay',category:'Spell Components',rarity:'Common',basePriceCP:5,
   description:'A handful of soft workable clay. Used to shape and reshape stone in Stone Shape.',
   uses:['Stone Shape (M)'],
   spellUses:[{spell:'Stone Shape',level:4,consumed:false,minGP:0,classes:['Cleric','Druid','Wizard']}],
   tags:['Plains','Mountain'],source:'Potter / Riverbank',shopAvailable:true,shopChance:0.80},

  {id:'sc-100',name:'Diamond Dust (100 GP)',category:'Spell Components',rarity:'Rare',basePriceCP:10000,
   description:'Powdered diamond worth 100 GP. Consumed in Stoneskin and Greater Restoration.',
   uses:['Stoneskin (M, consumed)','Greater Restoration (M, consumed)'],
   spellUses:[{spell:'Stoneskin',level:4,consumed:true,minGP:100,classes:['Druid','Ranger','Sorcerer','Wizard']},{spell:'Greater Restoration',level:5,consumed:true,minGP:100,classes:['Bard','Cleric','Druid','Paladin','Ranger']}],
   tags:['Mountain'],source:'Gemstone shop / Alchemist',shopAvailable:true,shopChance:0.08},

  {id:'sc-101',name:'Gold-Inlaid Elemental Vial (400 GP)',category:'Spell Components',rarity:'Rare',basePriceCP:40000,
   description:'A gold-inlaid vial containing air, a pebble, ash, and water — the elemental bond for Summon Elemental. Not consumed.',
   uses:['Summon Elemental (M) — 400+ GP'],
   spellUses:[{spell:'Summon Elemental',level:4,consumed:false,minGP:400,classes:['Druid','Ranger','Wizard']}],
   tags:['Plains'],source:'Elemental specialist / Alchemist',shopAvailable:true,shopChance:0.08},

  {id:'sc-102',name:'Platinum-Inlaid Aberration Vial (400 GP)',category:'Spell Components',rarity:'Rare',basePriceCP:40000,
   description:'A platinum-inlaid vial with a pickled tentacle and eyeball. The aberrant bond for Summon Aberration. Not consumed.',
   uses:['Summon Aberration (M) — 400+ GP'],
   spellUses:[{spell:'Summon Aberration',level:4,consumed:false,minGP:400,classes:['Warlock','Wizard']}],
   tags:['Underdark'],source:'Aberrant scholar / Dark market',shopAvailable:true,shopChance:0.08},

  {id:'sc-103',name:'Lockbox (400 GP)',category:'Spell Components',rarity:'Rare',basePriceCP:40000,
   description:'A sturdy lockbox worth 400 GP. The construct bond for Summon Construct. Not consumed.',
   uses:['Summon Construct (M) — 400+ GP'],
   spellUses:[{spell:'Summon Construct',level:4,consumed:false,minGP:400,classes:['Wizard']}],
   tags:['Plains'],source:'Artisan / Locksmith',shopAvailable:true,shopChance:0.08},

  {id:'sc-104',name:'Drop of Bile',category:'Spell Components',rarity:'Common',basePriceCP:15,
   description:'A sealed vial with a small amount of bile. Used to create the burning Vitriolic Sphere.',
   uses:['Vitriolic Sphere (M)'],
   spellUses:[{spell:'Vitriolic Sphere',level:4,consumed:false,minGP:0,classes:['Sorcerer','Wizard']}],
   tags:['Plains'],source:'Alchemist / Butcher',shopAvailable:true,shopChance:0.80},

  {id:'sc-105',name:'Piece of Charcoal',category:'Spell Components',rarity:'Common',basePriceCP:3,
   description:'A piece of wood charcoal. The burning heart of the Wall of Fire spell.',
   uses:['Wall of Fire (M)'],
   spellUses:[{spell:'Wall of Fire',level:4,consumed:false,minGP:0,classes:['Druid','Sorcerer','Wizard']}],
   tags:['Plains','Forest'],source:'Coal seller / Smithy',shopAvailable:true,shopChance:0.80},

  // ============================================================
  // LEVEL 5
  // ============================================================
  {id:'sc-106',name:'Agate (1,000 GP)',category:'Spell Components',rarity:'Very Rare',basePriceCP:100000,
   description:'An agate gemstone worth 1,000 GP. Consumed when granting sentience to a beast or plant with Awaken.',
   uses:['Awaken (M, consumed) — agate 1,000+ GP'],
   spellUses:[{spell:'Awaken',level:5,consumed:true,minGP:1000,classes:['Bard','Druid']}],
   tags:['Mountain'],source:'Gemstone merchant',shopAvailable:true,shopChance:0.0001},

  {id:'sc-107',name:'Eggshell & Glove',category:'Spell Components',rarity:'Common',basePriceCP:5,
   description:'An empty eggshell and a small glove — the open hand of Bigby\'s Hand.',
   uses:['Bigby\'s Hand (M)'],
   spellUses:[{spell:'Bigby\'s Hand',level:5,consumed:false,minGP:0,classes:['Sorcerer','Wizard']}],
   tags:['Plains'],source:'Market / Farm',shopAvailable:true,shopChance:0.80},

  {id:'sc-108',name:'Small Glass or Crystal Cone',category:'Spell Components',rarity:'Common',basePriceCP:25,
   description:'A small cone of glass or crystal that focuses magical cold into a Cone of Cold.',
   uses:['Cone of Cold (M)'],
   spellUses:[{spell:'Cone of Cold',level:5,consumed:false,minGP:0,classes:['Druid','Sorcerer','Wizard']}],
   tags:['Mountain','Plains'],source:'Glassblower / Gem shop',shopAvailable:true,shopChance:0.80},

  {id:'sc-109',name:'Powdered Silver & Iron (Dispel Evil)',category:'Spell Components',rarity:'Uncommon',basePriceCP:300,
   description:'A mixture of powdered silver and iron. Used in Dispel Evil and Good to reinforce wards against fiends.',
   uses:['Dispel Evil and Good (M)'],
   spellUses:[{spell:'Dispel Evil and Good',level:5,consumed:false,minGP:0,classes:['Cleric','Paladin']}],
   tags:['Mountain'],source:'Alchemist / Silversmith',shopAvailable:true,shopChance:0.40},

  {id:'sc-110',name:'Handful of Sand (Dream)',category:'Spell Components',rarity:'Common',basePriceCP:2,
   description:'A handful of fine sand like that sprinkled by the sandman. Used for the Dream spell.',
   uses:['Dream (M)'],
   spellUses:[{spell:'Dream',level:5,consumed:false,minGP:0,classes:['Bard','Warlock','Wizard']}],
   tags:['Desert','Plains'],source:'Desert / Beach',shopAvailable:true,shopChance:0.80},

  {id:'sc-111',name:'Pinch of Sulfur',category:'Spell Components',rarity:'Common',basePriceCP:8,
   description:'A pinch of yellow sulfur. Channels the divine fire of the Flame Strike spell.',
   uses:['Flame Strike (M)'],
   spellUses:[{spell:'Flame Strike',level:5,consumed:false,minGP:0,classes:['Cleric']}],
   tags:['Volcanic','Underground'],source:'Alchemist',shopAvailable:true,shopChance:0.80},

  {id:'sc-112',name:'Hallow Incense & Herbs (1,000 GP)',category:'Spell Components',rarity:'Very Rare',basePriceCP:100000,
   description:'A large quantity of sacred incense and herbs worth 1,000 GP. Burned during the Hallow ritual. Consumed.',
   uses:['Hallow (M, consumed) — 1,000+ GP'],
   spellUses:[{spell:'Hallow',level:5,consumed:true,minGP:1000,classes:['Cleric']}],
   tags:['Plains'],source:'Temple / Sacred supplier',shopAvailable:false,shopChance:0},

  {id:'sc-113',name:'A Locust',category:'Spell Components',rarity:'Common',basePriceCP:2,
   description:'A single live locust. The swarming herald of the Insect Plague.',
   uses:['Insect Plague (M)'],
   spellUses:[{spell:'Insect Plague',level:5,consumed:false,minGP:0,classes:['Cleric','Druid','Sorcerer']}],
   tags:['Plains','Desert'],source:'Fields',shopAvailable:true,shopChance:0.80},

  {id:'sc-114',name:'Legend Lore Incense (250 GP)',category:'Spell Components',rarity:'Rare',basePriceCP:25000,
   description:'Rare sacred incense worth 250 GP burned during Legend Lore, alongside four ivory strips. Consumed.',
   uses:['Legend Lore (M, consumed — incense 250 GP)'],
   spellUses:[{spell:'Legend Lore',level:5,consumed:true,minGP:250,classes:['Bard','Cleric','Wizard']}],
   tags:['Plains'],source:'Temple / Rare incense dealer',shopAvailable:true,shopChance:0.08},

  {id:'sc-115',name:'Ivory Strips x4 (50 GP each)',category:'Spell Components',rarity:'Uncommon',basePriceCP:5000,
   description:'Four strips of carved ivory, each worth 50 GP. Consumed during the Legend Lore ritual.',
   uses:['Legend Lore (M, consumed — 4 ivory strips at 50 GP each)'],
   spellUses:[{spell:'Legend Lore',level:5,consumed:true,minGP:50,classes:['Bard','Cleric','Wizard']}],
   tags:['Plains','Arctic'],source:'Ivory carver / Exotic merchant',shopAvailable:true,shopChance:0.40},

  {id:'sc-116',name:'Pinch of Sesame Seeds',category:'Spell Components',rarity:'Common',basePriceCP:2,
   description:'"Open sesame" incarnate. Used to open passages through solid stone with Passwall.',
   uses:['Passwall (M)'],
   spellUses:[{spell:'Passwall',level:5,consumed:false,minGP:0,classes:['Wizard']}],
   tags:['Plains'],source:'Spice market',shopAvailable:true,shopChance:0.80},

  {id:'sc-117',name:'Jewel (1,000 GP)',category:'Spell Components',rarity:'Very Rare',basePriceCP:100000,
   description:'A jewel worth at least 1,000 GP. Consumed when binding a celestial, elemental, fey, or fiend with Planar Binding.',
   uses:['Planar Binding (M, consumed) — 1,000+ GP'],
   spellUses:[{spell:'Planar Binding',level:5,consumed:true,minGP:1000,classes:['Bard','Cleric','Druid','Warlock','Wizard']}],
   tags:['Mountain'],source:'Gemstone merchant',shopAvailable:true,shopChance:0.0001},

  {id:'sc-118',name:'Diamond (500 GP)',category:'Spell Components',rarity:'Rare',basePriceCP:50000,
   description:'A diamond worth at least 500 GP. Consumed when casting Raise Dead.',
   uses:['Raise Dead (M, consumed) — 500+ GP'],
   spellUses:[{spell:'Raise Dead',level:5,consumed:true,minGP:500,classes:['Bard','Cleric','Paladin']}],
   tags:['Mountain'],source:'Gemstone shop',shopAvailable:true,shopChance:0.08},

  {id:'sc-119',name:'Two Eggs (Telepathic Bond)',category:'Spell Components',rarity:'Common',basePriceCP:3,
   description:'Two whole eggs — the twin-minded component for Rary\'s Telepathic Bond.',
   uses:['Rary\'s Telepathic Bond (M)'],
   spellUses:[{spell:'Rary\'s Telepathic Bond',level:5,consumed:false,minGP:0,classes:['Bard','Wizard']}],
   tags:['Plains'],source:'Farm / Market',shopAvailable:true,shopChance:0.80},

  {id:'sc-120',name:'Scrying Focus (1,000 GP)',category:'Spell Components',rarity:'Very Rare',basePriceCP:100000,
   description:'A masterwork crystal ball, silver mirror, or water-filled font worth 1,000 GP. Not consumed.',
   uses:['Scrying (M) — 1,000+ GP focus'],
   spellUses:[{spell:'Scrying',level:5,consumed:false,minGP:1000,classes:['Bard','Cleric','Druid','Warlock','Wizard']}],
   tags:['Plains'],source:'Arcane specialty shop',shopAvailable:true,shopChance:0.0001},

  {id:'sc-121',name:'Reliquary (500 GP)',category:'Spell Components',rarity:'Rare',basePriceCP:50000,
   description:'A holy reliquary worth 500 GP. Used for Summon Celestial and Magic Jar. Not consumed.',
   uses:['Summon Celestial (M) — 500+ GP','Magic Jar (M) — 500+ GP'],
   spellUses:[{spell:'Summon Celestial',level:5,consumed:false,minGP:500,classes:['Cleric','Paladin']},{spell:'Magic Jar',level:6,consumed:false,minGP:500,classes:['Wizard']}],
   tags:['Plains'],source:'Temple / Religious artisan',shopAvailable:true,shopChance:0.08},

  {id:'sc-122',name:'Dragon-Engraved Object (500 GP)',category:'Spell Components',rarity:'Rare',basePriceCP:50000,
   description:'An object featuring a dragon engraving worth 500 GP. The dragon bond for Summon Dragon. Not consumed.',
   uses:['Summon Dragon (M) — 500+ GP'],
   spellUses:[{spell:'Summon Dragon',level:5,consumed:false,minGP:500,classes:['Wizard']}],
   tags:['Mountain'],source:'Dragon-cult artisan / Exotic merchant',shopAvailable:true,shopChance:0.08},

  {id:'sc-123',name:'Quality Quiver (1 GP)',category:'Spell Components',rarity:'Uncommon',basePriceCP:100,
   description:'A well-crafted quiver worth at least 1 GP. Used as the material component for Swift Quiver.',
   uses:['Swift Quiver (M) — quiver 1+ GP'],
   spellUses:[{spell:'Swift Quiver',level:5,consumed:false,minGP:1,classes:['Ranger']}],
   tags:['Plains'],source:'Fletcher / Armorer',shopAvailable:true,shopChance:0.40},

  {id:'sc-124',name:'Rare Inks (50 GP)',category:'Spell Components',rarity:'Uncommon',basePriceCP:5000,
   description:'A vial of rare inks worth 50 GP. Consumed when drawing a Teleportation Circle.',
   uses:['Teleportation Circle (M, consumed) — 50+ GP'],
   spellUses:[{spell:'Teleportation Circle',level:5,consumed:true,minGP:50,classes:['Bard','Sorcerer','Warlock','Wizard']}],
   tags:['Plains'],source:'Arcane supplier',shopAvailable:true,shopChance:0.40},

  {id:'sc-125',name:'Shard of Clear Glass',category:'Spell Components',rarity:'Common',basePriceCP:3,
   description:'A small shard of perfectly clear glass — visible-yet-impenetrable like Wall of Force. Also used for Wall of Ice.',
   uses:['Wall of Force (M)','Wall of Ice (M — piece of quartz)'],
   spellUses:[{spell:'Wall of Force',level:5,consumed:false,minGP:0,classes:['Wizard']},{spell:'Wall of Ice',level:6,consumed:false,minGP:0,classes:['Wizard']}],
   tags:['Plains'],source:'Glassblower',shopAvailable:true,shopChance:0.80},

  {id:'sc-126',name:'Cube of Granite',category:'Spell Components',rarity:'Common',basePriceCP:5,
   description:'A small cube of granite. Used to raise a Wall of Stone from the earth.',
   uses:['Wall of Stone (M)'],
   spellUses:[{spell:'Wall of Stone',level:5,consumed:false,minGP:0,classes:['Druid','Sorcerer','Wizard']}],
   tags:['Mountain'],source:'Quarry / Stone mason',shopAvailable:true,shopChance:0.80},

  {id:'sc-127',name:'Miniature Tiara',category:'Spell Components',rarity:'Uncommon',basePriceCP:500,
   description:'A tiny ornamental tiara. Used in Yolande\'s Regal Presence to project royal authority.',
   uses:['Yolande\'s Regal Presence (M)'],
   spellUses:[{spell:'Yolande\'s Regal Presence',level:5,consumed:false,minGP:0,classes:['Bard','Wizard']}],
   tags:['Plains'],source:'Jeweler / Artisan',shopAvailable:true,shopChance:0.40},

  // ============================================================
  // LEVEL 6
  // ============================================================
  {id:'sc-128',name:'Three Silver Pins',category:'Spell Components',rarity:'Uncommon',basePriceCP:100,
   description:'Three silver-tipped pins. The forking conduits for Chain Lightning.',
   uses:['Chain Lightning (M)'],
   spellUses:[{spell:'Chain Lightning',level:6,consumed:false,minGP:0,classes:['Sorcerer','Wizard']}],
   tags:['Mountain'],source:'Silversmith',shopAvailable:true,shopChance:0.40},

  {id:'sc-129',name:'Black Pearl (500 GP)',category:'Spell Components',rarity:'Rare',basePriceCP:50000,
   description:'A black pearl worth 500 GP, crushed to powder when casting Circle of Death.',
   uses:['Circle of Death (M, consumed) — black pearl 500+ GP'],
   spellUses:[{spell:'Circle of Death',level:6,consumed:true,minGP:500,classes:['Sorcerer','Warlock','Wizard']}],
   tags:['Ocean','Coastal'],source:'Rare gem merchant',shopAvailable:true,shopChance:0.08},

  {id:'sc-130',name:'Gem-Encrusted Statuette of Self (1,500 GP)',category:'Spell Components',rarity:'Very Rare',basePriceCP:150000,
   description:'A gem-encrusted ivory statuette of the caster worth 1,500 GP. Destroyed when the Contingency triggers.',
   uses:['Contingency (M) — 1,500+ GP'],
   spellUses:[{spell:'Contingency',level:6,consumed:true,minGP:1500,classes:['Wizard']}],
   tags:['Plains'],source:'Master artisan / Jeweler',shopAvailable:false,shopChance:0},

  {id:'sc-131',name:'Black Onyx per Corpse (150 GP)',category:'Spell Components',rarity:'Rare',basePriceCP:15000,
   description:'A black onyx stone worth 150 GP per corpse to be raised. Consumed in Create Undead.',
   uses:['Create Undead (M, consumed) — 150+ GP per corpse'],
   spellUses:[{spell:'Create Undead',level:6,consumed:true,minGP:150,classes:['Cleric','Warlock','Wizard']}],
   tags:['Underground'],source:'Gem merchant',shopAvailable:true,shopChance:0.08},

  {id:'sc-132',name:'Lodestone & Dust',category:'Spell Components',rarity:'Uncommon',basePriceCP:200,
   description:'A lodestone and a pinch of fine dust. The entropic components for Disintegrate.',
   uses:['Disintegrate (M)','Reverse Gravity (M — lodestone & iron filings)'],
   spellUses:[{spell:'Disintegrate',level:6,consumed:false,minGP:0,classes:['Sorcerer','Wizard']},{spell:'Reverse Gravity',level:7,consumed:false,minGP:0,classes:['Druid','Sorcerer','Wizard']}],
   tags:['Mountain','Underground'],source:'Alchemist / Mining',shopAvailable:true,shopChance:0.40},

  {id:'sc-133',name:'Sapphire (1,000 GP)',category:'Spell Components',rarity:'Very Rare',basePriceCP:100000,
   description:'A sapphire worth 1,000 GP. Crushed and consumed each time Drawmij\'s Instant Summons is used.',
   uses:['Drawmij\'s Instant Summons (M, consumed) — 1,000+ GP'],
   spellUses:[{spell:'Drawmij\'s Instant Summons',level:6,consumed:true,minGP:1000,classes:['Wizard']}],
   tags:['Mountain'],source:'Gemstone merchant',shopAvailable:true,shopChance:0.0001},

  {id:'sc-134',name:'Divination Tools Set (100 GP)',category:'Spell Components',rarity:'Rare',basePriceCP:10000,
   description:'A complete set of divination tools worth 100 GP — runestones, illustrated cards, or carved bones.',
   uses:['Find the Path (M) — 100+ GP'],
   spellUses:[{spell:'Find the Path',level:6,consumed:false,minGP:100,classes:['Bard','Cleric','Druid']}],
   tags:['Plains'],source:'Divination shop',shopAvailable:true,shopChance:0.08},

  {id:'sc-135',name:'Cockatrice Feather',category:'Spell Components',rarity:'Rare',basePriceCP:2000,
   description:'A feather from a cockatrice — itself a petrifying creature. Used for the Flesh to Stone spell.',
   uses:['Flesh to Stone (M)'],
   spellUses:[{spell:'Flesh to Stone',level:6,consumed:false,minGP:0,classes:['Druid','Sorcerer','Wizard']}],
   tags:['Plains','Forest'],source:'Monster parts vendor',shopAvailable:true,shopChance:0.08},

  {id:'sc-136',name:'Forbiddance Ruby Dust (1,000 GP)',category:'Spell Components',rarity:'Very Rare',basePriceCP:100000,
   description:'Powdered ruby worth 1,000 GP. Consumed only when Forbiddance is made permanent after 30 days.',
   uses:['Forbiddance (M, consumed on permanence) — ruby dust 1,000+ GP'],
   spellUses:[{spell:'Forbiddance',level:6,consumed:true,minGP:1000,classes:['Cleric']}],
   tags:['Mountain','Volcanic'],source:'Gemstone shop / Alchemist',shopAvailable:false,shopChance:0},

  {id:'sc-137',name:'Glass Bead',category:'Spell Components',rarity:'Common',basePriceCP:5,
   description:'A glass bead. Expands into the Globe of Invulnerability when cast.',
   uses:['Globe of Invulnerability (M)'],
   spellUses:[{spell:'Globe of Invulnerability',level:6,consumed:false,minGP:0,classes:['Sorcerer','Wizard']}],
   tags:['Plains'],source:'Glassblower / Market',shopAvailable:true,shopChance:0.80},

  {id:'sc-138',name:'Silver Rod (10 GP)',category:'Spell Components',rarity:'Uncommon',basePriceCP:1000,
   description:'A silver rod worth 10 GP. The anchoring component for Guards and Wards.',
   uses:['Guards and Wards (M) — 10+ GP'],
   spellUses:[{spell:'Guards and Wards',level:6,consumed:false,minGP:10,classes:['Bard','Wizard']}],
   tags:['Mountain'],source:'Silversmith',shopAvailable:true,shopChance:0.40},

  {id:'sc-139',name:'Heroes\' Feast Bowl (1,000 GP)',category:'Spell Components',rarity:'Very Rare',basePriceCP:100000,
   description:'A gem-encrusted bowl worth 1,000 GP. Consumed as the vessel for Heroes\' Feast.',
   uses:['Heroes\' Feast (M, consumed) — 1,000+ GP'],
   spellUses:[{spell:'Heroes\' Feast',level:6,consumed:true,minGP:1000,classes:['Bard','Cleric','Druid']}],
   tags:['Plains'],source:'Master jeweler',shopAvailable:false,shopChance:0},

  {id:'sc-140',name:'Snake\'s Tongue',category:'Spell Components',rarity:'Common',basePriceCP:20,
   description:'A preserved serpent\'s tongue, forked and dried. The dual-mind component for Mass Suggestion.',
   uses:['Mass Suggestion (M)'],
   spellUses:[{spell:'Mass Suggestion',level:6,consumed:false,minGP:0,classes:['Bard','Sorcerer','Wizard']}],
   tags:['Desert','Jungle','Swamp'],source:'Apothecary',shopAvailable:true,shopChance:0.80},

  {id:'sc-141',name:'Miniature Shovel',category:'Spell Components',rarity:'Common',basePriceCP:30,
   description:'A tiny carved shovel used to channel the earth-moving power of Move Earth.',
   uses:['Move Earth (M)'],
   spellUses:[{spell:'Move Earth',level:6,consumed:false,minGP:0,classes:['Druid','Sorcerer','Wizard']}],
   tags:['Plains','Mountain'],source:'Artisan / Market',shopAvailable:true,shopChance:0.80},

  {id:'sc-142',name:'Small Crystal Sphere',category:'Spell Components',rarity:'Common',basePriceCP:50,
   description:'A small sphere of polished crystal or glass. Forms the frozen ball of Otiluke\'s Freezing Sphere.',
   uses:['Otiluke\'s Freezing Sphere (M)'],
   spellUses:[{spell:'Otiluke\'s Freezing Sphere',level:6,consumed:false,minGP:0,classes:['Sorcerer','Wizard']}],
   tags:['Mountain'],source:'Gem shop / Glassblower',shopAvailable:true,shopChance:0.80},

  {id:'sc-143',name:'Jade Dust (25 GP)',category:'Spell Components',rarity:'Uncommon',basePriceCP:2500,
   description:'25 GP of powdered jade used as a non-consumed component for Programmed Illusion.',
   uses:['Programmed Illusion (M) — 25+ GP'],
   spellUses:[{spell:'Programmed Illusion',level:6,consumed:false,minGP:25,classes:['Bard','Wizard']}],
   tags:['Mountain'],source:'Gemstone shop / Alchemist',shopAvailable:true,shopChance:0.40},

  {id:'sc-144',name:'Magnifying Glass',category:'Spell Components',rarity:'Common',basePriceCP:100,
   description:'A quality magnifying glass. Focuses and amplifies light into the devastating Sunbeam.',
   uses:['Sunbeam (M)'],
   spellUses:[{spell:'Sunbeam',level:6,consumed:false,minGP:0,classes:['Cleric','Druid','Sorcerer','Wizard']}],
   tags:['Plains'],source:'Optician / Scholar\'s supply',shopAvailable:true,shopChance:0.80},

  {id:'sc-145',name:'Gilded Ladle (500 GP)',category:'Spell Components',rarity:'Rare',basePriceCP:50000,
   description:'A golden ladle worth 500 GP used for Tasha\'s Bubbling Cauldron. Not consumed.',
   uses:['Tasha\'s Bubbling Cauldron (M) — 500+ GP'],
   spellUses:[{spell:'Tasha\'s Bubbling Cauldron',level:6,consumed:false,minGP:500,classes:['Warlock','Wizard']}],
   tags:['Plains'],source:'Goldsmith',shopAvailable:true,shopChance:0.08},

  {id:'sc-146',name:'Mushroom Powder (25 GP)',category:'Spell Components',rarity:'Uncommon',basePriceCP:2500,
   description:'Precisely prepared mushroom powder worth 25 GP. Consumed when creating the True Seeing ointment.',
   uses:['True Seeing (M, consumed) — 25+ GP'],
   spellUses:[{spell:'True Seeing',level:6,consumed:true,minGP:25,classes:['Bard','Cleric','Sorcerer','Warlock','Wizard']}],
   tags:['Forest','Underground'],source:'Herbalist / Alchemist',shopAvailable:true,shopChance:0.40},

  {id:'sc-147',name:'Handful of Thorns',category:'Spell Components',rarity:'Common',basePriceCP:3,
   description:'A handful of thorns from wild rose or blackthorn. The seed of the Wall of Thorns.',
   uses:['Wall of Thorns (M)'],
   spellUses:[{spell:'Wall of Thorns',level:6,consumed:false,minGP:0,classes:['Druid']}],
   tags:['Forest','Plains'],source:'Hedgerow / Forest',shopAvailable:true,shopChance:0.80},

  {id:'sc-148',name:'Bloody Vial (600 GP)',category:'Spell Components',rarity:'Rare',basePriceCP:60000,
   description:'A sealed vial of blood worth 600 GP used to bind a fiend with Summon Fiend. Not consumed.',
   uses:['Summon Fiend (M) — bloody vial 600+ GP'],
   spellUses:[{spell:'Summon Fiend',level:6,consumed:false,minGP:600,classes:['Warlock','Wizard']}],
   tags:['Hellscape'],source:'Dark market / Infernal trader',shopAvailable:true,shopChance:0.08},

  {id:'sc-149',name:'Candle (Wind Walk)',category:'Spell Components',rarity:'Common',basePriceCP:2,
   description:'A plain candle. Its flickering flame transforms creatures into gaseous forms for Wind Walk.',
   uses:['Wind Walk (M)'],
   spellUses:[{spell:'Wind Walk',level:6,consumed:false,minGP:0,classes:['Druid']}],
   tags:['Plains'],source:'Chandler / Market',shopAvailable:true,shopChance:0.80},

  // ============================================================
  // LEVEL 7
  // ============================================================
  {id:'sc-150',name:'Forcecage Ruby Dust (1,500 GP)',category:'Spell Components',rarity:'Very Rare',basePriceCP:150000,
   description:'Ruby dust worth 1,500 GP. Consumed when casting Forcecage to imprison creatures in magical force.',
   uses:['Forcecage (M, consumed) — ruby dust 1,500+ GP'],
   spellUses:[{spell:'Forcecage',level:7,consumed:true,minGP:1500,classes:['Bard','Warlock','Wizard']}],
   tags:['Mountain','Volcanic'],source:'Gemstone shop / Alchemist',shopAvailable:false,shopChance:0},

  {id:'sc-151',name:'Miniature Door (15 GP)',category:'Spell Components',rarity:'Uncommon',basePriceCP:1500,
   description:'A precisely carved miniature door worth 15 GP. Opens the extradimensional Magnificent Mansion.',
   uses:['Mordenkainen\'s Magnificent Mansion (M) — 15+ GP'],
   spellUses:[{spell:'Mordenkainen\'s Magnificent Mansion',level:7,consumed:false,minGP:15,classes:['Bard','Wizard']}],
   tags:['Plains'],source:'Carpenter / Artisan',shopAvailable:true,shopChance:0.40},

  {id:'sc-152',name:'Miniature Sword (250 GP)',category:'Spell Components',rarity:'Rare',basePriceCP:25000,
   description:'A finely crafted miniature sword worth 250 GP that becomes Mordenkainen\'s Sword when animated.',
   uses:['Mordenkainen\'s Sword (M) — 250+ GP'],
   spellUses:[{spell:'Mordenkainen\'s Sword',level:7,consumed:false,minGP:250,classes:['Bard','Wizard']}],
   tags:['Plains'],source:'Artisan weaponsmith',shopAvailable:true,shopChance:0.08},

  {id:'sc-153',name:'Plane Shift Rod (250 GP)',category:'Spell Components',rarity:'Rare',basePriceCP:25000,
   description:'A forked metal rod worth 250 GP, precisely tuned to a specific plane. Each plane needs a different rod.',
   uses:['Plane Shift (M) — tuned rod per plane, 250+ GP'],
   spellUses:[{spell:'Plane Shift',level:7,consumed:false,minGP:250,classes:['Cleric','Druid','Sorcerer','Warlock','Wizard']}],
   tags:['Plains','Astral'],source:'Planar specialist / Artificer',shopAvailable:true,shopChance:0.08},

  {id:'sc-154',name:'Self Statuette (5 GP)',category:'Spell Components',rarity:'Uncommon',basePriceCP:500,
   description:'A small crafted figurine of the caster worth 5 GP. Used for Project Image.',
   uses:['Project Image (M) — 5+ GP'],
   spellUses:[{spell:'Project Image',level:7,consumed:false,minGP:5,classes:['Bard','Wizard']}],
   tags:['Plains'],source:'Sculptor / Artisan',shopAvailable:true,shopChance:0.40},

  {id:'sc-155',name:'Prayer Wheel',category:'Spell Components',rarity:'Uncommon',basePriceCP:500,
   description:'A spinning prayer wheel inscribed with sacred text. Channels divine healing in Regenerate.',
   uses:['Regenerate (M)'],
   spellUses:[{spell:'Regenerate',level:7,consumed:false,minGP:0,classes:['Bard','Cleric','Druid']}],
   tags:['Plains'],source:'Temple / Religious goods',shopAvailable:true,shopChance:0.40},

  {id:'sc-156',name:'Diamond (1,000 GP)',category:'Spell Components',rarity:'Very Rare',basePriceCP:100000,
   description:'A diamond worth at least 1,000 GP. Consumed in Resurrection, Clone, and Symbol.',
   uses:['Resurrection (M, consumed)','Clone (M, consumed — plus 2,000 GP vessel)','Symbol (M, consumed — powdered)'],
   spellUses:[{spell:'Resurrection',level:7,consumed:true,minGP:1000,classes:['Bard','Cleric']},{spell:'Clone',level:8,consumed:true,minGP:1000,classes:['Wizard']},{spell:'Symbol',level:7,consumed:true,minGP:1000,classes:['Bard','Cleric','Druid','Wizard']}],
   tags:['Mountain'],source:'High-end gemstone merchant',shopAvailable:true,shopChance:0.0001},

  {id:'sc-157',name:'Lodestone & Iron Filings',category:'Spell Components',rarity:'Common',basePriceCP:30,
   description:'A lodestone and iron filings. The magnetic inversion at the heart of Reverse Gravity.',
   uses:['Reverse Gravity (M)','Antimagic Field (M — iron filings only)'],
   spellUses:[{spell:'Reverse Gravity',level:7,consumed:false,minGP:0,classes:['Druid','Sorcerer','Wizard']},{spell:'Antimagic Field',level:8,consumed:false,minGP:0,classes:['Cleric','Wizard']}],
   tags:['Mountain','Underground'],source:'Alchemist / Mining',shopAvailable:true,shopChance:0.80},

  {id:'sc-158',name:'Sequester Gem Dust (5,000 GP)',category:'Spell Components',rarity:'Very Rare',basePriceCP:500000,
   description:'Mixed gem dusts worth 5,000 GP total. Consumed when placing a creature or object in Sequester stasis.',
   uses:['Sequester (M, consumed) — gem dust 5,000+ GP'],
   spellUses:[{spell:'Sequester',level:7,consumed:true,minGP:5000,classes:['Wizard']}],
   tags:['Mountain'],source:'High-end gem merchant / Alchemist',shopAvailable:false,shopChance:0},

  {id:'sc-159',name:'Simulacrum Ruby Dust (1,500 GP)',category:'Spell Components',rarity:'Very Rare',basePriceCP:150000,
   description:'Powdered ruby worth 1,500 GP mixed into the simulacrum during construction. Consumed.',
   uses:['Simulacrum (M, consumed) — ruby dust 1,500+ GP'],
   spellUses:[{spell:'Simulacrum',level:7,consumed:true,minGP:1500,classes:['Wizard']}],
   tags:['Mountain','Volcanic'],source:'Gemstone shop / Alchemist',shopAvailable:false,shopChance:0},

  {id:'sc-160',name:'Symbol Diamond Dust (1,000 GP)',category:'Spell Components',rarity:'Very Rare',basePriceCP:100000,
   description:'Powdered diamond worth 1,000 GP. Consumed when inscribing a Symbol of power.',
   uses:['Symbol (M, consumed) — powdered diamond 1,000+ GP'],
   spellUses:[{spell:'Symbol',level:7,consumed:true,minGP:1000,classes:['Bard','Cleric','Druid','Wizard']}],
   tags:['Mountain'],source:'Gemstone shop / Alchemist',shopAvailable:false,shopChance:0},

  // ============================================================
  // LEVEL 8
  // ============================================================
  {id:'sc-161',name:'Vinegar & Honey Mix',category:'Spell Components',rarity:'Common',basePriceCP:5,
   description:'A vial mixing vinegar and honey — opposing flavors for Antipathy/Sympathy.',
   uses:['Antipathy/Sympathy (M)'],
   spellUses:[{spell:'Antipathy/Sympathy',level:8,consumed:false,minGP:0,classes:['Bard','Druid','Wizard']}],
   tags:['Plains'],source:'Grocer / Market',shopAvailable:true,shopChance:0.80},

  {id:'sc-162',name:'Empty Key Ring',category:'Spell Components',rarity:'Common',basePriceCP:10,
   description:'A key ring with no keys — the paradox at the heart of Befuddlement.',
   uses:['Befuddlement (M)'],
   spellUses:[{spell:'Befuddlement',level:8,consumed:false,minGP:0,classes:['Bard','Druid','Warlock','Wizard']}],
   tags:['Plains'],source:'Locksmith / Market',shopAvailable:true,shopChance:0.80},

  {id:'sc-163',name:'Clone Diamond & Vessel (3,000 GP)',category:'Spell Components',rarity:'Very Rare',basePriceCP:300000,
   description:'A diamond worth 1,000 GP (consumed) plus a sealed vessel worth 2,000 GP large enough to hold the creature.',
   uses:['Clone (M) — diamond 1,000 GP consumed + vessel 2,000 GP kept'],
   spellUses:[{spell:'Clone',level:8,consumed:true,minGP:3000,classes:['Wizard']}],
   tags:['Mountain','Plains'],source:'Gemstone merchant + Master artisan',shopAvailable:false,shopChance:0},

  {id:'sc-164',name:'Fractured Rock',category:'Spell Components',rarity:'Common',basePriceCP:3,
   description:'A rock with a natural fault line. Channels the seismic energy of Earthquake.',
   uses:['Earthquake (M)'],
   spellUses:[{spell:'Earthquake',level:8,consumed:false,minGP:0,classes:['Cleric','Druid','Sorcerer']}],
   tags:['Mountain'],source:'Mountain / Quarry',shopAvailable:true,shopChance:0.80},

  {id:'sc-165',name:'Reliquary (1,000 GP)',category:'Spell Components',rarity:'Very Rare',basePriceCP:100000,
   description:'A holy reliquary worth 1,000 GP. Held throughout the Holy Aura spell. Not consumed.',
   uses:['Holy Aura (M) — reliquary 1,000+ GP'],
   spellUses:[{spell:'Holy Aura',level:8,consumed:false,minGP:1000,classes:['Cleric']}],
   tags:['Plains'],source:'Temple / Master artisan',shopAvailable:false,shopChance:0},

  {id:'sc-166',name:'Piece of Sunstone',category:'Spell Components',rarity:'Uncommon',basePriceCP:500,
   description:'A gem of feldspar sunstone that glitters with trapped light. Used to unleash a Sunburst.',
   uses:['Sunburst (M)'],
   spellUses:[{spell:'Sunburst',level:8,consumed:false,minGP:0,classes:['Cleric','Druid','Sorcerer','Wizard']}],
   tags:['Mountain','Desert'],source:'Gem shop',shopAvailable:true,shopChance:0.40},

  // ============================================================
  // LEVEL 9
  // ============================================================
  {id:'sc-167',name:'Jacinth (1,000 GP per person)',category:'Spell Components',rarity:'Very Rare',basePriceCP:100000,
   description:'A jacinth gemstone worth 1,000 GP per creature projected. Consumed in Astral Projection.',
   uses:['Astral Projection (M, consumed) — jacinth 1,000+ GP per creature'],
   spellUses:[{spell:'Astral Projection',level:9,consumed:true,minGP:1000,classes:['Cleric','Warlock','Wizard']}],
   tags:['Mountain'],source:'Rare gemstone merchant',shopAvailable:false,shopChance:0},

  {id:'sc-168',name:'Silver Bar (100 GP per person)',category:'Spell Components',rarity:'Rare',basePriceCP:10000,
   description:'A silver bar worth 100 GP per additional creature projected with Astral Projection. Consumed.',
   uses:['Astral Projection (M, consumed) — silver bar 100+ GP per creature'],
   spellUses:[{spell:'Astral Projection',level:9,consumed:true,minGP:100,classes:['Cleric','Warlock','Wizard']}],
   tags:['Mountain'],source:'Silversmith',shopAvailable:true,shopChance:0.0001},

  {id:'sc-169',name:'Hummingbird Feather',category:'Spell Components',rarity:'Uncommon',basePriceCP:400,
   description:'A tiny feather from a hummingbird, the fastest of birds. The prophetic component for Foresight.',
   uses:['Foresight (M)'],
   spellUses:[{spell:'Foresight',level:9,consumed:false,minGP:0,classes:['Bard','Druid','Warlock','Wizard']}],
   tags:['Forest','Jungle'],source:'Exotic bird vendor',shopAvailable:true,shopChance:0.40},

  {id:'sc-170',name:'Gate Diamond (5,000 GP)',category:'Spell Components',rarity:'Very Rare',basePriceCP:500000,
   description:'A diamond worth at least 5,000 GP used to call a named creature through a Gate. Not consumed.',
   uses:['Gate (M) — diamond 5,000+ GP'],
   spellUses:[{spell:'Gate',level:9,consumed:false,minGP:5000,classes:['Cleric','Sorcerer','Warlock','Wizard']}],
   tags:['Mountain'],source:'Legendary gem merchant',shopAvailable:false,shopChance:0},

  {id:'sc-171',name:'Imprisonment Statuette (5,000 GP)',category:'Spell Components',rarity:'Very Rare',basePriceCP:500000,
   description:'A statuette crafted in the exact likeness of the target worth 5,000 GP. Not consumed but unique per target.',
   uses:['Imprisonment (M) — statuette of target 5,000+ GP'],
   spellUses:[{spell:'Imprisonment',level:9,consumed:false,minGP:5000,classes:['Warlock','Wizard']}],
   tags:['Plains'],source:'Master sculptor',shopAvailable:false,shopChance:0},

  {id:'sc-172',name:'Jade Circlet (1,500 GP)',category:'Spell Components',rarity:'Very Rare',basePriceCP:150000,
   description:'A circlet of jade worth 1,500 GP. Worn while maintaining the Shapechange form. Not consumed.',
   uses:['Shapechange (M) — jade circlet 1,500+ GP'],
   spellUses:[{spell:'Shapechange',level:9,consumed:false,minGP:1500,classes:['Druid','Wizard']}],
   tags:['Mountain','Forest'],source:'Master jeweler',shopAvailable:false,shopChance:0},

  {id:'sc-173',name:'True Polymorph Kit',category:'Spell Components',rarity:'Uncommon',basePriceCP:400,
   description:'A kit with a drop of mercury, a dollop of gum arabic, and a wisp of captured smoke. For True Polymorph.',
   uses:['True Polymorph (M — mercury + gum arabic + smoke)'],
   spellUses:[{spell:'True Polymorph',level:9,consumed:false,minGP:0,classes:['Bard','Warlock','Wizard']}],
   tags:['Plains'],source:'Alchemist',shopAvailable:true,shopChance:0.40},

  {id:'sc-174',name:'True Resurrection Diamonds (25,000 GP)',category:'Spell Components',rarity:'Legendary',basePriceCP:2500000,
   description:'Diamonds totaling 25,000 GP in value. Consumed when casting True Resurrection to restore any dead creature.',
   uses:['True Resurrection (M, consumed) — diamonds 25,000+ GP'],
   spellUses:[{spell:'True Resurrection',level:9,consumed:true,minGP:25000,classes:['Cleric','Druid']}],
   tags:['Mountain'],source:'Legendary gem merchant',shopAvailable:false,shopChance:0},

  // ============================================================
  // MISC / REUSABLE REAGENTS
  // ============================================================
  {id:'sc-175',name:'Gum Arabic',category:'Spell Components',rarity:'Common',basePriceCP:15,
   description:'Natural resin adhesive used as a binder in alchemy. Also used in Invisibility (with eyelash) and True Polymorph kit.',
   uses:['Alchemy base','Invisibility component','True Polymorph component'],
   spellUses:[],
   tags:['Desert','Plains'],source:'Alchemist',shopAvailable:true,shopChance:0.80},

  {id:'sc-176',name:'Pinch of Sulfur (General)',category:'Spell Components',rarity:'Common',basePriceCP:8,
   description:'Sulfur used across multiple spells — Fireball, Delayed Blast Fireball, Flame Strike. Sold in bulk by alchemists.',
   uses:['Fireball','Delayed Blast Fireball','Flame Strike','Alchemical reagent'],
   spellUses:[],
   tags:['Volcanic','Underground','Plains'],source:'Alchemist',shopAvailable:true,shopChance:0.80},

  {id:'sc-177',name:'Reincarnate Oils (1,000 GP)',category:'Spell Components',rarity:'Very Rare',basePriceCP:100000,
   description:'Rare unguents and oils worth 1,000 GP. Consumed when casting Reincarnate to give a dead creature a new body.',
   uses:['Reincarnate (M, consumed) — rare oils 1,000+ GP'],
   spellUses:[{spell:'Reincarnate',level:5,consumed:true,minGP:1000,classes:['Druid']}],
   tags:['Forest','Plains'],source:'Druidic supplier / Alchemist',shopAvailable:false,shopChance:0},

  {id:'sc-178',name:'Summon Celestial Reliquary (500 GP)',category:'Spell Components',rarity:'Rare',basePriceCP:50000,
   description:'A sacred reliquary worth 500 GP used to forge the celestial bond for Summon Celestial. Not consumed.',
   uses:['Summon Celestial (M) — reliquary 500+ GP'],
   spellUses:[{spell:'Summon Celestial',level:5,consumed:false,minGP:500,classes:['Cleric','Paladin']}],
   tags:['Plains'],source:'Temple craftsman',shopAvailable:true,shopChance:0.08},

  {id:'sc-179',name:'Snake\'s Tongue & Honeycomb Kit',category:'Spell Components',rarity:'Common',basePriceCP:25,
   description:'A kit including a snake\'s tongue and a bit of honeycomb for spells requiring these natural items.',
   uses:['Mass Suggestion (snake tongue)','Suggestion (honey)'],
   spellUses:[],
   tags:['Plains','Desert'],source:'Apothecary',shopAvailable:true,shopChance:0.80},

  {id:'sc-180',name:'Reusable Component Pouch (General)',category:'Spell Components',rarity:'Common',basePriceCP:2000,
   description:'A pre-filled component pouch containing bits of fleece, sand, feathers, fur, copper wire, talc, and other common free M components. Replaces individual purchasing for common low-cost components.',
   uses:['Multiple free M-component spells'],
   spellUses:[],
   tags:['Plains'],source:'Arcane supplier',shopAvailable:true,shopChance:0.80},

  // ============================================================
  // XANATHAR'S GUIDE TO EVERYTHING (XGtE)
  // ============================================================

  {id:'sc-181',name:'Living Flea',category:'Spell Components',rarity:'Common',basePriceCP:1,
   description:'A single living flea. The tiny insect is required to cast Infestation, summoning a magical creeping pest upon the target.',
   uses:['Infestation (M)'],
   spellUses:[{spell:'Infestation',level:0,consumed:false,minGP:0,classes:['Druid','Sorcerer','Warlock','Wizard']}],
   tags:['Forest','Plains'],source:'Found outdoors / any animal',shopAvailable:true,shopChance:0.80},

  {id:'sc-182',name:'Powdered Silver 25 GP (Ceremony)',category:'Spell Components',rarity:'Uncommon',basePriceCP:2500,
   description:'Finely milled silver powder worth at least 25 gp, consumed in the Ceremony ritual. Used to bless marriages, funerals, initiations, and other sacred rites.',
   uses:['Ceremony (M, consumed)'],
   spellUses:[{spell:'Ceremony',level:1,consumed:true,minGP:25,classes:['Cleric','Paladin']}],
   tags:['Plains'],source:'Temple / silversmith',shopAvailable:true,shopChance:0.40},

  {id:'sc-183',name:'Drop of Water or Piece of Ice',category:'Spell Components',rarity:'Common',basePriceCP:1,
   description:'A single drop of water or small shard of ice. Used for conjuration spells that shape water and cold into weapons or waves.',
   uses:['Ice Knife (M)','Tidal Wave (M)','Watery Sphere (M)'],
   spellUses:[
     {spell:'Ice Knife',level:1,consumed:false,minGP:0,classes:['Druid','Sorcerer','Wizard']},
     {spell:'Tidal Wave',level:3,consumed:false,minGP:0,classes:['Druid','Sorcerer','Wizard']},
     {spell:'Watery Sphere',level:4,consumed:false,minGP:0,classes:['Druid','Sorcerer','Wizard']}],
   tags:['Coast','River','Mountain'],source:'Any water source',shopAvailable:true,shopChance:0.80},

  {id:'sc-184',name:'25 Feet of Rope (Snare)',category:'Spell Components',rarity:'Common',basePriceCP:50,
   description:'Twenty-five feet of hempen or silk rope, consumed as the Snare spell weaves it into an invisible magical trap on the ground.',
   uses:['Snare (M, consumed)'],
   spellUses:[{spell:'Snare',level:1,consumed:true,minGP:0,classes:['Artificer','Druid','Ranger','Wizard']}],
   tags:['Forest','Plains'],source:'General store',shopAvailable:true,shopChance:0.80},

  {id:'sc-185',name:'Fur-Wrapped Cloth Bundle',category:'Spell Components',rarity:'Common',basePriceCP:5,
   description:'A bit of animal fur wrapped tightly in cloth. Used for Beast Bond, forging an empathic magical link between caster and beast.',
   uses:['Beast Bond (M)'],
   spellUses:[{spell:'Beast Bond',level:1,consumed:false,minGP:0,classes:['Druid','Ranger']}],
   tags:['Forest','Plains'],source:'Hunter / trapper',shopAvailable:true,shopChance:0.80},

  {id:'sc-186',name:'Hot Pepper',category:'Spell Components',rarity:'Common',basePriceCP:3,
   description:'A fresh hot chili pepper. The burning sensation channels into Dragon\'s Breath, letting an ally breathe elemental energy.',
   uses:[`Dragon's Breath (M)`],
   spellUses:[{spell:`Dragon's Breath`,level:2,consumed:false,minGP:0,classes:['Sorcerer','Wizard']}],
   tags:['Plains','Desert'],source:'Market / herbalist',shopAvailable:true,shopChance:0.80},

  {id:'sc-187',name:'Pinch of Dust (Dust Devil)',category:'Spell Components',rarity:'Common',basePriceCP:1,
   description:'A pinch of fine dust or dry earth. Stirred into the air to conjure a whirling Dust Devil column of swirling grit.',
   uses:['Dust Devil (M)'],
   spellUses:[{spell:'Dust Devil',level:2,consumed:false,minGP:0,classes:['Druid','Sorcerer','Wizard']}],
   tags:['Desert','Plains'],source:'Anywhere dry',shopAvailable:true,shopChance:0.80},

  {id:'sc-188',name:'Miniature Clay Hand',category:'Spell Components',rarity:'Common',basePriceCP:20,
   description:'A small hand carefully sculpted from raw clay. Used to conjure Maximillian\'s Earthen Grasp, a massive stone hand that erupts from the ground.',
   uses:[`Maximillian's Earthen Grasp (M)`],
   spellUses:[{spell:`Maximillian's Earthen Grasp`,level:2,consumed:false,minGP:0,classes:['Sorcerer','Wizard']}],
   tags:['Plains','Hills'],source:'Potter / sculptor',shopAvailable:true,shopChance:0.80},

  {id:'sc-189',name:'Pinch of Sand (Catnap)',category:'Spell Components',rarity:'Common',basePriceCP:1,
   description:'A pinch of fine sand. Sprinkled over the targets of Catnap to send up to three creatures into a brief but restorative magical sleep.',
   uses:['Catnap (M)'],
   spellUses:[{spell:'Catnap',level:3,consumed:false,minGP:0,classes:['Artificer','Bard','Sorcerer','Wizard']}],
   tags:['Desert','Plains'],source:'Beach / desert / general store',shopAvailable:true,shopChance:0.80},

  {id:'sc-190',name:'Piece of Obsidian',category:'Spell Components',rarity:'Common',basePriceCP:30,
   description:'A sharp fragment of volcanic obsidian glass. Required for Erupting Earth, which tears up the ground in a burst of jagged stone.',
   uses:['Erupting Earth (M)'],
   spellUses:[{spell:'Erupting Earth',level:3,consumed:false,minGP:0,classes:['Druid','Sorcerer','Wizard']}],
   tags:['Mountain','Volcanic'],source:'Volcano region / jeweler',shopAvailable:true,shopChance:0.40},

  {id:'sc-191',name:'Vial of Humanoid Blood (24-Hour)',category:'Spell Components',rarity:'Uncommon',basePriceCP:500,
   description:'A vial of blood from a humanoid killed within the last 24 hours. A dark and sinister component required to tear open a rift and summon demons into the mortal plane.',
   uses:['Summon Lesser Demons (M)','Summon Greater Demon (M)'],
   spellUses:[
     {spell:'Summon Lesser Demons',level:3,consumed:false,minGP:0,classes:['Warlock','Wizard']},
     {spell:'Summon Greater Demon',level:4,consumed:false,minGP:0,classes:['Warlock','Wizard']}],
   tags:['Underdark','Fiend'],source:'Dark market / sacrificial ritual',shopAvailable:false,shopChance:0},

  {id:'sc-192',name:'Undead Eyeball in Gem 150 GP (Shadow of Moil)',category:'Spell Components',rarity:'Rare',basePriceCP:15000,
   description:'A preserved undead eyeball encased inside a gemstone worth at least 150 gp. Channels the vision of the dead to surround the caster with life-draining darkness.',
   uses:['Shadow of Moil (M)'],
   spellUses:[{spell:'Shadow of Moil',level:4,consumed:false,minGP:150,classes:['Warlock']}],
   tags:['Underdark','Undead'],source:'Dark market / necromancer',shopAvailable:false,shopChance:0},

  {id:'sc-193',name:'Sunburst Pendant 100 GP (Dawn)',category:'Spell Components',rarity:'Rare',basePriceCP:10000,
   description:'A pendant bearing a sunburst symbol worth at least 100 gp. Focuses the Divine Dawn spell, summoning a cylinder of bright radiant sunlight that devastates undead.',
   uses:['Dawn (M)'],
   spellUses:[{spell:'Dawn',level:5,consumed:false,minGP:100,classes:['Cleric','Wizard']}],
   tags:['Plains'],source:'Temple / jeweler',shopAvailable:true,shopChance:0.08},

  {id:'sc-194',name:'Broken Bone & Square of Black Silk',category:'Spell Components',rarity:'Uncommon',basePriceCP:150,
   description:'A cracked or broken bone paired with a small square of black silk. The pairing of death and darkness channels the Negative Energy Flood spell.',
   uses:['Negative Energy Flood (M)'],
   spellUses:[{spell:'Negative Energy Flood',level:5,consumed:false,minGP:0,classes:['Warlock','Wizard']}],
   tags:['Underdark','Graveyard'],source:'Gravedigger / dark market',shopAvailable:true,shopChance:0.40},

  {id:'sc-195',name:'Melee Weapon (1 sp minimum)',category:'Spell Components',rarity:'Common',basePriceCP:10,
   description:'Any melee weapon worth at least 1 silver piece. Held during casting to channel blade cantrips and steel wind strikes — the weapon itself becomes the conduit for the spell.',
   uses:['Booming Blade (M)','Green-Flame Blade (M)','Steel Wind Strike (M)'],
   spellUses:[
     {spell:'Booming Blade',level:0,consumed:false,minGP:0,classes:['Artificer','Sorcerer','Warlock','Wizard']},
     {spell:'Green-Flame Blade',level:0,consumed:false,minGP:0,classes:['Artificer','Sorcerer','Warlock','Wizard']},
     {spell:'Steel Wind Strike',level:5,consumed:false,minGP:0,classes:['Ranger','Wizard']}],
   tags:['Plains'],source:'Any blacksmith / general store',shopAvailable:true,shopChance:0.80},

  {id:'sc-196',name:'Clay and Water',category:'Spell Components',rarity:'Common',basePriceCP:5,
   description:'A lump of raw clay and a splash of water. Combined in the hands during Transmute Rock to reshape stone into mud or mud back into stone.',
   uses:['Transmute Rock (M)'],
   spellUses:[{spell:'Transmute Rock',level:5,consumed:false,minGP:0,classes:['Artificer','Druid','Wizard']}],
   tags:['Plains','Hills'],source:'Potter / riverbank',shopAvailable:true,shopChance:0.80},

  {id:'sc-197',name:'Hand Mirror',category:'Spell Components',rarity:'Common',basePriceCP:50,
   description:'A small hand mirror with a reflective surface. Used to focus and direct Wall of Light, projecting blinding beams across the battlefield.',
   uses:['Wall of Light (M)'],
   spellUses:[{spell:'Wall of Light',level:5,consumed:false,minGP:0,classes:['Sorcerer','Warlock','Wizard']}],
   tags:['Plains'],source:'General store / glassblower',shopAvailable:true,shopChance:0.80},

  {id:'sc-198',name:'Ruby 999 GP (Infernal Calling)',category:'Spell Components',rarity:'Very Rare',basePriceCP:99900,
   description:'A ruby of fine quality worth at least 999 gp. The precious gem serves as payment to the infernal powers during the Infernal Calling ritual, summoning a devil to serve the caster.',
   uses:['Infernal Calling (M)'],
   spellUses:[{spell:'Infernal Calling',level:5,consumed:false,minGP:999,classes:['Warlock','Wizard']}],
   tags:['Underdark','Mountain'],source:'Jeweler / dark market',shopAvailable:false,shopChance:0},

  {id:'sc-199',name:'Paper or Leaf Funnel Shape',category:'Spell Components',rarity:'Common',basePriceCP:1,
   description:'A sheet of paper or large leaf folded or shaped into a funnel or cone. Focuses the spiraling winds of the Maelstrom spell into a churning 30-foot water vortex.',
   uses:['Maelstrom (M)'],
   spellUses:[{spell:'Maelstrom',level:5,consumed:false,minGP:0,classes:['Druid']}],
   tags:['Coast','Plains'],source:'Anywhere',shopAvailable:true,shopChance:0.80},

  {id:'sc-200',name:'Jeweled Dagger 1,000 GP + Homunculus Reagents',category:'Spell Components',rarity:'Very Rare',basePriceCP:100000,
   description:'A jewel-encrusted dagger worth at least 1,000 gp, plus clay, ash, and mandrake root (all consumed). Required to Create a Homunculus — a loyal magical construct bound to the caster\'s blood.',
   uses:['Create Homunculus (M, consumed)'],
   spellUses:[{spell:'Create Homunculus',level:6,consumed:true,minGP:1000,classes:['Wizard']}],
   tags:['Underdark','Plains'],source:'Alchemist / jeweler',shopAvailable:false,shopChance:0},

  {id:'sc-201',name:'Moonlit Mistletoe with Golden Sickle',category:'Spell Components',rarity:'Rare',basePriceCP:50000,
   description:'Mistletoe harvested with a golden sickle under the light of a full moon, consumed in the casting. Required for Druid Grove, sealing an outdoor area with powerful nature ward magic.',
   uses:['Druid Grove (M, consumed)'],
   spellUses:[{spell:'Druid Grove',level:6,consumed:true,minGP:0,classes:['Druid']}],
   tags:['Forest','Plains'],source:'Harvested under full moon — requires golden sickle',shopAvailable:false,shopChance:0},

  {id:'sc-202',name:'Tiny Silver Cage 100 GP (Soul Cage)',category:'Spell Components',rarity:'Rare',basePriceCP:10000,
   description:'A delicate cage of woven silver threads worth at least 100 gp. Used to capture a humanoid\'s soul the instant of death, storing it for the Soul Cage spell.',
   uses:['Soul Cage (M)'],
   spellUses:[{spell:'Soul Cage',level:6,consumed:false,minGP:100,classes:['Warlock','Wizard']}],
   tags:['Plains'],source:'Silversmith / arcane supplier',shopAvailable:true,shopChance:0.08},

  {id:'sc-203',name:'Holy Symbol 5 GP (Temple of the Gods)',category:'Spell Components',rarity:'Uncommon',basePriceCP:500,
   description:'A holy symbol of the caster\'s deity worth at least 5 gp. Held aloft during the Temple of the Gods ritual to conjure a massive sacred structure for a full day.',
   uses:['Temple of the Gods (M)'],
   spellUses:[{spell:'Temple of the Gods',level:7,consumed:false,minGP:5,classes:['Cleric']}],
   tags:['Plains'],source:'Temple / craftsman',shopAvailable:true,shopChance:0.40},

  {id:'sc-204',name:'Piece of Straw',category:'Spell Components',rarity:'Common',basePriceCP:1,
   description:'A single dried straw. Tossed into the air and caught by the wind, it initiates the Whirlwind spell, summoning a 10-foot tall funnel of destructive air.',
   uses:['Whirlwind (M)'],
   spellUses:[{spell:'Whirlwind',level:7,consumed:false,minGP:0,classes:['Druid','Wizard']}],
   tags:['Plains','Desert'],source:'Anywhere',shopAvailable:true,shopChance:0.80},

  {id:'sc-205',name:'Bit of Sponge',category:'Spell Components',rarity:'Common',basePriceCP:5,
   description:'A small piece of dried sponge. Its moisture-absorbing nature channels the desiccating power of Abi-Dalzim\'s Horrid Wilting, draining water from living creatures.',
   uses:[`Abi-Dalzim's Horrid Wilting (M)`],
   spellUses:[{spell:`Abi-Dalzim's Horrid Wilting`,level:8,consumed:false,minGP:0,classes:['Sorcerer','Wizard']}],
   tags:['Coast','Plains'],source:'Market / fishmonger',shopAvailable:true,shopChance:0.80},

  {id:'sc-206',name:'Diamond 500 GP (Mighty Fortress)',category:'Spell Components',rarity:'Rare',basePriceCP:50000,
   description:'A diamond worth at least 500 gp, consumed in the casting. Conjures a Mighty Fortress — a massive magical keep that rises from the earth for a week.',
   uses:['Mighty Fortress (M, consumed)'],
   spellUses:[{spell:'Mighty Fortress',level:8,consumed:true,minGP:500,classes:['Wizard']}],
   tags:['Mountain','Plains'],source:'Jeweler',shopAvailable:true,shopChance:0.08},

  {id:'sc-207',name:'Caterpillar Cocoon (Mass Polymorph)',category:'Spell Components',rarity:'Uncommon',basePriceCP:100,
   description:'A caterpillar cocoon — the symbol of transformation. Used for Mass Polymorph (XGtE), transforming up to ten creatures simultaneously. The same component serves Polymorph and True Polymorph (see sc-064).',
   uses:['Mass Polymorph (M)'],
   spellUses:[{spell:'Mass Polymorph',level:9,consumed:false,minGP:0,classes:['Bard','Sorcerer','Wizard']}],
   tags:['Forest','Plains'],source:'Forest undergrowth / herbalist',shopAvailable:true,shopChance:0.40},

  // ============================================================
  // TASHA'S CAULDRON OF EVERYTHING (TCoE)
  // ============================================================

  {id:'sc-208',name:'Bit of Rotten Food',category:'Spell Components',rarity:'Common',basePriceCP:1,
   description:'A scrap of spoiled, rotting food. Its putrid nature channels the acidic spray of Tasha\'s Caustic Brew, drenching enemies in a line of burning acid.',
   uses:[`Tasha's Caustic Brew (M)`],
   spellUses:[{spell:`Tasha's Caustic Brew`,level:1,consumed:false,minGP:0,classes:['Artificer','Sorcerer','Wizard']}],
   tags:['Plains'],source:'Kitchen scraps / anywhere',shopAvailable:true,shopChance:0.80},

  {id:'sc-209',name:'Gilded Acorn 200 GP (Summon Beast)',category:'Spell Components',rarity:'Rare',basePriceCP:20000,
   description:'A gold-plated acorn containing a feather, a tuft of fur, and a fish tail, worth at least 200 gp. The trinket calls forth a Bestial Spirit to fight alongside the caster.',
   uses:['Summon Beast (M)'],
   spellUses:[{spell:'Summon Beast',level:2,consumed:false,minGP:200,classes:['Druid','Ranger']}],
   tags:['Forest','Plains'],source:'Arcane jeweler',shopAvailable:false,shopChance:0},

  {id:'sc-210',name:'Gilded Flower 300 GP (Summon Fey)',category:'Spell Components',rarity:'Rare',basePriceCP:30000,
   description:'A delicate flower preserved and plated in gold, worth at least 300 gp. Its fey beauty attracts a Fey Spirit from the Feywild to serve the summoner.',
   uses:['Summon Fey (M)'],
   spellUses:[{spell:'Summon Fey',level:3,consumed:false,minGP:300,classes:['Druid','Ranger','Warlock','Wizard']}],
   tags:['Feywild','Forest'],source:'Fey market / arcane jeweler',shopAvailable:false,shopChance:0},

  {id:'sc-211',name:'Crystal Vial of Tears 300 GP (Summon Shadowspawn)',category:'Spell Components',rarity:'Rare',basePriceCP:30000,
   description:'A crystal vial containing genuine tears, worth at least 300 gp. The sorrow held within calls a Shadow Demon or similar Shadowspawn from the plane of shadow.',
   uses:['Summon Shadowspawn (M)'],
   spellUses:[{spell:'Summon Shadowspawn',level:3,consumed:false,minGP:300,classes:['Warlock','Wizard']}],
   tags:['Underdark','Shadowfell'],source:'Dark market / arcane jeweler',shopAvailable:false,shopChance:0},

  {id:'sc-212',name:'Gilded Skull 300 GP (Summon Undead)',category:'Spell Components',rarity:'Rare',basePriceCP:30000,
   description:'A skull plated in gold worth at least 300 gp. A grim focus for Summon Undead, calling a skeletal, shadow, or zombie spirit from beyond death.',
   uses:['Summon Undead (M)'],
   spellUses:[{spell:'Summon Undead',level:3,consumed:false,minGP:300,classes:['Warlock','Wizard']}],
   tags:['Underdark','Graveyard'],source:'Dark market / arcane jeweler',shopAvailable:false,shopChance:0},

  {id:'sc-213',name:'Platinum Vial with Tentacle & Eyeball 400 GP (Summon Aberration)',category:'Spell Components',rarity:'Very Rare',basePriceCP:40000,
   description:'A platinum-inlaid vial containing a pickled tentacle and an eyeball, worth at least 400 gp. Resonates with the Far Realm to summon an Aberrant Spirit.',
   uses:['Summon Aberration (M)'],
   spellUses:[{spell:'Summon Aberration',level:4,consumed:false,minGP:400,classes:['Warlock','Wizard']}],
   tags:['Underdark','Aberration'],source:'Dark market / deep sea / arcane jeweler',shopAvailable:false,shopChance:0},

  {id:'sc-214',name:'Stone & Metal Lockbox 400 GP (Summon Construct)',category:'Spell Components',rarity:'Very Rare',basePriceCP:40000,
   description:'An ornate lockbox of stone and metal worth at least 400 gp. Its rigid, ordered construction calls a Construct Spirit to serve the caster.',
   uses:['Summon Construct (M)'],
   spellUses:[{spell:'Summon Construct',level:4,consumed:false,minGP:400,classes:['Artificer','Wizard']}],
   tags:['Plains'],source:'Master craftsman / arcane jeweler',shopAvailable:false,shopChance:0},

  {id:'sc-215',name:'Gold-Inlaid Elemental Vial 400 GP (Summon Elemental)',category:'Spell Components',rarity:'Very Rare',basePriceCP:40000,
   description:'A gold-inlaid vial containing air, a pebble, ash, and water, worth at least 400 gp. The four elements inside call an Elemental Spirit from the Inner Planes.',
   uses:['Summon Elemental (M)'],
   spellUses:[{spell:'Summon Elemental',level:4,consumed:false,minGP:400,classes:['Druid','Ranger','Wizard']}],
   tags:['Elemental'],source:'Arcane jeweler',shopAvailable:false,shopChance:0},

  {id:'sc-216',name:'Ruby Vial of Blood 600 GP (Summon Fiend)',category:'Spell Components',rarity:'Very Rare',basePriceCP:60000,
   description:'A ruby vial filled with humanoid blood, worth at least 600 gp. A disturbing and powerful focus for Summon Fiend, ripping a devil or demon from the Lower Planes.',
   uses:['Summon Fiend (M)'],
   spellUses:[{spell:'Summon Fiend',level:6,consumed:false,minGP:600,classes:['Warlock','Wizard']}],
   tags:['Fiend','Underdark'],source:'Dark market',shopAvailable:false,shopChance:0},

  {id:'sc-217',name:'Outer Planes Engraved Object 500 GP',category:'Spell Components',rarity:'Very Rare',basePriceCP:50000,
   description:'An object engraved with a symbol of the Outer Planes worth at least 500 gp. Focuses Tasha\'s Otherworldly Guise, reshaping the caster with celestial or infernal power.',
   uses:[`Tasha's Otherworldly Guise (M)`],
   spellUses:[{spell:`Tasha's Otherworldly Guise`,level:6,consumed:false,minGP:500,classes:['Sorcerer','Warlock','Wizard']}],
   tags:['Plains'],source:'Arcane jeweler / planar trader',shopAvailable:false,shopChance:0},

  {id:'sc-218',name:'Dream of the Blue Veil Focus',category:'Spell Components',rarity:'Exotic',basePriceCP:0,
   description:'A magic item or willing creature originally from the destination world. Not a purchasable reagent — instead, the traveler must bring an anchor from the world they seek to reach.',
   uses:['Dream of the Blue Veil (M)'],
   spellUses:[{spell:'Dream of the Blue Veil',level:7,consumed:false,minGP:0,classes:['Bard','Sorcerer','Warlock','Wizard']}],
   tags:['Planar'],source:'Must originate from target plane',shopAvailable:false,shopChance:0},

  // ============================================================
  // STRIXHAVEN: A CURRICULUM OF CHAOS (SCC)
  // ============================================================

  {id:'sc-219',name:'Book Worth 25 GP (Borrowed Knowledge)',category:'Spell Components',rarity:'Uncommon',basePriceCP:2500,
   description:'A book worth at least 25 gp. Reading from its pages allows Borrowed Knowledge to temporarily grant proficiency in any skill.',
   uses:['Borrowed Knowledge (M)'],
   spellUses:[{spell:'Borrowed Knowledge',level:2,consumed:false,minGP:25,classes:['Bard','Cleric','Warlock','Wizard']}],
   tags:['Plains'],source:'Bookseller / library',shopAvailable:true,shopChance:0.40},

  // ============================================================
  // FIZBAN'S TREASURY OF DRAGONS (FToD)
  // ============================================================

  {id:'sc-220',name:'Apple Pie Crust',category:'Spell Components',rarity:'Common',basePriceCP:3,
   description:'A piece of crust from a baked apple pie. The absurd whimsy of this component matches the chaotic randomness of Nathair\'s Mischief.',
   uses:[`Nathair's Mischief (M)`],
   spellUses:[{spell:`Nathair's Mischief`,level:2,consumed:false,minGP:0,classes:['Bard','Sorcerer','Wizard']}],
   tags:['Plains'],source:'Bakery / kitchen',shopAvailable:true,shopChance:0.80},

  {id:'sc-221',name:'Vial of Meltwater',category:'Spell Components',rarity:'Common',basePriceCP:5,
   description:'A small vial of water from melted snow or ice. The essence of slow-thawing cold powers Rime\'s Binding Ice, encasing enemies in frosty shards.',
   uses:[`Rime's Binding Ice (M)`],
   spellUses:[{spell:`Rime's Binding Ice`,level:2,consumed:false,minGP:0,classes:['Sorcerer','Wizard']}],
   tags:['Mountain','Arctic'],source:'Mountain spring / glacier',shopAvailable:true,shopChance:0.80},

  {id:'sc-222',name:'Dragon-Engraved Object 500 GP (Summon Draconic Spirit)',category:'Spell Components',rarity:'Very Rare',basePriceCP:50000,
   description:'An object engraved with the image of a dragon, worth at least 500 gp. Its draconic imagery calls a Draconic Spirit to fight as the caster\'s ally.',
   uses:['Summon Draconic Spirit (M)'],
   spellUses:[{spell:'Summon Draconic Spirit',level:5,consumed:false,minGP:500,classes:['Druid','Sorcerer','Wizard']}],
   tags:['Mountain','Dragon'],source:'Dragon hoard / artisan',shopAvailable:false,shopChance:0},

  {id:'sc-223',name:'Platinum-Plated Dragon Scale 500 GP',category:'Spell Components',rarity:'Very Rare',basePriceCP:50000,
   description:'A genuine dragon scale coated in platinum, worth at least 500 gp. Focuses the protective power of Fizban\'s Platinum Shield, granting the target near-total damage immunity.',
   uses:[`Fizban's Platinum Shield (M)`],
   spellUses:[{spell:`Fizban's Platinum Shield`,level:6,consumed:false,minGP:500,classes:['Sorcerer','Wizard']}],
   tags:['Mountain','Dragon'],source:'Dragon / platinum smith',shopAvailable:false,shopChance:0},

  {id:'sc-224',name:'Dragon Statuette 500 GP (Draconic Transformation)',category:'Spell Components',rarity:'Very Rare',basePriceCP:50000,
   description:'A statuette of a dragon worth at least 500 gp. Held during Draconic Transformation to temporarily grant the caster draconic wings, a breath weapon, and blindsight.',
   uses:['Draconic Transformation (M)'],
   spellUses:[{spell:'Draconic Transformation',level:7,consumed:false,minGP:500,classes:['Druid','Sorcerer','Wizard']}],
   tags:['Mountain','Dragon'],source:'Dragon hoard / artisan',shopAvailable:false,shopChance:0},

  // ============================================================
  // EXPLORER'S GUIDE TO WILDEMOUNT (EGtW) — Dunamancy
  // ============================================================

  {id:'sc-225',name:'White Pearl 100 GP (Fortune\'s Favor)',category:'Spell Components',rarity:'Rare',basePriceCP:10000,
   description:'A white pearl worth at least 100 gp, consumed in the casting. Expends the temporal probability to grant a creature one guaranteed reroll — the pearl holds one lucky moment.',
   uses:[`Fortune's Favor (M, consumed)`],
   spellUses:[{spell:`Fortune's Favor`,level:2,consumed:true,minGP:100,classes:['Wizard']}],
   tags:['Coast','Ocean'],source:'Jeweler / pearl diver',shopAvailable:true,shopChance:0.08},

  {id:'sc-226',name:'Gold Dust 25 GP (Immovable Object)',category:'Spell Components',rarity:'Uncommon',basePriceCP:2500,
   description:'Gold dust worth at least 25 gp, consumed in the casting. Its weight and value anchor the Immovable Object spell, locking any object in place against all physical force.',
   uses:['Immovable Object (M, consumed)'],
   spellUses:[{spell:'Immovable Object',level:2,consumed:true,minGP:25,classes:['Wizard']}],
   tags:['Plains'],source:'Goldsmith / jeweler',shopAvailable:true,shopChance:0.40},

  {id:'sc-227',name:'Black Marble',category:'Spell Components',rarity:'Common',basePriceCP:30,
   description:'A smooth black marble of dense stone. Its weight represents the pull of gravity used in the Gravity Sinkhole spell, creating a crushing gravitational sphere.',
   uses:['Gravity Sinkhole (M)'],
   spellUses:[{spell:'Gravity Sinkhole',level:4,consumed:false,minGP:0,classes:['Wizard']}],
   tags:['Mountain','Underdark'],source:'Stone carver / toy shop',shopAvailable:true,shopChance:0.80},

  {id:'sc-228',name:'Fistful of Iron Filings',category:'Spell Components',rarity:'Common',basePriceCP:10,
   description:'A handful of fine iron shavings. Sprinkled during Gravity Fissure to visualize the gravitational tear along a line of crushed force.',
   uses:['Gravity Fissure (M)'],
   spellUses:[{spell:'Gravity Fissure',level:6,consumed:false,minGP:0,classes:['Wizard']}],
   tags:['Plains'],source:'Blacksmith / metalworker',shopAvailable:true,shopChance:0.80},

  {id:'sc-229',name:'Platinum Cord Spool 250 GP (Tether Essence)',category:'Spell Components',rarity:'Rare',basePriceCP:25000,
   description:'A spool of platinum cord worth at least 250 gp, consumed in the casting. Symbolically links two creatures — damage to one is shared with the other via the Tether Essence spell.',
   uses:['Tether Essence (M, consumed)'],
   spellUses:[{spell:'Tether Essence',level:7,consumed:true,minGP:250,classes:['Wizard']}],
   tags:['Plains'],source:'Platinum wire-drawer / arcane smith',shopAvailable:true,shopChance:0.08},

  {id:'sc-230',name:'Onyx Shard & Caster\'s Blood (Dark Star)',category:'Spell Components',rarity:'Uncommon',basePriceCP:200,
   description:'A shard of black onyx and a drop of the caster\'s own blood — both consumed. Together they collapse space and gravity into the devastating Dark Star spell.',
   uses:['Dark Star (M, consumed)'],
   spellUses:[{spell:'Dark Star',level:8,consumed:true,minGP:0,classes:['Wizard']}],
   tags:['Underdark','Mountain'],source:'Jeweler / self (blood)',shopAvailable:true,shopChance:0.40},

  {id:'sc-231',name:'Crystal Prism',category:'Spell Components',rarity:'Uncommon',basePriceCP:300,
   description:'A clear multi-faceted crystal prism. It fractures light into a spectrum of realities — used for Reality Break, tearing the fabric of space around a creature.',
   uses:['Reality Break (M)'],
   spellUses:[{spell:'Reality Break',level:8,consumed:false,minGP:0,classes:['Wizard']}],
   tags:['Mountain','Underdark'],source:'Glassblower / jeweler',shopAvailable:true,shopChance:0.40},

  {id:'sc-232',name:'Nine-Pointed Iron Star',category:'Spell Components',rarity:'Uncommon',basePriceCP:500,
   description:'A small iron star with exactly nine points. Its shape mirrors the gravity-warping singularity conjured by the Ravenous Void spell, creating a consuming void in space.',
   uses:['Ravenous Void (M)'],
   spellUses:[{spell:'Ravenous Void',level:9,consumed:false,minGP:0,classes:['Wizard']}],
   tags:['Underdark'],source:'Blacksmith / arcane craftsman',shopAvailable:true,shopChance:0.40},

  {id:'sc-233',name:'Diamond Dust Hourglass 5,000 GP (Time Ravage)',category:'Spell Components',rarity:'Legendary',basePriceCP:500000,
   description:'An hourglass filled with diamond dust worth at least 5,000 gp, consumed in the casting. The sands of diamond time pour out as Time Ravage ages a creature to the brink of death.',
   uses:['Time Ravage (M, consumed)'],
   spellUses:[{spell:'Time Ravage',level:9,consumed:true,minGP:5000,classes:['Wizard']}],
   tags:['Plains'],source:'Master jeweler / arcane crafter',shopAvailable:false,shopChance:0},

  // ============================================================
  // SPELLJAMMER: ADVENTURES IN SPACE (SjAiS)
  // ============================================================

  {id:'sc-234',name:'Crystal Rod 5,000 GP (Spelljamming Helm)',category:'Spell Components',rarity:'Legendary',basePriceCP:500000,
   description:'A crystal rod of exceptional purity worth at least 5,000 gp, consumed in the casting. Transforms into a Spelljamming Helm — a magical throne that lets a ship sail between worlds.',
   uses:['Create Spelljamming Helm (M, consumed)'],
   spellUses:[{spell:'Create Spelljamming Helm',level:5,consumed:true,minGP:5000,classes:['Artificer','Wizard']}],
   tags:['Planar'],source:'Arcane jeweler / planar trader',shopAvailable:false,shopChance:0},

  // ============================================================
  // PLANESCAPE: ADVENTURES IN THE MULTIVERSE (PAtM)
  // ============================================================

  {id:'sc-235',name:'Razorvine Leaf',category:'Spell Components',rarity:'Common',basePriceCP:5,
   description:'A leaf from a razorvine plant — a sharp-edged climbing vine common in Sigil and on many planes. Used for Warp Sense, detecting planar portals and gates nearby.',
   uses:['Warp Sense (M)'],
   spellUses:[{spell:'Warp Sense',level:2,consumed:false,minGP:0,classes:['Sorcerer','Warlock','Wizard']}],
   tags:['Planar'],source:'Sigil / planar market',shopAvailable:true,shopChance:0.40},

  {id:'sc-236',name:'Broken Portal Key (Gate Seal)',category:'Spell Components',rarity:'Rare',basePriceCP:5000,
   description:'A shattered or broken planar portal key, consumed in the casting of Gate Seal. The ruined key\'s power is released to permanently seal a portal or planar rift shut.',
   uses:['Gate Seal (M, consumed)'],
   spellUses:[{spell:'Gate Seal',level:4,consumed:true,minGP:0,classes:['Sorcerer','Warlock','Wizard']}],
   tags:['Planar'],source:'Planar traveler / portal trader',shopAvailable:false,shopChance:0},

  // ============================================================
  // THE BOOK OF MANY THINGS (TBoMT)
  // ============================================================

  {id:'sc-237',name:'Deck of Cards',category:'Spell Components',rarity:'Common',basePriceCP:50,
   description:'A standard deck of playing cards. Flung into the air during Spray of Cards, the deck becomes a storm of magically sharpened projectiles.',
   uses:['Spray of Cards (M)'],
   spellUses:[{spell:'Spray of Cards',level:2,consumed:false,minGP:0,classes:['Bard','Sorcerer','Warlock','Wizard']}],
   tags:['Plains'],source:'Gambling den / general store',shopAvailable:true,shopChance:0.80},

  {id:'sc-238',name:'Playing Card (Rogue Depiction)',category:'Spell Components',rarity:'Common',basePriceCP:10,
   description:'A playing card depicting a rogue, thief, or trickster figure. Its image of treachery fuels the Antagonize spell, turning a target\'s ally against them.',
   uses:['Antagonize (M)'],
   spellUses:[{spell:'Antagonize',level:3,consumed:false,minGP:0,classes:['Bard','Sorcerer','Warlock','Wizard']}],
   tags:['Plains'],source:'Card maker / gambling den',shopAvailable:true,shopChance:0.80},

  {id:'sc-239',name:'Gilded Avatar of Death Card 400 GP',category:'Spell Components',rarity:'Very Rare',basePriceCP:40000,
   description:'A playing card depicting an avatar of death, gilded and worth at least 400 gp. Summons a Spirit of Death — a reaper-like entity that hunts the caster\'s enemies.',
   uses:['Spirit of Death (M)'],
   spellUses:[{spell:'Spirit of Death',level:4,consumed:false,minGP:400,classes:['Sorcerer','Warlock','Wizard']}],
   tags:['Plains','Underdark'],source:'Arcane card maker / dark market',shopAvailable:false,shopChance:0},

];
