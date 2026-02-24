const players = [
    "Messi - Forward",
    "Ronaldo - Forward",
    "Neymar - Forward",
    "De Bruyne - Midfielder",
    "Kante - Midfielder",
    "Van Dijk - Defender",
    "Alisson - Goalkeeper",
];
const filterPlayersByPosition = (position, players) => {
    return players.filter(player => {
        return player.split(" - ")[1] === position;
    });
};
filterPlayersByPosition("Forward", players) ;