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

const {tileRequirements, teams, teamNames, tileMap,} = require('./constants.js');


async function getBase64BingoBoardCompletion() {
    const dataArray = await readJsonFile("./beforeCompetitionStart.json");

    let allUsersDataBeforeCompetitionStart = await getObjectFromData(dataArray);
    let currentLogs = await getCurrentLogs();

    let allUsersCurrentData = await getObjectFromData(JSON.parse(currentLogs));

    const differences = compareJson(combineTeams(JSON.stringify(allUsersCurrentData), teams, teamNames), combineTeams(allUsersDataBeforeCompetitionStart, teams, teamNames));

    const completedResults = addTeamCompletion(differences, tileRequirements)

    const base64Image = generateBingoPng(completedResults, tileMap);

    // console.log(JSON.stringify(completedResults, null, 4));
    return base64Image;
}


module.exports = getBase64BingoBoardCompletion;
