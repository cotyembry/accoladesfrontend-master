/**
 *  You must renew the bot every 4 days at: https://bot-hosting.net/a/billings
 */
const { REST, Routes, Client, GatewayIntentBits } = require('discord.js');
const { token, guildId, eventGeneralId, clientId } = require('./config.json');
const express = require('express');
const app = express();
const port = process.env.SERVER_PORT || 25330;
const getBase64BingoBoardCompletion = require('./clogDiff.js');


app.get('/', (req, res) => {
  res.send('Hello World!')
});
app.get('/createEvent', async (req, res) => {
    // res.send('Creating Event' + JSON.stringify(req.query));


    if (
        req.query.name
        && req.query.privacy_level
        && req.query.scheduled_start_time
        && req.query.scheduled_end_time
        && req.query.entity_type
        && req.query.event_just_created_id
    ) {
        const eventData = {
            name: req.query.name,
            privacy_level: req.query.privacy_level, // GUILD_ONLY
            scheduled_start_time: new Date(req.query.scheduled_start_time).toISOString(),
            scheduled_end_time: new Date(req.query.scheduled_end_time).toISOString(),
            entity_type: req.query.entity_type === '3' ? 3 : req.query.entity_type === '2' ? 2 : req.query.entity_type === '1' ? 1 : '', // EXTERNAL
            entity_metadata: {
                location: req.query.entity_metadata_location ? req.query.entity_metadata_location : "Gielinor"
            },
            description: req.query.description

        };
        try {
            //create the event in discord
            // res.send('1 Creating Event' + JSON.stringify(req.query));
            let res2 = await fetch(`https://discord.com/api/v10/guilds/${guildId}/scheduled-events`, {
                method: "POST",
                headers: {
                    "Authorization": `Bot ${token}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(eventData)
            }),
            data = await res2.json();

            const inviteLink = `https://discord.com/events/${guildId}/${data.id}`;
            // console.log("Invite link:", inviteLink);


            //2 post the event information in #event-general using the discord bot
            const res3 = await fetch(`https://discord.com/api/v10/channels/${eventGeneralId}/messages`, {
                method: "POST",
                headers: {
                    "Authorization": `Bot ${token}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    // content: 'https://discord.com/events/' + req.query.event_just_created_id + '\n\n@Events @1281049707665428552'
                    content: `${inviteLink}\n\n<@&Events> <@&1281049707665428552>`
                    //<@&${ROLE_ID}>
                })
            });

            res.send('Created discord event');
        }
        catch (error) {
            res.send('Error creating discord event');
            console.error("Error:", error);
        }

        
    }
    else {
        res.send('Not enough parameters to create event');
    }
});

app.listen(process.env.SERVER_PORT, "0.0.0.0");


//login with Accolades bot now to be able to respond to commands from the discord server
const client = new Client({ intents: [GatewayIntentBits.Guilds] });

client.once('clientReady', () => {
  console.log(`🤖 Logged in as ${client.user.tag}`);
});

client.on('interactionCreate', async interaction => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === 'ping') {
    await interaction.reply('🏓 Pong!');
  }


  if (interaction.commandName === 'bingo') {
        await interaction.deferReply();

        try {
            const base64String = await getBase64BingoBoardCompletion();

            // const attachment = new AttachmentBuilder(
            //     Buffer.from(base64Image, 'base64'),
            //     { name: 'osrs-bingo.png' }
            // );
            const imageBuffer = Buffer.from(base64String, 'base64');
            const channel = await client.channels.fetch('1586614698739241071');
            
            channel.send({
                files: [{
                    attachment: imageBuffer,
                    name: 'bingo-board.png'
                }]
            });
            /*

            send image from base64

            

            */

            await interaction.editReply({
                content: 'Updated OSRS Bingo Progress!',
                // files: [attachment]
            });

        } catch (error) {
            console.error(error);

            await interaction.editReply({
                content: 'Failed to generate the bingo board.'
            });
        }
    }



});

client.login(token);


