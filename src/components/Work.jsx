import { For, Show } from "solid-js";
import { projects } from "../data/portfolio";

const ofSize = (size) => projects.filter((p) => p.size === size);

function Links(props) {
  return (
    <p class="links">
      <Show when={props.project.url}>
        <a href={props.project.url} aria-label={`Open ${props.project.title}`}>
          {props.project.url.includes("pypi.org") ? "PyPI" : "Open it"}
        </a>
      </Show>
      <Show when={props.project.github}>
        <a href={props.project.github} aria-label={`${props.project.title} source code`}>
          Source
        </a>
      </Show>
    </p>
  );
}

function Shot(props) {
  return (
    <a class="shot" href={props.project.url} tabindex="-1" aria-hidden="true">
      <img src={props.project.shot} width="1920" height="930" alt="" loading="lazy" />
    </a>
  );
}

function Project(props) {
  return (
    <article class={`project project-${props.project.size}`}>
      <Show when={props.project.shot}>
        <Shot project={props.project} />
      </Show>
      <div>
        <h3>{props.project.title}</h3>
        <p>{props.project.desc}</p>
        <Show when={props.project.aside}>
          <p>{props.project.aside}</p>
        </Show>
        <Show when={props.project.size !== "small"}>
          <p class="quiet">{props.project.tags.join(", ")}</p>
        </Show>
        <Links project={props.project} />
      </div>
    </article>
  );
}

export default function Work() {
  return (
    <section id="work" class="wrap">
      <h2>Things I've built</h2>
      <For each={ofSize("lead")}>{(p) => <Project project={p} />}</For>
      <div class="main-projects">
        <For each={ofSize("main")}>{(p) => <Project project={p} />}</For>
      </div>
      <div class="small-projects">
        <For each={ofSize("small")}>{(p) => <Project project={p} />}</For>
      </div>
    </section>
  );
}
