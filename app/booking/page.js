export default function Booking() {
  return (
    <div style={{ padding: "100px", maxWidth: "400px", margin: "auto" }}>
      <h1>Book Event</h1>
      <input placeholder="Name" /><br /><br />
      <input placeholder="Mobile" /><br /><br />
      <button className="btn">Submit</button>
    </div>
  );
}
