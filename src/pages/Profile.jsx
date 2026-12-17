import { useState } from "react";
import { useApp } from "../context/AppContext.jsx";

export default function Profile() {
  const { user, game, updateUser } = useApp();
  const [name, setName] = useState(user.name);
  const [saved, setSaved] = useState(false);

  const totalBought = game.purchases.filter((p) => p.email === user.email).reduce((s, p) => s + p.count, 0);
  const wins = game.history.filter((h) => h.winnerEmail === user.email).length;

  const save = (e) => {
    e.preventDefault();
    updateUser({ name });
    setSaved(true);
  };

  return (
    <div className="two-col">
      <form className="panel form-card" onSubmit={save}>
        <h2>Profile</h2>
        <label className="field">Name
          <input value={name} onChange={(e) => { setName(e.target.value); setSaved(false); }} required />
        </label>
        <label className="field">Email
          <input value={user.email} disabled />
        </label>
        <label className="field">Wallet address
          <input value={user.wallet} disabled />
        </label>
        <button className="btn btn-primary" type="submit">Save changes</button>
        {saved && <p className="notice" role="status">Saved.</p>}
      </form>

      <section className="panel">
        <h2>My stats</h2>
        <ul className="list">
          <li><span>Balance</span><strong>{user.balance.toFixed(2)} ETH</strong></li>
          <li><span>Tickets bought</span><strong>{totalBought}</strong></li>
          <li><span>Rounds won</span><strong>{wins}</strong></li>
        </ul>
        <button className="btn btn-outline add-funds" onClick={() => updateUser({ balance: +(user.balance + 0.5).toFixed(4) })}>
          Add 0.5 test ETH
        </button>
      </section>
    </div>
  );
}
