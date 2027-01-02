const fs = require("fs");
const path = require("path");

const { generateBingoPng } = require("./generate-bingo.cjs");0
let {
    getCurrentLogs,
    readJsonFile,
    getObjectFromData,
    compareJson,
    addTeamCompletion,
    combineTeams,
    generateTeamFractions,
    generateTileData,
    formatRuneProfileData,
    groupTeamTotals,
    diffTeamTotals,
    generateTeamFractionsReusable,
    addHasCompleted,
} = require('./nodeUtilities.js');

const {
    teams, teamNames, tileMap,
    tileCountMap,
    usersToGetFromRuneProfile,
   
} = require('./constants.js');


module.exports.reusableBingoBoardPicture = async function reusableBingoBoardPicture() {
    const dataArray = await readJsonFile("./beforeCompetitionStart.json");

    // console.log(JSON.stringify(formatRuneProfileData(dataArray, tileCountMap), null, 4));

    let allUsersDataBeforeCompetitionStart = formatRuneProfileData(dataArray, tileCountMap);

    let currentLogs = await getCurrentLogs(usersToGetFromRuneProfile);

    // console.log(typeof currentLogs)

    let allUsersCurrentData = formatRuneProfileData(JSON.parse(currentLogs), tileCountMap);
    // console.log(JSON.stringify(allUsersCurrentData, null, 4));

    const teamTotalsAtStart = groupTeamTotals(allUsersDataBeforeCompetitionStart, teams, teamNames),
        teamTotalsCurrent = groupTeamTotals(allUsersCurrentData, teams, teamNames);

    // console.log(JSON.stringify(teamTotalsCurrent, null, 4));

    let difference = diffTeamTotals(teamTotalsAtStart, teamTotalsCurrent)
    
    // console.log(JSON.stringify(difference, null, 4));
    
    let currentCompletionFractions = generateTeamFractionsReusable(difference, tileCountMap),
        completedResults = addHasCompleted(currentCompletionFractions);
    console.log(JSON.stringify(completedResults, null, 4))

    /*
    const completedResults = addTeamCompletion(differences, tileCountMap)
    // console.log(JSON.stringify(fractions, null, 4));
    const base64Image = generateBingoPng(completedResults, tileMap, fractions);
    */

    // const differences = compareJson(combineTeams(JSON.stringify(allUsersCurrentData), teams, teamNames), combineTeams(allUsersDataBeforeCompetitionStart, teams, teamNames));

    // console.log(differences)

}

module.exports.getBase64BingoBoardCompletion = async function getBase64BingoBoardCompletion() {
    const dataArray = await readJsonFile("./beforeCompetitionStart.json");

    console.log(JSON.stringify(formatRuneProfileData(dataArray, tileCountMap), null, 4));
    
    let allUsersDataBeforeCompetitionStart = await getObjectFromData(dataArray);
    
    
    // console.log(JSON.stringify(allUsersDataBeforeCompetitionStart, null, 4))
    // console.log(JSON.stringify(generateTileData(allUsersDataBeforeCompetitionStart, tileCountMap), null, 4))


    let currentLogs = await getCurrentLogs(usersToGetFromRuneProfile);

    // console.log(JSON.stringify(JSON.parse(currentLogs)));
    // const output = util.inspect(currentLogs, {
    //     depth: null,
    //     colors: false,
    //     maxArrayLength: null,
    //     maxStringLength: null,
    //     compact: false,
    //     breakLength: Infinity
    // });

    // console.log(JSON.stringify(allUsersDataBeforeCompetitionStart));
    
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
