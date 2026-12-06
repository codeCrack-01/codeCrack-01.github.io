import { For, Show } from "solid-js";
import { experience, activities } from "../data/portfolio";

function Entry(props) {
  return (
    <article class="entry" classList={{ "has-logo": !!props.item.logo }}>
      <Show when={props.item.logo}>
        <img class="entry-logo" src={props.item.logo} width="80" height="80" alt="" loading="lazy" />
      </Show>
      <div>
        <h3>
          {props.item.role}, <span>{props.item.platform}</span>
        </h3>
        <p class="quiet">{props.item.period}</p>
        <p>{props.item.desc}</p>
        <Show when={props.item.links}>
          <p class="links">
            <For each={props.item.links}>{(l) => <a href={l.url}>{l.label}</a>}</For>
          </p>
        </Show>
      </div>
    </article>
  );
}

export default function Experience() {
  return (
    <section id="experience" class="wrap split">
      <h2>Where I've worked</h2>
      <div>
        <For each={experience}>{(job) => <Entry item={job} />}</For>
      </div>
      <h2>On campus</h2>
      <div>
        <For each={activities}>{(a) => <Entry item={a} />}</For>
      </div>
    </section>
  );
}
