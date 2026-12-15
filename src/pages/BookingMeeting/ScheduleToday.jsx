import React, { memo, useState, useEffect, useRef } from "react";
import dayjs from "dayjs";
import "dayjs/locale/id";
import { Clock } from "lucide-react";

import GradientText from "../../components/ui/GradientText";
import TableMeetingToday from "./MeetingManagement/Tablemeetingtoday";
import bgImage from "../../assets/bg.jpeg";
import bgImageHeader from "../../assets/bg-header - Copy.jpeg";
import logoPlanify from "../../assets/LogoPlanify.png";

dayjs.locale("id");

const MemoizedTableMeetingToday = memo(TableMeetingToday);

/**
 * Cari elemen yang benar-benar bisa di-scroll (dan sedang overflow).
 * Dicek dari container sendiri dulu, lalu turunannya.
 */
function findScroller(root) {
  const canScroll = (el) =>
    el.scrollHeight - el.clientHeight > 1 &&
    /(auto|scroll)/.test(getComputedStyle(el).overflowY);

  if (canScroll(root)) return root;
  for (const el of root.querySelectorAll("*")) {
    if (canScroll(el)) return el;
  }
  return null;
}

function useAutoScroll(containerRef, { speed = 30, pauseMs = 2500 } = {}) {
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    let target = null;
    let frame;
    let direction = 1;
    let position = 0;
    let previousTime;
    let pauseUntil = 0;

    const refreshTarget = () => {
      const found = findScroller(root);
      if (found !== target) {
        target = found;
        position = found ? found.scrollTop : 0;
        direction = 1;
        previousTime = undefined;
      }
    };

    const animate = (timestamp) => {
      frame = window.requestAnimationFrame(animate);

      if (!target || !target.isConnected) {
        target = null;
        return;
      }

      const maxScroll = target.scrollHeight - target.clientHeight;
      if (maxScroll <= 1) {
        position = 0;
        target.scrollTop = 0;
        previousTime = undefined;
        return;
      }

      if (timestamp < pauseUntil) {
        previousTime = timestamp;
        return;
      }

      const elapsed = previousTime
        ? Math.min(timestamp - previousTime, 50) / 1000
        : 0;
      previousTime = timestamp;

      position += direction * speed * elapsed;

      if (position >= maxScroll) {
        position = maxScroll;
        direction = -1;
        pauseUntil = timestamp + pauseMs;
      } else if (position <= 0) {
        position = 0;
        direction = 1;
        pauseUntil = timestamp + pauseMs;
      }

      target.scrollTop = position;
    };

    refreshTarget();
    const checkTimer = window.setInterval(refreshTarget, 1000);
    frame = window.requestAnimationFrame(animate);

    return () => {
      window.clearInterval(checkTimer);
      window.cancelAnimationFrame(frame);
    };
  }, [containerRef, speed, pauseMs]);
}

export default function ScheduleToday() {
  const [now, setNow] = useState(() => dayjs());
  const tableScrollRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setNow((current) => {
        const next = dayjs();
        return current.format("HH:mm:ss") === next.format("HH:mm:ss")
          ? current
          : next;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useAutoScroll(tableScrollRef, { speed: 30, pauseMs: 2500 });

  return (
    <main
      className="relative h-dvh w-full overflow-hidden bg-cover bg-center bg-no-repeat font-sans text-slate-800"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* Main Container (sekaligus berfungsi sebagai overlay background) */}
      <div className="relative z-10 flex h-full min-h-0 flex-col overflow-hidden bg-slate-50/60 p-3 sm:p-5 select-none">
        <header className="relative flex w-full shrink-0 flex-col items-center overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xl lg:grid lg:grid-cols-[1fr_auto_auto] lg:items-center">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] bg-size-[18px_18px] opacity-35" />

          {/* KIRI: BRAND */}
          <div className="relative z-10 flex w-full flex-wrap items-center justify-between gap-4 px-5 py-2 lg:justify-start lg:gap-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white p-1 shadow-md ring-1 ring-slate-200/80">
                <img
                  src={logoPlanify}
                  alt="Logo Planify"
                  className="h-full w-full object-contain"
                />
              </div>

              <div>
                <h1 className="font-sans text-xl leading-none font-extrabold tracking-tight sm:text-2xl">
                  <GradientText
                    colors={["#40ffaa", "#4079ff", "#40ffaa"]}
                    animationSpeed={4}
                    showBorder={false}
                    className="font-sans text-xl font-extrabold tracking-tight sm:text-2xl"
                  >
                    Planify
                  </GradientText>
                </h1>

                <p className="mt-0.5 font-sans text-[10px] font-semibold tracking-wider text-blue-600 uppercase sm:text-[11px]">
                  Rapat Cerdas, Kolaborasi Lebih Baik
                </p>
              </div>
            </div>

            <div className="hidden h-8 w-px bg-slate-200 xl:block" />

            <div className="hidden flex-col xl:flex">
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 font-sans text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200/80">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                Papan Jadwal Langsung
              </span>
              <span className="mt-0.5 font-sans text-sm font-bold text-slate-700">
                Jadwal Meeting Hari Ini
              </span>
            </div>
          </div>

          {/* TENGAH: TANGGAL & JAM */}
          <div className="relative z-10 flex w-full items-center justify-center gap-3 border-t border-slate-100 px-5 py-1.5 lg:w-auto lg:border-t-0">
            <div className="hidden h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-700 ring-1 ring-blue-100 sm:flex">
              <Clock className="h-4 w-4" />
            </div>

            <div className="text-center sm:text-left">
              <div className="flex items-center justify-center gap-1.5 font-sans text-xs font-semibold text-slate-600 capitalize sm:justify-start">
                <span className="font-sans">
                  {now.format("dddd, D MMMM YYYY")}
                </span>
                <span className="rounded bg-blue-600 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                  WIB
                </span>
              </div>

              <div className="font-mono text-2xl leading-none font-extrabold tracking-wider text-blue-950">
                {now.format("HH:mm:ss")}
              </div>
            </div>
          </div>

          {/* KANAN: PANEL GAMBAR */}
          <div className="relative z-10 flex h-14 w-full shrink-0 items-center justify-start overflow-hidden bg-blue-700 shadow-sm [clip-path:polygon(0_0,100%_0,100%_100%,0_100%)] lg:ml-auto lg:w-[360px] lg:[clip-path:polygon(14%_0,100%_0,100%_100%,0_100%)]">
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: `url(${bgImageHeader})` }}
            />

            <div className="absolute inset-0 bg-linear-to-r from-blue-800 via-blue-700/90 to-blue-900/30" />

            <div className="relative z-10 w-full pr-6 pl-10 text-left text-white sm:pl-14">
              <p className="font-sans text-xs leading-snug font-bold tracking-wide drop-shadow">
                PT Alkindo Naratama Tbk.
              </p>
              <p className="font-sans text-[11px] font-medium text-blue-100 italic">
                Partnership Through Quality
              </p>
            </div>
          </div>
        </header>

        <section className="flex min-h-0 flex-1 flex-col overflow-hidden px-1 pt-4">
          <div className="flex min-h-0 flex-1 flex-col overflow-hidden bg-white rounded-xl p-1">
            <div
              ref={tableScrollRef}
              className="min-h-0 flex-1 overflow-y-auto font-sans [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              <MemoizedTableMeetingToday compact language="id" />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
