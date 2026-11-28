"use client";

import { createContext, useContext, useId, useState, useSyncExternalStore } from "react";
import type { FormEvent, ReactNode } from "react";
import Dialog from "@/components/ui/Dialog";

function formatDate(date: Date) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}

function nextDay(value: string) {
  const date = new Date(value + "T12:00:00");
  date.setDate(date.getDate() + 1);
  return formatDate(date);
}

const subscribe = () => () => {};
const localToday = () => formatDate(new Date());
const serverToday = () => "";

const initialStay = { arrival: "", departure: "", adults: "2", children: "0" };
const BookingContext = createContext<{
  stay: typeof initialStay;
  setStay: (stay: typeof initialStay) => void;
  openBooking: () => void;
  bookingOpen: boolean;
} | null>(null);

function useBooking() {
  const booking = useContext(BookingContext);
  if (!booking) throw new Error("BookingProvider is required for booking controls.");
  return booking;
}

export function BookingProvider({ children }: { children: ReactNode }) {
  const [stay, setStay] = useState(initialStay);
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <BookingContext.Provider value={{ stay, setStay, bookingOpen, openBooking: () => setBookingOpen(true) }}>
      {children}
      <Dialog
        id="booking-dialog"
        className="booking-dialog"
        title="Book your stay"
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
      >
        {bookingOpen && <BookingForm />}
      </Dialog>
    </BookingContext.Provider>
  );
}

export function BookingButton({ children, className }: { children: ReactNode; className?: string }) {
  const { openBooking, bookingOpen } = useBooking();

  return (
    <button
      type="button"
      className={className}
      aria-haspopup="dialog"
      aria-controls="booking-dialog"
      aria-expanded={bookingOpen}
      onClick={(event) => {
        event.currentTarget.focus({ preventScroll: true });
        openBooking();
      }}
    >
      {children}
    </button>
  );
}

function BookingForm() {
  const id = useId();
  const today = useSyncExternalStore(subscribe, localToday, serverToday);
  const { stay, setStay } = useBooking();
  const [message, setMessage] = useState("");
  const arrival = stay.arrival || today;
  const departure = stay.departure || (arrival ? nextDay(arrival) : "");

  function update(fields: Partial<typeof stay>) {
    setStay({ ...stay, ...fields });
    setMessage("");
  }

  function handleBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!arrival || !departure || arrival < localToday() || departure <= arrival) {
      setMessage("Choose a valid arrival date and a later departure date.");
      return;
    }

    const adults = Number(stay.adults);
    const children = Number(stay.children);
    if (!Number.isInteger(adults) || adults < 1 || adults > 10 ||
        !Number.isInteger(children) || children < 0 || children > 6) {
      setMessage("Choose between 1 and 10 adults and up to 6 children.");
      return;
    }

    setMessage("Online reservations are currently unavailable.");
  }

  return (
    <form className="booking-form" onSubmit={handleBooking} onInvalid={() => setMessage("Check the highlighted booking field.")}>
      <label className="booking-property" htmlFor={id + "-property"}>
        Property
        <select id={id + "-property"} name="property" defaultValue="fatima">
          <option value="fatima">Fatima Hotel</option>
        </select>
      </label>
      <label htmlFor={id + "-arrival"}>
        Arrival
        <input
          id={id + "-arrival"}
          name="arrival"
          type="date"
          required
          min={today || undefined}
          value={arrival}
          onChange={(event) => {
            const value = event.target.value;
            if (!value) return;
            update({ arrival: value, departure: departure <= value ? nextDay(value) : stay.departure });
          }}
        />
      </label>
      <label htmlFor={id + "-departure"}>
        Departure
        <input
          id={id + "-departure"}
          name="departure"
          type="date"
          required
          min={arrival ? nextDay(arrival) : undefined}
          value={departure}
          onChange={(event) => update({ departure: event.target.value })}
        />
      </label>
      {([
        { name: "adults", label: "Adults", min: 1, count: 10 },
        { name: "children", label: "Children", min: 0, count: 7 },
      ] as const).map(({ name, label, min, count }) => (
        <label key={name} htmlFor={id + "-" + name}>
          {label}
          <select id={id + "-" + name} name={name} value={stay[name]} onChange={(event) => update({ [name]: event.target.value })}>
            {Array.from({ length: count }, (_, index) => index + min).map((value) => (
              <option key={value} value={value}>{value}</option>
            ))}
          </select>
        </label>
      ))}
      <button className="hotel-button booking-submit" type="submit">Book Now</button>
      <p role="status" className="booking-status">{message}</p>
    </form>
  );
}

export default function BookingBar() {
  return (
    <section id="booking" aria-label="Hotel reservation" className="booking-bar">
      <div className="booking-desktop"><BookingForm /></div>
      <div className="booking-mobile">
        <p>Reservations</p>
        <BookingButton className="hotel-button booking-submit">Book your stay</BookingButton>
      </div>
    </section>
  );
}
