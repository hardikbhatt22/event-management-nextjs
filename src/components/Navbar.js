import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="glass" style={style.nav}>
      <h2>EliteEvents</h2>
      <div style={style.links}>
        <Link href="/">Home</Link>
        <Link href="/events">Events</Link>
        <Link href="/booking">Booking</Link>
      </div>
    </nav>
  );
}

const style = {
  nav: {
    position: "fixed",
    top: "20px",
    left: "50%",
    transform: "translateX(-50%)",
    width: "90%",
    padding: "18px 40px",
    display: "flex",
    justifyContent: "space-between",
    zIndex: 999
  },
  links: {
    display: "flex",
    gap: "30px"
  }
};
