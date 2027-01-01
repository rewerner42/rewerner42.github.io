/** The whole tour on one line: a tick per day, a block per stop. Narrow screens get a plain list of cities and dates. */
export default function TourLine({ tour }) {
  return (
    <ol className="tour-line" style={{ '--days': tour.length }}>
      {tour.stops.map((stop) => (
        <li key={stop.day} style={{ '--day': stop.day + 1 }}>
          <strong>{stop.city}</strong>
          <span>{stop.both}</span>
        </li>
      ))}
    </ol>
  );
}
