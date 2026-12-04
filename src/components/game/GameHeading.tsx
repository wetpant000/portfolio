import Reveal from "./Reveal";

export default function GameHeading({ stage, title, sub }: { stage: string; title: string; sub?: string }) {
  return (
    <Reveal className="mb-10 text-center sm:mb-14">
      <p className="inline-flex items-center gap-2 font-pixel text-[11px] text-muted">
        <span aria-hidden className="h-2 w-2 rounded-full border-2 border-line bg-yellow" />
        {stage}
      </p>
      <h2 className="mt-4 font-display text-4xl leading-[0.9] font-black tracking-[-0.045em] text-foreground uppercase sm:text-6xl">
        {title}
      </h2>
      {sub && <p className="mx-auto mt-5 max-w-xl text-[17px] font-medium text-muted">{sub}</p>}
    </Reveal>
  );
}
