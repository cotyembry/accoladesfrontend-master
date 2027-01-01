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
    generateTeamFractions,
} = require('./nodeUtilities.js');

const {
    teams, teamNames, tileMap,
    tileCountMap,
    usersToGetFromRuneProfile,
} = require('./constants.js');


async function getBase64BingoBoardCompletion() {
    const dataArray = await readJsonFile("./beforeCompetitionStart.json");

    let allUsersDataBeforeCompetitionStart = await getObjectFromData(dataArray);
    let currentLogs = await getCurrentLogs(usersToGetFromRuneProfile);

    /**@TODO - `getObjectFromData` needs to be refactored for a more general use on next bingo */
    let allUsersCurrentData = await getObjectFromData(JSON.parse(currentLogs));

    // console.log(JSON.stringify(combineTeams(JSON.stringify(allUsersCurrentData), teams, teamNames)))

    const differences = compareJson(combineTeams(JSON.stringify(allUsersCurrentData), teams, teamNames), combineTeams(allUsersDataBeforeCompetitionStart, teams, teamNames));

    let fractions = generateTeamFractions(differences, tileCountMap);
    const completedResults = addTeamCompletion(differences, tileCountMap)

    // console.log(JSON.stringify(fractions, null, 4));

    const base64Image = generateBingoPng(completedResults, tileMap, fractions);

    // console.log(JSON.stringify(completedResults, null, 4));
    return base64Image;
}


module.exports = getBase64BingoBoardCompletion;
