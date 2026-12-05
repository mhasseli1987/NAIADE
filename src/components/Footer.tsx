import {maker} from '../content';

export function Footer() {
  return (
    <footer className="relative bg-ink px-5 pt-12 pb-8 text-bone md:px-10">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p dir="ltr" className="text-[13px] text-white/70">Independent web development by {maker.name}.</p>
        <a href={maker.site} target="_blank" rel="noopener noreferrer" className="label text-paraiba hover:text-white">ENZO.DEV ↗</a>
      </div>
    </footer>
  );
}
