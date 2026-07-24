const { 
    Client,
    GatewayIntentBits
} = require("discord.js");

const {
    joinVoiceChannel,
    createAudioPlayer,
    createAudioResource
} = require("@discordjs/voice");

const express = require("express");
const dotenv = require("dotenv");
const fs = require("fs");

dotenv.config();

const app = express();

app.use(express.json());

const client = new Client({
    intents:[
        GatewayIntentBits.Guilds
    ]
});


client.once("ready",()=>{
    console.log(`Bot działa jako ${client.user.tag}`);
});


app.get("/songs",(req,res)=>{

    const songs = JSON.parse(
        fs.readFileSync("songs.json")
    );

    res.json(songs);

});


app.post("/play",(req,res)=>{

    const songId = req.body.song;

    const songs = JSON.parse(
        fs.readFileSync("songs.json")
    );

    const song = songs.find(
        x => x.id === songId
    );

    if(!song){
        return res.status(404).json({
            error:"Nie znaleziono piosenki"
        });
    }


    const guild = client.guilds.cache.get(
        process.env.GUILD_ID
    );


    const channel = guild.channels.cache.get(
        process.env.VOICE_CHANNEL_ID
    );


    const connection = joinVoiceChannel({

        channelId:channel.id,
        guildId:guild.id,
        adapterCreator:guild.voiceAdapterCreator

    });


    const player = createAudioPlayer();


    const resource = createAudioResource(
        "./songs/" + song.file
    );


    connection.subscribe(player);

    player.play(resource);


    res.json({
        status:"playing",
        song:song.title
    });

});


app.listen(
    process.env.PORT,
    ()=>{
        console.log(
            "API działa"
        );
    }
);


client.login(
    process.env.TOKEN
);