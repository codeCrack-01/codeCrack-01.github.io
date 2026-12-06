import { For, Show } from "solid-js";
import { skills, recognition, certificates, education } from "../data/portfolio";

export default function Skills() {
  return (
    <section id="skills" class="wrap split">
      <h2>What I use</h2>
      <dl class="skills">
        <For each={Object.entries(skills)}>
          {([group, items]) => (
            <div>
              <dt>{group}</dt>
              <dd>{items.join(", ")}</dd>
            </div>
          )}
        </For>
      </dl>

      <h2>School</h2>
      <div>
        <For each={education}>
          {(e) => (
            <article class="entry">
              <h3>{e.institution}</h3>
              <p class="quiet">{e.period}</p>
              <p>
                {e.degree}
                <Show when={e.detail}>. {e.detail}.</Show>
              </p>
            </article>
          )}
        </For>
      </div>

      <h2>Competitions and certificates</h2>
      <div>
        <ul class="plain">
          <For each={recognition}>{(r) => <li>{r}</li>}</For>
        </ul>
        <p class="links">
          <For each={certificates}>{(c) => <a href={c.url}>{c.label}</a>}</For>
        </p>
      </div>
    </section>
  );
}
