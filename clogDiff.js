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