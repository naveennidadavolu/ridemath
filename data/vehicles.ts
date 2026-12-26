export interface PetrolBike {
  id: string;
  name: string;
  onRoadPrice: number; // INR
  mileage: number;     // real-world km/l
  yearlyMaint: number; // INR/year
}

export interface EvBike {
  id: string;
  name: string;
  onRoadPrice: number; // INR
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
  { id: "activa", name: "Honda Activa 6G", onRoadPrice: 93000, mileage: 48, yearlyMaint: 4200 },
  { id: "splendor", name: "Hero Splendor+", onRoadPrice: 92500, mileage: 65, yearlyMaint: 3600 },
  { id: "raider", name: "TVS Raider 125", onRoadPrice: 118000, mileage: 56, yearlyMaint: 4500 },
  { id: "sp160", name: "Honda SP 160", onRoadPrice: 145000, mileage: 50, yearlyMaint: 5000 },
  { id: "pulsar", name: "Bajaj Pulsar 150", onRoadPrice: 138000, mileage: 45, yearlyMaint: 5500 },
  { id: "apache", name: "TVS Apache RTR 160 4V", onRoadPrice: 158000, mileage: 44, yearlyMaint: 5800 },
];

export const EV_BIKES: EvBike[] = [
  { id: "ather450x", name: "Ather 450X (3.7 kWh)", onRoadPrice: 165000, evRange: 105, batteryKwh: 3.7, yearlyMaint: 2200 },
  { id: "rizta", name: "Ather Rizta S", onRoadPrice: 128000, evRange: 100, batteryKwh: 2.9, yearlyMaint: 2000 },
  { id: "olas1air", name: "Ola S1 Air", onRoadPrice: 118000, evRange: 100, batteryKwh: 3.0, yearlyMaint: 2000 },
  { id: "iqube", name: "TVS iQube (3.4 kWh)", onRoadPrice: 142000, evRange: 100, batteryKwh: 3.4, yearlyMaint: 2100 },
  { id: "chetak", name: "Bajaj Chetak", onRoadPrice: 135000, evRange: 105, batteryKwh: 3.2, yearlyMaint: 2200 },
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
    title: "TVS Raider 125 vs. TVS iQube",
    specs: "₹1.18L 125cc (56 km/l) vs. ₹1.42L EV",
    petrolId: "raider",
    evId: "iqube",
  },
];