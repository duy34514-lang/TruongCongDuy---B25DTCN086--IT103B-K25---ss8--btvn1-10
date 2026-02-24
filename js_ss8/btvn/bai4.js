const players = [
    "Messi - Forward - 25 - 15 - 34",
    "Ronaldo - Forward - 30 - 10 - 38",
    "Neymar - Forward - 18 - 20 - 32",
    "De Bruyne - Midfielder - 8 - 25 - 35",
    "Kante - Midfielder - 2 - 5 - 36",
    "Van Dijk - Defender - 5 - 3 - 33",
    "Alisson - Goalkeeper - 0 - 1 - 37",
];
let group = players.map(p => p.split(" - ")).map(([name, position, goals, assists, matches]) => [
        name,
        position,
        +goals,
        +assists,
        +matches
    ]) ;
    let newGroup = [];
group.forEach(element => {
    newGroup.splice( 0 , 0 , element[0]) ;
});