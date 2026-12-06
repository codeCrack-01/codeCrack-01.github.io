import { For } from "solid-js";
import { research } from "../data/portfolio";

export default function Research() {
  return (
    <section id="research" class="research">
      <div class="wrap">
        <h2>Research</h2>
        <div class="research-list">
          <For each={research}>
            {(r) => (
              <article>
                <h3>{r.title}</h3>
                <p>{r.desc}</p>
                <p class="quiet">
                  With {r.supervisor} at LUMS, {r.period}
                </p>
              </article>
            )}
          </For>
        </div>
      </div>
    </section>
  );
}
