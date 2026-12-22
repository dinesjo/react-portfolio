import { useEffect, useRef, useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiArrowUpRight, FiCheck, FiCopy } from "react-icons/fi";
import { profile } from "../data/profile";

async function copyEmail(email) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(email);
      return true;
    } catch {
      // The browser may still allow copying a temporary selection.
    }
  }

  const activeElement = document.activeElement;
  const textArea = document.createElement("textarea");
  textArea.value = email;
  textArea.readOnly = true;
  textArea.className = "sr-only";
  document.body.appendChild(textArea);
  try {
    textArea.focus({ preventScroll: true });
    textArea.select();
    textArea.setSelectionRange(0, email.length);
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    textArea.remove();
    activeElement?.focus({ preventScroll: true });
  }
}

export default function Contact() {
  const { email, github, linkedin } = profile.contact;
  const [copyStatus, setCopyStatus] = useState("");
  const resetTimerRef = useRef(null);

  useEffect(() => () => window.clearTimeout(resetTimerRef.current), []);

  const handleCopy = async () => {
    const copied = await copyEmail(email);
    setCopyStatus(copied ? "Copied!" : "Copy failed");
    window.clearTimeout(resetTimerRef.current);
    resetTimerRef.current = window.setTimeout(() => setCopyStatus(""), 2000);
  };

  return (
    <section
      id="contact"
      tabIndex={-1}
      aria-labelledby="contact-title"
      className="contact-band"
    >
      <div className="section-shell experience-row">
        <h2 className="editorial-title" id="contact-title">Get in touch<span>.</span></h2>
        <div>
          <div className="contact-actions">
            <a className="contact-address" href={`mailto:${email}`}>
              {email} <FiArrowUpRight aria-hidden="true" />
            </a>
            <button type="button" className="contact-copy" aria-label="Copy email address" onClick={handleCopy}>
              {copyStatus === "Copied!" ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
              <span role="status">{copyStatus || "Copy"}</span>
            </button>
          </div>
          <div className="contact-socials">
            <a href={github} target="_blank" rel="noopener noreferrer">
              <FaGithub aria-hidden="true" /> GitHub
            </a>
            <a href={linkedin} target="_blank" rel="noopener noreferrer">
              <FaLinkedin aria-hidden="true" /> LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
