// 1. Import the Express library
const express = require('express');

// 2. Create an instance of an Express application
const app = express();
const port = 3000; // The port the server will listen on

// 3. Define the game logic
app.get('/play', (req, res) => {
    // The player's move is sent as a query parameter
    // Example: http://your-ip:3000/play?move=rock
    const playerMove = req.query.move;
    const choices = ['rock', 'paper', 'scissors'];

    // --- Input Validation ---
    if (!playerMove || !choices.includes(playerMove)) {
        return res.status(400).json({
            error: 'Invalid move. Please choose rock, paper, or scissors.',
            usage: `Example: /play?move=rock`
        });
    }

    // --- Server's Move ---
    const serverMove = choices[Math.floor(Math.random() * choices.length)];

    // --- Determine the Winner ---
    let result = '';
    if (playerMove === serverMove) {
        result = 'draw';
    } else if (
        (playerMove === 'rock' && serverMove === 'scissors') ||
        (playerMove === 'scissors' && serverMove === 'paper') ||
        (playerMove === 'paper' && serverMove === 'rock')
    ) {
        result = 'win';
    } else {
        result = 'lose';
    }

    // 4. Send the result back as a JSON response
    res.json({
        yourMove: playerMove,
        serverMove: serverMove,
        result: result
    });
});

// 5. Start the server and listen for incoming requests
app.listen(port, () => {
    console.log(`Rock, Paper, Scissors game server is running!`);
    console.log(`Open your browser or terminal and try: http://localhost:${port}/play?move=rock`);
});
