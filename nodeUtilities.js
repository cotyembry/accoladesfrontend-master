
const fs = require("fs");
const path = require("path");
const {bingoBosses, itemIds, tileCountMap} = require('./constants.js');


module.exports.readJsonFile = async function readJsonFile(filePath) {
  const absolutePath = path.resolve(filePath);
  const text = fs.readFileSync(absolutePath, "utf8");

  return JSON.parse(text);
}

module.exports.compareJson = function compareJson(json1, json2) {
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

module.exports.saveBase64Image = function saveBase64Image(base64String, filename) {
    // Remove the data URI prefix if present.
    const cleanBase64 = base64String.replace(
        /^data:image\/\w+;base64,/,
        ""
    );

    // Convert Base64 to a buffer.
    const imageBuffer = Buffer.from(cleanBase64, "base64");

    // Save the image.
    const filePath = path.resolve(filename);

    fs.writeFileSync(filePath, imageBuffer);

    return filePath;
}

module.exports.combineTeams = function combineTeams(playerDataTemp, teams, teamNames) {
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

module.exports.addTeamCompletion = function addTeamCompletion(combinedTeams, tileKeys) {
    const results = {};

    for (const [teamName, teamData] of Object.entries(combinedTeams)) {
        results[teamName] = {};

        // Ensure all 25 tiles exist.
        for (let i = 1; i <= 25; i++) {
            const tileNumber = String(i);
            const tileData = teamData[tileNumber] ?? 0;

            const updatedTileData =
                typeof tileData === "object" && tileData !== null
                    ? { ...tileData }
                    : { difference: tileData };

            const tileConfig = tileKeys[tileNumber];

            let hasCompleted = false;

            if (
                tileConfig &&
                Array.isArray(tileConfig.valuesMap) &&
                Array.isArray(tileConfig.keysMap)
            ) {
                hasCompleted = tileConfig.keysMap.some((key, index) => {
                    const requiredValue = tileConfig.valuesMap[index];

                    const currentValue =
                        typeof tileData === "object" && tileData !== null
                            ? tileData[key] ?? 0
                            : key === 0
                                ? tileData
                                : 0;

                    return currentValue >= requiredValue;
                });
            }

            updatedTileData.hasCompleted = hasCompleted;

            results[teamName][tileNumber] = updatedTileData;
        }
    }

    return results;
}




module.exports.getCurrentLogs = async function getCurrentLogs(usersToGetFromRuneProfile) {
    let allClogs = [];

		// 

		// for (let i = 0; i < users.length; i++) {
			// let username = users[i];
			let test = false;
		for (const username of usersToGetFromRuneProfile) {
			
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

module.exports.getObjectFromData = async function getObjectFromData(dataArray) {

    // console.log(JSON.stringify(dataArray))
    let allUsers = [];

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
                    else if (name === "Vet'ion and Calvar'ion") {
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
module.exports.generateTeamFractionsReusable = function generateTeamFractionsReusable(teamData, tileConfig) {
    if (!teamData || typeof teamData !== "object") {
        throw new TypeError("teamData must be an object.");
    }

    if (!tileConfig || typeof tileConfig !== "object") {
        throw new TypeError("tileConfig must be an object.");
    }

    const output = {};

    for (const [teamName, teamTiles] of Object.entries(teamData)) {
        output[teamName] = {};

        for (const [tileNumber, config] of Object.entries(tileConfig)) {
            const tileData = teamTiles[tileNumber] || {};
            const valuesMap = config.valuesMap || [];

            const tileResult = {};

            for (let i = 0; i < valuesMap.length; i++) {
                const denominator = Number(valuesMap[i]) || 0;
                const numerator = Number(tileData[i]) || 0;

                tileResult[i] = `${numerator}/${denominator}`;
            }

            output[teamName][tileNumber] = tileResult;
        }
    }

    return output;
};

module.exports.addHasCompleted = function addHasCompleted(fractionData) {
    if (!fractionData || typeof fractionData !== "object") {
        throw new TypeError("fractionData must be an object.");
    }

    const output = {};

    for (const [teamName, teamTiles] of Object.entries(fractionData)) {
        output[teamName] = {};

        for (let tileNumber = 1; tileNumber <= 25; tileNumber++) {
            const tileData = teamTiles[tileNumber] || {};

            let hasCompleted = false;

            for (const fraction of Object.values(tileData)) {
                if (typeof fraction !== "string") continue;

                const [numerator, denominator] = fraction
                    .split("/")
                    .map(Number);

                if (
                    Number.isFinite(numerator) &&
                    Number.isFinite(denominator) &&
                    denominator > 0 &&
                    numerator >= denominator
                ) {
                    hasCompleted = true;
                    break;
                }
            }

            output[teamName][tileNumber] = {
                ...tileData,
                hasCompleted
            };
        }
    }

    return output;
};

module.exports.generateTeamFractions = function generateTeamFractions(teamData, tileCountMap) {
    const result = {};

    for (const [teamName, tiles] of Object.entries(teamData || {})) {
        result[teamName] = {};

        for (const [tileNumber, tileData] of Object.entries(tiles || {})) {
            const requirement = tileCountMap[tileNumber];

            if (!requirement) continue;

            const { valuesMap, keysMap } = requirement;

            if (
                !Array.isArray(valuesMap) ||
                !Array.isArray(keysMap) ||
                valuesMap.length !== keysMap.length
            ) {
                continue;
            }

            const tileFractions = {};

            for (let i = 0; i < valuesMap.length; i++) {
                const itemKey = keysMap[i];
                const denominator = valuesMap[i];

                const numerator =
                    itemKey === 0
                        ? (typeof tileData === "number" ? tileData : 0)
                        : (tileData?.[itemKey] ?? 0);

                tileFractions[itemKey] = `${numerator}/${denominator}`;
            }

            result[teamName][tileNumber] = tileFractions;
        }
    }

    return result;
}
module.exports.formatRuneProfileData = function formatRuneProfileData(runeProfileData, tileConfig) {
    if (!Array.isArray(runeProfileData)) {
        throw new TypeError("runeProfileData must be an array.");
    }

    if (!tileConfig || typeof tileConfig !== "object") {
        throw new TypeError("tileConfig must be an object.");
    }

    const output = {};

    for (const player of runeProfileData) {
        const username = player.username;

        if (!username || !player.data?.tabs) {
            continue;
        }

        const itemTotals = {};

        // Collect item quantities across every tab and page.
        for (const tab of player.data.tabs) {
            for (const page of tab.pages || []) {
                for (const item of page.items || []) {
                    if (!item.name) continue;

                    itemTotals[item.name] =
                        (itemTotals[item.name] || 0) +
                        (Number(item.quantity) || 0);
                }
            }
        }

        output[username] = {};

        for (const [tileNumber, config] of Object.entries(tileConfig)) {
            const {
                itemNames = []
            } = config;

            // Support both nested and flat itemNames arrays.
            const itemGroups = Array.isArray(itemNames[0])
                ? itemNames
                : [itemNames];

            const tileResult = {};

            for (let i = 0; i < itemGroups.length; i++) {
                const groupItems = itemGroups[i] || [];

                const total = groupItems.reduce((sum, itemName) => {
                    return sum + (itemTotals[itemName] || 0);
                }, 0);

                // Output key is the index of the item group.
                tileResult[i] = total;
            }

            output[username][tileNumber] = tileResult;
        }
    }

    return output;
};

module.exports.groupTeamTotals = function groupTeamTotals(playerData, teams, teamNames) {
    if (!playerData || typeof playerData !== "object") {
        throw new TypeError("playerData must be an object.");
    }

    if (!Array.isArray(teams)) {
        throw new TypeError("teams must be an array.");
    }

    if (!Array.isArray(teamNames)) {
        throw new TypeError("teamNames must be an array.");
    }

    if (teams.length !== teamNames.length) {
        throw new Error("The number of teams must match the number of team names.");
    }

    const output = {};

    for (let i = 0; i < teams.length; i++) {
        const teamName = teamNames[i];
        const teamMembers = teams[i];

        if (!teamName || !Array.isArray(teamMembers)) {
            continue;
        }

        output[teamName] = {};

        for (const username of teamMembers) {
            const playerTiles = playerData[username];

            // Skip players that aren't present in the input data.
            if (!playerTiles) continue;

            for (const [tileNumber, tileData] of Object.entries(playerTiles)) {
                if (!output[teamName][tileNumber]) {
                    output[teamName][tileNumber] = {};
                }

                for (const [index, value] of Object.entries(tileData)) {
                    const quantity = Number(value) || 0;

                    output[teamName][tileNumber][index] =
                        (output[teamName][tileNumber][index] || 0) + quantity;
                }
            }
        }
    }

    return output;
};

module.exports.diffTeamTotals = function diffTeamTotals(oldData, newData) {
    if (!oldData || typeof oldData !== "object" ||
        !newData || typeof newData !== "object") {
        throw new TypeError("Both oldData and newData must be objects.");
    }

    const output = {};

    for (const [teamName, newTeamData] of Object.entries(newData)) {
        // Only compare teams that exist in both objects.
        if (!oldData[teamName]) continue;

        const oldTeamData = oldData[teamName];

        output[teamName] = {};

        for (const [tileNumber, newTileData] of Object.entries(newTeamData)) {
            // Only compare tiles that exist in both objects.
            if (!oldTeamData[tileNumber]) continue;

            const oldTileData = oldTeamData[tileNumber];

            output[teamName][tileNumber] = {};

            for (const [index, newValue] of Object.entries(newTileData)) {
                const oldValue = Number(oldTileData[index]) || 0;

                output[teamName][tileNumber][index] =
                    (Number(newValue) || 0) - oldValue;
            }
        }
    }

    return output;
};

