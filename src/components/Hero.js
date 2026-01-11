export default function Hero() {
  return (
    <section style={style.hero}>
      <div style={style.overlay}></div>
      <div style={style.text} className="fade">
        <h1>Premium Event Management</h1>
        <p>Weddings • Corporate • Luxury Parties</p>
        <button className="btn">Explore Events</button>
      </div>
    </section>
  );
}

const style = {
  hero: {
    height: "100vh",
    backgroundImage: "url('/images/hero.jpg')",
    backgroundSize: "cover",
    position: "relative",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  },
  overlay: {
    position: "absolute",
    inset: 0,
    background: "rgba(2,6,23,0.7)"
  },
  text: {
    position: "relative",
    textAlign: "center",
    maxWidth: "700px"
  }
};
