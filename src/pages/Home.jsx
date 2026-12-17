import { Link } from "react-router-dom";
import { useApp, TICKET_PRICE } from "../context/AppContext.jsx";

export default function Home() {
  const { user, game, pot, totalTickets } = useApp();

  return (
    <>
      <section className="hero ticket">
        <p className="ticket-round">Round {game.round} is open</p>
        <p className="ticket-label">Current prize pool</p>
        <p className="ticket-pot">{pot.toFixed(2)} ETH</p>
        <p className="ticket-meta">{totalTickets} tickets sold, {TICKET_PRICE} ETH each</p>
        <div className="ticket-divider" />
        <Link to={user ? "/lottery" : "/register"} className="btn btn-primary">
          {user ? "Buy tickets" : "Create an account to play"}
        </Link>
      </section>

      <section className="steps">
        <div className="panel"><h2>1. Register</h2><p>Create a free account. You get 1 test ETH.</p></div>
        <div className="panel"><h2>2. Buy tickets</h2><p>Each ticket is one entry in the current round.</p></div>
        <div className="panel"><h2>3. Win the pool</h2><p>One ticket is drawn and the winner takes the whole pool.</p></div>
      </section>
    </>
  );
}
