import { createContext, useContext, useEffect, useState } from "react";

export const TICKET_PRICE = 0.01; // ETH
const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

// state that survives page refresh (demo only - no real backend)
function usePersist(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* ignore */ }
  }, [key, value]);
  return [value, setValue];
}

const fakeWallet = () =>
  "0x" + Math.random().toString(16).slice(2, 8) + "..." + Math.random().toString(16).slice(2, 6);

const today = () => new Date().toLocaleString();

const startGame = {
  round: 1,
  entries: [], // [{ email, name, tickets }]
  purchases: [], // [{ email, round, count, cost, date }]
  history: [], // [{ round, winnerEmail, winnerName, prize, date }]
  announcements: [
    { id: 1, title: "Welcome to AK Tours & Travels", body: "Register, add test funds and buy your first ticket.", date: "Launch" },
    { id: 2, title: "How winners are picked", body: "Every ticket is one entry. More tickets means better odds.", date: "Launch" },
  ],
};

export function AppProvider({ children }) {
  const [users, setUsers] = usePersist("lb_users", []);
  const [session, setSession] = usePersist("lb_session", null); // logged-in email
  const [game, setGame] = usePersist("lb_game", startGame);

  const user = users.find((u) => u.email === session) || null;

  // ---------- auth ----------
  const register = ({ name, email, password }) => {
    if (users.some((u) => u.email === email)) return "This email is already registered.";
    // NOTE: demo only. Never store plain passwords in a real app.
    setUsers([...users, { name, email, password, wallet: fakeWallet(), balance: 1 }]);
    setSession(email);
    return null;
  };

  const login = (email, password) => {
    const found = users.find((u) => u.email === email && u.password === password);
    if (!found) return "Email or password is incorrect.";
    setSession(email);
    return null;
  };

  const logout = () => setSession(null);

  const updateUser = (changes) =>
    setUsers(users.map((u) => (u.email === session ? { ...u, ...changes } : u)));

  // ---------- lottery ----------
  const totalTickets = game.entries.reduce((s, e) => s + e.tickets, 0);
  const pot = totalTickets * TICKET_PRICE;

  const buyTickets = (count) => {
    const cost = +(count * TICKET_PRICE).toFixed(4);
    if (user.balance < cost) return "Not enough balance. Add test funds in your profile.";

    updateUser({ balance: +(user.balance - cost).toFixed(4) });
    const exists = game.entries.find((e) => e.email === user.email);
    const entries = exists
      ? game.entries.map((e) => (e.email === user.email ? { ...e, tickets: e.tickets + count } : e))
      : [...game.entries, { email: user.email, name: user.name, tickets: count }];
    const purchases = [{ email: user.email, round: game.round, count, cost, date: today() }, ...game.purchases];
    setGame({ ...game, entries, purchases });
    return null;
  };

  const drawWinner = () => {
    if (totalTickets === 0) return "No tickets sold yet.";
    let pick = Math.floor(Math.random() * totalTickets); // TODO: on-chain randomness
    const winner = game.entries.find((e) => (pick -= e.tickets) < 0);

    setUsers(users.map((u) => (u.email === winner.email ? { ...u, balance: +(u.balance + pot).toFixed(4) } : u)));
    const record = { round: game.round, winnerEmail: winner.email, winnerName: winner.name, prize: pot, date: today() };
    const news = {
      id: Date.now(),
      title: `Round ${game.round} winner: ${winner.name}`,
      body: `${winner.name} won ${pot.toFixed(2)} ETH with ${winner.tickets} ticket(s).`,
      date: record.date,
    };
    setGame({
      ...game,
      round: game.round + 1,
      entries: [],
      history: [record, ...game.history],
      announcements: [news, ...game.announcements],
    });
    return null;
  };

  const value = {
    user, register, login, logout, updateUser,
    game, totalTickets, pot, buyTickets, drawWinner,
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
