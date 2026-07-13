import { ArrowUpRight, Mail, MapPin } from "lucide-react";

export default function Footer() {
  const handleBackToTop = () => {
    const scrollableDiv = document.querySelector("#scrollable-content");
    scrollableDiv?.scrollTo({ top: 0, behavior: "smooth" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const links = [
    { name: "LinkedIn", href: "https://www.linkedin.com/in/ahmed-iyanuoluwa-b4111a26a" },
    { name: "GitHub", href: "https://github.com/iyanu752" },
    { name: "Medium", href: "https://medium.com/@iyanu752" },
  ];

  return (
    <footer className="px-4 pb-16 pt-10 md:px-6">
      <div className="mx-auto max-w-7xl overflow-hidden border border-white/15">
        <div className="blue-band grid gap-8 p-5 md:p-8 lg:grid-cols-[1fr_0.75fr] lg:items-end">
          <div>
            <p className="font-terminal text-xs uppercase tracking-[0.08em] text-[#d6ff00]">Let&apos;s build</p>
            <h2 className="editorial-word mt-4 text-[clamp(4.5rem,13vw,12rem)]">
              Something
              <br />
              Epic
            </h2>
          </div>

          <div className="grid gap-5">
            <p className="flex items-center gap-3 text-sm font-semibold uppercase md:text-lg">
              <Mail className="h-5 w-5 text-[#d6ff00]" />
              iyanu752@gmail.com
            </p>
            <p className="flex items-center gap-3 text-sm font-semibold uppercase md:text-lg">
              <MapPin className="h-5 w-5 text-[#d6ff00]" />
              GMT +1 / Remote
            </p>
            <div className="flex flex-wrap gap-3">
              {links.map((link) => (
                <a key={link.name} href={link.href} target="_blank" rel="noopener noreferrer" className="tech-button">
                  {link.name}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ))}
              <button onClick={handleBackToTop} className="tech-button tech-button--solid">
                Back To Top
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 bg-[#111] p-5 font-terminal text-[0.68rem] uppercase tracking-[0.08em] text-white/65 md:p-6">
          <span>Jacx Portfolio / 2026</span>
          <span>Design, code, product systems</span>
        </div>
      </div>
    </footer>
  );
}
