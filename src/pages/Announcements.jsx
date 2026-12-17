import { useApp } from "../context/AppContext.jsx";

export default function Announcements() {
  const { game } = useApp();

  return (
    <section className="stack">
      <h1 className="page-title">Announcements</h1>
      {game.announcements.map((a) => (
        <article className="panel" key={a.id}>
          <h2>{a.title}</h2>
          <p>{a.body}</p>
          <p className="empty">{a.date}</p>
        </article>
      ))}
    </section>
  );
}
