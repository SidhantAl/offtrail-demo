import { FormEvent, useState } from "react";
import { ConditionBanner, type Status } from "./components/ConditionBanner";

const STATUSES: Status[] = ["clear", "muddy", "flooded", "closed"];

interface Update {
  status: Status;
  note: string;
}

/**
 * Starting Point B: the version an engineer built in Claude Code on localhost.
 * It works, but it is a long form on its own page with no shared design review.
 */
export default function App() {
  const [update, setUpdate] = useState<Update | null>(null);
  const [status, setStatus] = useState<Status>("muddy");
  const [section, setSection] = useState("Creek loop");
  const [delay, setDelay] = useState("10");
  const [note, setNote] = useState("Wear grippy shoes.");
  const [editing, setEditing] = useState(false);

  function submit(e: FormEvent) {
    e.preventDefault();
    setUpdate({ status, note });
    setEditing(false);
  }

  return (
    <main className="page">
      <header className="hero">
        <h1>Trail Run Meetup</h1>
      </header>

      <div className="content">
        {update ? (
          <ConditionBanner status={update.status} note={update.note} updatedBy="Jesse Gonzalez" updatedAt="just now" />
        ) : (
          <button className="placeholder" onClick={() => setEditing(true)}>
            <span className="label">Trail conditions</span>
            Nothing posted yet. Hosts, tap to report.
          </button>
        )}

        {editing && (
          <form className="form" onSubmit={submit}>
            <h2>Post a trail update</h2>
            <fieldset>
              <legend>Status</legend>
              <div className="chips">
                {STATUSES.map((s) => (
                  <button type="button" key={s} className={`chip ${s === status ? "chip--active" : ""}`} onClick={() => setStatus(s)}>
                    {s}
                  </button>
                ))}
              </div>
            </fieldset>
            <label>
              Trail section
              <input value={section} onChange={(e) => setSection(e.target.value)} />
            </label>
            <label>
              Expected delay (minutes)
              <input value={delay} onChange={(e) => setDelay(e.target.value)} inputMode="numeric" />
            </label>
            <label>
              Note for members
              <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3} />
            </label>
            <button className="primary" type="submit">
              Post update
            </button>
          </form>
        )}

        <h3 className="label">Good to know</h3>
        <div className="tiles">
          <div className="tile"><span className="label">Attendees</span>24</div>
          <div className="tile"><span className="label">Duration</span>2.5 hrs</div>
          <div className="tile"><span className="label">Group size</span>Large</div>
        </div>

        <h3 className="label">When</h3>
        <p>Friday July 22 in Los Angeles, 8:30PM to 12:00AM</p>
        <h3 className="label">Hosted by</h3>
        <p>Jesse Gonzalez</p>
        <h3 className="label">Where</h3>
        <p>Griffith Park, 3401 Riverside Dr, Los Angeles, CA</p>
      </div>

      <footer className="nav">
        <div>
          <strong>Free</strong>
          <small>5 spots left</small>
        </div>
        <button className="primary">Join event</button>
      </footer>
    </main>
  );
}
