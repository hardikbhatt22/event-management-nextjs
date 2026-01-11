import events from "../../src/components/events";

export default function EventsPage() {
  return (
    <div style={{ padding: "80px" }}>
      <h1>All Events</h1>
      {events.map(e => (
        <p key={e.id}>{e.title}</p>
      ))}
    </div>
  );
}
