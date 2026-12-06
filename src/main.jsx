import { render } from "solid-js/web";
import App from "./App";
import "./index.css";

const root = document.getElementById("app");
if (root) {
  // Drop the prerendered copy meant for crawlers before mounting the real page.
  root.textContent = "";
  render(() => <App />, root);
}
