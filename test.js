let getBase64BingoBoardCompletion = require('./clogDiff.js');
const {saveBase64Image} = require("./nodeUtilities.js");

async function main() {

    let base64String = await getBase64BingoBoardCompletion();
    
    
    // console.log(base64String);

    saveBase64Image(base64String, './image.png');
}

main();
