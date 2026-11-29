import styles from "../styles/Header.module.css";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";
import { MdDescription, MdFileDownload } from "react-icons/md";

// Bump this every time you replace /public/resume.pdf so browsers and
// CDNs are forced to fetch the new file instead of serving a cached copy.
const RESUME_VERSION = "02";
const RESUME_URL = `/resume.pdf?v=${RESUME_VERSION}`;

const socials = [
  { label: "Resume", href: RESUME_URL, icon: MdDescription },
  { label: "Github", href: "https://github.com/shad0w-o", icon: FaGithub },
  { label: "Linkedin", href: "https://www.linkedin.com/in/ankababu-s-351829358/", icon: FaLinkedin },
  { label: "Mail", href: "mailto:ankababu774@gmail.com", icon: IoMdMail }
];

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.nameBlock}>
        <img src="/pfp.jpeg" alt="Ankababu" className={styles.pfp} />
        <div className={styles.nameText}>
          <h1 className={styles.name}>Ankababu</h1>
          <span className={styles.handle}>[ shad0w_o ]</span>
        </div>
      </div>

      <div className={styles.summaryRow}>
        <p className={styles.summary}>
          Hi, i'm a cse student who mostly works on the backend, and i like doing full stack too. next, i want to
          learn how ai models are run and served to real users at scale (the serving/platform side of inference engineering).
          <br /><br />
          most days i'm building something on the side or breaking my setup and fixing it again.
          the rest of my time goes to anime, MMA, e-sports and listening to music.
          <br /><br />
          i use arch btw ;)
        </p>
      </div>

      <div className={styles.row2}>
        <div className={styles.fact}>
          <span className={styles.factKey}>STATUS</span>
          <span className={styles.factVal}>
            <span className={styles.dot} />student • open to internships
          </span>
        </div>
        <div className={styles.fact}>
          <span className={styles.factKey}>FOCUS</span>
          <span className={styles.factVal}>backend • full stack • systems</span>
        </div>
        <div className={styles.fact}>
          <span className={styles.factKey}>BUILDING</span>
          <span className={styles.factVal}>checkpoint — a webhook inbox with dedupe, retries and replay</span>
        </div>
      </div>

      <ul className={styles.socials}>
        <span className={styles.factKey}>
          <span className={styles.bracket}>[</span>
          <span className={styles.label}>CONTACT</span>
          <span className={styles.bracket}>]</span>
          <span className={styles.arrow}>{" --->"}</span>
        </span>
        {socials.map((s) => (
          <li key={s.label}>
            <a
              href={s.href}
              target={s.href.startsWith("mailto") ? undefined : "_blank"}
              rel="noreferrer"
              className={styles.socialLink}
            >
              <s.icon size={18} />
              <span>{s.label}</span>
            </a>
            {s.label === "Resume" && (
              <a
                href={RESUME_URL}
                download="Ankababu_Resume.pdf"
                className={styles.socialLink}
                aria-label="Download resume"
              >
                <MdFileDownload size={18} />
              </a>
            )}
          </li>
        ))}
      </ul>
    </header>
  );
}