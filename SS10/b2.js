const player = {
  name: "De Bruyne",
  position: "Midfielder",
  goals: 8,
  assists: 25,
  matchesPlayed: 35,
};

const addPerformanceScore = (player) => {
  player.performancePerMatch = parseFloat(
    ((player.goals + player.assists) / player.matchesPlayed).toFixed(2)
  );
  player.isKeyPlayer = player.performancePerMatch >= 1.0 ? true : false;
  console.log(player);
};

addPerformanceScore(player);