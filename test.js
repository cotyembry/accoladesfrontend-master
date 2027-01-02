// let getBase64BingoBoardCompletion = require('./clogDiff.js');
const {saveBase64Image} = require("./nodeUtilities.js");


let {reusableBingoBoardPicture} = require('./clogDiff.js');

async function main() {

    let base64String = await reusableBingoBoardPicture();
    // let base64String = await getBase64BingoBoardCompletion();
    

    saveBase64Image(base64String, './image.png');

}

main();
