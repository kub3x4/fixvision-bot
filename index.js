const { 
    Client, 
    GatewayIntentBits 
} = require("discord.js");

const express = require("express");
const dotenv = require("dotenv");
const fs = require("fs");

dotenv.config();

const app = express();

app.use(express.json());


const client = new Client({
    intents: [
        GatewayIntentBits.Guilds
    ]
});



client.once("ready", () => {
    console.log(`Bot działa jako ${client.user.tag}`);
});



app.get("/songs", (req,res)=>{

    const songs = JSON.parse(
        fs.readFileSync("songs.json")
    );

    res.json(songs);

});



app.post("/play",(req,res)=>{

    const song = req.body.song;

    console.log(
        "Żądanie od Robloxa:",
        song
    );

    res.json({
        status:"received",
        song:song
    });

});


app.listen(
    process.env.PORT,
    ()=>{
        console.log(
            "API działa na porcie "
            + process.env.PORT
        );
    }
);



client.login(
    process.env.TOKEN
);