"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import Link from "next/link";
import { PETROL_BIKES, EV_BIKES } from "../../data/vehicles";
import { type Language } from "../../data/translations";

type FilterType = "all" | "petrol" | "ev";
type SortType = "price-asc" | "price-desc" | "efficiency";

interface UnifiedBike {
  id: string;
  name: string;
  type: "petrol" | "ev";
  onRoadPrice: number;
  yearlyMaint: number;
  efficiencyLabel: string;
  efficiencyValue: number;
  costPerKm: number;
  calcUrl: string;
}

const IMAGE_EXTENSIONS = ["jpg", "webp", "png", "jpeg"] as const;

function BikeImage({
  id,
  name,
  type,
  placeholderLabel,
}: {
  id: string;
  name: string;
  type: "petrol" | "ev";
  placeholderLabel: string;
}) {
  const [extIndex, setExtIndex] = useState(0);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const failed = extIndex >= IMAGE_EXTENSIONS.length;

  const advanceFrom = (idx: number) => {
    setExtIndex((prev) => (prev === idx ? idx + 1 : prev));
  };

  useEffect(() => {
    const img = imgRef.current;
    if (!failed && img && img.complete && img.naturalWidth === 0) {
      advanceFrom(extIndex);
    }
  }, [extIndex, failed]);

  return (
    <div
      className={`relative h-44 w-full rounded-xl overflow-hidden border mb-4 flex items-center justify-center ${
        failed
          ? type === "ev"
            ? "bg-gradient-to-br from-cyan-50/70 to-slate-100 border-cyan-100"
            : "bg-gradient-to-br from-orange-50/60 to-slate-100 border-slate-100"
          : "bg-white border-slate-100"
      }`}
    >
      {/* Fuel Type Badge */}
      <span
        className={`absolute top-2.5 right-2.5 z-10 px-2.5 py-0.5 rounded-full text-[11px] font-bold shadow-xs ${
          type === "ev"
            ? "bg-cyan-50 text-cyan-700 border border-cyan-200"
            : "bg-orange-50 text-orange-700 border border-orange-200"
        }`}
      >
        {type === "ev" ? "EV" : "Petrol"}
      </span>

      {!failed ? (
        <img
          key={extIndex}
          ref={imgRef}
          src={`/bikes/${id}.${IMAGE_EXTENSIONS[extIndex]}`}
          alt={name}
          onError={() => advanceFrom(extIndex)}
          className="h-full w-full object-contain p-3 transition-transform duration-300 group-hover:scale-105"
        />
      ) : (
        <div className="flex flex-col items-center justify-center text-slate-400 px-4 text-center">
          <svg
            className={`w-12 h-12 mb-1.5 ${
              type === "ev" ? "text-cyan-600/40" : "text-slate-300"
            }`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <circle cx="5.5" cy="17.5" r="3.5" />
            <circle cx="18.5" cy="17.5" r="3.5" />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 6h3l2 5m-5-5-3 6h-5l-2 5.5m7-5.5 4.5 5.5M9 12l-1.5-3H5"
            />
          </svg>
          <span className="text-[11px] font-medium text-slate-400">
            {placeholderLabel}
          </span>
        </div>
      )}
    </div>
  );
}

const BIKES_COPY = {
  en: {
    navCalculator: "Calculator",
    navBikes: "Bikes",
    navMatchups: "Popular Matchups",
    badge: "Indian Bike & Scooter Catalog",
    title1: "Browse ",
    title2: "Petrol & EV Rides",
    subtitle:
      "Compare real-world mileage, range, on-road prices, and cost per km. Tap any ride to load it straight into the calculator.",
    searchPlaceholder: "Search Honda, Ather, Royal Enfield, Ola...",
    filterAll: "All Rides",
    filterPetrol: "Petrol",
    filterEv: "Electric (EV)",
    sortPriceAsc: "Price: Low to High",
    sortPriceDesc: "Price: High to Low",
    sortEfficiency: "Lowest Cost / km",
    onRoad: "Est. On-Road",
    mileage: "Real Mileage",
    range: "Real Range",
    runningCost: "Running Cost",
    maint: "Est. Maint.",
    calcBtn: "Calculate Cost →",
    noResults: "No bikes match your search. Try another brand or model.",
    showing: "Showing",
    rides: "rides",
    photoComingSoon: "Photo coming soon",
    footerNote: "Running costs use ₹107/L petrol and ₹8/unit home electricity.",
  },
  te: {
    navCalculator: "కాలిక్యులేటర్",
    navBikes: "బైక్‌లు",
    navMatchups: "జనాదరణ పోలికలు",
    badge: "ఇండియన్ బైక్ & స్కూటర్ కేటలాగ్",
    title1: "పెట్రోల్ & ",
    title2: "EV బైక్‌లను చూడండి",
    subtitle:
      "రియల్-వరల్డ్ మైలేజ్, రేంజ్, ఆన్-రోడ్ ధరలు మరియు కి.మీ. ఖర్చును పోల్చండి. ఏదైనా బైక్‌పై క్లిక్ చేసి కాలిక్యులేటర్‌లో లెక్కించండి.",
    searchPlaceholder: "Honda, Ather, Royal Enfield, Ola వెతకండి...",
    filterAll: "అన్నీ",
    filterPetrol: "పెట్రోల్",
    filterEv: "ఎలక్ట్రిక్ (EV)",
    sortPriceAsc: "ధర: తక్కువ నుండి ఎక్కువ",
    sortPriceDesc: "ధర: ఎక్కువ నుండి తక్కువ",
    sortEfficiency: "తక్కువ కి.మీ. ఖర్చు",
    onRoad: "అంచనా ఆన్-రోడ్",
    mileage: "రియల్ మైలేజ్",
    range: "రియల్ రేంజ్",
    runningCost: "రన్నింగ్ ఖర్చు",
    maint: "మెయింటెనెన్స్",
    calcBtn: "ఖర్చు లెక్కించండి →",
    noResults: "మీ శోధనకు సరిపోయే బైక్‌లు లేవు. మరొక పేరు ప్రయత్నించండి.",
    showing: "చూపిస్తున్నవి:",
    rides: "బైక్‌లు",
    photoComingSoon: "ఫోటో త్వరలో వస్తుంది",
    footerNote:
      "రన్నింగ్ ఖర్చు ₹107/L పెట్రోల్ మరియు ₹8/యూనిట్ కరెంట్ ఆధారంగా లెక్కించబడింది.",
  },
};

export default function BikesPage() {
  const [lang, setLang] = useState<Language>("en");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<FilterType>("all");
  const [sortBy, setSortBy] = useState<SortType>("price-asc");

  const t = BIKES_COPY[lang];

  const allBikes: UnifiedBike[] = useMemo(() => {
    const petrolList: UnifiedBike[] = PETROL_BIKES.map((b) => ({
      id: b.id,
      name: b.name,
      type: "petrol",
      onRoadPrice: b.onRoadPrice,
      yearlyMaint: b.yearlyMaint,
      efficiencyLabel: `${b.mileage} km/l`,
      efficiencyValue: b.mileage,
      costPerKm: 107 / b.mileage,
      calcUrl: `/?petrol=${b.id}#calculator`,
    }));

    const evList: UnifiedBike[] = EV_BIKES.map((b) => ({
      id: b.id,
      name: b.name,
      type: "ev",
      onRoadPrice: b.onRoadPrice,
      yearlyMaint: b.yearlyMaint,
      efficiencyLabel: `${b.evRange} km • ${b.batteryKwh} kWh`,
      efficiencyValue: b.evRange,
      costPerKm: (b.batteryKwh * 8) / b.evRange,
      calcUrl: `/?ev=${b.id}#calculator`,
    }));

    return [...petrolList, ...evList];
  }, []);

  const filteredBikes = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allBikes
      .filter((bike) => {
        if (filter !== "all" && bike.type !== filter) return false;
        if (q && !bike.name.toLowerCase().includes(q)) return false;
        return true;
      })
      .sort((a, b) => {
        if (sortBy === "price-asc") return a.onRoadPrice - b.onRoadPrice;
        if (sortBy === "price-desc") return b.onRoadPrice - a.onRoadPrice;
        return a.costPerKm - b.costPerKm;
      });
  }, [allBikes, search, filter, sortBy]);

  const formatINR = (val: number) => `₹${Math.round(val).toLocaleString("en-IN")}`;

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
            <Link href="/" className="hover:text-cyan-700 transition">
              {t.navCalculator}
            </Link>
            <Link href="/bikes" className="text-cyan-700 font-bold">
              {t.navBikes}
            </Link>
            <Link
              href="/#compare"
              className="hidden sm:inline hover:text-cyan-700 transition"
            >
              {t.navMatchups}
            </Link>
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
      <main className="max-w-5xl mx-auto px-4 sm:px-5 pt-8 pb-16">
        <div className="max-w-2xl mb-7">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-cyan-50 text-cyan-700 border border-cyan-200 mb-3">
            {t.badge}
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-2">
            {t.title1}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-orange-600">
              {t.title2}
            </span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base">{t.subtitle}</p>
        </div>

        {/* Search, Filter & Sort Bar */}
        <section className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs mb-6 flex flex-col md:flex-row gap-3 md:items-center justify-between">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="w-full md:w-72 px-3.5 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-cyan-600"
          />

          <div className="flex flex-wrap items-center gap-3 justify-between md:justify-end">
            <div className="inline-flex p-1 rounded-xl bg-slate-100 border border-slate-200">
              {(
                [
                  { id: "all", label: t.filterAll },
                  { id: "petrol", label: t.filterPetrol },
                  { id: "ev", label: t.filterEv },
                ] as { id: FilterType; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                    filter === tab.id
                      ? "bg-white text-cyan-700 shadow-xs border border-slate-200/80"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortType)}
              className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-semibold text-slate-700 focus:outline-none focus:border-cyan-600 cursor-pointer"
            >
              <option value="price-asc">{t.sortPriceAsc}</option>
              <option value="price-desc">{t.sortPriceDesc}</option>
              <option value="efficiency">{t.sortEfficiency}</option>
            </select>
          </div>
        </section>

        {/* Count */}
        <p className="text-xs font-semibold text-slate-500 mb-4">
          {t.showing} {filteredBikes.length} {t.rides}
        </p>

        {/* Bike Card Grid */}
        {filteredBikes.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center text-sm text-slate-500">
            {t.noResults}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredBikes.map((bike) => (
              <div
                key={`${bike.type}-${bike.id}`}
                className="group bg-white border border-slate-200 rounded-2xl p-4 flex flex-col justify-between hover:border-cyan-500 hover:shadow-md transition"
              >
                <div>
                  <BikeImage
                    id={bike.id}
                    name={bike.name}
                    type={bike.type}
                    placeholderLabel={t.photoComingSoon}
                  />

                  <h2 className="font-bold text-base text-slate-900 leading-snug mb-1">
                    {bike.name}
                  </h2>

                  <p className="text-2xl font-extrabold text-slate-900 tabular-nums mb-4">
                    {formatINR(bike.onRoadPrice)}
                    <span className="text-xs font-normal text-slate-400 ml-1.5">
                      {t.onRoad}
                    </span>
                  </p>

                  <div className="grid grid-cols-2 gap-2.5 text-xs pt-3 border-t border-slate-100">
                    <div>
                      <p className="text-slate-400">
                        {bike.type === "ev" ? t.range : t.mileage}
                      </p>
                      <p className="font-semibold text-slate-800 mt-0.5 tabular-nums">
                        {bike.efficiencyLabel}
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-400">{t.runningCost}</p>
                      <p className="font-bold text-cyan-700 mt-0.5 tabular-nums">
                        ₹{bike.costPerKm.toFixed(2)}/km
                      </p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-slate-400">
                        {t.maint}:{" "}
                        <span className="font-semibold text-slate-700 tabular-nums">
                          {formatINR(bike.yearlyMaint)}/yr
                        </span>
                      </p>
                    </div>
                  </div>
                </div>

                <Link
                  href={bike.calcUrl}
                  className="mt-5 block w-full text-center py-2.5 rounded-xl bg-slate-900 hover:bg-cyan-700 text-white text-xs font-bold transition"
                >
                  {t.calcBtn}
                </Link>
              </div>
            ))}
          </div>
        )}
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