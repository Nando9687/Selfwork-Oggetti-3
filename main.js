let bowling = {
    'players': [
        {'name': 'Livio', 'scores': []},
        {'name': 'Paola', 'scores': []},
        {'name': 'Filippo', 'scores': []},
        {'name': 'Giuseppe', 'scores': []}
    ],

    generateScores: function () {
        this.players.forEach(player => {
            for (let i = 0; i < 10; i++) {
                let score = Math.floor(Math.random() * (10 - 1 + 1) + 1);
                player.scores.push(score);
            }
        });
    },

    finalScore: function () {
        this.players.forEach(player => {
            let total = 0;
            player.scores.forEach(score => {
                total = total + score;
            });
            player.finalScore = total;
        });
    },

    addPlayer: function (name) {
        let newPlayer = {'name': name, 'scores': []};
        for (let i = 0; i < 10; i++) {
            let score = Math.floor(Math.random() * (10 - 1 + 1) + 1);
            newPlayer.scores.push(score);
        }
        this.players.push(newPlayer);
    },

    winner: function () {
        this.finalScore();
        this.players.sort((a, b) => b.finalScore - a.finalScore);
        console.log(`Il vincitore è ${this.players[0].name} con ${this.players[0].finalScore} punti`);
    },

    ranking: function () {
        this.finalScore();
        this.players.sort((a, b) => b.finalScore - a.finalScore);
        console.log('Classifica finale:');
        this.players.forEach((player, index) => {
            console.log(`${index + 1}. ${player.name} - ${player.finalScore} punti`);
        });
    }
};

bowling.generateScores();
bowling.addPlayer('Marco');
bowling.ranking();
bowling.winner();
