import events from "../../../src/components/events";

export default function EventDetail({ params }) {
  const event = events.find(e => e.id === params.id);

  if (!event) return <h1>Not Found</h1>;

  return (
    <div style={{ padding: "80px" }}>
      <h1>{event.title}</h1>
      <img src={event.image} width="400" />
      <p>{event.price}</p>
    </div>
  );
}
