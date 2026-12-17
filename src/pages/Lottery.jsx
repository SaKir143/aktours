import { useState } from "react";
import { useApp, TICKET_PRICE } from "../context/AppContext.jsx";

export default function Lottery() {
  const { user, game, pot, totalTickets, buyTickets, drawWinner } = useApp();
  const [count, setCount] = useState(1);
  const [message, setMessage] = useState("");

  const myTickets = game.entries.find((e) => e.email === user.email)?.tickets || 0;

  const buy = () => setMessage(buyTickets(count) || `Bought ${count} ticket${count > 1 ? "s" : ""}.`);
  const draw = () => setMessage(drawWinner() || "Winner drawn. Check Announcements.");

  return (
    <div className="two-col">
      <section className="ticket">
        <p className="ticket-round">Round {game.round}</p>
        <p className="ticket-label">Current prize pool</p>
        <p className="ticket-pot">{pot.toFixed(2)} ETH</p>
        <p className="ticket-meta">{totalTickets} tickets sold, you hold {myTickets}</p>
        <div className="ticket-divider" />

        <div className="buy-row">
          <div className="stepper">
            <button onClick={() => setCount((c) => Math.max(1, c - 1))} aria-label="Fewer tickets">-</button>
            <span>{count}</span>
            <button onClick={() => setCount((c) => c + 1)} aria-label="More tickets">+</button>
          </div>
          <button className="btn btn-primary" onClick={buy}>
            Buy for {(count * TICKET_PRICE).toFixed(2)} ETH
          </button>
        </div>
        <button className="btn btn-outline" onClick={draw}>Draw winner</button>
        {message && <p className="notice" role="status">{message}</p>}
      </section>

      <section className="panel">
        <h2>Players this round</h2>
        {game.entries.length === 0 ? (
          <p className="empty">No players yet. Buy the first ticket.</p>
        ) : (
          <ul className="list">
            {game.entries.map((e) => (
              <li key={e.email}>
                <span>{e.name}{e.email === user.email && " (you)"}</span>
                <strong>{e.tickets}</strong>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
