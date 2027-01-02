
const { PNG } = require("pngjs");

const TILE_NAMES = {
    1: "6 Crystal Armour/Crystal Weapon Seeds or 1 Enhanced Weapon Seed",
    2: "2 SRA Pieces",
    3: "3 Tormented Demon Uniques",
    4: "2 Zenytes",
    5: "Dragon Hunter Wand or Tome of Earth",
    6: "4 Venator Shards",
    7: "CoX Unique (Not Prayer Scroll)",
    8: "ToB Unique (Not Avernic)",
    9: "ToA Unique (Not Fang or LB)",
    10: "TFA Unique (Not Rondash)",
    11: "Any Nightmare Unique",
    12: "Any Yama Unique Minus Horn",
    13: "Imbued Heart or Eternal Gem",
    14: "Any Corp Sigil",
    15: "Tbow, Scythe, Shadow, or Obligator",
    16: "Dragon Warhammer, Elder Maul, or BGS Hilt",
    17: "Ralos",
    18: "Nex - Any Unique (Not Vambraces)",
    19: "3 Zulrah Uniques",
    20: "Basilisk Jaw",
    21: "2 Crystals From Cerb (Not Smouldering Stone)",
    22: "2 Voidwaker Pieces",
    23: "2 Doom Uniques",
    24: "Elder Venator Fang or Araxyte Fang",
    25: "Revenant Unique"
};

// Small 5x7 bitmap font.
const FONT = {
    "A":["01110","10001","10001","11111","10001","10001","10001"],
    "B":["11110","10001","10001","11110","10001","10001","11110"],
    "C":["01111","10000","10000","10000","10000","10000","01111"],
    "D":["11110","10001","10001","10001","10001","10001","11110"],
    "E":["11111","10000","10000","11110","10000","10000","11111"],
    "F":["11111","10000","10000","11110","10000","10000","10000"],
    "G":["01111","10000","10000","10111","10001","10001","01111"],
    "H":["10001","10001","10001","11111","10001","10001","10001"],
    "I":["11111","00100","00100","00100","00100","00100","11111"],
    "J":["00111","00010","00010","00010","10010","10010","01100"],
    "K":["10001","10010","10100","11000","10100","10010","10001"],
    "L":["10000","10000","10000","10000","10000","10000","11111"],
    "M":["10001","11011","10101","10101","10001","10001","10001"],
    "N":["10001","11001","10101","10011","10001","10001","10001"],
    "O":["01110","10001","10001","10001","10001","10001","01110"],
    "P":["11110","10001","10001","11110","10000","10000","10000"],
    "Q":["01110","10001","10001","10001","10101","10010","01101"],
    "R":["11110","10001","10001","11110","10100","10010","10001"],
    "S":["01111","10000","10000","01110","00001","00001","11110"],
    "T":["11111","00100","00100","00100","00100","00100","00100"],
    "U":["10001","10001","10001","10001","10001","10001","01110"],
    "V":["10001","10001","10001","10001","10001","01010","00100"],
    "W":["10001","10001","10001","10101","10101","10101","01010"],
    "X":["10001","10001","01010","00100","01010","10001","10001"],
    "Y":["10001","10001","01010","00100","00100","00100","00100"],
    "Z":["11111","00001","00010","00100","01000","10000","11111"],
    "0":["01110","10001","10011","10101","11001","10001","01110"],
    "1":["00100","01100","00100","00100","00100","00100","01110"],
    "2":["01110","10001","00001","00010","00100","01000","11111"],
    "3":["11110","00001","00001","01110","00001","00001","11110"],
    "4":["00010","00110","01010","10010","11111","00010","00010"],
    "5":["11111","10000","10000","11110","00001","00001","11110"],
    "6":["01110","10000","10000","11110","10001","10001","01110"],
    "7":["11111","00001","00010","00100","01000","01000","01000"],
    "8":["01110","10001","10001","01110","10001","10001","01110"],
    "9":["01110","10001","10001","01111","00001","00001","01110"],
    " ":["00000","00000","00000","00000","00000","00000","00000"],
    "-":["00000","00000","00000","11111","00000","00000","00000"],
    "/":["00001","00010","00010","00100","01000","01000","10000"],
    ".":["00000","00000","00000","00000","00000","00110","00110"],
    ":":["00000","00110","00110","00000","00110","00110","00000"],
    "'":["00100","00100","00010","00000","00000","00000","00000"]
};

function setPixel(png, x, y, color) {
    if (x < 0 || y < 0 || x >= png.width || y >= png.height) {
        return;
    }

    const idx = (png.width * y + x) * 4;

    png.data[idx] = color[0];
    png.data[idx + 1] = color[1];
    png.data[idx + 2] = color[2];
    png.data[idx + 3] = color[3] ?? 255;
}

function rectangle(png, x, y, width, height, color) {
    for (let py = y; py < y + height; py++) {
        for (let px = x; px < x + width; px++) {
            setPixel(png, px, py, color);
        }
    }
}

function drawText(png, text, x, y, scale, color) {
    let cursorX = x;

    for (const char of String(text).toUpperCase()) {
        const glyph = FONT[char] || FONT[" "];

        glyph.forEach((line, row) => {
            for (let col = 0; col < line.length; col++) {
                if (line[col] === "1") {
                    rectangle(
                        png,
                        cursorX + col * scale,
                        y + row * scale,
                        scale,
                        scale,
                        color
                    );
                }
            }
        });

        cursorX += 6 * scale;
    }

    return cursorX - x;
}

function wrapText(text, maxCharacters) {
    const words = String(text).toUpperCase().trim().split(/\s+/);
    const lines = [];
    let currentLine = "";

    for (const word of words) {
        if (word.length > maxCharacters) {
            if (currentLine) {
                lines.push(currentLine);
                currentLine = "";
            }

            for (let i = 0; i < word.length; i += maxCharacters) {
                lines.push(word.slice(i, i + maxCharacters));
            }

            continue;
        }

        const testLine = currentLine
            ? currentLine + " " + word
            : word;

        if (testLine.length <= maxCharacters) {
            currentLine = testLine;
        } else {
            if (currentLine) {
                lines.push(currentLine);
            }

            currentLine = word;
        }
    }

    if (currentLine) {
        lines.push(currentLine);
    }

    return lines;
}

function generateBingoPng(progress, tileDefinitions, teamFractions) {
    const tileSize = 250;
    const gap = 8;
    const margin = 30;
    const headerHeight = 80;

    const boardSize = tileSize * 5 + gap * 4;
    const width = margin * 2 + boardSize;

    const users = Object.entries(progress || {});

    const height =
        margin * 2 +
        users.length * (headerHeight + boardSize + margin);

    const png = new PNG({ width, height });

    // Background.
    rectangle(png, 0, 0, width, height, [35, 35, 35]);

    let offsetY = margin;

    users.forEach(([username, tiles]) => {
        tiles = tiles || {};

        // Get this team's fractions.
        const fractions = teamFractions?.[username] || {};

        // Username.
        drawText(
            png,
            username,
            margin,
            offsetY,
            4,
            [255, 255, 255]
        );

        const boardY = offsetY + headerHeight;

        for (let tileNumber = 1; tileNumber <= 25; tileNumber++) {
            const row = Math.floor((tileNumber - 1) / 5);
            const col = (tileNumber - 1) % 5;

            const x = margin + col * (tileSize + gap);
            const y = boardY + row * (tileSize + gap);

            const tile = tiles[tileNumber] || {};
            const definition = tileDefinitions?.[tileNumber] || {};

            const completed = tile.hasCompleted === true;

            // Tile background.
            rectangle(
                png,
                x,
                y,
                tileSize,
                tileSize,
                completed
                    ? [220, 155, 155]
                    : [238, 226, 197]
            );

            // Inner tile.
            rectangle(
                png,
                x + 4,
                y + 4,
                tileSize - 8,
                tileSize - 8,
                completed
                    ? [242, 185, 185]
                    : [250, 242, 220]
            );

            // Tile number.
            drawText(
                png,
                String(tileNumber),
                x + 12,
                y + 12,
                3,
                [40, 40, 40]
            );

            // Tile name from tileDefinitions.
            const tileName =
                definition.tileName || TILE_NAMES[tileNumber];

            const scale = 2;
            const maxWidth = 214;
            const maxCharacters = Math.floor(maxWidth / (6 * scale));

            const lines = wrapText(tileName, maxCharacters);

            const lineHeight = 19;
            const textHeight =
                lines.length * 7 * scale +
                (lines.length - 1) * 5;

            const textAreaTop = y + 45;
            const textAreaHeight = tileSize - 60;

            const startY = Math.round(
                textAreaTop + (textAreaHeight - textHeight) / 2
            );

            lines.forEach((line, index) => {
                const textWidth = line.length * 6 * scale;

                const textX = Math.round(
                    x + (tileSize - textWidth) / 2
                );

                const textY = startY + index * lineHeight;

                drawText(
                    png,
                    line,
                    textX,
                    textY,
                    scale,
                    [35, 35, 35]
                );
            });

            // Tile value from tileDefinitions (bottom-right, green).
            if (
                definition.value !== undefined &&
                definition.value !== null
            ) {
                const valueText = String(definition.value);
                const valueScale = 3;

                const valueWidth = valueText.length * 6 * valueScale;

                const valueX = x + tileSize - valueWidth - 12;
                const valueY = y + tileSize - 7 * valueScale - 12;

                drawText(
                    png,
                    valueText,
                    valueX,
                    valueY,
                    valueScale,
                    [0, 150, 0]
                );
            }

            // Team fractions (bottom-left).
            // Only highlight fractions with a numerator greater than 0.
            const tileFractions = fractions[tileNumber];

            if (tileFractions !== undefined && tileFractions !== null) {
                const fractionScale = 2;
                const fractionColor = [0, 0, 0];
                const fractionBackground = [255, 220, 0];

                let fractionLines = [];

                if (
                    typeof tileFractions === "object" &&
                    !Array.isArray(tileFractions)
                ) {
                    fractionLines = Object.values(tileFractions)
                        .filter(value => value !== undefined && value !== null)
                        .map(value => String(value));
                } else {
                    fractionLines = [String(tileFractions)];
                }

                const fractionPaddingX = 6;
                const fractionPaddingY = 3;
                const fractionGap = 2;

                const fractionBoxes = fractionLines.map(fraction => {
                    const textWidth =
                        fraction.length * 6 * fractionScale;

                    const numerator = Number(
                        fraction.split("/")[0]
                    );

                    return {
                        text: fraction,
                        highlight: numerator > 0,
                        width: textWidth + fractionPaddingX * 2,
                        height: 7 * fractionScale + fractionPaddingY * 2
                    };
                });

                const totalHeight =
                    fractionBoxes.reduce(
                        (sum, box) => sum + box.height,
                        0
                    ) +
                    (fractionBoxes.length - 1) * fractionGap;

                let fractionY =
                    y + tileSize - 12 - totalHeight;

                fractionBoxes.forEach(box => {
                    // Yellow background only when numerator > 0.
                    if (box.highlight) {
                        rectangle(
                            png,
                            x + 8,
                            fractionY,
                            box.width,
                            box.height,
                            fractionBackground
                        );
                    }

                    // Fraction text.
                    drawText(
                        png,
                        box.text,
                        x + 8 + fractionPaddingX,
                        fractionY + fractionPaddingY,
                        fractionScale,
                        fractionColor
                    );

                    fractionY += box.height + fractionGap;
                });
            }
        }

        offsetY += headerHeight + boardSize + margin;
    });

    // Return Base64 PNG.
    return PNG.sync.write(png).toString("base64");
}

module.exports = { generateBingoPng };
