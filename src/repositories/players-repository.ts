import { PlayerModel } from "../models/player-model";
import { StatisticsModel } from "../models/statistics-model";

const database: PlayerModel[] = [
  {
    id: 1,
    name: "Lionel Messi",
    club: "Inter Miami",
    nationality: "Argentina",
    position: "Forward",
    statistics: {
      Overall: 93,
      Pace: 85,
      Shooting: 94,
      Passing: 91,
      Dribbling: 95,
      Defending: 38,
      Physical: 65,
    },
  },
  {
    id: 2,
    name: "Cristiano Ronaldo",
    club: "Al Nassr",
    nationality: "Portugal",
    position: "Forward",
    statistics: {
      Overall: 92,
      Pace: 84,
      Shooting: 93,
      Passing: 82,
      Dribbling: 88,
      Defending: 35,
      Physical: 78,
    },
  },
  {
    id: 3,
    name: "Kylian Mbappé",
    club: "Real Madrid",
    nationality: "France",
    position: "Forward",
    statistics: {
      Overall: 91,
      Pace: 97,
      Shooting: 89,
      Passing: 80,
      Dribbling: 92,
      Defending: 36,
      Physical: 76,
    },
  },
  {
    id: 4,
    name: "Kevin De Bruyne",
    club: "Manchester City",
    nationality: "Belgium",
    position: "Midfielder",
    statistics: {
      Overall: 91,
      Pace: 76,
      Shooting: 85,
      Passing: 93,
      Dribbling: 88,
      Defending: 64,
      Physical: 79,
    },
  },
  {
    id: 5,
    name: "Erling Haaland",
    club: "Manchester City",
    nationality: "Norway",
    position: "Forward",
    statistics: {
      Overall: 91,
      Pace: 89,
      Shooting: 94,
      Passing: 70,
      Dribbling: 82,
      Defending: 45,
      Physical: 90,
    },
  },
  {
    id: 6,
    name: "Vinicius Jr.",
    club: "Real Madrid",
    nationality: "Brazil",
    position: "Forward",
    statistics: {
      Overall: 89,
      Pace: 95,
      Shooting: 84,
      Passing: 78,
      Dribbling: 92,
      Defending: 35,
      Physical: 73,
    },
  },
  {
    id: 7,
    name: "Jude Bellingham",
    club: "Real Madrid",
    nationality: "England",
    position: "Midfielder",
    statistics: {
      Overall: 90,
      Pace: 82,
      Shooting: 84,
      Passing: 86,
      Dribbling: 88,
      Defending: 78,
      Physical: 83,
    },
  },
  {
    id: 8,
    name: "Harry Kane",
    club: "Bayern Munich",
    nationality: "England",
    position: "Forward",
    statistics: {
      Overall: 90,
      Pace: 75,
      Shooting: 94,
      Passing: 83,
      Dribbling: 84,
      Defending: 47,
      Physical: 82,
    },
  },
  {
    id: 9,
    name: "Neymar Jr.",
    club: "Al Hilal",
    nationality: "Brazil",
    position: "Forward",
    statistics: {
      Overall: 89,
      Pace: 90,
      Shooting: 85,
      Passing: 88,
      Dribbling: 94,
      Defending: 37,
      Physical: 70,
    },
  },
  {
    id: 10,
    name: "Mohamed Salah",
    club: "Liverpool",
    nationality: "Egypt",
    position: "Forward",
    statistics: {
      Overall: 90,
      Pace: 93,
      Shooting: 88,
      Passing: 81,
      Dribbling: 89,
      Defending: 45,
      Physical: 75,
    },
  },
  {
    id: 11,
    name: "Virgil van Dijk",
    club: "Liverpool",
    nationality: "Netherlands",
    position: "Defender",
    statistics: {
      Overall: 89,
      Pace: 77,
      Shooting: 60,
      Passing: 78,
      Dribbling: 70,
      Defending: 91,
      Physical: 92,
    },
  },
  {
    id: 12,
    name: "Rodrygo",
    club: "Real Madrid",
    nationality: "Brazil",
    position: "Forward",
    statistics: {
      Overall: 87,
      Pace: 91,
      Shooting: 82,
      Passing: 79,
      Dribbling: 88,
      Defending: 38,
      Physical: 71,
    },
  },
  {
    id: 13,
    name: "Bukayo Saka",
    club: "Arsenal",
    nationality: "England",
    position: "Forward",
    statistics: {
      Overall: 88,
      Pace: 90,
      Shooting: 84,
      Passing: 82,
      Dribbling: 87,
      Defending: 60,
      Physical: 75,
    },
  },
  {
    id: 14,
    name: "Trent Alexander-Arnold",
    club: "Liverpool",
    nationality: "England",
    position: "Defender",
    statistics: {
      Overall: 87,
      Pace: 84,
      Shooting: 70,
      Passing: 89,
      Dribbling: 82,
      Defending: 80,
      Physical: 76,
    },
  },
  {
    id: 15,
    name: "Alisson Becker",
    club: "Liverpool",
    nationality: "Brazil",
    position: "Goalkeeper",
    statistics: {
      Overall: 89,
      Pace: 50,
      Shooting: 20,
      Passing: 85,
      Dribbling: 48,
      Defending: 90,
      Physical: 78,
    },
  },
  {
    id: 16,
    name: "Pedri",
    club: "Barcelona",
    nationality: "Spain",
    position: "Midfielder",
    statistics: {
      Overall: 86,
      Pace: 79,
      Shooting: 74,
      Passing: 87,
      Dribbling: 89,
      Defending: 72,
      Physical: 74,
    },
  },
  {
    id: 17,
    name: "Lautaro Martínez",
    club: "Inter Milan",
    nationality: "Argentina",
    position: "Forward",
    statistics: {
      Overall: 88,
      Pace: 84,
      Shooting: 89,
      Passing: 75,
      Dribbling: 86,
      Defending: 44,
      Physical: 82,
    },
  },
  {
    id: 18,
    name: "Florian Wirtz",
    club: "Bayer Leverkusen",
    nationality: "Germany",
    position: "Midfielder",
    statistics: {
      Overall: 87,
      Pace: 82,
      Shooting: 80,
      Passing: 86,
      Dribbling: 89,
      Defending: 55,
      Physical: 70,
    },
  },
  {
    id: 19,
    name: "Jamal Musiala",
    club: "Bayern Munich",
    nationality: "Germany",
    position: "Midfielder",
    statistics: {
      Overall: 88,
      Pace: 86,
      Shooting: 81,
      Passing: 84,
      Dribbling: 92,
      Defending: 58,
      Physical: 72,
    },
  },
  {
    id: 20,
    name: "Robert Lewandowski",
    club: "Barcelona",
    nationality: "Poland",
    position: "Forward",
    statistics: {
      Overall: 89,
      Pace: 78,
      Shooting: 91,
      Passing: 79,
      Dribbling: 86,
      Defending: 44,
      Physical: 84,
    },
  },
  {
    id: 21,
    name: "Luka Modrić",
    club: "Real Madrid",
    nationality: "Croatia",
    position: "Midfielder",
    statistics: {
      Overall: 87,
      Pace: 74,
      Shooting: 76,
      Passing: 90,
      Dribbling: 88,
      Defending: 72,
      Physical: 68,
    },
  },
  {
    id: 22,
    name: "Phil Foden",
    club: "Manchester City",
    nationality: "England",
    position: "Midfielder",
    statistics: {
      Overall: 88,
      Pace: 86,
      Shooting: 84,
      Passing: 85,
      Dribbling: 90,
      Defending: 58,
      Physical: 70,
    },
  },
  {
    id: 23,
    name: "Son Heung-min",
    club: "Tottenham",
    nationality: "South Korea",
    position: "Forward",
    statistics: {
      Overall: 88,
      Pace: 89,
      Shooting: 87,
      Passing: 82,
      Dribbling: 86,
      Defending: 42,
      Physical: 74,
    },
  },
  {
    id: 24,
    name: "Rafael Leão",
    club: "AC Milan",
    nationality: "Portugal",
    position: "Forward",
    statistics: {
      Overall: 87,
      Pace: 93,
      Shooting: 84,
      Passing: 78,
      Dribbling: 89,
      Defending: 30,
      Physical: 78,
    },
  },
];

export const findAllPlayers = async (): Promise<PlayerModel[]> => {
  return database;
};

export const findPlayerById = async (
  id: number
): Promise<PlayerModel | undefined> => {
  return database.find((player) => player.id === id);
};

export const insertPlayer = async (
  player: PlayerModel
): Promise<void> => {
  database.push(player);
};

export const deleteOnePlayer = async (
  id: number
): Promise<boolean> => {
  const index = database.findIndex(
    (player) => player.id === id
  );

  if (index !== -1) {
    database.splice(index, 1);
    return true;
  }

  return false;
};

export const findAndModifyPlayer = async (
  id: number,
  statistics: StatisticsModel
): Promise<PlayerModel | undefined> => {
  const playerIndex = database.findIndex(
    (player) => player.id === id
  );

  if (playerIndex !== -1) {
    database[playerIndex].statistics = statistics;
    return database[playerIndex];
  }

  return undefined;
};