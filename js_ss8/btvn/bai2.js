const playerNames = [
    "Messi",
    "Ronaldo",
    "Neymar",
    "De Bruyne",
    "Kante",
    "Van Dijk",
    "Alisson",
];

const getUpperNames = (players) => {
    return players.map(name => name.toUpperCase());
};
console.log(getUpperNames);
