const teamHistory = [
    {
        name: "Messi",
        position: "Forward",
        nationality: "Argentina",
        seasons: {
            "2022-2023": { matches: 34, goals: 21, assists: 14, yellowCards: 4 },
            "2023-2024": { matches: 42, goals: 25, assists: 15, yellowCards: 2 },
            "2024-2025": { matches: 18, goals: 18, assists: 12, yellowCards: 1 },
        },
    },
    {
        name: "Ronaldo",
        position: "Forward",
        nationality: "Portugal",
        seasons: {
            "2022-2023": { matches: 30, goals: 20, assists: 8, yellowCards: 5 },
            "2023-2024": { matches: 35, goals: 30, assists: 10, yellowCards: 4 },
            "2024-2025": { matches: 30, goals: 22, assists: 9, yellowCards: 3 },
        },
    },
];

function generatePlayerSeasonReport(playerName, teamHistory) {
    const player = teamHistory.find(p => p.name === playerName);
    if (!player) return `Không tìm thấy cầu thủ ${playerName}`;

    const seasonEntries = Object.entries(player.seasons).map(([season, stats]) => ({
        season,
        ...stats,
    }));

    const totalMatches = seasonEntries.reduce((sum, s) => sum + s.matches, 0);
    const totalGoals = seasonEntries.reduce((sum, s) => sum + s.goals, 0);
    const totalAssists = seasonEntries.reduce((sum, s) => sum + s.assists, 0);
    const totalYellowCards = seasonEntries.reduce((sum, s) => sum + s.yellowCards, 0);

    const averageGoalsPerMatch = parseFloat((totalGoals / totalMatches).toFixed(2));
    const averageAssistsPerMatch = parseFloat((totalAssists / totalMatches).toFixed(2));

    const best = seasonEntries.reduce((best, current) => {
        if (
            current.goals > best.goals ||
            (current.goals === best.goals && current.assists > best.assists)
        ) {
            return current;
        }
        return best;
    });

    const bestSeason = {
        season: best.season,
        goals: best.goals,
        assists: best.assists,
    };

    return {
        name: player.name,
        position: player.position,
        nationality: player.nationality,
        careerStats: {
            totalMatches,
            totalGoals,
            totalAssists,
            totalYellowCards,
            averageGoalsPerMatch,
            averageAssistsPerMatch,
            bestSeason,
        },
    };
}

console.log(generatePlayerSeasonReport("Messi", teamHistory));
console.log(generatePlayerSeasonReport("Ronaldo", teamHistory));
console.log(generatePlayerSeasonReport("Neymar", teamHistory));