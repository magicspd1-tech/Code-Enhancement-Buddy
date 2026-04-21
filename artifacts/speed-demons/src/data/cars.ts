export interface Car {
  name: string;
  slug: string;
  hp: number;
  torque: number;
  weight: number;
  topSpeed: number;
  zero100: number;
  zero200: number;
  quarterMile: number;
  drivetrain: string;
  price: number; // AUD
}

export const cars: Car[] = [
  { name: "Bugatti Chiron Super Sport", slug: "chiron", hp: 1600, torque: 1600, weight: 1995, topSpeed: 440, zero100: 2.4, zero200: 5.8, quarterMile: 9.4, drivetrain: "AWD", price: 9800000 },
  { name: "Koenigsegg Jesko Absolut", slug: "jesko", hp: 1600, torque: 1500, weight: 1390, topSpeed: 483, zero100: 2.5, zero200: 5.5, quarterMile: 9.3, drivetrain: "RWD", price: 9100000 },
  { name: "Hennessey Venom F5", slug: "f5", hp: 1817, torque: 1617, weight: 1385, topSpeed: 500, zero100: 2.6, zero200: 4.7, quarterMile: 8.9, drivetrain: "RWD", price: 5600000 },
  { name: "Rimac Nevera", slug: "nevera", hp: 1914, torque: 2360, weight: 2300, topSpeed: 412, zero100: 1.9, zero200: 4.3, quarterMile: 8.6, drivetrain: "AWD", price: 5200000 },
  { name: "McLaren P1", slug: "p1", hp: 903, torque: 900, weight: 1490, topSpeed: 350, zero100: 2.8, zero200: 6.8, quarterMile: 9.8, drivetrain: "RWD", price: 4200000 },
  { name: "Ferrari LaFerrari", slug: "laferrari", hp: 950, torque: 900, weight: 1585, topSpeed: 350, zero100: 2.6, zero200: 6.9, quarterMile: 9.7, drivetrain: "RWD", price: 10400000 },
  { name: "Porsche 918 Spyder", slug: "918", hp: 887, torque: 1280, weight: 1640, topSpeed: 345, zero100: 2.6, zero200: 7.2, quarterMile: 9.8, drivetrain: "AWD", price: 6900000 },
  { name: "Aston Martin Valkyrie", slug: "valkyrie", hp: 1160, torque: 900, weight: 1355, topSpeed: 402, zero100: 2.5, zero200: 6.5, quarterMile: 9.6, drivetrain: "RWD", price: 8000000 },
  { name: "Pagani Huayra BC", slug: "huayra", hp: 791, torque: 1050, weight: 1218, topSpeed: 383, zero100: 2.8, zero200: 7.0, quarterMile: 10.0, drivetrain: "RWD", price: 7700000 },
  { name: "SSC Tuatara", slug: "tuatara", hp: 1750, torque: 1735, weight: 1247, topSpeed: 474, zero100: 2.5, zero200: 5.0, quarterMile: 9.1, drivetrain: "RWD", price: 3800000 },
  { name: "Bugatti Mistral", slug: "mistral", hp: 1600, torque: 1600, weight: 1995, topSpeed: 420, zero100: 2.4, zero200: 5.8, quarterMile: 9.1, drivetrain: "AWD", price: 10200000 },
  { name: "McLaren W1", slug: "w1", hp: 1258, torque: 1340, weight: 1399, topSpeed: 350, zero100: 2.7, zero200: 5.8, quarterMile: 9.3, drivetrain: "RWD", price: 5600000 },
  { name: "Lamborghini Sian", slug: "sian", hp: 819, torque: 720, weight: 1595, topSpeed: 350, zero100: 2.8, zero200: 8.6, quarterMile: 10.1, drivetrain: "AWD", price: 5500000 },
  { name: "Lamborghini SVJ", slug: "svj", hp: 759, torque: 720, weight: 1525, topSpeed: 352, zero100: 2.8, zero200: 8.6, quarterMile: 10.3, drivetrain: "AWD", price: 2000000 },
  { name: "Ferrari SF90", slug: "sf90", hp: 986, torque: 800, weight: 1570, topSpeed: 340, zero100: 2.5, zero200: 6.7, quarterMile: 9.6, drivetrain: "AWD", price: 950000 },
  { name: "Porsche GT3 RS", slug: "gt3rs", hp: 518, torque: 465, weight: 1450, topSpeed: 296, zero100: 3.2, zero200: 10.6, quarterMile: 11.1, drivetrain: "RWD", price: 1100000 },
  { name: "Lightning LS 218", slug: "ls218", hp: 244, torque: 298, weight: 224, topSpeed: 351, zero100: 2.0, zero200: 6.5, quarterMile: 10.1, drivetrain: "Motor Bike", price: 84000 },
  { name: "MCL39 F1", slug: "mcl39", hp: 1036, torque: 860, weight: 800, topSpeed: 353, zero100: 2.5, zero200: 5, quarterMile: 8.9, drivetrain: "RWD", price: 30000000 },
  { name: "Bugatti Noire", slug: "noire", hp: 1479, torque: 1600, weight: 2080, topSpeed: 420, zero100: 2.4, zero200: 6.2, quarterMile: 8.5, drivetrain: "AWD", price: 37800000 },
  { name: "Ferrari F50", slug: "f50", hp: 520, torque: 471, weight: 1230, topSpeed: 325, zero100: 3.87, zero200: 11.7, quarterMile: 12.1, drivetrain: "RWD", price: 12900000 },
  { name: "McLaren Speedtail", slug: "speedtail", hp: 1036, torque: 1150, weight: 1430, topSpeed: 403, zero100: 3, zero200: 6.6, quarterMile: 9.6, drivetrain: "RWD", price: 4500000 },
  { name: "Bugatti Bolide", slug: "bolide", hp: 1036, torque: 1825, weight: 1450, topSpeed: 380, zero100: 2.17, zero200: 4.36, quarterMile: 8.5, drivetrain: "AWD", price: 14000000 },
  { name: "Koenigsegg Regera", slug: "regera", hp: 1500, torque: 2000, weight: 1590, topSpeed: 410, zero100: 2.8, zero200: 6.6, quarterMile: 9.88, drivetrain: "RWD", price: 7000000 },
  { name: "Koenigsegg Utopia", slug: "utopia", hp: 852, torque: 1100, weight: 1280, topSpeed: 350, zero100: 2.7, zero200: 6.5, quarterMile: 9.2, drivetrain: "RWD", price: 9100000 },
  { name: "Mercedes-AMG One", slug: "amgone", hp: 1063, torque: 1049, weight: 1695, topSpeed: 352, zero100: 2.9, zero200: 7, quarterMile: 7.97, drivetrain: "AWD", price: 7000000 },
  { name: "Koenigsegg Gemera", slug: "gemera", hp: 2300, torque: 2750, weight: 1843, topSpeed: 482, zero100: 1.9, zero200: 4.8, quarterMile: 7.9, drivetrain: "AWD", price: 7000000 },
  { name: "Bugatti Tourbillon", slug: "tourbillon", hp: 1800, torque: 2300, weight: 1995, topSpeed: 445, zero100: 2, zero200: 4.8, quarterMile: 8.8, drivetrain: "AWD", price: 9500000 },
  { name: "Ferrari F80", slug: "f80", hp: 1184, torque: 850, weight: 1525, topSpeed: 350, zero100: 2.15, zero200: 5.75, quarterMile: 8.8, drivetrain: "AWD", price: 9800000 },
  { name: "McLaren P1 GTR", slug: "p1gtr", hp: 986, torque: 900, weight: 1440, topSpeed: 350, zero100: 2.4, zero200: 8.3, quarterMile: 10.65, drivetrain: "RWD", price: 9500000 },
  { name: "Aston Valhalla", slug: "valhalla", hp: 1064, torque: 1100, weight: 1550, topSpeed: 350, zero100: 2.5, zero200: 6.7, quarterMile: 9, drivetrain: "AWD", price: 3500000 },
  { name: "Red Bull RB17", slug: "rb17", hp: 1200, torque: 1100, weight: 889, topSpeed: 349, zero100: 2.1, zero200: 4.4, quarterMile: 8.6, drivetrain: "RWD", price: 12500000 },
];
