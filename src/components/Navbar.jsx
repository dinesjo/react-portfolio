import { useEffect, useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import { profile } from "../data/profile";

const links = [
  ["featured", "Work"],
  ["experience", "Experience"],
  ["about", "About"],
  ["contact", "Contact"],
];

export default function Navbar({ page }) {
  const [active, setActive] = useState("");
  useEffect(() => {
    if (page !== "home") {
      setActive(page === "assistant" ? "" : "featured");
      return;
    }
    const sections = links.map(([id]) => document.getElementById(id));
    const update = () => {
      const current = sections.filter((section) => section.getBoundingClientRect().top <= 110).at(-1);
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      setActive(atEnd ? (window.location.hash === "#about" ? "about" : "contact") : current?.id);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("hashchange", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("hashchange", update);
    };
  }, [page]);
  return (
    <header className="masthead">
      <nav className="section-shell" aria-label="Primary">
        <a className="monogram" href="#home" aria-label="Linus Dinesjö home">LD</a>
        <div className="nav-links">
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}>
              {label}{id === "contact" && <FiArrowUpRight aria-hidden="true" />}
            </a>
          ))}
        </div>
        <div className="nav-social">
          <a href={profile.contact.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub /></a>
          <a href={profile.contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
        </div>
      </nav>
    </header>
  );
}
