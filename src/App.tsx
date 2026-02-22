import { useRef, useState } from "react"
import { heroes, Role } from "./data";
// ─────────────────────────────────────────────────────────────────────────────

type Team = { Lane: string; Jungle: string; Roam: string }

const ROLE_ICONS: Record<string, string> = {
  Lane: "⚔️",
  Jungle: "🌿",
  Roam: "🛡️",
}

export default function App() {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [players, setPlayers] = useState<string[]>(["Brathna", "Chhorng", "Oudom", "Phearun", "Vira", "Visal"])
  const [teamA, setTeamA] = useState<Team | null>(null)
  const [teamB, setTeamB] = useState<Team | null>(null)
  const [animateTeams, setAnimateTeams] = useState(false)

  function shuffle(array: string[]) {
    return [...array].sort(() => Math.random() - 0.5)
  }

  function generateTeams() {
    const filled = players.filter((p) => p.trim() !== "")
    if (filled.length !== 6) {
      alert("Please enter 6 player names")
      return
    }
    const shuffled = shuffle(filled)
    setTeamA({ Lane: shuffled[0], Jungle: shuffled[1], Roam: shuffled[2] })
    setTeamB({ Lane: shuffled[3], Jungle: shuffled[4], Roam: shuffled[5] })
    setAnimateTeams(false)
    requestAnimationFrame(() => setAnimateTeams(true))
    dialogRef.current?.close()
  }

  function handlePaste(e: React.ClipboardEvent<HTMLInputElement>, index: number) {
    const pasted = e.clipboardData.getData("text")
    const names = pasted.trim().split(/[\s,\n]+/).filter(Boolean)
    if (names.length <= 1) return
    e.preventDefault()
    const updated = [...players]
    names.forEach((name, offset) => {
      if (index + offset < 6) updated[index + offset] = name
    })
    setPlayers(updated)
  }


  return (
    <>
      <style>{css}</style>
      <div className="app">
        {/* ── Header ── */}
        <header className="header">
          <div className="header-glow" />
          <h1 className="title">
            <span className="title-vain">VAIN</span>GLORY
          </h1>
          <p className="subtitle">Hero Compendium &amp; Team Builder</p>
          <button className="btn-primary" onClick={() => dialogRef.current?.showModal()}>
            <span className="btn-icon">⚡</span>
            Generate Random Teams
          </button>
        </header>

        {/* ── Teams Display ── */}
        {teamA && teamB && (
          <section className={`teams-section ${animateTeams ? "teams-visible" : ""}`}>
            <h2 className="teams-heading">
              <span className="heading-line" />
              Match Draft
              <span className="heading-line" />
            </h2>
            <div className="teams-grid">
              <div className="team-card team-a">
                <div className="team-badge team-badge-a">A</div>
                <h3 className="team-name">Team Radiant</h3>
                {(["Lane", "Jungle", "Roam"] as const).map((role) => (
                  <div className="player-row" key={role}>
                    <span className="player-role-icon">{ROLE_ICONS[role]}</span>
                    <span className="player-role">{role}</span>
                    <span className="player-name">{teamA[role]}</span>
                  </div>
                ))}
              </div>

              <div className="vs-divider">
                <div className="vs-line" />
                <span className="vs-text">VS</span>
                <div className="vs-line" />
              </div>

              <div className="team-card team-b">
                <div className="team-badge team-badge-b">B</div>
                <h3 className="team-name">Team Dire</h3>
                {(["Lane", "Jungle", "Roam"] as const).map((role) => (
                  <div className="player-row" key={role}>
                    <span className="player-role-icon">{ROLE_ICONS[role]}</span>
                    <span className="player-role">{role}</span>
                    <span className="player-name">{teamB[role]}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ── Hero Sections ── */}
        {Object.values(Role).map((role) => (
          <section className="hero-section" key={role}>
            <h2 className="role-title">{role}</h2>
            <div className="hero-grid">
              {heroes
                .filter((h) => h.role === role)
                .map((hero) => (
                  <div className="hero-card" key={hero.name}>
                    {hero.picture ? (
                      <img src={hero.picture} alt={hero.name} className="hero-img" />
                    ) : (
                      <div className="hero-placeholder">
                        {hero.name.slice(0, 2).toUpperCase()}
                      </div>
                    )}
                    <div className="hero-overlay">
                      <span>{hero.name}</span>
                    </div>
                  </div>
                ))}
            </div>
          </section>
        ))}

        {/* ── Dialog ── */}
        <dialog ref={dialogRef} className="modal">
          <div className="modal-inner">
            <div className="modal-header">
              <span className="modal-icon">⚡</span>
              <h2 className="modal-title">Team Builder</h2>
              <p className="modal-subtitle">Enter 6 player names to randomize teams</p>
            </div>

            <div className="modal-inputs">
              {players.map((player, i) => (
                <div className="input-group" key={i}>
                  <span className="input-num">{i + 1}</span>
                  <input
                    className="player-input"
                    type="text"
                    placeholder={`Player ${i + 1}`}
                    value={player}
                    onChange={(e) => {
                      const updated = [...players]
                      updated[i] = e.target.value
                      setPlayers(updated)
                    }}
                    onPaste={(e) => handlePaste(e, i)}
                  />
                </div>
              ))}
            </div>

            <div className="modal-actions">
              <button className="btn-ghost" onClick={() => dialogRef.current?.close()}>
                Cancel
              </button>
              <button className="btn-primary" onClick={generateTeams}>
                <span className="btn-icon">🎲</span>
                Randomize
              </button>
            </div>
          </div>
        </dialog>
      </div>
    </>
  )
}

// ── Styles ───────────────────────────────────────────────────────────────────
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@700&family=Rajdhani:wght@400;600;700&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --gold: #c9a84c;
    --gold-light: #f0d080;
    --teal: #00d4aa;
    --red: #e74c5e;
    --bg: #080c14;
    --surface: rgba(255,255,255,0.04);
    --border: rgba(201,168,76,0.2);
    --text: #e8dfc8;
    --muted: rgba(232,223,200,0.45);
  }

  body { background: var(--bg); color: var(--text); font-family: 'Rajdhani', sans-serif; }

  /* ── App ── */
  .app {
    min-height: 100vh;
    padding: 0 48px 80px;
    background:
      radial-gradient(ellipse 80% 40% at 50% 0%, rgba(201,168,76,0.07) 0%, transparent 70%),
      radial-gradient(ellipse 60% 60% at 80% 80%, rgba(0,212,170,0.04) 0%, transparent 60%),
      var(--bg);
  }

  /* ── Header ── */
  .header {
    position: relative;
    text-align: center;
    padding: 80px 0 60px;
    overflow: hidden;
  }
  .header-glow {
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse 60% 60% at 50% 0%, rgba(201,168,76,0.12), transparent 70%);
    pointer-events: none;
  }
  .title {
    font-family: 'Cinzel Decorative', cursive;
    font-size: clamp(2.5rem, 6vw, 5rem);
    letter-spacing: 6px;
    line-height: 1;
    color: var(--gold-light);
    text-shadow: 0 0 60px rgba(201,168,76,0.5), 0 2px 4px rgba(0,0,0,0.8);
  }
  .title-vain { color: var(--teal); }
  .subtitle {
    margin-top: 12px;
    font-size: 1rem;
    letter-spacing: 4px;
    text-transform: uppercase;
    color: var(--muted);
  }

  /* ── Buttons ── */
  .btn-primary {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    margin-top: 32px;
    padding: 14px 32px;
    background: linear-gradient(135deg, #c9a84c, #8b6a1f);
    color: #0a0a0a;
    border: none;
    border-radius: 4px;
    font-family: 'Rajdhani', sans-serif;
    font-size: 1rem;
    font-weight: 700;
    letter-spacing: 2px;
    text-transform: uppercase;
    cursor: pointer;
    box-shadow: 0 4px 24px rgba(201,168,76,0.35);
    transition: transform 0.2s, box-shadow 0.2s;
  }
  .btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 32px rgba(201,168,76,0.5);
  }
  .btn-ghost {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 14px 28px;
    background: transparent;
    color: var(--muted);
    border: 1px solid rgba(255,255,255,0.12);
    border-radius: 4px;
    font-family: 'Rajdhani', sans-serif;
    font-size: 1rem;
    font-weight: 600;
    letter-spacing: 1px;
    cursor: pointer;
    transition: border-color 0.2s, color 0.2s;
  }
  .btn-ghost:hover { border-color: var(--muted); color: var(--text); }
  .btn-icon { font-size: 1.1rem; }

  /* ── Teams Section ── */
  .teams-section {
    max-width: 900px;
    margin: 0 auto 80px;
    opacity: 0;
    transform: translateY(20px);
    transition: opacity 0.5s ease, transform 0.5s ease;
  }
  .teams-visible { opacity: 1; transform: translateY(0); }

  .teams-heading {
    display: flex;
    align-items: center;
    gap: 16px;
    font-family: 'Cinzel Decorative', cursive;
    font-size: 1.2rem;
    color: var(--gold);
    letter-spacing: 4px;
    text-transform: uppercase;
    margin-bottom: 32px;
    justify-content: center;
  }
  .heading-line { flex: 1; height: 1px; background: var(--border); max-width: 120px; }

  .teams-grid {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    gap: 0;
    align-items: center;
  }

  .team-card {
    position: relative;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 32px 28px 28px;
    overflow: hidden;
  }
  .team-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 2px;
  }
  .team-a::before { background: linear-gradient(90deg, transparent, var(--teal), transparent); }
  .team-b::before { background: linear-gradient(90deg, transparent, var(--red), transparent); }

  .team-badge {
    position: absolute;
    top: 16px; right: 16px;
    width: 32px; height: 32px;
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-family: 'Cinzel Decorative', cursive;
    font-size: 0.85rem;
    font-weight: 700;
  }
  .team-badge-a { background: rgba(0,212,170,0.15); color: var(--teal); border: 1px solid rgba(0,212,170,0.4); }
  .team-badge-b { background: rgba(231,76,94,0.15); color: var(--red); border: 1px solid rgba(231,76,94,0.4); }

  .team-name {
    font-family: 'Cinzel Decorative', cursive;
    font-size: 1rem;
    letter-spacing: 2px;
    margin-bottom: 24px;
    color: var(--gold-light);
  }

  .player-row {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 0;
    border-bottom: 1px solid rgba(255,255,255,0.05);
  }
  .player-row:last-child { border-bottom: none; }
  .player-role-icon { font-size: 1.1rem; width: 24px; text-align: center; }
  .player-role { color: var(--muted); font-size: 0.85rem; letter-spacing: 1px; text-transform: uppercase; width: 60px; flex-shrink: 0; }
  .player-name { color: var(--text); font-size: 1.05rem; font-weight: 600; }

  .vs-divider {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    padding: 0 20px;
  }
  .vs-line { width: 1px; height: 40px; background: var(--border); }
  .vs-text {
    font-family: 'Cinzel Decorative', cursive;
    font-size: 0.9rem;
    color: var(--gold);
    letter-spacing: 2px;
    padding: 6px 10px;
    border: 1px solid var(--border);
    border-radius: 4px;
  }

  /* ── Hero Sections ── */
  .hero-section { margin-bottom: 72px; }
  .role-title {
    font-family: 'Cinzel Decorative', cursive;
    font-size: 1.4rem;
    color: var(--gold);
    letter-spacing: 3px;
    padding-bottom: 16px;
    margin-bottom: 32px;
    border-bottom: 1px solid var(--border);
  }
  .hero-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 24px;
  }
  .hero-card {
    position: relative;
    height: 260px;
    border-radius: 12px;
    overflow: hidden;
    cursor: pointer;
    border: 1px solid var(--border);
    background: rgba(255,255,255,0.05);
    transition: transform 0.25s, box-shadow 0.25s, border-color 0.25s;
  }
  .hero-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 40px rgba(0,0,0,0.6);
    border-color: rgba(201,168,76,0.45);
  }
  .hero-img { width: 100%; height: 100%; object-fit: cover; }
  .hero-placeholder {
    width: 100%; height: 100%;
    display: flex; align-items: center; justify-content: center;
    font-family: 'Cinzel Decorative', cursive;
    font-size: 2rem;
    color: var(--gold);
    background: radial-gradient(ellipse at center, rgba(201,168,76,0.08), transparent);
  }
  .hero-overlay {
    position: absolute;
    bottom: 0; left: 0; right: 0;
    padding: 20px 16px 16px;
    background: linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 100%);
    font-weight: 700;
    font-size: 1.05rem;
    letter-spacing: 1px;
  }

  /* ── Dialog ── */
  .modal {
    background: transparent;
    border: none;
    padding: 0;
    outline: none;
    max-width: 480px;
    width: calc(100% - 32px);
    margin: auto
  }
  .modal::backdrop {
    background: rgba(0,0,0,0.85);
    backdrop-filter: blur(6px);
  }
  .modal-inner {
    background: #0e1520;
    border: 1px solid rgba(201,168,76,0.3);
    border-radius: 16px;
    padding: 40px 36px 32px;
    box-shadow: 0 24px 80px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.04) inset;
    position: relative;
    overflow: hidden;
  }
  .modal-inner::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0; height: 2px;
    background: linear-gradient(90deg, transparent, var(--gold), transparent);
  }

  .modal-header { text-align: center; margin-bottom: 32px; }
  .modal-icon { font-size: 2rem; display: block; margin-bottom: 12px; }
  .modal-title {
    font-family: 'Cinzel Decorative', cursive;
    font-size: 1.5rem;
    color: var(--gold-light);
    letter-spacing: 2px;
    margin-bottom: 6px;
  }
  .modal-subtitle { color: var(--muted); font-size: 0.9rem; letter-spacing: 1px; }

  .modal-inputs { display: flex; flex-direction: column; gap: 10px; margin-bottom: 28px; }
  .input-group { display: flex; align-items: center; gap: 12px; }
  .input-num {
    width: 28px; height: 28px;
    display: flex; align-items: center; justify-content: center;
    border-radius: 50%;
    background: rgba(201,168,76,0.1);
    border: 1px solid rgba(201,168,76,0.25);
    color: var(--gold);
    font-size: 0.8rem;
    font-weight: 700;
    flex-shrink: 0;
  }
  .player-input {
    flex: 1;
    background: rgba(255,255,255,0.05);
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 6px;
    padding: 10px 14px;
    color: var(--text);
    font-family: 'Rajdhani', sans-serif;
    font-size: 1rem;
    font-weight: 600;
    letter-spacing: 0.5px;
    transition: border-color 0.2s, background 0.2s;
    outline: none;
  }
  .player-input::placeholder { color: rgba(232,223,200,0.25); }
  .player-input:focus {
    border-color: rgba(201,168,76,0.5);
    background: rgba(201,168,76,0.05);
  }

  .modal-actions { display: flex; gap: 12px; justify-content: flex-end; align-items: center; }
  .modal-actions .btn-primary { margin-top: 0; padding: 10px 24px; }
  .modal-actions .btn-ghost { padding: 10px 20px; }

  @media (max-width: 700px) {
    .app { padding: 0 20px 60px; }
    .teams-grid { grid-template-columns: 1fr; }
    .vs-divider { flex-direction: row; padding: 16px 0; }
    .vs-line { width: 40px; height: 1px; }
  }
`