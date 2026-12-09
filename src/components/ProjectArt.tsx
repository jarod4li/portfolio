import type { Project } from "../content";

/** Small illustrations drawn with CSS/SVG, so the cards need no screenshot files. */
export function ProjectArt({ id }: { id: Project["id"] }) {
  switch (id) {
    case "snip":
      return (
        <div className="art art-snip" aria-hidden="true">
          <div className="pill">
            <span className="muted">snip.jarod4li.workers.dev</span>/r/<b>github</b>
          </div>
          <div className="bars">
            {[2, 3, 1, 4, 6, 3, 5, 8, 6, 9, 7, 12].map((h, i) => (
              <span key={i} style={{ height: `${h * 7 + 6}%` }} />
            ))}
          </div>
        </div>
      );
    case "tweeter":
      return (
        <div className="art art-tweeter" aria-hidden="true">
          {[78, 56, 90].map((w, i) => (
            <div className="post" key={i}>
              <span className="avatar" />
              <span className="lines">
                <i style={{ width: "34%" }} />
                <i style={{ width: `${w}%` }} />
              </span>
            </div>
          ))}
        </div>
      );
    case "chess":
      return (
        <div className="art art-chess" aria-hidden="true">
          <div className="board">
            {Array.from({ length: 64 }, (_, i) => {
              const piece = PIECES[i];
              return (
                <span key={i} className={(Math.floor(i / 8) + i) % 2 ? "dark" : "light"}>
                  {piece}
                </span>
              );
            })}
          </div>
        </div>
      );
    case "game":
      return (
        <div className="art art-game" aria-hidden="true">
          <svg viewBox="0 0 200 120">
            {Array.from({ length: 7 }, (_, i) => (
              <rect
                key={i}
                x={60 + Math.sin(i * 0.9) * 34}
                y={100 - i * 13}
                width="58"
                height="9"
                rx="2"
                className="step"
                style={{ opacity: 0.45 + i * 0.08 }}
              />
            ))}
            <circle cx={60 + Math.sin(6 * 0.9) * 34 + 29} cy="14" r="6" className="ball" />
          </svg>
        </div>
      );
  }
}

// A position a few moves into a game: just a little texture for the card.
const PIECES: Record<number, string> = {
  0: "♜", 2: "♝", 3: "♛", 4: "♚", 7: "♜",
  8: "♟", 9: "♟", 13: "♟", 14: "♟", 15: "♟",
  18: "♞", 21: "♞", 26: "♟", 27: "♟",
  35: "♙", 36: "♙", 42: "♘", 45: "♘",
  48: "♙", 49: "♙", 50: "♙", 53: "♙", 54: "♙", 55: "♙",
  56: "♖", 58: "♗", 59: "♕", 60: "♔", 61: "♗", 63: "♖",
};
