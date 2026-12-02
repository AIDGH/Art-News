"use client";

import { useSyncExternalStore } from "react";

const TEHRAN_TIME_ZONE = "Asia/Tehran";

const TEHRAN_DATE_FORMATTER = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
  timeZone: TEHRAN_TIME_ZONE,
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

const TEHRAN_TIME_PARTS_FORMATTER = new Intl.DateTimeFormat("en-US", {
  timeZone: TEHRAN_TIME_ZONE,
  hour12: false,
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});

export function formatTehranHeaderDate(date: Date = new Date()): string {
  const parts = TEHRAN_DATE_FORMATTER.formatToParts(date);
  let weekday = "";
  let day = "";
  let month = "";
  let year = "";

  for (const part of parts) {
    if (part.type === "weekday") weekday = part.value;
    else if (part.type === "day") day = part.value;
    else if (part.type === "month") month = part.value;
    else if (part.type === "year") year = part.value;
  }

  return `${weekday}، ${day} ${month} ${year}`;
}

function getMsUntilNextTehranMidnight(now: Date = new Date()): number {
  const parts = TEHRAN_TIME_PARTS_FORMATTER.formatToParts(now);
  let hour = 0;
  let minute = 0;
  let second = 0;

  for (const part of parts) {
    if (part.type === "hour") hour = Number(part.value) % 24;
    else if (part.type === "minute") minute = Number(part.value);
    else if (part.type === "second") second = Number(part.value);
  }

  const elapsedMsToday =
    ((hour * 60 + minute) * 60 + second) * 1000 + now.getMilliseconds();
  const dayMs = 24 * 60 * 60 * 1000;

  return Math.max(1_000, dayMs - elapsedMsToday + 500);
}

function subscribe(onStoreChange: () => void) {
  let midnightTimeoutId: number | undefined;

  const scheduleMidnightTick = () => {
    midnightTimeoutId = window.setTimeout(() => {
      onStoreChange();
      scheduleMidnightTick();
    }, getMsUntilNextTehranMidnight());
  };

  scheduleMidnightTick();
  const intervalId = window.setInterval(onStoreChange, 60_000);

  const handleVisibilityChange = () => {
    if (document.visibilityState === "visible") {
      onStoreChange();
    }
  };

  document.addEventListener("visibilitychange", handleVisibilityChange);
  window.addEventListener("focus", onStoreChange);

  return () => {
    if (midnightTimeoutId !== undefined) {
      window.clearTimeout(midnightTimeoutId);
    }
    window.clearInterval(intervalId);
    document.removeEventListener("visibilitychange", handleVisibilityChange);
    window.removeEventListener("focus", onStoreChange);
  };
}

const getClientSnapshot = () => formatTehranHeaderDate();
const getServerSnapshot = () => "";

export function HeaderDate() {
  const formattedDate = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot,
  );

  return (
    <span
      dir="rtl"
      className="inline-block text-stone-300 text-[11px] md:text-xs"
    >
      {formattedDate}
    </span>
  );
}
