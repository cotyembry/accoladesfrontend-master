const fs = require("fs");
const path = require("path");

const { generateBingoPng } = require("./generate-bingo.cjs");
let {
    getCurrentLogs,
    readJsonFile,
    getObjectFromData,
    compareJson,
    addTeamCompletion,
    combineTeams,
} = require('./nodeUtilities.js');

const {tileRequirements,} = require('./constants.js');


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


const teams = [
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

async function getBase64BingoBoardCompletion() {
    const dataArray = await readJsonFile("./beforeCompetitionStart.json");

    let allUsersDataBeforeCompetitionStart = await getObjectFromData(dataArray);
    let currentLogs = await getCurrentLogs();

    let allUsersCurrentData = await getObjectFromData(JSON.parse(currentLogs));

    const differences = compareJson(combineTeams(JSON.stringify(allUsersCurrentData), teams, teamNames), combineTeams(allUsersDataBeforeCompetitionStart, teams, teamNames));

    const completedResults = addTeamCompletion(differences, tileRequirements)

    const base64Image = await generateBingoPng(completedResults);

    // console.log(JSON.stringify(completedResults, null, 4));
    return base64Image;
}




module.exports = getBase64BingoBoardCompletion;