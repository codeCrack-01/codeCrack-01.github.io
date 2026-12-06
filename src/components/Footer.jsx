import { personal } from "../data/portfolio";

export default function Footer() {
  return (
    <footer id="contact">
      <div class="wrap">
        <img src="/favicon.svg" width="72" height="72" alt="" />
        <h2>Got something that needs a backend?</h2>
        <p>
          <a class="email" href={`mailto:${personal.email}`}>{personal.email}</a>
        </p>
        <p class="links">
          <a href={personal.github}>GitHub</a>
          <a href={personal.linkedin}>LinkedIn</a>
        </p>
      </div>
    </footer>
  );
}
