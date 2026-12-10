"use client";

import { useState } from "react";

const field =
  "w-full rounded-[6px] border border-line bg-bg/60 px-3 py-2.5 text-sm text-white placeholder:text-muted/70 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red [color-scheme:dark]";
const label = "mb-1.5 block text-sm text-muted";

export function BookingForm() {
  const [sent, setSent] = useState(false);

  return (
    <form
      className="grid grid-cols-6 gap-x-4 gap-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <div className="col-span-6 sm:col-span-2">
        <label className={label} htmlFor="b-date">Сана</label>
        <input id="b-date" name="date" type="date" required className={field} />
      </div>
      <div className="col-span-3 sm:col-span-2">
        <label className={label} htmlFor="b-time">Вақт</label>
        <input id="b-time" name="time" type="time" required className={field} />
      </div>
      <div className="col-span-3 sm:col-span-2">
        <label className={label} htmlFor="b-guests">Меҳмонлар</label>
        <select id="b-guests" name="guests" required defaultValue="2" className={field}>
          {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
            <option key={n} value={n} className="bg-bg">
              {n === 10 ? "10+" : n}
            </option>
          ))}
        </select>
      </div>
      <div className="col-span-6 sm:col-span-3">
        <label className={label} htmlFor="b-name">Исм</label>
        <input id="b-name" name="name" type="text" autoComplete="given-name" required className={field} />
      </div>
      <div className="col-span-6 sm:col-span-3">
        <label className={label} htmlFor="b-phone">Телефон</label>
        <input
          id="b-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          placeholder="+998 __ ___ __ __"
          required
          className={field}
        />
      </div>
      <button
        type="submit"
        className="col-span-6 rounded-[6px] bg-red py-3 font-semibold transition-colors hover:bg-[#a80d26] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        Юбориш
      </button>
      <p role="status" aria-live="polite" className="col-span-6 min-h-5 text-sm text-muted">
        {sent ? "Бронлаш тез орада ишга тушади. Ҳозирча қўнғироқ қилинг." : ""}
      </p>
    </form>
  );
}
