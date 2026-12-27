export interface PetrolBike {
  id: string;
  name: string;
  onRoadPrice: number; // INR (approx. avg. Indian metro on-road)
  mileage: number;     // real-world km/l
  yearlyMaint: number; // INR/year (servicing + wear & tear + insurance)
}

export interface EvBike {
  id: string;
  name: string;
  onRoadPrice: number; // INR (approx. avg. Indian metro on-road)
  evRange: number;     // real-world km per full charge
  batteryKwh: number;  // kWh
  yearlyMaint: number; // INR/year
}

export interface PopularMatchup {
  title: string;
  specs: string;
  petrolId: string;
  evId: string;
}

export const PETROL_BIKES: PetrolBike[] = [
  // Scooters
  { id: "activa", name: "Honda Activa 6G", onRoadPrice: 93000, mileage: 48, yearlyMaint: 4200 },
  { id: "activa125", name: "Honda Activa 125", onRoadPrice: 105000, mileage: 46, yearlyMaint: 4400 },
  { id: "access125", name: "Suzuki Access 125", onRoadPrice: 104000, mileage: 48, yearlyMaint: 4300 },
  { id: "jupiter125", name: "TVS Jupiter 125", onRoadPrice: 103000, mileage: 48, yearlyMaint: 4300 },
  { id: "ntorq125", name: "TVS NTORQ 125", onRoadPrice: 108000, mileage: 44, yearlyMaint: 4600 },
  { id: "avenis125", name: "Suzuki Avenis 125", onRoadPrice: 110000, mileage: 46, yearlyMaint: 4500 },
  { id: "rayzr", name: "Yamaha RayZR 125 Fi Hybrid", onRoadPrice: 105000, mileage: 50, yearlyMaint: 4400 },

  // 100cc – 125cc Commuters
  { id: "splendor", name: "Hero Splendor+", onRoadPrice: 92500, mileage: 65, yearlyMaint: 3600 },
  { id: "platina", name: "Bajaj Platina 110", onRoadPrice: 88000, mileage: 68, yearlyMaint: 3500 },
  { id: "shine125", name: "Honda Shine 125", onRoadPrice: 99000, mileage: 58, yearlyMaint: 4000 },
  { id: "sp125", name: "Honda SP 125", onRoadPrice: 106000, mileage: 58, yearlyMaint: 4200 },
  { id: "raider", name: "TVS Raider 125", onRoadPrice: 118000, mileage: 56, yearlyMaint: 4500 },

  // 150cc – 160cc Commuters & Sporty
  { id: "unicorn", name: "Honda Unicorn", onRoadPrice: 135000, mileage: 52, yearlyMaint: 4800 },
  { id: "pulsar", name: "Bajaj Pulsar 150", onRoadPrice: 138000, mileage: 45, yearlyMaint: 5500 },
  { id: "sp160", name: "Honda SP 160", onRoadPrice: 145000, mileage: 50, yearlyMaint: 5000 },
  { id: "fzs", name: "Yamaha FZ-S Fi V4", onRoadPrice: 156000, mileage: 47, yearlyMaint: 5400 },
  { id: "apache", name: "TVS Apache RTR 160 4V", onRoadPrice: 158000, mileage: 44, yearlyMaint: 5800 },
  { id: "xtreme160", name: "Hero Xtreme 160R 4V", onRoadPrice: 162000, mileage: 45, yearlyMaint: 5600 },

  {
    id: "hunter350",
    name: "Royal Enfield Hunter 350",
    mileage: 36,
    onRoadPrice: 175000,
    yearlyMaint: 6500,
  },
  {
    id: "classic350",
    name: "Royal Enfield Classic 350",
    mileage: 35,
    onRoadPrice: 230000,
    yearlyMaint: 7000,
  },
  {
    id: "mt15",
    name: "Yamaha MT-15 V2",
    mileage: 48,
    onRoadPrice: 205000,
    yearlyMaint: 5500,
  },
  {
    id: "r15v4",
    name: "Yamaha R15 V4",
    mileage: 45,
    onRoadPrice: 225000,
    yearlyMaint: 6000,
  },
  {
    id: "pulsarn160",
    name: "Bajaj Pulsar N160",
    mileage: 45,
    onRoadPrice: 165000,
    yearlyMaint: 5000,
  },
  {
    id: "pulsarns200",
    name: "Bajaj Pulsar NS200",
    mileage: 38,
    onRoadPrice: 185000,
    yearlyMaint: 5800,
  },
  {
    id: "duke200",
    name: "KTM 200 Duke",
    mileage: 34,
    onRoadPrice: 240000,
    yearlyMaint: 7500,
  },
  {
    id: "ronin",
    name: "TVS Ronin",
    mileage: 42,
    onRoadPrice: 175000,
    yearlyMaint: 5500,
  },
];

export const EV_BIKES: EvBike[] = [
  { id: "olas1air", name: "Ola S1 Air (3 kWh)", onRoadPrice: 118000, evRange: 100, batteryKwh: 3.0, yearlyMaint: 2000 },
  { id: "olas1pro", name: "Ola S1 Pro (4 kWh)", onRoadPrice: 148000, evRange: 140, batteryKwh: 4.0, yearlyMaint: 2200 },
  { id: "rizta", name: "Ather Rizta S (2.9 kWh)", onRoadPrice: 128000, evRange: 100, batteryKwh: 2.9, yearlyMaint: 2000 },
  { id: "riztaz", name: "Ather Rizta Z (3.7 kWh)", onRoadPrice: 155000, evRange: 125, batteryKwh: 3.7, yearlyMaint: 2200 },
  { id: "ather450x", name: "Ather 450X (3.7 kWh)", onRoadPrice: 165000, evRange: 105, batteryKwh: 3.7, yearlyMaint: 2200 },
  { id: "iqube", name: "TVS iQube (3.4 kWh)", onRoadPrice: 142000, evRange: 100, batteryKwh: 3.4, yearlyMaint: 2100 },
  { id: "chetak", name: "Bajaj Chetak (3.2 kWh)", onRoadPrice: 135000, evRange: 105, batteryKwh: 3.2, yearlyMaint: 2200 },
  { id: "vidav2", name: "Hero Vida V2 Pro (3.94 kWh)", onRoadPrice: 145000, evRange: 110, batteryKwh: 3.9, yearlyMaint: 2200 },
  { id: "riverindie", name: "River Indie (4 kWh)", onRoadPrice: 152000, evRange: 120, batteryKwh: 4.0, yearlyMaint: 2300 },
];

export const POPULAR_MATCHUPS: PopularMatchup[] = [
  {
    title: "Activa 6G vs. Ather 450X",
    specs: "₹93k Scooter (48 km/l) vs. ₹1.65L EV",
    petrolId: "activa",
    evId: "ather450x",
  },
  {
    title: "Splendor+ vs. Ola S1 Air",
    specs: "₹92.5k Commuter (65 km/l) vs. ₹1.18L EV",
    petrolId: "splendor",
    evId: "olas1air",
  },
  {
    title: "Access 125 vs. Ather Rizta S",
    specs: "₹1.04L Scooter (48 km/l) vs. ₹1.28L EV",
    petrolId: "access125",
    evId: "rizta",
  },
  {
    title: "TVS Raider 125 vs. TVS iQube",
    specs: "₹1.18L 125cc (56 km/l) vs. ₹1.42L EV",
    petrolId: "raider",
    evId: "iqube",
  },
  {
    title: "Apache RTR 160 4V vs. Ola S1 Pro",
    specs: "₹1.58L 160cc (44 km/l) vs. ₹1.48L EV",
    petrolId: "apache",
    evId: "olas1pro",
  },
  {
    title: "Jupiter 125 vs. Bajaj Chetak",
    specs: "₹1.03L Scooter (48 km/l) vs. ₹1.35L EV",
    petrolId: "jupiter125",
    evId: "chetak",
  },
];