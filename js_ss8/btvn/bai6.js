const players = [
    "Messi - Forward - 25 - 15 - 34",
    "Ronaldo - Forward - 30 - 10 - 38",
    "Neymar - Forward - 18 - 20 - 32",
    "De Bruyne - Midfielder - 8 - 25 - 35",
    "Kante - Midfielder - 2 - 5 - 36",
    "Van Dijk - Defender - 5 - 3 - 33",
    "Alisson - Goalkeeper - 0 - 1 - 37",
];
function reportByPosition(players, minGoals) {

    const grouped = players.map(p => p.split(" - ")).map(([name, position, goals, assists, matches]) => [
            name,
            position,
            +goals,
            +assists,
            +matches
        ])
        .filter(player => player[2] >= minGoals)
        .reduce((acc, player) => {

            let index = acc.findIndex(group => group[0] === player[1]);
            if (index === -1) {
                acc.push([
                    player[1], // position
                    1,          // count
                    player[2],  // total goals
                    player[3],  // total assists
                    player[4]   // total matches
                ]);
            } else {
                acc[index][1] += 1;
                acc[index][2] += player[2];
                acc[index][3] += player[3];
                acc[index][4] += player[4];
            }

            return acc;

        }, []);


    console.log("BÁO CÁO HIỆU SUẤT THEO VỊ TRÍ\n");

    let totalTeamGoals = 0;

    grouped.forEach(group => {

        let position = group[0];
        let count = group[1];
        let totalGoals = group[2];
        let totalAssists = group[3];
        let totalMatches = group[4];

        let avg = ((totalGoals + totalAssists) / totalMatches).toFixed(2);

        totalTeamGoals += totalGoals;

        console.log(`${position}:\n`);
        console.log(`- Số cầu thủ: ${count}\n`);
        console.log(`- Tổng bàn thắng: ${totalGoals}\n`);
        console.log(`- Tổng kiến tạo: ${totalAssists}\n`);
        console.log(`- Tổng số trận: ${totalMatches}\n`);
        console.log(`- Trung bình hiệu suất/trận: ${avg}\n`);
        console.log("\n");

    });

    console.log("------------------------\n");
    console.log(`Tổng bàn thắng toàn đội : ${totalTeamGoals}`);
}
reportByPosition(players , 2) ;