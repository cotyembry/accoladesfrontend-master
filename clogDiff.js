const fs = require("fs");
const path = require("path");

const { generateBingoPng } = require("./generate-bingo.cjs");
async function readJsonFile(filePath) {
  const absolutePath = path.resolve(filePath);
  const text = fs.readFileSync(absolutePath, "utf8");

  return JSON.parse(text);
}

let bingoBosses = [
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
];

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


  { id: 13576, name: 'Dragon warhammer', quantity: 0 },

  { id: 24268, name: 'Basilisk jaw', quantity: 0 },
  { id: 20724, name: 'Imbued heart', quantity: 0 },
  { id: 21270, name: 'Eternal gem', quantity: 0 },

  { id: 22542, name: "Viggora's chainmace (u)", quantity: 0 },
  { id: 22547, name: "Craw's bow (u)", quantity: 0 },
  { id: 22552, name: "Thammaron's sceptre (u)", quantity: 0 },

  { id: 22542, name: "Viggora's chainmace (u)", quantity: 0 },
  { id: 22547, name: "Craw's bow (u)", quantity: 0 },
  { id: 22552, name: "Thammaron's sceptre (u)", quantity: 0 },

  { id: 29580, name: 'Tormented synapse', quantity: 0 },
  { id: 29574, name: 'Burning claw', quantity: 0 },

  { id: 19529, name: 'Zenyte shard', quantity: 0 },
*/

async function getObjectFromData(dataArray) {

    // console.log(JSON.stringify(dataArray))
    let allUsers = [];

    
    
    let logged = false;
    for (userData of dataArray) {
        // console.log(userData);
        let {username, data} = userData,
        {tabs = []} = data;
        
        let bossQuantities = {};

        for (tabObject of tabs) {
            if (tabObject.hasOwnProperty('name') && tabObject.name === 'Bosses') {
                let {pages = []} = tabObject;
                
                
                //
                for (bossObject of pages) {
                    let {name = '', items = []} = bossObject,
                        sum = 0,
                        gauntletSeedsSum = 0,
                        enhancedSeedSum = 0,
                        sraSum = 0,
                        hueyWandSum = 0,
                        hueyTomeSum = 0,
                        muspahSum = 0,
                        nightmareSum = 0,
                        yamaSum = 0,
                        corpSum = 0,
                        graardorSum = 0,
                        ralosSum = 0,
                        nexHiltSum = 0,
                        nihilHornSum = 0,
                        torvaHelmSum = 0,
                        torvaBodySum = 0,
                        torvaLegsSum = 0,
                        onyxSum = 0,
                        tanzFangSum = 0,
                        magicFangSum = 0,
                        serpSum = 0,
                        mutagenSum = 0,
                        pegasionSum = 0,
                        eternalSum = 0,
                        primSum = 0,
                        hiltSum = 0,
                        gemSum = 0,
                        bladeSum = 0,
                        treadsSum = 0,
                        ayakSum = 0,
                        clothSum = 0,
                        araxxorFangSum = 0,
                        maggotKingFangSum = 0;

                    //
                    if (bingoBosses.includes(name)) {
                        for (item of items) {
                            let {id, quantity} = item;
                            // if (itemIds.includes(id)) {
                                if (id === 23956 || id === 4207) {
                                    gauntletSeedsSum = gauntletSeedsSum + quantity;
                                }
                                else if (id === 25859) {
                                    enhancedSeedSum = enhancedSeedSum + quantity;
                                }
                                if (id === 28325 || id === 28319 || id === 28321 || id === 28323) {
                                    sraSum = sraSum + quantity;
                                }
                                if (id === 30070) {
                                    hueyWandSum = hueyWandSum + quantity;
                                }
                                else if (id === 30066) {
                                    hueyTomeSum = hueyTomeSum + quantity;
                                }
                                if (id === 27614) {
                                    muspahSum = muspahSum + quantity;
                                }
                                if (id === 24417 || id === 24419 || id === 24420 || id === 24421 || id === 24422 || id === 24514 || id === 24511 || id === 24517) {
                                    nightmareSum = nightmareSum + quantity;
                                }
                                if (id === 30750 || id === 30753 || id === 30756) {
                                    yamaSum = yamaSum + quantity;
                                }
                                if (id === 12819 || id === 12823 || id === 12827) {
                                    corpSum = corpSum + quantity;
                                }
                                if (id === 11812) {
                                    graardorSum = graardorSum + quantity;
                                }
                                if (id === 28919) {
                                    ralosSum = ralosSum + quantity;
                                }
                                if (id === 26370) {
                                    nexHiltSum = nexHiltSum + quantity;
                                }
                                else if (id === 26372) {
                                    nihilHornSum = nihilHornSum + quantity;
                                }
                                else if (id === 26376) {
                                    torvaHelmSum = torvaHelmSum + quantity;
                                }
                                else if (id === 26378) {
                                    torvaBodySum = torvaBodySum + quantity;
                                }
                                else if (id === 26380) {
                                    torvaLegsSum = torvaLegsSum + quantity;
                                }
                                if (id === 13200 || id === 13201) {
                                    mutagenSum = mutagenSum + quantity
                                }
                                else if (id === 12932) {
                                    magicFangSum = magicFangSum + quantity;
                                }
                                else if (id === 12927) {
                                    serpSum = serpSum + quantity;
                                }
                                else if (id === 12922) {
                                    tanzFangSum = tanzFangSum + quantity;
                                }
                                else if (id === 6571) {
                                    onyxSum = onyxSum + quantity;
                                }
                                if (id === 13227) {
                                    eternalSum = eternalSum + quantity;
                                }
                                else if(id === 13229) {
                                    pegasionSum = pegasionSum + quantity;
                                }
                                else if (id === 13231) {
                                    primSum = primSum + quantity;
                                }
                                if (id === 27681) {
                                    hiltSum = hiltSum + quantity;
                                }
                                else if (id === 27687) {
                                    gemSum = gemSum + quantity;
                                }
                                else if (id === 27684) {
                                    bladeSum = bladeSum + quantity;
                                }
                                if (id === 31088) {
                                    treadsSum = treadsSum + quantity;
                                }
                                else if (id === 31115) {
                                    ayakSum = ayakSum + quantity;
                                }
                                else if (id === 31109) {
                                    clothSum = clothSum + quantity;
                                }
                                if (id === 29799) {
                                    araxxorFangSum = araxxorFangSum + quantity;
                                }
                                else if (id === 33634) {
                                    maggotKingFangSum = maggotKingFangSum + quantity;
                                }
                                
                            // }


                        }
                    }
                    //
                    
                    if (name === 'The Gauntlet') {
                        bossQuantities[1] = {
                            gauntletSeedsSum,
                            enhancedSeedSum
                        };
                    }
                    else if (name === 'Vardorvis' || name === 'The Leviathan' || name === 'Duke' || name === 'The Whisperer') {
                         if (bossQuantities.hasOwnProperty(2) === false) bossQuantities[2] = 0;
                        bossQuantities[2] += sraSum;
                    }
                    else if (name === 'The Hueycoatl') {
                        if (bossQuantities.hasOwnProperty(5) === false) bossQuantities[5] = 0;
                        bossQuantities[5] = hueyTomeSum + hueyWandSum;
                    }
                    else if (name === 'Phantom Muspah') {
                        if (bossQuantities.hasOwnProperty(6) === false) bossQuantities[6] = 0;
                        bossQuantities[6] = muspahSum;
                    }
                    else if (name === 'The Nightmare') {
                        if (bossQuantities.hasOwnProperty(11) === false) bossQuantities[11] = 0;
                        bossQuantities[11] = nightmareSum;
                    }
                    else if (name === 'Yama') {
                        if (bossQuantities.hasOwnProperty(12) === false) bossQuantities[12] = 0;
                        bossQuantities[12] = yamaSum;
                    }
                    else if (name === 'Corporeal Beast') {
                        if (bossQuantities.hasOwnProperty(14) === false) bossQuantities[14] = 0;
                        bossQuantities[14] = corpSum;
                    }
                    else if (name === 'General Graardor') {
                        if (bossQuantities.hasOwnProperty(16) === false) bossQuantities[16] = 0;
                        bossQuantities[16] = graardorSum;
                    }
                    else if (name === 'Fortis Colosseum') {
                        if (bossQuantities.hasOwnProperty(17) === false) bossQuantities[17] = 0;
                        bossQuantities[17] = ralosSum;
                    }
                    else if (name === 'Nex') {
                        if (bossQuantities.hasOwnProperty(18) === false) bossQuantities[18] = 0;
                        bossQuantities[18] = nexHiltSum + nihilHornSum + torvaHelmSum + torvaBodySum + torvaLegsSum;
                    }
                    else if (name === 'Zulrah') {
                        if (bossQuantities.hasOwnProperty(19) === false) bossQuantities[19] = 0;
                        bossQuantities[19] = tanzFangSum + magicFangSum + serpSum + onyxSum + mutagenSum;
                    }
                    else if (name === 'Cerberus') {
                        if (bossQuantities.hasOwnProperty(21) === false) bossQuantities[21] = 0;
                        bossQuantities[21] = pegasionSum + eternalSum + primSum;
                    }
                    else if (name === 'Voidwaker gem' || name === 'Voidwaker blade' || name === 'Voidwaker hilt') {
                        if (bossQuantities.hasOwnProperty(22) === false) bossQuantities[22] = 0;
                        bossQuantities[22] += hiltSum + gemSum + bladeSum;
                    }
                    else if (name === 'Doom of Mokhaiotl') {
                        if (bossQuantities.hasOwnProperty(23) === false) bossQuantities[23] = 0;
                        bossQuantities[23] = treadsSum + ayakSum + clothSum;
                    }
                    else if (name === 'Araxxor' || name === 'Maggot King') {
                        if (bossQuantities.hasOwnProperty(24) === false) bossQuantities[24] = 0;
                        bossQuantities[24] = araxxorFangSum + maggotKingFangSum;
                    }
                }
                
            }
            else if (tabObject.hasOwnProperty('name') && tabObject.name === 'Raids') {
                let megarareSum = 0,
                    coxUniqueSum = 0,
                    tfaUniqueSum = 0,
                    tobUniqueSum = 0,
                    toaUniqueSum = 0,
                    elderMaulSum = 0;

                let {pages = []} = tabObject;
                for (raid of pages) {
                    let {name: raidName} = raid,
                        {items = []} = raid;

                    for (item of items) {
                        let {id, quantity = 0,} = item;
                        if (id === 20997 || id === 34717 || id === 22486 || id === 27277) {   //tbow, obligator, scythe, shadow
                            megarareSum = megarareSum + quantity;
                        }
                        if (id === 20997 || id === 21003 || id === 21043 || id === 13652 || id === 21018 || id === 21021 || id === 21024 || id === 21015 || id === 21012 || id === 21000) {
                            //chambers
                            coxUniqueSum = coxUniqueSum + quantity;
                        }
                        if (id === 34717 || id === 34681 || id === 34727 || id === 34679) {
                            tfaUniqueSum = tfaUniqueSum + quantity;
                        }
                        if (id === 22486 || id === 22324 || id === 22481 || id === 22326 || id === 22327 || id === 22328) {
                            tobUniqueSum = tobUniqueSum + quantity;
                        }
                        if (id === 27277 || id === 25985 || id === 27226 || id === 27229 || id === 27232) {
                            toaUniqueSum = toaUniqueSum + quantity;
                        }
                        if (id === 21003) {
                            elderMaulSum = quantity;
                        }

                    }
                }
                if (bossQuantities.hasOwnProperty(16) === false) bossQuantities[16] = 0;
                if (bossQuantities.hasOwnProperty(7) === false) bossQuantities[7] = 0;
                if (bossQuantities.hasOwnProperty(8) === false) bossQuantities[8] = 0;
                if (bossQuantities.hasOwnProperty(9) === false) bossQuantities[9] = 0;
                if (bossQuantities.hasOwnProperty(10) === false) bossQuantities[10] = 0;
                if (bossQuantities.hasOwnProperty(15) === false) bossQuantities[15] = 0;
                if (bossQuantities.hasOwnProperty(16) === false) bossQuantities[16] = 0;
                bossQuantities[7] = coxUniqueSum;
                bossQuantities[8] = tobUniqueSum;
                bossQuantities[9] = toaUniqueSum;
                bossQuantities[10] = tfaUniqueSum;
                bossQuantities[15] = megarareSum;
                bossQuantities[16] = bossQuantities[16] + elderMaulSum;
            }
            else if (tabObject.hasOwnProperty('name') && tabObject.name === 'Other') {
                let {pages = []} = tabObject,
                    dragonwarhammerSum = 0,
                    jawSum = 0,
                    imbuedHeartSum = 0,
                    eternalGemSum = 0,
                    revWeaponSum = 0,
                    tdSum = 0,
                    demGorrillasSum = 0;
                //
                for (page of pages) {
                    let {name, items = [],} = page;
                   
                    if (name === 'Miscellaneous') {
                        for (item of items) {
                            let {id, quantity = 0,} = item;
                            if (id === 13576) {
                                dragonwarhammerSum = quantity;
                            }
                        }
                    }
                    else if (name === 'Slayer') {
                        for (item of items) {
                            let {id, quantity = 0,} = item;
                            if (id === 24268) {
                                jawSum = quantity;
                            }
                            if (id === 20724) {
                                imbuedHeartSum = quantity;
                            }
                            if (id === 21270) {
                                eternalGemSum = quantity;
                            }
                        }
                    }
                    else if (name === 'Revenants') {
                        for (item of items) {
                            let {id, quantity = 0,} = item;
                            if (id === 22542 || id === 22547 || id === 22552) {
                                revWeaponSum = revWeaponSum + quantity;
                            }
                        }
                    }
                    else if (name === 'Tormented Demons') {
                        for (item of items) {
                            let {id, quantity = 0,} = item;
                            if (id === 29580 || id === 29574) {
                                tdSum = tdSum + quantity;
                            }
                        }
                    }
                    else if (name === 'Glough\'s Experiments') {
                        for (item of items) {
                            let {id, quantity = 0,} = item;
                            if (id === 19529) {
                                demGorrillasSum = demGorrillasSum + quantity;
                            }
                        }
                    }
                }
                //
                if (bossQuantities.hasOwnProperty(3) === false) bossQuantities[3] = 0;
                if (bossQuantities.hasOwnProperty(4) === false) bossQuantities[4] = 0;
                if (bossQuantities.hasOwnProperty(13) === false) bossQuantities[13] = 0;
                if (bossQuantities.hasOwnProperty(16) === false) bossQuantities[16] = 0;
                if (bossQuantities.hasOwnProperty(20) === false) bossQuantities[20] = 0;
                if (bossQuantities.hasOwnProperty(25) === false) bossQuantities[25] = 0;
                bossQuantities[3] = bossQuantities[3] + tdSum;
                bossQuantities[4] = bossQuantities[4] + demGorrillasSum;
                bossQuantities[13] = bossQuantities[13] + imbuedHeartSum + eternalGemSum;
                bossQuantities[16] = bossQuantities[16] + dragonwarhammerSum;
                bossQuantities[20] = bossQuantities[20] + jawSum;
                bossQuantities[25] = bossQuantities[25] + revWeaponSum;

                //
            }
        }
        // console.log(username, bossQuantities)
        allUsers.push({username, data: bossQuantities});
    }

    return allUsers;
}

function compareJson(json1, json2) {
    const result = {};

    // Convert username arrays into lookup objects.
    const toLookup = (json) => {
        if (Array.isArray(json)) {
            return Object.fromEntries(
                json.map(player => [player.username, player.data])
            );
        }

        return json;
    };

    const first = toLookup(json1);
    const second = toLookup(json2);

    // Only compare usernames present in both JSON objects.
    for (const username of Object.keys(first)) {
        if (!second[username]) continue;

        result[username] = {};

        const data1 = first[username];
        const data2 = second[username];

        // Compare each corresponding tile.
        for (const tile of Object.keys(data1)) {
            const value1 = data1[tile];
            const value2 = data2[tile];

            // Handle nested tile 1 data.
            if (typeof value1 === "object" && value1 !== null) {
                result[username][tile] = {};

                for (const key of Object.keys(value1)) {
                    const difference =
                        value1[key] - (value2?.[key] ?? 0);

                    if (difference !== 0) {
                        result[username][tile][key] = difference;
                    }
                }

                if (Object.keys(result[username][tile]).length === 0) {
                    delete result[username][tile];
                }
            } else {
                const difference = value1 - (value2 ?? 0);

                if (difference !== 0) {
                    result[username][tile] = difference;
                }
            }
        }

        // Remove usernames with no differences.
        if (Object.keys(result[username]).length === 0) {
            delete result[username];
        }
    }

    return result;
}

// Add tile names to comparison results.
function addTileNames(comparison, tileDefinitions) {
    const result = {};

    for (const [username, tiles] of Object.entries(comparison)) {
        result[username] = {};

        for (const [tileNumber, difference] of Object.entries(tiles)) {
            const tileDefinition = tileDefinitions[tileNumber];

            if (!tileDefinition) continue;

            if (typeof difference === "object" && difference !== null) {
                result[username][tileNumber] = {
                    ...difference,
                    tileName: tileDefinition.tileName
                };
            } else {
                result[username][tileNumber] = {
                    difference: difference,
                    tileName: tileDefinition.tileName
                };
            }
        }
    }

    return result;
}

let tileMap = {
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
};


function addCompletionStatus(diffedJson, tileRequirements) {
    const result = {};

    for (const [username, tiles] of Object.entries(diffedJson)) {
        result[username] = {};

        for (const [tileNumber, tileData] of Object.entries(tiles)) {
            const requirement = tileRequirements[tileNumber];

            if (!requirement) {
                result[username][tileNumber] = {
                    ...tileData,
                    hasCompleted: false
                };
                continue;
            }

            // Tile 1 has multiple nested item counters.
            // Other tiles have a single numeric difference.
            const progress =
                typeof tileData === "object" && tileData !== null
                    ? tileData
                    : tileData.difference ?? 0;

            const hasCompleted = requirement(progress);

            result[username][tileNumber] = {
                ...(
                    typeof tileData === "object" && tileData !== null
                        ? tileData
                        : { difference: tileData.difference }
                ),
                hasCompleted
            };
        }
    }

    return result;
}



function combineTeams(playerDataTemp, teams, teamNames) {
    let playerData = playerDataTemp;
    if (typeof playerDataTemp === 'string'){
        playerData = JSON.parse(playerDataTemp);
    }
    // let playerData = JSON.parse(playerData2);
    // let playerData = JSON.parse(JSON.stringify(playerData2));
    

    // console.log(playerData);
    // if (typeof playerData === 'string') {
    //     console.log(playerData)
    // }
    
    if (teams.length !== teamNames.length) {
        throw new Error("Teams and teamNames must have the same length.");
    }

    


    // Create a case-insensitive username lookup
    const playerLookup = new Map(
        playerData.map(player => [
            player.username.trim().toLowerCase(),
            player.data
        ])
    );

    // Recursively add numeric values, including nested objects
    function addData(target, source) {
        for (const key of Object.keys(source)) {
            const value = source[key];

            if (typeof value === "number") {
                target[key] = (target[key] || 0) + value;
            } 
            else if (value && typeof value === "object" && !Array.isArray(value)) {
                if (!target[key]) {
                    target[key] = {};
                }

                addData(target[key], value);
            }
        }

        return target;
    }

    const combinedTeams = {};

    teams.forEach((teamMembers, index) => {
        const teamName = teamNames[index];

        combinedTeams[teamName] = {};

        teamMembers.forEach(username => {
            const playerData = playerLookup.get(
                username.trim().toLowerCase()
            );

            // Skip usernames that aren't found
            if (!playerData) return;

            addData(combinedTeams[teamName], playerData);
        });
    });

    return combinedTeams;
}


/*function addTeamCompletion(combinedTeams, tileRequirements) {
    const results = {};

    for (const [teamName, teamData] of Object.entries(combinedTeams)) {
        results[teamName] = {};

        for (const [tileNumber, tileData] of Object.entries(teamData)) {
            const requirement = tileRequirements[tileNumber];

            // Copy tile data without modifying the original
            const updatedTileData =
                typeof tileData === "object" && tileData !== null
                    ? { ...tileData }
                    : { difference: tileData };

            // Evaluate tile requirement
            updatedTileData.hasCompleted = requirement
                ? requirement(tileData)
                : false;

            results[teamName][tileNumber] = updatedTileData;
        }
    }

    return results;
}*/

function addTeamCompletion(combinedTeams, tileRequirements) {
    const results = {};

    for (const [teamName, teamData] of Object.entries(combinedTeams)) {
        results[teamName] = {};

        // Ensure all 25 tiles exist
        for (let i = 1; i <= 25; i++) {
            const tileNumber = String(i);
            const tileData = teamData[tileNumber] ?? 0;

            const updatedTileData =
                typeof tileData === "object" && tileData !== null
                    ? { ...tileData }
                    : { difference: tileData };

            updatedTileData.hasCompleted =
                tileRequirements[tileNumber]
                    ? tileRequirements[tileNumber](tileData)
                    : false;

            results[teamName][tileNumber] = updatedTileData;
        }
    }

    return results;
}



const tileRequirements = {
    "1": (data) =>
        (data.gauntletSeedsSum ?? 0) >= 6 ||
        (data.enhancedSeedSum ?? 0) >= 1,

    "2": (data) => {
            
        return data >= 2
        
    },
    "3": (data) => data >= 3,
    "4": (data) => data >= 2,
    "5": (data) => data >= 1,
    "6": (data) => data >= 4,
    "7": (data) => data >= 1,
    "8": (data) => data >= 1,
    "9": (data) => data >= 1,
    "10": (data) => data >= 1,
    "11": (data) => data >= 1,
    "12": (data) => data >= 1,
    "13": (data) => data >= 1,
    "14": (data) => data >= 1,
    "15": (data) => data >= 1,
    "16": (data) => data >= 1,
    "17": (data) => data >= 1,
    "18": (data) => data >= 1,
    "19": (data) => data >= 3,
    "20": (data) => data >= 1,
    "21": (data) => data >= 2,
    "22": (data) => data >= 2,
    "23": (data) => data >= 2,
    "24": (data) => data >= 1,
    "25": (data) => data >= 1
};

let teams = [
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
    ];
    const teamNames = ["Andrew", "Shoresy", 'Randy'];

async function getCurrentLogs() {
    let users = [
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
			allClogs = [];

		// 

		// for (let i = 0; i < users.length; i++) {
			// let username = users[i];
			let test = false;
		for (const username of users) {
			
			let res = await fetch(
				`https://api.runeprofile.com/v1/accounts/${username}/collection-log`
			);
			

			const reader = res.body.getReader();
			const decoder = new TextDecoder();
			let fullText = '';

			while (true) {
				const { value, done } = await reader.read();

				if (done) break;

				const text = decoder.decode(value, { stream: true });

				// console.log(text);
				// allClogs.push({username, data: text});
				// if (test === false) console.log(text); test = true;
				// allClogs['username'] = username;
				// allClogs.push({username, data: text});
				fullText = fullText + text;
			}

			allClogs.push({username, data: JSON.parse(fullText)});
			//
		}

		// console.log(allClogs)
		// downloadFile(JSON.stringify(allClogs), 'collectionlogs.json');
		const dateTime = new Date()
			.toLocaleString("sv-SE")
			.replace(" ", "_")
			.replace(/:/g, "-");
		//
        // console.log('before return:', {allClogs})
        //
		return JSON.stringify(allClogs);
}

async function getBase64BingoBoardCompletion() {
    // const dataArray = await readJsonFile("./clog1.json");
    // let allUsersDataBeforeCompetitionStart = await getObjectFromData("C:/Developer/Accolades/accoladesfrontend-master/clog1.json");
    // let allUsersCurrentData = await getObjectFromData("C:/Developer/Accolades/accoladesfrontend-master/clog2.json");
    

    const dataArray = await readJsonFile("./beforeCompetitionStart.json");

    // console.log(JSON.stringify(dataArray));


    let allUsersDataBeforeCompetitionStart = await getObjectFromData(dataArray);
    // let allUsersCurrentDataWorks = await getObjectFromData("./currentClogs.json");

    // console.log('1', allUsersDataBeforeCompetitionStart);

    let currentLogs = await getCurrentLogs();


    let allUsersCurrentData = await getObjectFromData(JSON.parse(currentLogs));

    // console.log(typeof allUsersCurrentDataWorks);

    // console.log(allUsersCurrentData);


    // console.log(JSON.stringify(allUsersCurrentData, null, 4));

    // console.log(allUsersCurrentData)

    // return '';
    const differences = compareJson(combineTeams(JSON.stringify(allUsersCurrentData), teams, teamNames), combineTeams(allUsersDataBeforeCompetitionStart, teams, teamNames));

    const completedResults = addTeamCompletion(differences, tileRequirements)

    // await generateBingoPng(completedResults, "./team-bingo-boards.png");
    const base64Image = await generateBingoPng(completedResults);

    // console.log(base64Image)

    return base64Image;
    // console.log(JSON.stringify(diffsWithTileNames, null, 2));
    // console.log(JSON.stringify(completedResults, null, 4));

}


module.exports = getBase64BingoBoardCompletion;