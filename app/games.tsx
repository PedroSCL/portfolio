"use client";

import { useState, type CSSProperties } from "react";
import type { Copy } from "@/content";

// Duas tabelas que deveriam bater. O visitante clica na linha errada da segunda.
export function FindTheRow({ t }: { t: Copy["game"] }) {
  const [round, setRound] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const { ask, left, right, wrong, answer } = t.rounds[round];
  const solved = picked === wrong;
  const last = round === t.rounds.length - 1;

  function advance() {
    setRound(last ? 0 : round + 1);
    setPicked(null);
  }

  return (
    <section className="game" aria-label={t.title}>
      <div className="game-top">
        <h3 className="hand">{t.title}</h3>
        <span className="hand count">{round + 1}/{t.rounds.length}</span>
      </div>
      <p>{t.intro}</p>
      <p className="ask">{ask}</p>
      <div className="tables" key={round}>
        <table>
          <caption>{t.leftName}</caption>
          <thead><tr><th scope="col">{t.colId}</th><th scope="col">{t.colValue}</th></tr></thead>
          <tbody>{left.map(([id, value]) => <tr key={id}><td>{id}</td><td>{value}</td></tr>)}</tbody>
        </table>
        <div className="pickable" role="group" aria-label={t.rightName}>
          <span className="caption-like">{t.rightName}</span>
          <span className="pick-head"><span>{t.colId}</span><span>{t.colValue}</span></span>
          {right.map(([id, value], i) => (
            <button
              key={i}
              type="button"
              disabled={solved}
              className={picked === i ? (solved ? "hit" : "miss") : undefined}
              onClick={() => setPicked(i)}
            >
              <span>{id}</span><span>{value}</span>
              {solved && i === wrong && (
                <svg className="circled" viewBox="0 0 200 40" preserveAspectRatio="none" aria-hidden="true">
                  <path pathLength="1" d="M20 8 C 70 -2, 160 0, 188 12 S 170 40, 95 37 S -4 30, 12 14 S 60 2, 110 4" />
                </svg>
              )}
            </button>
          ))}
        </div>
      </div>
      <div className="verdict" aria-live="polite">
        {picked === null && <p className="fine">{t.fake}</p>}
        {picked !== null && !solved && <p className="hand" key={picked}>{t.miss}</p>}
        {solved && (
          <>
            <p>{answer}</p>
            <button type="button" className="hand pen-button" onClick={advance}>{last ? t.again : t.next} →</button>
          </>
        )}
      </div>
    </section>
  );
}

// O visitante chuta e só depois vê o gráfico. Os números saem de scripts/cota_2024.py.
export function CeapGuess({ t }: { t: Copy["ceap"] }) {
  const [guess, setGuess] = useState<number | null>(null);
  const max = Math.max(...t.bars.map((bar) => bar.value));
  const top = t.bars.find((bar) => bar.value === max);
  const format = (value: number) => value.toLocaleString(document.documentElement.lang, { minimumFractionDigits: 1 });

  return (
    <div className="guess">
      <p className="ask">{t.question}</p>
      <div className="options">
        {t.options.map((option, i) => (
          <button key={option} type="button" disabled={guess !== null} className={guess === i ? "chosen" : undefined} onClick={() => setGuess(i)}>
            {option}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {guess !== null && (
          <>
            <p className="reveal"><span className="hand">{guess === top?.option ? t.right : t.wrong}</span> {t.reveal}</p>
            <p className="fine">{t.unit}</p>
            <ul className="bars">
              {t.bars.map((bar, i) => (
                <li key={bar.label} className={bar.option === guess ? "yours" : undefined} style={{ "--w": bar.value / max, "--i": i } as CSSProperties}>
                  <span className="bar-label">{bar.label}</span>
                  <span className="bar-track"><i /><b>{format(bar.value)}</b></span>
                </li>
              ))}
            </ul>
            <p className="fine">{t.source}</p>
          </>
        )}
      </div>
    </div>
  );
}
