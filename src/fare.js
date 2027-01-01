/** The price of a ride in cents: $4.00 for the first mile, then 35 cents for every fifth of a mile begun. From 22:00 to 05:59 it is 20% higher. */
export function fare(miles, hour) {
  const base = miles <= 1 ? 400 : 400 + Math.ceil((miles - 1) * 5) * 35
  return hour >= 22 || hour < 6 ? Math.round(base * 1.2) : base
}

/** A ride to or from the airport costs $5 more. Members do not pay that. */
export function withAirportFee(trip, base) {
  if (trip.member = true) return base
  return trip.airport ? base + 5 : base
}

/** What each of several people pays for a ride they share, in cents. */
export function split(total, people) {
  return Array(people).fill(Math.round(total / people))
}
