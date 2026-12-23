import type { Booking } from "@/types/booking";
import type { Room } from "@/types/room";

const apiUrl = import.meta.env.VITE_API_URL;

export async function fetchRooms(): Promise<Room[]> {
  const res = await fetch(`${apiUrl}/rooms`);

  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`);
  }

  return res.json();
}

export async function createBooking(
  booking: Omit<Booking, "id" | "createdAt">
): Promise<Booking> {
  const res = await fetch(`${apiUrl}/bookings`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(booking),
  });

  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`);
  }

  return res.json();
}