import { contactInfo } from '../data/portfolioData';

function Footer() {
  return (
    <footer className="border-t border-white/10 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-slate-400 sm:flex-row">
        <p>Sharad Kushwah</p>
        <p>Copyright {new Date().getFullYear()} Sharad Kushwah. All rights reserved.</p>
        <a
          href={contactInfo.github}
          target="_blank"
          rel="noreferrer"
          className="transition hover:text-blue-300"
        >
          GitHub
        </a>
      </div>
    </footer>
  );
}

export default Footer;
