"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { PETROL_BIKES, EV_BIKES, POPULAR_MATCHUPS } from "../data/vehicles";
import { COPY, type Language } from "../data/translations";

type CalcMode = "compare" | "petrol" | "ev";

function calculateEMI(principal: number, annualRate: number, months: number): number {
  if (principal <= 0 || months <= 0) return 0;
  if (annualRate <= 0) return principal / months;
  const r = annualRate / 12 / 100;
  const factor = Math.pow(1 + r, months);
  return (principal * r * factor) / (factor - 1);
}

function RideMathCalculator() {
  const searchParams = useSearchParams();

  const [lang, setLang] = useState<Language>("en");
  const [mode, setMode] = useState<CalcMode>("compare");

  // Selected Bikes
  const [petrolId, setPetrolId] = useState<string>("activa");
  const [evId, setEvId] = useState<string>("ather450x");

  // 2 Primary Sliders (Visible by Default)
  const [dailyKm, setDailyKm] = useState(35);
  const [years, setYears] = useState(5);

  // Collapsible Drawers
  const [useLoan, setUseLoan] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [includeOwnership, setIncludeOwnership] = useState(true);

  // Petrol Specs
  const [mileage, setMileage] = useState(48);
  const [fuelPrice, setFuelPrice] = useState(107);
  const [petrolOnRoad, setPetrolOnRoad] = useState(93000);
  const [petrolMaintYearly, setPetrolMaintYearly] = useState(4200);

  // EV Specs
  const [evRange, setEvRange] = useState(105);
  const [batteryKwh, setBatteryKwh] = useState(3.7);
  const [powerRate, setPowerRate] = useState(8);
  const [evOnRoad, setEvOnRoad] = useState(165000);
  const [evMaintYearly, setEvMaintYearly] = useState(2200);

  // Loan Specs
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [interestRate, setInterestRate] = useState(10.5);
  const [loanMonths, setLoanMonths] = useState(36);

  const t = COPY[lang];

  const handlePetrolSelect = (id: string) => {
    setPetrolId(id);
    const bike = PETROL_BIKES.find((b) => b.id === id);
    if (bike) {
      setMileage(bike.mileage);
      setPetrolOnRoad(bike.onRoadPrice);
      setPetrolMaintYearly(bike.yearlyMaint);
    }
  };

  const handleEvSelect = (id: string) => {
    setEvId(id);
    const bike = EV_BIKES.find((b) => b.id === id);
    if (bike) {
      setEvRange(bike.evRange);
      setBatteryKwh(bike.batteryKwh);
      setEvOnRoad(bike.onRoadPrice);
      setEvMaintYearly(bike.yearlyMaint);
    }
  };

  // Pre-load bike when arriving from /bikes page
  useEffect(() => {
    const pParam = searchParams.get("petrol");
    const eParam = searchParams.get("ev");

    if (pParam) {
      const bike = PETROL_BIKES.find((b) => b.id === pParam);
      if (bike) {
        setPetrolId(bike.id);
        setMileage(bike.mileage);
        setPetrolOnRoad(bike.onRoadPrice);
        setPetrolMaintYearly(bike.yearlyMaint);
        setMode("compare");
      }
    }

    if (eParam) {
      const bike = EV_BIKES.find((b) => b.id === eParam);
      if (bike) {
        setEvId(bike.id);
        setEvRange(bike.evRange);
        setBatteryKwh(bike.batteryKwh);
        setEvOnRoad(bike.onRoadPrice);
        setEvMaintYearly(bike.yearlyMaint);
        setMode("compare");
      }
    }
  }, [searchParams]);

  const loadComparison = (pId: string, eId: string) => {
    handlePetrolSelect(pId);
    handleEvSelect(eId);
    setMode("compare");
    setIncludeOwnership(true);
    document.getElementById("calculator")?.scrollIntoView({ behavior: "smooth" });
  };

  // Calculations
  const monthlyKm = dailyKm * 30;

  const petrolCostPerKm = fuelPrice / mileage;
  const petrolMonthlyFuel = Math.round(monthlyKm * petrolCostPerKm);
  const petrolYearlyFuel = petrolMonthlyFuel * 12;
  const petrolTotalFuel = petrolYearlyFuel * years;

  const evCostPerKm = (batteryKwh * powerRate) / evRange;
  const evMonthlyCharge = Math.round(monthlyKm * evCostPerKm);
  const evYearlyCharge = evMonthlyCharge * 12;
  const evTotalCharge = evYearlyCharge * years;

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

  const petrolGrandTotal = includeOwnership
    ? petrolTotalVehicleCost + petrolTotalFuel + petrolMaintTotal
    : petrolTotalFuel;

  const evGrandTotal = includeOwnership
    ? evTotalVehicleCost + evTotalCharge + evMaintTotal
    : evTotalCharge;

  const netSavings = petrolGrandTotal - evGrandTotal;

  // EV Break-Even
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

  const formatINR = (val: number) => `₹${Math.round(val).toLocaleString("en-IN")}`;

  const selectedPetrolName =
    PETROL_BIKES.find((b) => b.id === petrolId)?.name ?? t.customOption;
  const selectedEvName =
    EV_BIKES.find((b) => b.id === evId)?.name ?? t.customOption;

  const sliderCyan =
    "w-full h-2 rounded-full appearance-none bg-slate-200 cursor-pointer " +
    "[&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 " +
    "[&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-cyan-600 [&::-webkit-slider-thumb]:shadow-sm " +
    "[&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-cyan-600 [&::-moz-range-thumb]:border-0";

  const sliderOrange =
    "w-full h-2 rounded-full appearance-none bg-slate-200 cursor-pointer " +
    "[&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 " +
    "[&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-orange-500 [&::-webkit-slider-thumb]:shadow-sm " +
    "[&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-orange-500 [&::-moz-range-thumb]:border-0";

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-cyan-100">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-md shadow-xs">
        <div className="max-w-5xl mx-auto px-4 sm:px-5 h-16 flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-gradient-to-tr from-cyan-600 to-orange-500" />
            <span className="text-2xl font-extrabold tracking-tight">
              <span className="text-slate-900">Ride</span>
              <span className="text-orange-600">Math</span>
            </span>
          </Link>

          <nav className="flex items-center gap-4 sm:gap-7 text-xs sm:text-sm font-semibold text-slate-600">
            <a href="#calculator" className="text-cyan-700 font-bold">
              {t.navCalculators}
            </a>
            <Link href="/bikes" className="hover:text-cyan-700 transition">
              {lang === "en" ? "Bikes" : "బైక్‌లు"}
            </Link>
            <a
              href="#compare"
              className="hidden sm:inline hover:text-cyan-700 transition"
            >
              {t.navCompare}
            </a>
          </nav>

          <button
            onClick={() => setLang(lang === "en" ? "te" : "en")}
            className="px-3 py-1.5 rounded-full border border-slate-200 bg-slate-50 hover:border-cyan-500 text-xs font-semibold tracking-wide transition cursor-pointer shrink-0"
          >
            <span className={lang === "en" ? "text-cyan-700" : "text-slate-400"}>
              EN
            </span>
            <span className="mx-1 text-slate-300">/</span>
            <span className={lang === "te" ? "text-orange-600" : "text-slate-400"}>
              తెలుగు
            </span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main
        id="calculator"
        className="max-w-5xl mx-auto px-4 sm:px-5 pt-8 pb-16 scroll-mt-16"
      >
        <div className="max-w-2xl mb-7">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-cyan-50 text-cyan-700 border border-cyan-200 mb-3">
            {t.badge}
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight text-slate-900 mb-2.5">
            {t.heroTitle1}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-orange-600">
              {t.heroTitle2}
            </span>
          </h1>
          <p className="text-slate-600 text-base sm:text-lg">{t.heroSub}</p>
        </div>

        {/* Clean Calculator Card */}
        <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-7 shadow-sm">
          {/* Mode Bar */}
          <div className="pb-6 mb-6 border-b border-slate-200">
            <div className="inline-flex p-1 rounded-xl bg-slate-100 border border-slate-200">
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
                  className={`px-3.5 sm:px-5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition cursor-pointer ${
                    mode === tab.id
                      ? "bg-white text-cyan-700 shadow-xs border border-slate-200/80"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* LEFT COLUMN: Minimal Inputs */}
            <div className="lg:col-span-7 space-y-6">
              {/* 1. Vehicle Dropdowns */}
              <div
                className={`grid gap-4 ${
                  mode === "compare" ? "sm:grid-cols-2" : "grid-cols-1"
                }`}
              >
                {(mode === "compare" || mode === "petrol") && (
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                      {t.petrolRideLabel}
                    </label>
                    <select
                      value={petrolId}
                      onChange={(e) => handlePetrolSelect(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-900 focus:outline-none focus:border-cyan-600 cursor-pointer"
                    >
                      {PETROL_BIKES.map((bike) => (
                        <option key={bike.id} value={bike.id}>
                          {bike.name} — {formatINR(bike.onRoadPrice)}
                        </option>
                      ))}
                      {petrolId === "custom" && (
                        <option value="custom">
                          {t.customOption} — {formatINR(petrolOnRoad)}
                        </option>
                      )}
                    </select>
                    <p className="text-xs text-slate-500 mt-1.5 tabular-nums">
                      {mileage} km/l • {formatINR(petrolOnRoad)} on-road
                    </p>
                  </div>
                )}

                {(mode === "compare" || mode === "ev") && (
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-cyan-700 mb-1.5">
                      {t.evRideLabel}
                    </label>
                    <select
                      value={evId}
                      onChange={(e) => handleEvSelect(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-cyan-300 bg-cyan-50/30 text-sm font-semibold text-slate-900 focus:outline-none focus:border-cyan-600 cursor-pointer"
                    >
                      {EV_BIKES.map((bike) => (
                        <option key={bike.id} value={bike.id}>
                          {bike.name} — {formatINR(bike.onRoadPrice)}
                        </option>
                      ))}
                      {evId === "custom" && (
                        <option value="custom">
                          {t.customOption} — {formatINR(evOnRoad)}
                        </option>
                      )}
                    </select>
                    <p className="text-xs text-slate-500 mt-1.5 tabular-nums">
                      {evRange} km range • {formatINR(evOnRoad)} on-road
                    </p>
                  </div>
                )}
              </div>

              {/* 2. Only 2 Primary Sliders */}
              <div className="space-y-5 pt-2">
                <div>
                  <div className="flex justify-between items-baseline mb-2">
                    <label className="text-sm font-semibold text-slate-800">
                      {t.dailyCommute}
                    </label>
                    <span className="text-sm font-bold text-cyan-700 tabular-nums">
                      {dailyKm} km/day{" "}
                      <span className="text-xs font-normal text-slate-400">
                        ({monthlyKm.toLocaleString("en-IN")} km/mo)
                      </span>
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
                </div>

                <div>
                  <div className="flex justify-between items-baseline mb-2">
                    <label className="text-sm font-semibold text-slate-800">
                      {t.ownershipYears}
                    </label>
                    <span className="text-sm font-bold text-orange-600 tabular-nums">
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

              {/* 3. Collapsible Loan (EMI) Drawer */}
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 overflow-hidden">
                <label className="flex items-center justify-between p-4 cursor-pointer select-none">
                  <div>
                    <p className="text-sm font-semibold text-slate-800">
                      {t.loanToggle}
                    </p>
                    <p className="text-xs text-slate-500">{t.loanHint}</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={useLoan}
                    onChange={(e) => {
                      setUseLoan(e.target.checked);
                      if (e.target.checked) setIncludeOwnership(true);
                    }}
                    className="w-4 h-4 accent-orange-600 rounded cursor-pointer"
                  />
                </label>

                {useLoan && (
                  <div className="px-4 pb-4 pt-3 border-t border-slate-200 grid sm:grid-cols-3 gap-4 bg-white">
                    <div>
                      <div className="flex justify-between text-xs mb-1.5">
                        <span className="text-slate-600 font-medium">
                          {t.downPayment}
                        </span>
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
                        <span className="text-slate-600 font-medium">
                          {t.interestRate}
                        </span>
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
                        <span className="text-slate-600 font-medium">
                          {t.loanTenure}
                        </span>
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

              {/* 4. Collapsible Advanced Specs Drawer */}
              <div className="rounded-xl border border-slate-200 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setShowAdvanced(!showAdvanced)}
                  className="w-full flex items-center justify-between p-4 bg-white hover:bg-slate-50 transition text-left cursor-pointer"
                >
                  <span className="text-sm font-semibold text-slate-700">
                    {t.customizeBtn}
                  </span>
                  <span className="text-xs font-bold text-cyan-700">
                    {showAdvanced ? "▲" : "▼"}
                  </span>
                </button>

                {showAdvanced && (
                  <div className="p-4 pt-3 border-t border-slate-200 bg-slate-50/50 space-y-5">
                    <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={includeOwnership}
                        onChange={(e) => setIncludeOwnership(e.target.checked)}
                        className="w-4 h-4 accent-cyan-600 rounded cursor-pointer"
                      />
                      {t.includePriceToggle}
                    </label>

                    {(mode === "compare" || mode === "petrol") && (
                      <div className="grid sm:grid-cols-2 gap-4 pt-2 border-t border-slate-200/70">
                        <div>
                          <div className="flex justify-between text-xs mb-1.5">
                            <span className="text-slate-600">{t.petrolOnRoad}</span>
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
                              setPetrolId("custom");
                            }}
                            className={sliderCyan}
                          />
                        </div>

                        <div>
                          <div className="flex justify-between text-xs mb-1.5">
                            <span className="text-slate-600">{t.petrolMileage}</span>
                            <span className="font-bold text-cyan-700 tabular-nums">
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
                              setPetrolId("custom");
                            }}
                            className={sliderCyan}
                          />
                        </div>

                        <div>
                          <div className="flex justify-between text-xs mb-1.5">
                            <span className="text-slate-600">{t.petrolPrice}</span>
                            <span className="font-bold text-orange-600 tabular-nums">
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

                        <div>
                          <div className="flex justify-between text-xs mb-1.5">
                            <span className="text-slate-600">{t.petrolMaint}</span>
                            <span className="font-bold text-slate-900 tabular-nums">
                              {formatINR(petrolMaintYearly)}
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
                      </div>
                    )}

                    {(mode === "compare" || mode === "ev") && (
                      <div className="grid sm:grid-cols-2 gap-4 pt-3 border-t border-slate-200/70">
                        <div>
                          <div className="flex justify-between text-xs mb-1.5">
                            <span className="text-slate-600">{t.evOnRoad}</span>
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
                              setEvId("custom");
                            }}
                            className={sliderCyan}
                          />
                        </div>

                        <div>
                          <div className="flex justify-between text-xs mb-1.5">
                            <span className="text-slate-600">{t.evRange}</span>
                            <span className="font-bold text-cyan-700 tabular-nums">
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
                              setEvId("custom");
                            }}
                            className={sliderCyan}
                          />
                        </div>

                        <div>
                          <div className="flex justify-between text-xs mb-1.5">
                            <span className="text-slate-600">{t.batterySize}</span>
                            <span className="font-bold text-cyan-700 tabular-nums">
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
                              setEvId("custom");
                            }}
                            className={sliderCyan}
                          />
                        </div>

                        <div>
                          <div className="flex justify-between text-xs mb-1.5">
                            <span className="text-slate-600">{t.powerRate}</span>
                            <span className="font-bold text-orange-600 tabular-nums">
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
                            className={sliderOrange}
                          />
                        </div>

                        <div className="sm:col-span-2">
                          <div className="flex justify-between text-xs mb-1.5">
                            <span className="text-slate-600">{t.evMaint}</span>
                            <span className="font-bold text-cyan-700 tabular-nums">
                              {formatINR(evMaintYearly)}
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
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* RIGHT COLUMN: Verdict-First Result Card */}
            <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
              {mode === "compare" ? (
                <>
                  <div
                    className={`p-5 rounded-xl border ${
                      netSavings >= 0
                        ? "bg-orange-50 border-orange-200"
                        : "bg-emerald-50 border-emerald-200"
                    }`}
                  >
                    <p
                      className={`text-xs font-bold uppercase tracking-wider mb-1 ${
                        netSavings >= 0 ? "text-orange-700" : "text-emerald-700"
                      }`}
                    >
                      {netSavings >= 0 ? t.evSavings : t.petrolWins} ({years}{" "}
                      {t.yearsUnit})
                    </p>
                    <p
                      className={`text-4xl font-extrabold tabular-nums ${
                        netSavings >= 0 ? "text-orange-600" : "text-emerald-700"
                      }`}
                    >
                      {formatINR(Math.abs(netSavings))}
                    </p>
                    {includeOwnership && (
                      <p className="text-xs font-semibold text-slate-700 mt-2.5 pt-2.5 border-t border-black/10">
                        {breakEvenText}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2.5 text-sm">
                    <div className="flex justify-between text-xs font-semibold text-slate-400 uppercase pb-1">
                      <span>{t.breakdownTitle}</span>
                      <div className="flex gap-4">
                        <span className="w-20 text-right text-slate-600">
                          Petrol
                        </span>
                        <span className="w-20 text-right text-cyan-700">EV</span>
                      </div>
                    </div>

                    {includeOwnership && (
                      <div className="flex justify-between items-baseline">
                        <span className="text-slate-600">{t.vehicleCost}</span>
                        <div className="flex gap-4 tabular-nums font-medium">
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
                      <div className="flex gap-4 tabular-nums font-medium">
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
                        <div className="flex gap-4 tabular-nums font-medium">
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
                      <div className="flex gap-4 tabular-nums">
                        <span className="w-20 text-right text-slate-900">
                          {formatINR(petrolGrandTotal)}
                        </span>
                        <span className="w-20 text-right text-cyan-700">
                          {formatINR(evGrandTotal)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-200">
                    <div className="p-3 rounded-xl bg-white border border-slate-200">
                      <p className="text-[11px] font-medium text-slate-500 truncate">
                        {selectedPetrolName}
                      </p>
                      <p className="text-lg font-extrabold text-slate-900 tabular-nums mt-0.5">
                        ₹{petrolCostPerKm.toFixed(2)}
                        <span className="text-xs font-normal text-slate-500">/km</span>
                      </p>
                      {includeOwnership && useLoan && (
                        <p className="text-[11px] text-slate-500 tabular-nums mt-1">
                          EMI:{" "}
                          <strong className="text-slate-800">
                            {formatINR(petrolEmi)}
                          </strong>
                        </p>
                      )}
                    </div>

                    <div className="p-3 rounded-xl bg-cyan-50/60 border border-cyan-200">
                      <p className="text-[11px] font-medium text-cyan-800 truncate">
                        {selectedEvName}
                      </p>
                      <p className="text-lg font-extrabold text-cyan-700 tabular-nums mt-0.5">
                        ₹{evCostPerKm.toFixed(2)}
                        <span className="text-xs font-normal text-cyan-700/70">/km</span>
                      </p>
                      {includeOwnership && useLoan && (
                        <p className="text-[11px] text-cyan-800 tabular-nums mt-1">
                          EMI: <strong>{formatINR(evEmi)}</strong>
                        </p>
                      )}
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="p-5 rounded-xl bg-orange-50 border border-orange-200">
                    <p className="text-xs font-bold uppercase tracking-wider text-orange-700 mb-1">
                      {t.totalCost} ({years} {t.yearsUnit})
                    </p>
                    <p className="text-4xl font-extrabold text-orange-600 tabular-nums">
                      {formatINR(mode === "petrol" ? petrolGrandTotal : evGrandTotal)}
                    </p>
                    <p className="text-xs font-semibold text-slate-700 mt-2">
                      {t.costPerKm}:{" "}
                      <span className="text-cyan-700 font-bold tabular-nums">
                        ₹
                        {(mode === "petrol" ? petrolCostPerKm : evCostPerKm).toFixed(2)}
                        /km
                      </span>
                    </p>
                  </div>

                  {includeOwnership && useLoan && (
                    <div className="flex items-center justify-between p-3.5 rounded-xl bg-white border border-slate-200">
                      <div>
                        <p className="text-[11px] font-semibold uppercase text-slate-500">
                          {t.monthlyEmi}
                        </p>
                        <p className="text-xl font-extrabold text-slate-900 tabular-nums">
                          {formatINR(mode === "petrol" ? petrolEmi : evEmi)}/mo
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-[11px] text-slate-500">{t.totalInterest}</p>
                        <p className="text-sm font-bold text-orange-600 tabular-nums">
                          {formatINR(
                            mode === "petrol" ? petrolTotalInterest : evTotalInterest
                          )}
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="space-y-3 pt-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-600">
                        {includeOwnership ? t.monthlyOutflow : t.monthlyRunning}
                      </span>
                      <span className="font-bold text-cyan-700 tabular-nums">
                        {formatINR(
                          mode === "petrol"
                            ? petrolMonthlyFuel +
                                (includeOwnership
                                  ? petrolEmi + petrolMaintYearly / 12
                                  : 0)
                            : evMonthlyCharge +
                                (includeOwnership ? evEmi + evMaintYearly / 12 : 0)
                        )}
                        /mo
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">{t.yearlyRunning}</span>
                      <span className="font-bold text-slate-900 tabular-nums">
                        {formatINR(
                          mode === "petrol" ? petrolYearlyFuel : evYearlyCharge
                        )}
                        /yr
                      </span>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </section>

        {/* Popular Matchups */}
        <section id="compare" className="mt-14 scroll-mt-16">
          <h2 className="text-2xl font-bold text-slate-900 mb-1">
            {t.popularComparisons}
          </h2>
          <p className="text-slate-600 text-sm mb-6">{t.popularSub}</p>

          <div className="grid md:grid-cols-3 gap-5">
            {POPULAR_MATCHUPS.map((item) => (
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

      {/* Compact Footer */}
      <footer className="border-t border-slate-200 bg-white py-8 px-5 text-center text-xs text-slate-500">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>
            <strong className="text-slate-700">RideMath</strong> — {t.footerNote}
          </p>
          <p>© 2026 RideMath</p>
        </div>
      </footer>
    </div>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-50" />}>
      <RideMathCalculator />
    </Suspense>
  );
}