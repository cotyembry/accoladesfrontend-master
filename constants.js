
const bingoBosses = [
    // 'Abyssal Sire',
    // 'Alchemical Hydra',
    // 'Amoxliatl',
    'Araxxor',
    // 'Barrows Chests',
    // 'Brutus',
    // 'Bryophyta',
    'Callisto and Artio',
    'Cerberus',
    // 'Chaos Elemental',
    // 'Chaos Fanatic',
    // 'Commander Zilyana',
    'Corporeal Beast',
    // 'Crazy Archaeologist',
    // 'Dagannoth Kings',
    // 'Deranged Archaeologist',
    'Doom of Mokhaiotl',
    'Duke Sucellus',
    // 'The Fight Caves',
    'Fortis Colosseum',
    'The Gauntlet',
    'General Graardor',
    // 'Giant Mole',
    // 'Grotesque Guardians',
    // 'Hespori',
    'The Hueycoatl',
    // 'The Inferno',
    // 'Kalphite Queen',
    // 'King Black Dragon',
    // 'Kraken',
    // 'Kree\'arra',
    // 'K\'ril Tsutsaroth',
    'The Leviathan',
    // 'The Mad Angel',
    'Maggot King',
    // 'Moons of Peril',
    'Nex',
    'The Nightmare',
    // 'Obor',
    'Phantom Muspah',
    // 'Royal Titans',
    // 'Sarachnis',
    // 'Scorpia',
    // 'Scurrius',
    // 'Shellbane Gryphon',
    // 'Skotizo',
    // 'Tempoross',
    // 'Thermonuclear Smoke Devil',
    'Vardorvis',
    'Venenatis and Spindel',
    'Vet\'ion and Calvar\'ion',
    // 'Vorkath',
    'The Whisperer',
    // 'Wintertodt',
    'Yama',
    // 'Zalcano',
    'Zulrah',


    //@todo - tormented demons clogs
    //@todo - gloughs experiments clogs

    //@todo - add slayer clogs (heart, gem, dwh, jaw)

    //@todo add revenants

    //@todo - add raids
],
itemIds = [
    29799, //name: 'Araxyte fang', quantity: 0 },
    27681, //name: 'Voidwaker hilt', quantity: 0 }
    13227, //name: 'Eternal crystal', quantity: 0 },
    13229, //name: 'Pegasian crystal', quantity: 0 },
    13231, //name: 'Primordial crystal', quantity: 0 },
    12819, //name: 'Elysian sigil', quantity: 0 },
    12823, //name: 'Spectral sigil', quantity: 0 },
    12827, //name: 'Arcane sigil', quantity: 0 },
    31088, //name: 'Avernic treads', quantity: 0 },
    31115, //name: 'Eye of Ayak (uncharged)', quantity: 0 },
    31109, //name: 'Mokhaiotl cloth', quantity: 0 },
    28321, //name: 'Eye of the Duke', quantity: 0 },
    28919, //name: 'Tonalztics of Ralos (uncharged)', quantity: 0 },
    23956, //name: 'Crystal armour seed', quantity: 0 },
    4207, //name: 'Crystal weapon seed', quantity: 0 },
    25859, //name: 'Enhanced crystal weapon seed', quantity: 0 },
    11812, //name: 'Bandos hilt', quantity: 0 },
    30070, //name: 'Dragon hunter wand', quantity: 0 },
    30066, //name: 'Tome of Earth (empty)', quantity: 0 },
    28325, //name: "Leviathan's lure", quantity: 0 },
    33634, //name: 'Elder venator fang', quantity: 0 }
    26370, //name: 'Ancient hilt', quantity: 0 }
    26372, //name: 'Nihil horn', quantity: 0 },
    26376, //name: 'Torva full helm (damaged)', quantity: 0 },
    26378, //name: 'Torva platebody (damaged)', quantity: 0 },
    26380, //name: 'Torva platelegs (damaged)', quantity: 0 },
    24417, //name: "Inquisitor's mace", quantity: 0 },
    24419, //name: "Inquisitor's great helm", quantity: 0 },
    24420, //name: "Inquisitor's hauberk", quantity: 0 },
    24421, //name: "Inquisitor's plateskirt", quantity: 0 },
    24422, //name: 'Nightmare staff', quantity: 0 },
    24514, //name: 'Volatile orb', quantity: 0 },
    24511, //name: 'Harmonised orb', quantity: 0 },
    24517, //name: 'Eldritch orb', quantity: 0 },
    27614, //name: 'Venator shard', quantity: 0 },
    28319, //name: "Executioner's axe head", quantity: 0 },
    27687, //name: 'Voidwaker gem', quantity: 0 }
    27684, //name: 'Voidwaker blade', quantity: 0 }
    28323, //name: "Siren's staff", quantity: 0 },
    30750, //name: 'Oathplate helm', quantity: 0 },
    30753, //name: 'Oathplate chest', quantity: 0 },
    30756, //name: 'Oathplate legs', quantity: 0 },
    13200, //name: 'Tanzanite mutagen', quantity: 0 },
    13201, //name: 'Magma mutagen', quantity: 0 },
    12932, //name: 'Magic fang', quantity: 0 },
    12927, //name: 'Serpentine visage', quantity: 0 },
    12922, //name: 'Tanzanite fang', quantity: 0 },
    6571, //name: 'Uncut onyx', quantity: 0 },
    
/*
raid items: 

  { id: 20997, name: 'Twisted bow', quantity: 0 },
  { id: 21003, name: 'Elder maul', quantity: 0 },
  { id: 21043, name: 'Kodai insignia', quantity: 0 },
  { id: 13652, name: 'Dragon claws', quantity: 0 },
  { id: 21018, name: 'Ancestral hat', quantity: 0 },
  { id: 21021, name: 'Ancestral robe top', quantity: 0 },
  { id: 21024, name: 'Ancestral robe bottom', quantity: 0 },
  { id: 21015, name: "Dinh's bulwark", quantity: 0 },
  { id: 21012, name: 'Dragon hunter crossbow', quantity: 0 },
  { id: 21000, name: 'Twisted buckler', quantity: 0 },



  { id: 34717, name: 'Obligator (uncharged)', quantity: 0 },
  { id: 34681, name: 'Ascension crossbows', quantity: 0 },
  { id: 34727, name: "Zorya's tome (uncharged)", quantity: 0 },
  { id: 34679, name: 'Horn of Bran', quantity: 0 },

  { id: 22486, name: 'Scythe of Vitur (uncharged)', quantity: 0 },
  { id: 22324, name: 'Ghrazi rapier', quantity: 0 },
  { id: 22481, name: 'Sanguinesti staff (uncharged)', quantity: 0 },
  { id: 22326, name: 'Justiciar faceguard', quantity: 0 },
  { id: 22327, name: 'Justiciar chestguard', quantity: 0 },
  { id: 22328, name: 'Justiciar legguards', quantity: 0 },

  { id: 27277, name: "Tumeken's shadow (uncharged)", quantity: 0 },
  { id: 25985, name: "Elidinis' ward", quantity: 0 },
  { id: 27226, name: 'Masori mask', quantity: 0 },
  { id: 27229, name: 'Masori body', quantity: 0 },
  { id: 27232, name: 'Masori chaps', quantity: 0 },

misc items:

  { id: 13576, name: 'Dragon warhammer', quantity: 0 },

slayer items:

  { id: 24268, name: 'Basilisk jaw', quantity: 0 },
  { id: 20724, name: 'Imbued heart', quantity: 0 },
  { id: 21270, name: 'Eternal gem', quantity: 0 },

revenant items:

  { id: 22542, name: "Viggora's chainmace (u)", quantity: 0 },
  { id: 22547, name: "Craw's bow (u)", quantity: 0 },
  { id: 22552, name: "Thammaron's sceptre (u)", quantity: 0 },

tormented demons

  { id: 29580, name: 'Tormented synapse', quantity: 0 },
  { id: 29574, name: 'Burning claw', quantity: 0 },

glough's experiments

  { id: 19529, name: 'Zenyte shard', quantity: 0 },
*/
],
tileMap = {
  "1": {
    "tileName": "6 crystal armour/crystal weapon seeds or 1 enhanced weapon seed",
    "value": 2
  },
  "2": {
    "tileName": "2 SRA pieces",
    "value": 4
  },
  "3": {
    "tileName": "3 Tormented Demon uniques (Synapse/Burning Claw any combination)",
    "value": 2
  },
  "4": {
    "tileName": "2 Zenytes",
    "value": 1
  },
  "5": {
    "tileName": "Dragon Hunter Wand or Tome of Earth from Huey",
    "value": 1
  },
  "6": {
    "tileName": "4 Venator shards",
    "value": 1
  },
  "7": {
    "tileName": "CoX unique (not prayer scroll)",
    "value": 3
  },
  "8": {
    "tileName": "ToB unique (not Avernic)",
    "value": 3
  },
  "9": {
    "tileName": "ToA unique (not Fang or Lightbearer)",
    "value": 3
  },
  "10": {
    "tileName": "TFA unique (not Rondash)",
    "value": 3
  },
  "11": {
    "tileName": "Any Nightmare unique",
    "value": 1
  },
  "12": {
    "tileName": "Any Yama unique minus Eternal Horn",
    "value": 2
  },
  "13": {
    "tileName": "Imbued Heart or Eternal Gem",
    "value": 4
  },
  "14": {
    "tileName": "Any Corp sigil",
    "value": 4
  },
  "15": {
    "tileName": "Get one of: Twisted Bow, Scythe, Shadow, or Obligator",
    "value": 4
  },
  "16": {
    "tileName": "Dragon Warhammer, Elder Maul, or BGS Hilt",
    "value": 2
  },
  "17": {
    "tileName": "Ralos",
    "value": 3
  },
  "18": {
    "tileName": "Nex - any unique (not vambraces)",
    "value": 2
  },
  "19": {
    "tileName": "3 Zulrah uniques (Magic Fang, Tanzanite Fang, Serpentine Helm, Onyx, or Mutagen)",
    "value": 2
  },
  "20": {
    "tileName": "Basilisk Jaw",
    "value": 1
  },
  "21": {
    "tileName": "2 crystals from Cerberus (not Smouldering Stone)",
    "value": 1
  },
  "22": {
    "tileName": "2 Voidwaker pieces",
    "value": 2
  },
  "23": {
    "tileName": "2 Doom uniques",
    "value": 4
  },
  "24": {
    "tileName": "Elder Venator Fang or Araxyte Fang",
    "value": 1
  },
  "25": {
    "tileName": "Revenant unique (Sceptre, Craw's Bow, or Viggora's)",
    "value": 4
  }
},
tileCountMap = {
    "1": {                                              //for tile # 1
      valuesMap: [6, 1],                                 //i.e. requires a change/difference/gained of 6 mapped to the key 'gauntletSeedsSum' OR requires a change/difference/gained of 1 mapped to the key 'enhandedSeedSum' to return as `hasCompleted: true`
      keysMap: ['gauntletSeedsSum', 'enhancedSeedSum']
    },
    "2": {                                              //for tile # 2 etc
      valuesMap: [2],                                   //i.e. a value 2 is required mapped to the two mapped to the key 0
      keysMap: [0]
    },
    "3":  {valuesMap: [3], keysMap: [0]},
    "4":  {valuesMap: [2], keysMap: [0]},
    "5":  {valuesMap: [1], keysMap: [0]},
    "6":  {valuesMap: [4], keysMap: [0]},
    "7":  {valuesMap: [1], keysMap: [0]},
    "8":  {valuesMap: [1], keysMap: [0]},
    "9":  {valuesMap: [1], keysMap: [0]},
    "10": {valuesMap:  [1], keysMap: [0]},
    "11": {valuesMap:  [1], keysMap: [0]},
    "12": {valuesMap:  [1], keysMap: [0]},
    "13": {valuesMap:  [1], keysMap: [0]},
    "14": {valuesMap:  [1], keysMap: [0]},
    "15": {valuesMap:  [1], keysMap: [0]},
    "16": {valuesMap:  [1], keysMap: [0]},
    "17": {valuesMap:  [1], keysMap: [0]},
    "18": {valuesMap:  [1], keysMap: [0]},
    "19": {valuesMap:  [3], keysMap: [0]},
    "20": {valuesMap:  [1], keysMap: [0]},
    "21": {valuesMap:  [2], keysMap: [0]},
    "22": {valuesMap:  [2], keysMap: [0]},
    "23": {valuesMap:  [2], keysMap: [0]},
    "24": {valuesMap:  [1], keysMap: [0]},
    "25": {valuesMap:  [1], keysMap: [0]}
},
/*
tileRequirements = {
    "1": (data) => {

       return (data[0] ?? 0) >= 6 || (data[1] ?? 0) >= 1
    },
    "2": (data) => {
        return data[0] >= 2
    },
    "3": (data) =>  (data[0] ?? 0) >= 3,
    "4": (data) =>  (data[0] ?? 0) >= 2,
    "5": (data) =>  (data[0] ?? 0) >= 1,
    "6": (data) =>  (data[0] ?? 0) >= 4,
    "7": (data) =>  (data[0] ?? 0) >= 1,
    "8": (data) =>  (data[0] ?? 0) >= 1,
    "9": (data) =>  (data[0] ?? 0) >= 1,
    "10": (data) => ( data[0] ?? 0) >= 1,
    "11": (data) => ( data[0] ?? 0) >= 1,
    "12": (data) => ( data[0] ?? 0) >= 1,
    "13": (data) => ( data[0] ?? 0) >= 1,
    "14": (data) => ( data[0] ?? 0) >= 1,
    "15": (data) => ( data[0] ?? 0) >= 1,
    "16": (data) => ( data[0] ?? 0) >= 1,
    "17": (data) => ( data[0] ?? 0) >= 1,
    "18": (data) => ( data[0] ?? 0) >= 1,
    "19": (data) => ( data[0] ?? 0) >= 3,
    "20": (data) => ( data[0] ?? 0) >= 1,
    "21": (data) => ( data[0] ?? 0) >= 2,
    "22": (data) => ( data[0] ?? 0) >= 2,
    "23": (data) => ( data[0] ?? 0) >= 2,
    "24": (data) => ( data[0] ?? 0) >= 1,
    "25": (data) => ( data[0] ?? 0) >= 1
},
*/
usersToGetFromRuneProfile = [
  'not mythic',
  'mor-ul-rick',
  'zuk season',
  'zlik',
  'blindingfury',
  'f3 dagger92',
  //
  'shoresy nla',
  'shid pantly',
  'doxus',
  'mahooki',
  'smol heredih',
  //
  'sawyer 07',
  'editz',
  'steepled01',
  'jirb',
  'raddude6667',
],
teams = [
  [
    'zuk season',
    'not mythic',
    'f3 dagger 92',
    'blindingfury',
    'mor-ul-rick',
    'zlik'
  ],
  [
    'doxus',
    'smol heredih',
    'mahooki',
    'shid pantly',
    'shoresy nla'
  ],
  [
    'editz',
    'halfaplanet',
    'jirb',
    'raddude6667',
    'sawyer 07',
    'steepled01'
  ]
],
teamNames = ["Andrew", "Shoresy", 'Randy'];  


module.exports = {
    bingoBosses,
    itemIds,
    tileMap,
    teams,
    teamNames,
    tileCountMap,
    usersToGetFromRuneProfile,
}
