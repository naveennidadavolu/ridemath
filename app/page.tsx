"use client";

import { useState } from "react";

type Language = "en" | "te";
type CalcMode = "petrol" | "ev" | "compare";

interface Preset {
  id: string;
  name: string;
  type: "petrol" | "ev";
  onRoadPrice: number; // INR
  yearlyMaint: number; // INR/year (servicing + wear & tear + insurance)
  mileage?: number; // km/l
  evRange?: number; // km per full charge
  batteryKwh?: number; // kWh
  tag: string;
}

const PRESETS: Preset[] = [
  {
    id: "activa",
    name: "Activa 6G",
    type: "petrol",
    onRoadPrice: 93000,
    yearlyMaint: 4200,
    mileage: 48,
    tag: "Scooter",
  },
  {
    id: "splendor",
    name: "Splendor+",
    type: "petrol",
    onRoadPrice: 92500,
    yearlyMaint: 3600,
    mileage: 65,
    tag: "Commuter",
  },
  {
    id: "pulsar",
    name: "Pulsar 150",
    type: "petrol",
    onRoadPrice: 138000,
    yearlyMaint: 5500,
    mileage: 45,
    tag: "150cc",
  },
  {
    id: "ather",
    name: "Ather 450X",
    type: "ev",
    onRoadPrice: 165000,
    yearlyMaint: 2200,
    evRange: 105,
    batteryKwh: 3.7,
    tag: "EV",
  },
  {
    id: "ola",
    name: "Ola S1 Air",
    type: "ev",
    onRoadPrice: 118000,
    yearlyMaint: 2000,
    evRange: 100,
    batteryKwh: 3.0,
    tag: "EV",
  },
];

const COPY = {
  en: {
    navCalculators: "Calculators",
    navBikes: "Bikes",
    navCompare: "Compare",
    badge: "True Ownership • Fuel + EMI + Maintenance",
    heroTitle1: "Calculate the real cost of your ",
    heroTitle2: "next ride",
    heroSub:
      "Compare EV vs. Petrol with on-road prices, loan EMI, real-world mileage, and annual maintenance in one screen.",
    modePetrol: "Petrol",
    modeEv: "Electric (EV)",
    modeCompare: "EV vs. Petrol",
    scopeTrue: "True Ownership (Price + EMI + Maint.)",
    scopeRunning: "Running Cost Only",
    quickPresets: "Quick-Fill Popular Rides",
    dailyCommute: "Daily Commute",
    petrolMileage: "Real-World Mileage",
    petrolPrice: "Petrol Price",
    evRange: "EV Real-World Range",
    batterySize: "Battery Capacity",
    powerRate: "Electricity Rate",
    ownershipYears: "Ownership Period",
    yearsUnit: "Years",
    monthsUnit: "mo",
    ownershipSection: "On-Road Price, Maintenance & Loan",
    petrolOnRoad: "Petrol On-Road Price",
    evOnRoad: "EV On-Road Price",
    petrolMaint: "Petrol Yearly Maintenance",
    evMaint: "EV Yearly Maintenance",
    loanToggle: "Buying on Loan (EMI)?",
    downPayment: "Down Payment",
    interestRate: "Interest Rate (p.a.)",
    loanTenure: "Loan Tenure",
    costPerKm: "Cost per km",
    monthlyCost: "Monthly Running Cost",
    monthlyOutflow: "Est. Monthly Outflow",
    monthlyEmi: "Monthly EMI",
    totalInterest: "Total Loan Interest",
    yearlyCost: "Yearly Running Cost",
    totalCost: "Total Cost",
    runningOnly: "Fuel / Charging",
    maintTotal: "Maintenance",
    vehicleCost: "Vehicle + Interest",
    petrolTotal: "Petrol Total",
    evTotal: "EV Total",
    evSavings: "Net Savings with EV",
    petrolWins: "Petrol is Cheaper By",
    breakEvenTitle: "EV Break-Even Point",
    breakEvenDay1: "Cheaper from Day 1 (lower upfront price)",
    breakEvenNever: "EV doesn't recover upfront cost at this usage",
    breakEvenPrefix: "EV pays for itself in",
    popularComparisons: "Popular Comparisons",
    popularSub: "Tap any matchup to load its on-road price, mileage, and maintenance into the calculator.",
    loadComparison: "Load Full Comparison →",
    footerNote:
      "Estimates reflect real-world Indian fuel, home-charging, servicing, and reducing-balance EMI math.",
  },
  te: {
    navCalculators: "కాలిక్యులేటర్లు",
    navBikes: "బైక్‌లు",
    navCompare: "పోలిక",
    badge: "పూర్తి ఖర్చు • పెట్రోల్ + EMI + మెయింటెనెన్స్",
    heroTitle1: "మీ తదుపరి రైడ్ యొక్క ",
    heroTitle2: "అసలు ఖర్చును లెక్కించండి",
    heroSub:
      "ఆన్-రోడ్ ధర, లోన్ EMI, రియల్-వరల్డ్ మైలేజ్ మరియు వార్షిక మెయింటెనెన్స్‌తో EV vs పెట్రోల్‌ను ఒకే స్క్రీన్‌పై పోల్చండి.",
    modePetrol: "పెట్రోల్",
    modeEv: "ఎలక్ట్రిక్ (EV)",
    modeCompare: "EV vs పెట్రోల్",
    scopeTrue: "పూర్తి ఖర్చు (ధర + EMI + మెయింటెనెన్స్)",
    scopeRunning: "ఇంధన ఖర్చు మాత్రమే",
    quickPresets: "జనాదరణ పొందిన బైక్‌లు",
    dailyCommute: "రోజువారీ ప్రయాణం",
    petrolMileage: "రియల్-వరల్డ్ మైలేజ్",
    petrolPrice: "పెట్రోల్ ధర",
    evRange: "EV రేంజ్ (ఒక ఛార్జ్‌కు)",
    batterySize: "బ్యాటరీ సామర్థ్యం",
    powerRate: "కరెంట్ ధర (యూనిట్)",
    ownershipYears: "వినియోగ కాలం",
    yearsUnit: "సంవత్సరాలు",
    monthsUnit: "నెలలు",
    ownershipSection: "ఆన్-రోడ్ ధర, మెయింటెనెన్స్ & లోన్",
    petrolOnRoad: "పెట్రోల్ బైక్ ఆన్-రోడ్ ధర",
    evOnRoad: "EV ఆన్-రోడ్ ధర",
    petrolMaint: "పెట్రోల్ వార్షిక మెయింటెనెన్స్",
    evMaint: "EV వార్షిక మెయింటెనెన్స్",
    loanToggle: "లోన్ (EMI) లో కొంటున్నారా?",
    downPayment: "డౌన్ పేమెంట్",
    interestRate: "వడ్డీ రేటు (సంవత్సరానికి)",
    loanTenure: "లోన్ కాలపరిమితి",
    costPerKm: "కి.మీ.కు ఖర్చు",
    monthlyCost: "నెలవారీ రన్నింగ్ ఖర్చు",
    monthlyOutflow: "నెలవారీ మొత్తం ఖర్చు",
    monthlyEmi: "నెలవారీ EMI",
    totalInterest: "మొత్తం లోన్ వడ్డీ",
    yearlyCost: "వార్షిక రన్నింగ్ ఖర్చు",
    totalCost: "మొత్తం ఖర్చు",
    runningOnly: "పెట్రోల్ / ఛార్జింగ్",
    maintTotal: "మెయింటెనెన్స్",
    vehicleCost: "బైక్ ధర + వడ్డీ",
    petrolTotal: "పెట్రోల్ మొత్తం",
    evTotal: "EV మొత్తం",
    evSavings: "EV తో నికర ఆదా",
    petrolWins: "పెట్రోల్ బైక్ ద్వారా ఆదా",
    breakEvenTitle: "EV బ్రేక్-ఈవెన్ సమయం",
    breakEvenDay1: "మొదటి రోజు నుండే EV తక్కువ ఖర్చు",
    breakEvenNever: "ఈ వినియోగంలో EV అదనపు ధర తిరిగి రాదు",
    breakEvenPrefix: "EV అదనపు ఖర్చు తిరిగి వచ్చే సమయం:",
    popularComparisons: "జనాదరణ పొందిన పోలికలు",
    popularSub: "ఏదైనా పోలికపై క్లిక్ చేసి ఆన్-రోడ్ ధర మరియు మెయింటెనెన్స్‌తో లెక్కించండి.",
    loadComparison: "పూర్తి పోలిక చూడండి →",
    footerNote:
      "ఈ అంచనాలు రియల్-వరల్డ్ పెట్రోల్, హోమ్-ఛార్జింగ్, సర్వీసింగ్ మరియు EMI లెక్కలపై ఆధారపడి ఉంటాయి.",
  },
};

function calculateEMI(principal: number, annualRate: number, months: number): number {
  if (principal <= 0 || months <= 0) return 0;
  if (annualRate <= 0) return principal / months;
  const r = annualRate / 12 / 100;
  const factor = Math.pow(1 + r, months);
  return (principal * r * factor) / (factor - 1);
}

export default function Home() {
  const [lang, setLang] = useState<Language>("en");
  const [mode, setMode] = useState<CalcMode>("compare");
  const [includeOwnership, setIncludeOwnership] = useState(true);
  const [activePreset, setActivePreset] = useState<string>("activa");

  // Shared inputs
  const [dailyKm, setDailyKm] = useState(35);
  const [years, setYears] = useState(5);

  // Petrol inputs
  const [mileage, setMileage] = useState(48);
  const [fuelPrice, setFuelPrice] = useState(107);
  const [petrolOnRoad, setPetrolOnRoad] = useState(93000);
  const [petrolMaintYearly, setPetrolMaintYearly] = useState(4200);

  // EV inputs
  const [evRange, setEvRange] = useState(105);
  const [batteryKwh, setBatteryKwh] = useState(3.7);
  const [powerRate, setPowerRate] = useState(8);
  const [evOnRoad, setEvOnRoad] = useState(165000);
  const [evMaintYearly, setEvMaintYearly] = useState(2200);

  // Loan / EMI inputs
  const [useLoan, setUseLoan] = useState(true);
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [interestRate, setInterestRate] = useState(10.5);
  const [loanMonths, setLoanMonths] = useState(36);

  const t = COPY[lang];

  // Running Cost Calculations
  const monthlyKm = dailyKm * 30;

  const petrolCostPerKm = fuelPrice / mileage;
  const petrolMonthlyFuel = Math.round(monthlyKm * petrolCostPerKm);
  const petrolYearlyFuel = petrolMonthlyFuel * 12;
  const petrolTotalFuel = petrolYearlyFuel * years;

  const evCostPerKm = (batteryKwh * powerRate) / evRange;
  const evMonthlyCharge = Math.round(monthlyKm * evCostPerKm);
  const evYearlyCharge = evMonthlyCharge * 12;
  const evTotalCharge = evYearlyCharge * years;

  // Loan & Ownership Calculations
  const petrolDown = Math.round(petrolOnRoad * (downPaymentPct / 100));
  const petrolEmi = useLoan
    ? Math.round(calculateEMI(petrolOnRoad - petrolDown, interestRate, loanMonths))
    : 0;
  const petrolTotalVehicleCost = useLoan
    ? petrolDown + petrolEmi * loanMonths
    : petrolOnRoad;
  const petrolTotalInterest = Math.max(0, petrolTotalVehicleCost - petrolOnRoad);
  const petrolMaintTotal = petrolMaintYearly * years;

  const evDown = Math.round(evOnRoad * (downPaymentPct / 100));
  const evEmi = useLoan
    ? Math.round(calculateEMI(evOnRoad - evDown, interestRate, loanMonths))
    : 0;
  const evTotalVehicleCost = useLoan ? evDown + evEmi * loanMonths : evOnRoad;
  const evTotalInterest = Math.max(0, evTotalVehicleCost - evOnRoad);
  const evMaintTotal = evMaintYearly * years;

  // Grand Totals based on scope
  const petrolGrandTotal = includeOwnership
    ? petrolTotalVehicleCost + petrolTotalFuel + petrolMaintTotal
    : petrolTotalFuel;

  const evGrandTotal = includeOwnership
    ? evTotalVehicleCost + evTotalCharge + evMaintTotal
    : evTotalCharge;

  const netSavings = petrolGrandTotal - evGrandTotal;

  // EV Break-Even Calculation
  const upfrontDiff = evTotalVehicleCost - petrolTotalVehicleCost;
  const monthlyOpSavings =
    petrolMonthlyFuel +
    petrolMaintYearly / 12 -
    (evMonthlyCharge + evMaintYearly / 12);

  let breakEvenText = "";
  if (upfrontDiff <= 0) {
    breakEvenText = t.breakEvenDay1;
  } else if (monthlyOpSavings <= 0) {
    breakEvenText = t.breakEvenNever;
  } else {
    const breakEvenMonths = Math.ceil(upfrontDiff / monthlyOpSavings);
    const beYears = Math.floor(breakEvenMonths / 12);
    const beRemMonths = breakEvenMonths % 12;
    const durationStr =
      beYears > 0
        ? `${beYears}y ${beRemMonths > 0 ? `${beRemMonths}m` : ""} (${breakEvenMonths} ${t.monthsUnit})`
        : `${breakEvenMonths} ${t.monthsUnit}`;
    breakEvenText = `${t.breakEvenPrefix} ${durationStr}`;
  }

  const applyPreset = (preset: Preset) => {
    setActivePreset(preset.id);
    if (preset.type === "petrol" && preset.mileage) {
      setMileage(preset.mileage);
      setPetrolOnRoad(preset.onRoadPrice);
      setPetrolMaintYearly(preset.yearlyMaint);
      if (mode === "ev") setMode("petrol");
    } else if (preset.type === "ev" && preset.evRange && preset.batteryKwh) {
      setEvRange(preset.evRange);
      setBatteryKwh(preset.batteryKwh);
      setEvOnRoad(preset.onRoadPrice);
      setEvMaintYearly(preset.yearlyMaint);
      if (mode === "petrol") setMode("ev");
    }
  };

  const loadComparison = (petrolId: string, evId: string) => {
    const p = PRESETS.find((x) => x.id === petrolId);
    const e = PRESETS.find((x) => x.id === evId);
    if (p && p.mileage) {
      setMileage(p.mileage);
      setPetrolOnRoad(p.onRoadPrice);
      setPetrolMaintYearly(p.yearlyMaint);
    }
    if (e && e.evRange && e.batteryKwh) {
      setEvRange(e.evRange);
      setBatteryKwh(e.batteryKwh);
      setEvOnRoad(e.onRoadPrice);
      setEvMaintYearly(e.yearlyMaint);
    }
    setActivePreset("custom");
    setMode("compare");
    setIncludeOwnership(true);
    document.getElementById("calculator")?.scrollIntoView({ behavior: "smooth" });
  };

  const formatINR = (val: number) => `₹${Math.round(val).toLocaleString("en-IN")}`;

  const sliderCyan =
    "w-full h-2 bg-slate-200 rounded-lg accent-cyan-600 cursor-pointer";
  const sliderOrange =
    "w-full h-2 bg-slate-200 rounded-lg accent-orange-500 cursor-pointer";

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-cyan-100">
      {/* Sticky White Header */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-md shadow-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-5 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-gradient-to-tr from-cyan-600 to-orange-500" />
            <span className="text-2xl font-extrabold tracking-tight">
              <span className="text-slate-900">Ride</span>
              <span className="text-orange-600">Math</span>
            </span>
          </a>

          <nav className="hidden sm:flex items-center gap-7 text-sm font-semibold text-slate-600">
            <a href="#calculator" className="hover:text-cyan-700 transition">
              {t.navCalculators}
            </a>
            <a href="#presets" className="hover:text-cyan-700 transition">
              {t.navBikes}
            </a>
            <a href="#compare" className="hover:text-cyan-700 transition">
              {t.navCompare}
            </a>
          </nav>

          <button
            onClick={() => setLang(lang === "en" ? "te" : "en")}
            className="px-3.5 py-1.5 rounded-full border border-slate-200 bg-slate-50 hover:border-cyan-500 text-xs font-semibold tracking-wide transition cursor-pointer"
          >
            <span className={lang === "en" ? "text-cyan-700" : "text-slate-400"}>
              EN
            </span>
            <span className="mx-1.5 text-slate-300">/</span>
            <span className={lang === "te" ? "text-orange-600" : "text-slate-400"}>
              తెలుగు
            </span>
          </button>
        </div>
      </header>

      {/* Hero + Calculator */}
      <main id="calculator" className="max-w-6xl mx-auto px-4 sm:px-5 pt-8 pb-16">
        <div className="max-w-2xl mb-7">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-cyan-50 text-cyan-700 border border-cyan-200 mb-3">
            {t.badge}
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight text-slate-900 mb-3">
            {t.heroTitle1}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-orange-600">
              {t.heroTitle2}
            </span>
          </h1>
          <p className="text-slate-600 text-base sm:text-lg">{t.heroSub}</p>
        </div>

        {/* Main White Calculator Card */}
        <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-8 shadow-sm">
          {/* Top Controls: Mode Tabs + Scope Switcher */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-5 mb-5 border-b border-slate-200">
            {/* Mode Switcher */}
            <div className="inline-flex p-1 rounded-xl bg-slate-100 border border-slate-200 self-start">
              {(
                [
                  { id: "compare", label: t.modeCompare },
                  { id: "petrol", label: t.modePetrol },
                  { id: "ev", label: t.modeEv },
                ] as { id: CalcMode; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setMode(tab.id)}
                  className={`px-3.5 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition cursor-pointer ${
                    mode === tab.id
                      ? "bg-white text-cyan-700 shadow-xs border border-slate-200/80"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Cost Scope Toggle */}
            <div className="inline-flex p-1 rounded-xl bg-orange-50/70 border border-orange-200/80 self-start">
              <button
                onClick={() => setIncludeOwnership(true)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  includeOwnership
                    ? "bg-orange-600 text-white shadow-xs"
                    : "text-orange-800 hover:text-orange-950"
                }`}
              >
                {t.scopeTrue}
              </button>
              <button
                onClick={() => setIncludeOwnership(false)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  !includeOwnership
                    ? "bg-white text-slate-900 shadow-xs border border-slate-200"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {t.scopeRunning}
              </button>
            </div>
          </div>

          {/* Quick-Fill Presets */}
          <div
            id="presets"
            className="flex flex-wrap items-center gap-2 pb-6 mb-6 border-b border-slate-100"
          >
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 mr-1">
              {t.quickPresets}:
            </span>
            {PRESETS.map((preset) => (
              <button
                key={preset.id}
                onClick={() => applyPreset(preset)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                  activePreset === preset.id
                    ? "border-orange-500 bg-orange-50 text-orange-700"
                    : "border-slate-200 bg-white text-slate-700 hover:border-cyan-500 hover:text-cyan-700"
                }`}
              >
                {preset.name}{" "}
                <span className="text-[11px] font-normal text-slate-400">
                  ({formatINR(preset.onRoadPrice)})
                </span>
              </button>
            ))}
          </div>

          {/* Two-Column Body */}
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Sliders */}
            <div className="lg:col-span-7 space-y-6">
              {/* Daily Commute & Ownership Years */}
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <div className="flex justify-between items-baseline gap-2 text-sm mb-2">
                    <label className="text-slate-700 font-semibold">
                      {t.dailyCommute}
                    </label>
                    <span className="font-bold text-cyan-700 tabular-nums whitespace-nowrap">
                      {dailyKm} km/day
                    </span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={150}
                    step={5}
                    value={dailyKm}
                    onChange={(e) => setDailyKm(Number(e.target.value))}
                    className={sliderCyan}
                  />
                  <p className="text-[11px] text-slate-400 mt-1 tabular-nums">
                    {monthlyKm.toLocaleString("en-IN")} km/month
                  </p>
                </div>

                <div>
                  <div className="flex justify-between items-baseline gap-2 text-sm mb-2">
                    <label className="text-slate-700 font-semibold">
                      {t.ownershipYears}
                    </label>
                    <span className="font-bold text-orange-600 tabular-nums whitespace-nowrap">
                      {years} {t.yearsUnit}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={10}
                    value={years}
                    onChange={(e) => setYears(Number(e.target.value))}
                    className={sliderOrange}
                  />
                </div>
              </div>

              {/* Petrol Running Sliders */}
              {(mode === "petrol" || mode === "compare") && (
                <div className="grid sm:grid-cols-2 gap-5 pt-4 border-t border-slate-100">
                  <div>
                    <div className="flex justify-between items-baseline gap-2 text-sm mb-2">
                      <label className="text-slate-700 font-medium">
                        {t.petrolMileage}
                      </label>
                      <span className="font-bold text-cyan-700 tabular-nums whitespace-nowrap">
                        {mileage} km/l
                      </span>
                    </div>
                    <input
                      type="range"
                      min={15}
                      max={80}
                      value={mileage}
                      onChange={(e) => {
                        setMileage(Number(e.target.value));
                        setActivePreset("custom");
                      }}
                      className={sliderCyan}
                    />
                  </div>

                  <div>
                    <div className="flex justify-between items-baseline gap-2 text-sm mb-2">
                      <label className="text-slate-700 font-medium">
                        {t.petrolPrice}
                      </label>
                      <span className="font-bold text-orange-600 tabular-nums whitespace-nowrap">
                        ₹{fuelPrice}/L
                      </span>
                    </div>
                    <input
                      type="range"
                      min={85}
                      max={130}
                      value={fuelPrice}
                      onChange={(e) => setFuelPrice(Number(e.target.value))}
                      className={sliderOrange}
                    />
                  </div>
                </div>
              )}

              {/* EV Running Sliders */}
              {(mode === "ev" || mode === "compare") && (
                <div className="grid sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100">
                  <div>
                    <div className="flex justify-between items-baseline gap-1 text-sm mb-2">
                      <label className="text-slate-700 font-medium">
                        {t.evRange}
                      </label>
                      <span className="font-bold text-cyan-700 tabular-nums whitespace-nowrap">
                        {evRange} km
                      </span>
                    </div>
                    <input
                      type="range"
                      min={50}
                      max={200}
                      step={5}
                      value={evRange}
                      onChange={(e) => {
                        setEvRange(Number(e.target.value));
                        setActivePreset("custom");
                      }}
                      className={sliderCyan}
                    />
                  </div>

                  <div>
                    <div className="flex justify-between items-baseline gap-1 text-sm mb-2">
                      <label className="text-slate-700 font-medium">
                        {t.batterySize}
                      </label>
                      <span className="font-bold text-cyan-700 tabular-nums whitespace-nowrap">
                        {batteryKwh.toFixed(1)} kWh
                      </span>
                    </div>
                    <input
                      type="range"
                      min={1.5}
                      max={6.0}
                      step={0.1}
                      value={batteryKwh}
                      onChange={(e) => {
                        setBatteryKwh(Number(e.target.value));
                        setActivePreset("custom");
                      }}
                      className={sliderCyan}
                    />
                  </div>

                  <div>
                    <div className="flex justify-between items-baseline gap-1 text-sm mb-2">
                      <label className="text-slate-700 font-medium">
                        {t.powerRate}
                      </label>
                      <span className="font-bold text-orange-600 tabular-nums whitespace-nowrap">
                        ₹{powerRate}/u
                      </span>
                    </div>
                    <input
                      type="range"
                      min={4}
                      max={18}
                      step={1}
                      value={powerRate}
                      onChange={(e) => setPowerRate(Number(e.target.value))}
                      className={sliderOrange}
                    />
                  </div>
                </div>
              )}

              {/* True Ownership Section: On-Road Price + Maintenance + Loan EMI */}
              {includeOwnership && (
                <div className="p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-5">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                      {t.ownershipSection}
                    </h2>
                    <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={useLoan}
                        onChange={(e) => setUseLoan(e.target.checked)}
                        className="w-4 h-4 accent-orange-600 rounded cursor-pointer"
                      />
                      {t.loanToggle}
                    </label>
                  </div>

                  {/* On-Road Prices */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    {(mode === "petrol" || mode === "compare") && (
                      <div>
                        <div className="flex justify-between text-xs sm:text-sm mb-1.5">
                          <label className="text-slate-600 font-medium">
                            {t.petrolOnRoad}
                          </label>
                          <span className="font-bold text-slate-900 tabular-nums">
                            {formatINR(petrolOnRoad)}
                          </span>
                        </div>
                        <input
                          type="range"
                          min={60000}
                          max={350000}
                          step={2500}
                          value={petrolOnRoad}
                          onChange={(e) => {
                            setPetrolOnRoad(Number(e.target.value));
                            setActivePreset("custom");
                          }}
                          className={sliderCyan}
                        />
                      </div>
                    )}

                    {(mode === "ev" || mode === "compare") && (
                      <div>
                        <div className="flex justify-between text-xs sm:text-sm mb-1.5">
                          <label className="text-slate-600 font-medium">
                            {t.evOnRoad}
                          </label>
                          <span className="font-bold text-cyan-700 tabular-nums">
                            {formatINR(evOnRoad)}
                          </span>
                        </div>
                        <input
                          type="range"
                          min={60000}
                          max={350000}
                          step={2500}
                          value={evOnRoad}
                          onChange={(e) => {
                            setEvOnRoad(Number(e.target.value));
                            setActivePreset("custom");
                          }}
                          className={sliderCyan}
                        />
                      </div>
                    )}
                  </div>

                  {/* Annual Maintenance */}
                  <div className="grid sm:grid-cols-2 gap-4 pt-2 border-t border-slate-200/80">
                    {(mode === "petrol" || mode === "compare") && (
                      <div>
                        <div className="flex justify-between text-xs sm:text-sm mb-1.5">
                          <label className="text-slate-600 font-medium">
                            {t.petrolMaint}
                          </label>
                          <span className="font-bold text-slate-900 tabular-nums">
                            {formatINR(petrolMaintYearly)}/yr
                          </span>
                        </div>
                        <input
                          type="range"
                          min={1000}
                          max={15000}
                          step={500}
                          value={petrolMaintYearly}
                          onChange={(e) =>
                            setPetrolMaintYearly(Number(e.target.value))
                          }
                          className={sliderOrange}
                        />
                      </div>
                    )}

                    {(mode === "ev" || mode === "compare") && (
                      <div>
                        <div className="flex justify-between text-xs sm:text-sm mb-1.5">
                          <label className="text-slate-600 font-medium">
                            {t.evMaint}
                          </label>
                          <span className="font-bold text-cyan-700 tabular-nums">
                            {formatINR(evMaintYearly)}/yr
                          </span>
                        </div>
                        <input
                          type="range"
                          min={500}
                          max={10000}
                          step={500}
                          value={evMaintYearly}
                          onChange={(e) => setEvMaintYearly(Number(e.target.value))}
                          className={sliderOrange}
                        />
                      </div>
                    )}
                  </div>

                  {/* Loan EMI Sliders */}
                  {useLoan && (
                    <div className="grid sm:grid-cols-3 gap-4 pt-3 border-t border-slate-200/80">
                      <div>
                        <div className="flex justify-between text-xs mb-1.5">
                          <label className="text-slate-600 font-medium">
                            {t.downPayment}
                          </label>
                          <span className="font-bold text-slate-900 tabular-nums">
                            {downPaymentPct}%
                          </span>
                        </div>
                        <input
                          type="range"
                          min={0}
                          max={60}
                          step={5}
                          value={downPaymentPct}
                          onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                          className={sliderOrange}
                        />
                      </div>

                      <div>
                        <div className="flex justify-between text-xs mb-1.5">
                          <label className="text-slate-600 font-medium">
                            {t.interestRate}
                          </label>
                          <span className="font-bold text-slate-900 tabular-nums">
                            {interestRate.toFixed(1)}%
                          </span>
                        </div>
                        <input
                          type="range"
                          min={7}
                          max={18}
                          step={0.5}
                          value={interestRate}
                          onChange={(e) => setInterestRate(Number(e.target.value))}
                          className={sliderOrange}
                        />
                      </div>

                      <div>
                        <div className="flex justify-between text-xs mb-1.5">
                          <label className="text-slate-600 font-medium">
                            {t.loanTenure}
                          </label>
                          <span className="font-bold text-slate-900 tabular-nums">
                            {loanMonths} {t.monthsUnit}
                          </span>
                        </div>
                        <input
                          type="range"
                          min={12}
                          max={60}
                          step={6}
                          value={loanMonths}
                          onChange={(e) => setLoanMonths(Number(e.target.value))}
                          className={sliderOrange}
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Right Column: Live Summary Readout */}
            <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
              {mode === "compare" ? (
                <>
                  {/* Cost per km badges */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3.5 rounded-lg bg-white border border-slate-200">
                      <p className="text-xs font-medium text-slate-500 mb-1">
                        {t.modePetrol} ({t.costPerKm})
                      </p>
                      <p className="text-xl font-extrabold text-slate-900 tabular-nums">
                        ₹{petrolCostPerKm.toFixed(2)}
                        <span className="text-xs text-slate-500 font-normal">/km</span>
                      </p>
                    </div>
                    <div className="p-3.5 rounded-lg bg-cyan-50/70 border border-cyan-200">
                      <p className="text-xs font-medium text-cyan-800 mb-1">
                        {t.modeEv} ({t.costPerKm})
                      </p>
                      <p className="text-xl font-extrabold text-cyan-700 tabular-nums">
                        ₹{evCostPerKm.toFixed(2)}
                        <span className="text-xs text-cyan-700/70 font-normal">/km</span>
                      </p>
                    </div>
                  </div>

                  {/* Monthly EMI Row when Loan is Active */}
                  {includeOwnership && useLoan && (
                    <div className="grid grid-cols-2 gap-3 pt-1">
                      <div className="p-3 rounded-lg bg-white border border-slate-200">
                        <p className="text-[11px] font-semibold text-slate-500">
                          {t.modePetrol} {t.monthlyEmi}
                        </p>
                        <p className="text-base font-bold text-slate-900 tabular-nums mt-0.5">
                          {formatINR(petrolEmi)}/mo
                        </p>
                      </div>
                      <div className="p-3 rounded-lg bg-white border border-cyan-200">
                        <p className="text-[11px] font-semibold text-cyan-700">
                          {t.modeEv} {t.monthlyEmi}
                        </p>
                        <p className="text-base font-bold text-cyan-700 tabular-nums mt-0.5">
                          {formatINR(evEmi)}/mo
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Breakdown Table */}
                  <div className="space-y-2.5 pt-3 border-t border-slate-200 text-sm">
                    <div className="flex justify-between text-xs font-semibold text-slate-400 uppercase">
                      <span>
                        {years} {t.yearsUnit} Breakdown
                      </span>
                      <div className="flex gap-5">
                        <span className="w-20 text-right text-slate-600">
                          {t.modePetrol}
                        </span>
                        <span className="w-20 text-right text-cyan-700">
                          {t.modeEv}
                        </span>
                      </div>
                    </div>

                    {includeOwnership && (
                      <div className="flex justify-between items-baseline">
                        <span className="text-slate-600">{t.vehicleCost}</span>
                        <div className="flex gap-5 tabular-nums font-medium">
                          <span className="w-20 text-right text-slate-800">
                            {formatINR(petrolTotalVehicleCost)}
                          </span>
                          <span className="w-20 text-right text-cyan-700">
                            {formatINR(evTotalVehicleCost)}
                          </span>
                        </div>
                      </div>
                    )}

                    <div className="flex justify-between items-baseline">
                      <span className="text-slate-600">{t.runningOnly}</span>
                      <div className="flex gap-5 tabular-nums font-medium">
                        <span className="w-20 text-right text-slate-800">
                          {formatINR(petrolTotalFuel)}
                        </span>
                        <span className="w-20 text-right text-cyan-700">
                          {formatINR(evTotalCharge)}
                        </span>
                      </div>
                    </div>

                    {includeOwnership && (
                      <div className="flex justify-between items-baseline">
                        <span className="text-slate-600">{t.maintTotal}</span>
                        <div className="flex gap-5 tabular-nums font-medium">
                          <span className="w-20 text-right text-slate-800">
                            {formatINR(petrolMaintTotal)}
                          </span>
                          <span className="w-20 text-right text-cyan-700">
                            {formatINR(evMaintTotal)}
                          </span>
                        </div>
                      </div>
                    )}

                    <div className="flex justify-between items-baseline pt-2.5 border-t border-slate-200 font-bold">
                      <span className="text-slate-900">{t.totalCost}</span>
                      <div className="flex gap-5 tabular-nums">
                        <span className="w-20 text-right text-slate-900">
                          {formatINR(petrolGrandTotal)}
                        </span>
                        <span className="w-20 text-right text-cyan-700">
                          {formatINR(evGrandTotal)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Net Winner / Savings Callout */}
                  <div
                    className={`p-4 rounded-xl border ${
                      netSavings >= 0
                        ? "bg-orange-50 border-orange-200"
                        : "bg-emerald-50 border-emerald-200"
                    }`}
                  >
                    <p
                      className={`text-xs font-semibold uppercase tracking-wider mb-1 ${
                        netSavings >= 0 ? "text-orange-700" : "text-emerald-700"
                      }`}
                    >
                      {netSavings >= 0 ? t.evSavings : t.petrolWins} ({years}{" "}
                      {t.yearsUnit})
                    </p>
                    <p
                      className={`text-3xl sm:text-4xl font-extrabold tabular-nums ${
                        netSavings >= 0 ? "text-orange-600" : "text-emerald-700"
                      }`}
                    >
                      {formatINR(Math.abs(netSavings))}
                    </p>
                  </div>

                  {/* EV Break-Even Pill */}
                  {includeOwnership && (
                    <div className="p-3.5 rounded-xl bg-white border border-slate-200">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        {t.breakEvenTitle}
                      </p>
                      <p className="text-sm font-bold text-slate-900 mt-0.5">
                        {breakEvenText}
                      </p>
                    </div>
                  )}
                </>
              ) : (
                <>
                  {/* Single Vehicle Mode (Petrol or EV) */}
                  <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {t.costPerKm}
                    </span>
                    <span className="px-3 py-1 rounded-full text-sm font-bold bg-cyan-100 text-cyan-800 tabular-nums">
                      ₹
                      {(mode === "petrol" ? petrolCostPerKm : evCostPerKm).toFixed(2)}
                      /km
                    </span>
                  </div>

                  {includeOwnership && useLoan && (
                    <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                          {t.monthlyEmi}
                        </p>
                        <p className="text-2xl font-extrabold text-slate-900 tabular-nums mt-0.5">
                          {formatINR(mode === "petrol" ? petrolEmi : evEmi)}/mo
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-slate-500">{t.totalInterest}</p>
                        <p className="text-sm font-bold text-orange-600 tabular-nums mt-0.5">
                          {formatINR(
                            mode === "petrol"
                              ? petrolTotalInterest
                              : evTotalInterest
                          )}
                        </p>
                      </div>
                    </div>
                  )}

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {includeOwnership ? t.monthlyOutflow : t.monthlyCost}
                    </p>
                    <p className="text-3xl font-extrabold text-cyan-700 tabular-nums mt-1">
                      {formatINR(
                        mode === "petrol"
                          ? petrolMonthlyFuel +
                              (includeOwnership
                                ? petrolEmi + petrolMaintYearly / 12
                                : 0)
                          : evMonthlyCharge +
                              (includeOwnership ? evEmi + evMaintYearly / 12 : 0)
                      )}
                    </p>
                  </div>

                  <div className="border-t border-slate-200 pt-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {t.yearlyCost}
                    </p>
                    <p className="text-2xl font-bold text-slate-900 tabular-nums mt-1">
                      {formatINR(
                        mode === "petrol" ? petrolYearlyFuel : evYearlyCharge
                      )}
                    </p>
                  </div>

                  <div className="border-t border-slate-200 pt-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {t.totalCost} ({years} {t.yearsUnit})
                    </p>
                    <p className="text-3xl font-extrabold text-orange-600 tabular-nums mt-1">
                      {formatINR(
                        mode === "petrol" ? petrolGrandTotal : evGrandTotal
                      )}
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>
        </section>

        {/* Popular Comparisons Strip */}
        <section id="compare" className="mt-14">
          <h2 className="text-2xl font-bold text-slate-900 mb-1">
            {t.popularComparisons}
          </h2>
          <p className="text-slate-600 text-sm mb-6">{t.popularSub}</p>

          <div className="grid md:grid-cols-3 gap-5">
            {[
              {
                title: "Activa 6G vs. Ather 450X",
                specs: "₹93k Petrol (48 km/l) vs. ₹1.65L EV (105 km)",
                petrolId: "activa",
                evId: "ather",
              },
              {
                title: "Splendor+ vs. Ola S1 Air",
                specs: "₹92.5k Commuter (65 km/l) vs. ₹1.18L EV (100 km)",
                petrolId: "splendor",
                evId: "ola",
              },
              {
                title: "Pulsar 150 vs. Ather 450X",
                specs: "₹1.38L 150cc (45 km/l) vs. ₹1.65L EV (105 km)",
                petrolId: "pulsar",
                evId: "ather",
              },
            ].map((item) => (
              <button
                key={item.title}
                onClick={() => loadComparison(item.petrolId, item.evId)}
                className="text-left p-5 rounded-xl bg-white border border-slate-200 hover:border-cyan-500 hover:shadow-md transition group cursor-pointer"
              >
                <p className="font-bold text-lg text-slate-900 group-hover:text-cyan-700 transition">
                  {item.title}
                </p>
                <p className="text-xs text-slate-500 mt-1 mb-4">{item.specs}</p>
                <span className="text-xs font-semibold text-orange-600">
                  {t.loadComparison}
                </span>
              </button>
            ))}
          </div>
        </section>
      </main>

      {/* Compact White Footer */}
      <footer className="border-t border-slate-200 bg-white py-8 px-5 text-center text-xs text-slate-500">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>
            <strong className="text-slate-700">RideMath</strong> — {t.footerNote}
          </p>
          <p>© 2026 RideMath</p>
        </div>
      </footer>
    </div>
  );
}