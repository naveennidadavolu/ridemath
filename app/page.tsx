"use client";

import { useState } from "react";

type Language = "en" | "te";
type CalcMode = "petrol" | "ev" | "compare";

interface Preset {
  id: string;
  name: string;
  type: "petrol" | "ev";
  mileage?: number;
  evRange?: number;
  batteryKwh?: number;
  tag: string;
}

const PRESETS: Preset[] = [
  { id: "activa", name: "Activa 6G", type: "petrol", mileage: 48, tag: "Scooter" },
  { id: "splendor", name: "Splendor+", type: "petrol", mileage: 65, tag: "Commuter" },
  { id: "pulsar", name: "Pulsar 150", type: "petrol", mileage: 45, tag: "150cc" },
  { id: "ather", name: "Ather 450X", type: "ev", evRange: 105, batteryKwh: 3.7, tag: "EV" },
  { id: "ola", name: "Ola S1 Air", type: "ev", evRange: 100, batteryKwh: 3.0, tag: "EV" },
];

const COPY = {
  en: {
    navCalculators: "Calculators",
    navBikes: "Bikes",
    navCompare: "Compare",
    badge: "Real-World Indian Road Estimates",
    heroTitle1: "Calculate the real cost of your ",
    heroTitle2: "next ride",
    heroSub:
      "Adjust daily commute, real-world mileage, and fuel or charging rates to see exact running costs and EV savings.",
    modePetrol: "Petrol",
    modeEv: "Electric (EV)",
    modeCompare: "EV vs. Petrol",
    quickPresets: "Quick-Fill Popular Rides",
    dailyCommute: "Daily Commute",
    petrolMileage: "Real-World Mileage",
    petrolPrice: "Petrol Price",
    evRange: "EV Real-World Range",
    batterySize: "Battery Capacity",
    powerRate: "Electricity Rate",
    ownershipYears: "Ownership Period",
    yearsUnit: "Years",
    costPerKm: "Cost per km",
    monthlyCost: "Monthly Running Cost",
    yearlyCost: "Yearly Running Cost",
    totalCost: "Total Running Cost",
    petrolTotal: "Petrol Total",
    evTotal: "EV Total",
    evSavings: "Total Savings with EV",
    popularComparisons: "Popular Comparisons",
    popularSub: "Click any matchup to load its real-world numbers into the calculator.",
    loadComparison: "Load in Calculator →",
    footerNote:
      "Estimates reflect real-world fuel and home-charging costs. Service, insurance, and resale calculators coming next.",
  },
  te: {
    navCalculators: "కాలిక్యులేటర్లు",
    navBikes: "బైక్‌లు",
    navCompare: "పోలిక",
    badge: "రియల్-వరల్డ్ రోడ్ అంచనాలు",
    heroTitle1: "మీ తదుపరి రైడ్ యొక్క ",
    heroTitle2: "అసలు ఖర్చును లెక్కించండి",
    heroSub:
      "రోజువారీ ప్రయాణం, రియల్-వరల్డ్ మైలేజ్ మరియు పెట్రోల్ లేదా కరెంట్ ధరలను బట్టి అసలు ఖర్చు మరియు EV ఆదాను తెలుసుకోండి.",
    modePetrol: "పెట్రోల్",
    modeEv: "ఎలక్ట్రిక్ (EV)",
    modeCompare: "EV vs పెట్రోల్",
    quickPresets: "జనాదరణ పొందిన బైక్‌లు",
    dailyCommute: "రోజువారీ ప్రయాణం",
    petrolMileage: "రియల్-వరల్డ్ మైలేజ్",
    petrolPrice: "పెట్రోల్ ధర",
    evRange: "EV రేంజ్ (ఒక ఛార్జ్‌కు)",
    batterySize: "బ్యాటరీ సామర్థ్యం",
    powerRate: "కరెంట్ ధర (యూనిట్)",
    ownershipYears: "వినియోగ కాలం",
    yearsUnit: "సంవత్సరాలు",
    costPerKm: "కి.మీ.కు ఖర్చు",
    monthlyCost: "నెలవారీ ఖర్చు",
    yearlyCost: "వార్షిక ఖర్చు",
    totalCost: "మొత్తం ఖర్చు",
    petrolTotal: "పెట్రోల్ మొత్తం",
    evTotal: "EV మొత్తం",
    evSavings: "EV తో మొత్తం ఆదా",
    popularComparisons: "జనాదరణ పొందిన పోలికలు",
    popularSub: "ఏదైనా పోలికపై క్లిక్ చేసి కాలిక్యులేటర్‌లో తక్షణమే లెక్కించండి.",
    loadComparison: "కాలిక్యులేటర్‌లో చూడండి →",
    footerNote:
      "ఈ అంచనాలు రియల్-వరల్డ్ పెట్రోల్ మరియు హోమ్-ఛార్జింగ్ ఖర్చులపై ఆధారపడి ఉంటాయి.",
  },
};

export default function Home() {
  const [lang, setLang] = useState<Language>("en");
  const [mode, setMode] = useState<CalcMode>("compare");
  const [activePreset, setActivePreset] = useState<string>("activa");

  // Shared inputs
  const [dailyKm, setDailyKm] = useState(35);
  const [years, setYears] = useState(5);

  // Petrol inputs
  const [mileage, setMileage] = useState(48);
  const [fuelPrice, setFuelPrice] = useState(107);

  // EV inputs
  const [evRange, setEvRange] = useState(105);
  const [batteryKwh, setBatteryKwh] = useState(3.7);
  const [powerRate, setPowerRate] = useState(8);

  const t = COPY[lang];

  // Calculations
  const monthlyKm = dailyKm * 30;

  const petrolCostPerKm = fuelPrice / mileage;
  const petrolMonthly = Math.round(monthlyKm * petrolCostPerKm);
  const petrolYearly = petrolMonthly * 12;
  const petrolTotal = petrolYearly * years;

  const evCostPerKm = (batteryKwh * powerRate) / evRange;
  const evMonthly = Math.round(monthlyKm * evCostPerKm);
  const evYearly = evMonthly * 12;
  const evTotal = evYearly * years;

  const totalSavings = petrolTotal - evTotal;

  const applyPreset = (preset: Preset) => {
    setActivePreset(preset.id);
    if (preset.type === "petrol" && preset.mileage) {
      setMileage(preset.mileage);
      if (mode === "ev") setMode("petrol");
    } else if (preset.type === "ev" && preset.evRange && preset.batteryKwh) {
      setEvRange(preset.evRange);
      setBatteryKwh(preset.batteryKwh);
      if (mode === "petrol") setMode("ev");
    }
  };

  const loadComparison = (
    pMileage: number,
    eRange: number,
    eBattery: number
  ) => {
    setMileage(pMileage);
    setEvRange(eRange);
    setBatteryKwh(eBattery);
    setActivePreset("custom");
    setMode("compare");
    document.getElementById("calculator")?.scrollIntoView({ behavior: "smooth" });
  };

  const formatINR = (val: number) => `₹${Math.round(val).toLocaleString("en-IN")}`;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-cyan-100">
      {/* Sticky White Header */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-md shadow-xs">
        <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
          {/* Wordmark */}
          <a href="#" className="flex items-center gap-2">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-gradient-to-tr from-cyan-600 to-orange-500" />
            <span className="text-2xl font-extrabold tracking-tight">
              <span className="text-slate-900">Ride</span>
              <span className="text-orange-600">Math</span>
            </span>
          </a>

          {/* Navigation */}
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

          {/* Language Toggle */}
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
      <main id="calculator" className="max-w-6xl mx-auto px-5 pt-9 pb-16">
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
        <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-8 shadow-sm">
          {/* Top Controls: Mode Tabs + Presets */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-200">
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
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition cursor-pointer ${
                    mode === tab.id
                      ? "bg-white text-cyan-700 shadow-xs border border-slate-200/80"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Quick-Fill Presets */}
            <div id="presets" className="flex flex-wrap items-center gap-2">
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
                  {preset.name}
                </button>
              ))}
            </div>
          </div>

          {/* Two-Column Body */}
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Sliders */}
            <div className="lg:col-span-7 space-y-6">
              {/* Daily Commute */}
              <div>
                <div className="flex justify-between items-baseline gap-2 text-sm mb-2">
                  <label className="text-slate-700 font-semibold">
                    {t.dailyCommute}
                  </label>
                  <span className="font-bold text-cyan-700 tabular-nums whitespace-nowrap">
                    {dailyKm} km/day ({monthlyKm.toLocaleString("en-IN")} km/mo)
                  </span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={150}
                  step={5}
                  value={dailyKm}
                  onChange={(e) => setDailyKm(Number(e.target.value))}
                  className="w-full accent-cyan-600 cursor-pointer"
                />
              </div>

              {/* Petrol Sliders */}
              {(mode === "petrol" || mode === "compare") && (
                <div className="grid sm:grid-cols-2 gap-5 pt-2">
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
                      className="w-full accent-cyan-600 cursor-pointer"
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
                      className="w-full accent-orange-500 cursor-pointer"
                    />
                  </div>
                </div>
              )}

              {/* EV Sliders */}
              {(mode === "ev" || mode === "compare") && (
                <div className="grid sm:grid-cols-2 gap-5 pt-4 border-t border-slate-100">
                  <div>
                    <div className="flex justify-between items-baseline gap-2 text-sm mb-2">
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
                      className="w-full accent-cyan-600 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between items-baseline gap-2 text-sm mb-2">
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
                      className="w-full accent-cyan-600 cursor-pointer"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <div className="flex justify-between items-baseline gap-2 text-sm mb-2">
                      <label className="text-slate-700 font-medium">
                        {t.powerRate}
                      </label>
                      <span className="font-bold text-orange-600 tabular-nums whitespace-nowrap">
                        ₹{powerRate}/unit
                      </span>
                    </div>
                    <input
                      type="range"
                      min={4}
                      max={18}
                      step={1}
                      value={powerRate}
                      onChange={(e) => setPowerRate(Number(e.target.value))}
                      className="w-full accent-orange-500 cursor-pointer"
                    />
                  </div>
                </div>
              )}

              {/* Ownership Period */}
              <div className="pt-4 border-t border-slate-100">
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
                  className="w-full accent-orange-500 cursor-pointer"
                />
              </div>
            </div>

            {/* Right Column: Clean Summary Panel */}
            <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-5">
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
                    <div className="p-3.5 rounded-lg bg-cyan-50/60 border border-cyan-200">
                      <p className="text-xs font-medium text-cyan-800 mb-1">
                        {t.modeEv} ({t.costPerKm})
                      </p>
                      <p className="text-xl font-extrabold text-cyan-700 tabular-nums">
                        ₹{evCostPerKm.toFixed(2)}
                        <span className="text-xs text-cyan-700/70 font-normal">/km</span>
                      </p>
                    </div>
                  </div>

                  {/* Multi-Year Totals */}
                  <div className="space-y-3 pt-2 border-t border-slate-200">
                    <div className="flex justify-between items-baseline">
                      <span className="text-sm text-slate-600">
                        {t.petrolTotal} ({years}y)
                      </span>
                      <span className="text-lg font-bold text-slate-900 tabular-nums">
                        {formatINR(petrolTotal)}
                      </span>
                    </div>
                    <div className="flex justify-between items-baseline">
                      <span className="text-sm text-slate-600">
                        {t.evTotal} ({years}y)
                      </span>
                      <span className="text-lg font-bold text-cyan-700 tabular-nums">
                        {formatINR(evTotal)}
                      </span>
                    </div>
                  </div>

                  {/* Savings Callout */}
                  <div className="p-4 rounded-xl bg-orange-50 border border-orange-200">
                    <p className="text-xs font-semibold uppercase tracking-wider text-orange-700 mb-1">
                      {t.evSavings} ({years} {t.yearsUnit})
                    </p>
                    <p className="text-3xl sm:text-4xl font-extrabold text-orange-600 tabular-nums">
                      {formatINR(Math.max(0, totalSavings))}
                    </p>
                  </div>
                </>
              ) : (
                <>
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

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {t.monthlyCost}
                    </p>
                    <p className="text-3xl font-extrabold text-cyan-700 tabular-nums mt-1">
                      {formatINR(mode === "petrol" ? petrolMonthly : evMonthly)}
                    </p>
                  </div>

                  <div className="border-t border-slate-200 pt-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {t.yearlyCost}
                    </p>
                    <p className="text-2xl font-bold text-slate-900 tabular-nums mt-1">
                      {formatINR(mode === "petrol" ? petrolYearly : evYearly)}
                    </p>
                  </div>

                  <div className="border-t border-slate-200 pt-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {t.totalCost} ({years} {t.yearsUnit})
                    </p>
                    <p className="text-3xl font-extrabold text-orange-600 tabular-nums mt-1">
                      {formatINR(mode === "petrol" ? petrolTotal : evTotal)}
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
                specs: "48 km/l Petrol vs. 105 km Range EV",
                pMileage: 48,
                eRange: 105,
                eBattery: 3.7,
              },
              {
                title: "Splendor+ vs. Ola S1 Air",
                specs: "65 km/l Commuter vs. 100 km Range EV",
                pMileage: 65,
                eRange: 100,
                eBattery: 3.0,
              },
              {
                title: "Pulsar 150 vs. Ather 450X",
                specs: "45 km/l 150cc vs. 105 km Range EV",
                pMileage: 45,
                eRange: 105,
                eBattery: 3.7,
              },
            ].map((item) => (
              <button
                key={item.title}
                onClick={() =>
                  loadComparison(item.pMileage, item.eRange, item.eBattery)
                }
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