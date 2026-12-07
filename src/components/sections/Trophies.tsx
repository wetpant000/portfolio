import { achievements, hackathons } from "@/data/profile";
import GameHeading from "@/components/game/GameHeading";
import Reveal from "@/components/game/Reveal";
import MotionBadge from "@/components/game/MotionBadge";

const TIER: Record<string, string> = {
  legendary: "var(--gold)",
  epic: "var(--rose)",
  rare: "var(--sky)",
};

export default function Trophies() {
  return (
    <section id="trophies" className="relative mx-auto max-w-6xl scroll-mt-20 px-5 py-16 sm:px-8 sm:py-28">
      <GameHeading stage="STAGE 4" title="TROPHY ROOM" sub="Achievements unlocked along the way." />

      <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-5">
        {achievements.map((a, i) => {
          const color = TIER[a.tier];
          return (
            <Reveal key={a.title} delay={i * 100}>
              <div className="trophy-card pixel-box lift group flex h-full flex-col items-center px-3 py-6 text-center sm:px-5 sm:py-8">
                <div className="relative mb-5 flex h-20 w-20 items-center justify-center">
                  <MotionBadge name={a.sprite} title={`${a.title} badge`} />
                  {a.tier === "legendary" && (
                    <>
                      <span aria-hidden className="sparkle absolute top-0 left-0 h-1.5 w-1.5 bg-gold" />
                      <span aria-hidden className="sparkle absolute top-3 -right-1 h-1 w-1 bg-gold [animation-delay:0.7s]" />
                    </>
                  )}
                </div>
                <span className="font-pixel text-[10px] uppercase" style={{ color }}>
                  ★ {a.tier}
                </span>
                <h3 className="mt-3 font-pixel text-[12px] leading-relaxed">{a.title}</h3>
                {a.desc && <p className="mt-3 text-sm text-muted">{a.desc}</p>}
              </div>
            </Reveal>
          );
        })}
        <Reveal delay={achievements.length * 100} className="col-span-2 lg:col-span-1">
          <div className="lock-card flex h-full flex-col items-center border-4 border-dashed border-line px-3 py-6 text-center sm:px-5 sm:py-8">
            <div className="mb-5 flex h-20 w-20 items-center justify-center opacity-70">
              <MotionBadge name="lock" title="Locked badge" />
            </div>
            <span className="font-pixel text-[10px] text-muted">LOCKED</span>
            <h3 className="mt-3 font-pixel text-[12px]">???</h3>
            <p className="mt-3 text-sm text-muted">Team up with me to unlock</p>
          </div>
        </Reveal>
      </div>

      {/* Hackathon log */}
      <Reveal className="mt-14">
        <h3 className="mb-4 font-pixel text-[11px] text-gold">Hackathon log</h3>
        <ol className="pixel-box divide-y-2 divide-line/20 p-0">
          {hackathons.map((h) => {
            const won = h.result === "winner";
            const row = (
              <>
                <span className="w-20 shrink-0 font-pixel text-[11px] text-muted">{h.date}</span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">
                    {h.project}
                    {h.event && <span className="font-normal text-muted"> · {h.event}</span>}
                  </span>
                  <span className="block text-sm text-muted">{h.what}</span>
                </span>
                <span
                  className={`shrink-0 rounded-[3px] border-2 px-2 py-1 font-pixel text-[10px] ${
                    won ? "border-line bg-yellow text-[#111]" : "border-line/40 text-muted"
                  }`}
                >
                  {won ? "★ Winner" : "Entered"}
                </span>
              </>
            );
            return (
              <li key={h.project}>
                {h.link ? (
                  <a href={h.link} target="_blank" rel="noreferrer" className="flex items-center gap-4 px-4 py-3 transition-colors hover:bg-yellow/15 sm:px-5">
                    {row}
                  </a>
                ) : (
                  <div className="flex items-center gap-4 px-4 py-3 sm:px-5">{row}</div>
                )}
              </li>
            );
          })}
        </ol>
      </Reveal>
    </section>
  );
}
