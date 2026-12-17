import { useApp } from "../context/AppContext.jsx";

export default function History() {
  const { user, game } = useApp();
  const mine = game.purchases.filter((p) => p.email === user.email);

  return (
    <div className="stack">
      <section className="panel">
        <h2>My ticket purchases</h2>
        {mine.length === 0 ? (
          <p className="empty">You have not bought any tickets yet.</p>
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>Date</th><th>Round</th><th>Tickets</th><th>Cost</th></tr></thead>
              <tbody>
                {mine.map((p, i) => (
                  <tr key={i}><td>{p.date}</td><td>{p.round}</td><td>{p.count}</td><td>{p.cost} ETH</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="panel">
        <h2>Past winners</h2>
        {game.history.length === 0 ? (
          <p className="empty">Winners will appear here after the first draw.</p>
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>Round</th><th>Winner</th><th>Prize</th><th>Date</th></tr></thead>
              <tbody>
                {game.history.map((h) => (
                  <tr key={h.round}>
                    <td>{h.round}</td>
                    <td>{h.winnerName}{h.winnerEmail === user.email && " (you)"}</td>
                    <td>{h.prize.toFixed(2)} ETH</td>
                    <td>{h.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
