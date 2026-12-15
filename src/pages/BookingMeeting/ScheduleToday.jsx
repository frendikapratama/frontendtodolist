import React, { useState, useEffect } from "react";
import dayjs from "dayjs";
import "dayjs/locale/id";
import { Clock, MonitorPlay, Building2 } from "lucide-react";

import GradientText from "../../components/ui/GradientText";
import TableMeetingToday from "./MeetingManagement/Tablemeetingtoday";
import bgImage from "../../assets/bg.jpeg";
import bgImageHeader from "../../assets/bg-header - Copy.jpeg";
import logoPlanify from "../../assets/LogoPlanify.png";

dayjs.locale("id");

export default function ScheduleToday() {
  const [now, setNow] = useState(() => dayjs());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(dayjs());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <main
      className="relative h-dvh w-full overflow-hidden bg-cover bg-center bg-no-repeat font-sans text-slate-800"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* Background Overlay */}
      <div className="pointer-events-none absolute inset-0 bg-slate-50/60" />

      {/* Main Container */}
      <div className="relative z-10 flex h-full min-h-0 flex-col overflow-hidden bg-slate-50/60 p-3 sm:p-5">
        <header className="relative flex w-full shrink-0 flex-col items-center overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xl lg:grid lg:grid-cols-[1.15fr_auto_1.15fr] lg:items-center">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] bg-size-[18px_18px] opacity-35" />
          <div className="relative z-10 flex w-full flex-wrap items-center justify-between gap-4 px-6 py-4 lg:justify-start lg:gap-5">
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-1.5 shadow-md ring-1 ring-slate-200/80">
                <img
                  src={logoPlanify}
                  alt="Logo Planify"
                  className="h-full w-full object-contain"
                />
              </div>

              <div>
                <h1 className="text-2xl leading-none font-extrabold tracking-tight sm:text-3xl">
                  <GradientText
                    colors={["#40ffaa", "#4079ff", "#40ffaa"]}
                    animationSpeed={4}
                    showBorder={false}
                    className="text-2xl font-extrabold tracking-tight sm:text-3xl"
                  >
                    Planify
                  </GradientText>
                </h1>

                <p className="mt-1 text-[11px] font-semibold tracking-wider text-blue-600 uppercase sm:text-xs">
                  Rapat Cerdas, Kolaborasi Lebih Baik
                </p>
              </div>
            </div>

            <div className="hidden h-10 w-px bg-slate-200 xl:block" />

            <div className="hidden flex-col xl:flex">
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200/80">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                Papan Jadwal Langsung
              </span>
              <span className="mt-1 text-sm font-bold text-slate-700">
                Jadwal Meeting Hari Ini
              </span>
            </div>
          </div>

          <div className="relative z-10 flex w-full items-center justify-center border-t border-slate-100 px-6 py-3 lg:w-auto lg:border-t-0 lg:py-3">
            <div className="flex items-center gap-4 rounded-2xl border border-blue-100 bg-linear-to-b from-slate-50 to-blue-50/60 px-6 py-2.5 shadow-inner">
              <div className="hidden h-10 w-10 items-center justify-center rounded-xl bg-white text-blue-700 shadow-sm sm:flex">
                <Clock className="h-5 w-5" />
              </div>

              <div className="text-center sm:text-left">
                <div className="flex items-center justify-center gap-2 text-xs font-semibold text-slate-600 capitalize sm:justify-start sm:text-sm">
                  <span>{now.format("dddd, D MMMM YYYY")}</span>
                  <span className="rounded bg-blue-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
                    WIB
                  </span>
                </div>

                <div className="font-mono text-2xl font-extrabold tracking-wider text-blue-950 sm:text-3xl">
                  {now.format("HH:mm:ss")}
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10 flex h-28 w-full shrink-0 items-center justify-start overflow-hidden bg-blue-700 shadow-sm [clip-path:polygon(0_0,100%_0,100%_100%,0_100%)] sm:h-32 lg:ml-auto lg:h-32 lg:w-[410px] lg:[clip-path:polygon(14%_0,100%_0,100%_100%,0_100%)]">
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: `url(${bgImageHeader})` }}
            />

            <div className="absolute inset-0 bg-linear-to-r from-blue-800 via-blue-700/90 to-blue-900/30" />

            <div className="relative z-10 w-full pr-6 pl-10 text-left text-white sm:pl-14">
              <div className="mb-1 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider uppercase backdrop-blur-xs">
                <Building2 className="h-3 w-3" />
                Informasi Ruang Rapat
              </div>
              <p className="text-xs leading-snug font-bold tracking-wide drop-shadow sm:text-sm">
                PT Alkindo Naratama Tbk.
              </p>
              <p className="text-[11px] font-medium text-blue-100 italic sm:text-xs">
                Partnership Through Quality
              </p>
            </div>
          </div>
        </header>

        <section className="flex min-h-0 flex-1 flex-col overflow-hidden px-1 pt-4">
          <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-2 shadow-sm">
            <TableMeetingToday compact language="id" />
          </div>
        </section>

        <footer className="flex shrink-0 flex-col items-start justify-between gap-1 pt-2 pb-1 text-xs text-slate-500 sm:flex-row sm:items-center">
          <span>
            © 2026 Dikembangkan oleh IT Aldo | PT. Alkindo Naratama Tbk. | All
            rights reserved.
          </span>
          <span className="inline-flex items-center gap-1.5 text-[11px] text-slate-400">
            <MonitorPlay className="h-3.5 w-3.5 text-blue-500" />
            Planify Room Display
          </span>
        </footer>
      </div>
    </main>
  );
}
