const players = [
    "Messi - Forward - 25 - 15 - 34",
    "Ronaldo - Forward - 30 - 10 - 38",
    "Neymar - Forward - 18 - 20 - 32",
    "De Bruyne - Midfielder - 8 - 25 - 35",
    "Kante - Midfielder - 2 - 5 - 36",
    "Van Dijk - Defender - 5 - 3 - 33",
    "Alisson - Goalkeeper - 0 - 1 - 37",
];
const reportTopPerformers = ( player , minPerformance ) => {
    let newPlay = [] ;
    let sum = 0 ;
    let group = player.map(p => p.split(" - ")).map(([name, position, goals, assists, matches]) => [
            name,
            position,
            +goals,
            +assists,
            +matches
        ]) ;
    group.forEach(element => {
        if (element[2] + element[3] >= minPerformance) {
            sum += (element[2] + element[3]) ;
            newPlay.push(`${element[0]}: ${element[2] + element[3]}`) ;
        }
    });
    newPlay.forEach(element => {
        console.log(element);
        
    });
    console.log(`tong hiệu xuất là ${sum}`);
    
    return sum ;
};
console.log("--------------------------------");

reportTopPerformers(players , 10) ;
console.log("--------------------------------");
reportTopPerformers(players , 20) ;
console.log("--------------------------------");
reportTopPerformers(players , 50) ;