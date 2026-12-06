import { personal } from "../data/portfolio";

export default function Hero() {
  return (
    <header class="hero">
      <div class="hero-text">
        <nav aria-label="Sections">
          <a href="#work">Work</a>
          <a href="#research">Research</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
        <div class="hero-intro">
          <h1>{personal.name}</h1>
          <p>{personal.blurb}</p>
          <p>
            I'm looking for internships and freelance backend work.{" "}
            <a href={`mailto:${personal.email}`}>Email me</a>, or have a look at my{" "}
            <a href={personal.github}>GitHub</a> and <a href={personal.linkedin}>LinkedIn</a>.
          </p>
        </div>
      </div>
      <img
        class="hero-portrait"
        src="/me.webp"
        width="1024"
        height="1024"
        alt="Illustration of Zain on a bus, in glasses and a denim shirt, leaning into the frame"
      />
    </header>
  );
}
