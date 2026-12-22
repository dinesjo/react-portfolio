import "./Hero.css";
import { FiArrowDown, FiArrowUpRight } from "react-icons/fi";
import { FaMapMarkerAlt } from "react-icons/fa";
import { profile } from "../data/profile";
import HeroPortrait from "./HeroPortrait";

export default function Hero() {
  const [first, ...last] = profile.name.split(" ");
  return (
    <section id="home" tabIndex={-1} aria-labelledby="home-title" className="hero-layout section-shell">
      <h1 className="hero-title" id="home-title">{first} <span>{last.join(" ")}</span></h1>
      <HeroPortrait />
      <p className="hero-location"><FaMapMarkerAlt aria-hidden="true" />{profile.location}</p>
      <div className="hero-copy">
        <p className="hero-thesis">{profile.headline}</p>
        <p className="hero-summary">{profile.summary}</p>
        <div className="hero-actions">
          <a className="solid-link" href="#featured">View selected work <FiArrowDown aria-hidden="true" /></a>
          <a className="text-link" href="#contact">Get in touch <FiArrowUpRight aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}
