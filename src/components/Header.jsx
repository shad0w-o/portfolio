import Contours from "./Contours";
import Music from "./Music";
import Portrait from "./Portrait";

export default function Header() {
  return (
    <header>
      <div className="identity">
        <Contours />
        <Portrait />
        <div className="profile">
          <h1>Ankababu</h1>
          <p className="handle">[ shad0w_o ]</p>
          <nav className="contact" aria-label="Profile links">
            <a target="_blank" rel="noopener noreferrer" href="https://github.com/shad0w-o">github</a>
            <a target="_blank" rel="noopener noreferrer" href="https://discord.com/users/976662761528512525">discord</a>
            <a target="_blank" rel="noopener noreferrer" href="mailto:ankababu774@gmail.com">email</a>
            <span className="resume">
              <a target="_blank" rel="noopener noreferrer" href="/resume.pdf" aria-label="View résumé">résumé</a>
              <a target="_blank" rel="noopener noreferrer" href="/resume.pdf" download="Ankababu-Resume.pdf" aria-label="Download résumé" title="Download résumé">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5" />
                </svg>
              </a>
            </span>
          </nav>
        </div>
      </div>
      <div className="intro">
        <p>Hi, i'm a cse student who mostly works on the backend. next, i want to learn how ai models are run and served to real users at scale (the serving/platform side of inference engineering).</p>
        <p>most days i'm building something on the side or breaking my setup and fixing it again. the rest of my time goes to anime, MMA, e-sports and listening to music.</p>
        <p>i use arch btw ;)</p>
      </div>
      <dl className="facts">
        <dt>Status</dt>
        <dd>student • open to internships</dd>
        <dt>Building</dt>
        <dd>checkpoint — a webhook inbox with dedupe, retries and replay</dd>
      </dl>
      <Music />
    </header>
  );
}
