import Hero from "../src/components/Hero";
import events from "../src/components/events";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Hero />

      <section style={style.section}>
        {events.map(e => (
          <div key={e.id} className="glass fade" style={style.card}>
            <img src={e.image} style={style.img} />
            <h3>{e.title}</h3>
            <p>{e.price}</p>
            <Link href={`/events/${e.id}`}>
              <button className="btn">View</button>
            </Link>
          </div>
        ))}
      </section>
    </>
  );
}

const style = {
  section: {
    padding: "100px",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
    gap: "50px"
  },
  card: {
    padding: "25px",
    textAlign: "center"
  },
  img: {
    width: "100%",
    borderRadius: "14px",
    marginBottom: "20px"
  }
};
