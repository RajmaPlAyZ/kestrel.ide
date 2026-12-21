import { createSignal, For, Show, onMount } from "solid-js";
import {
  Search,
  Copy,
  ArrowRight,
  ArrowLeft,
  BookOpen,
  Play,
  Code,
  PanelLeft,
} from "lucide-solid";
import base from "./data/docs.json";
import guide from "./data/guide.json";
const slug = (t) => t.toLowerCase().replaceAll(" ", "-");
const asset = (p) => (globalThis.__BASE__ || "") + p;
const pages = guide.map(([group, id, ...parts]) => {
  const [title, ...body] = typeof id === "number" ? base[id] : [id];
  if (body.length) parts.unshift(["Getting started", ...body]);
  return {
    group,
    title,
    parts,
    id: slug(title),
    text: [title, ...parts.flat()].join("\n"),
  };
});
function CopyButton(props) {
  const [label, set] = createSignal("Copy");
  return (
    <button
      aria-label="Copy content"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(props.text);
          set("Copied");
        } catch {
          set("Select text manually");
        }
        setTimeout(() => set("Copy"), 1900);
      }}
    >
      <Copy /> {label()}
    </button>
  );
}
export function Docs() {
  const [query, search] = createSignal(""),
    [open, show] = createSignal(false),
    [raw, source] = createSignal(false);
  const current = () =>
    Math.max(
      0,
      pages.findIndex((p) => p.id === location.hash.slice(1).split("/")[0]),
    );
  const [index, go] = createSignal(current()),
    page = () => pages[index()];
  const matches = () =>
    pages.filter((p) =>
      p.text.toLowerCase().includes(query().trim().toLowerCase()),
    );
  let input;
  function navigate() {
    go(current());
    source(false);
    show(false);
    search("");
    document.title = page().title + " · Kestrel Docs";
    requestAnimationFrame(() => {
      const target = document.getElementById(location.hash.slice(1));
      if (target) target.scrollIntoView();
      else scrollTo(0, 0);
    });
  }
  onMount(() => {
    navigate();
    window.addEventListener("hashchange", navigate);
    window.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        show(true);
        input.focus();
      }
      if (e.key === "Escape") {
        search("");
        show(false);
        input.blur();
      }
    });
  });
  const markdown = () =>
    "# " +
    page().title +
    "\n\n" +
    page()
      .parts.map(
        ([heading, ...paras]) =>
          "## " +
          heading +
          "\n\n" +
          paras.map((p) => (p.startsWith("$") ? p.slice(1) : p)).join("\n\n"),
      )
      .join("\n\n");
  return (
    <>
      <div class="docbar">
        <button onClick={() => show(!open())}>
          <PanelLeft /> Guides
        </button>
        <a href={asset("releases/")}>Downloads</a>
      </div>
      <div class="manual">
        <aside classList={{ shown: open() }}>
          <label>
            <Search />
            <input
              ref={input}
              type="search"
              aria-label="Search docs"
              placeholder="Search docs"
              value={query()}
              onInput={(e) => search(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && matches().length) {
                  location.hash = matches()[0].id;
                  navigate();
                }
              }}
            />
            <kbd>Ctrl K</kbd>
          </label>
          <Show when={!matches().length}>
            <p id="empty">No results. Try “Git” or “F9”.</p>
          </Show>
          <For each={[...new Set(pages.map((p) => p.group))]}>
            {(group) => (
              <Show when={matches().some((p) => p.group === group)}>
                <strong>{group}</strong>
                <For each={matches().filter((p) => p.group === group)}>
                  {(p) => (
                    <a
                      href={"#" + p.id}
                      aria-current={page() === p ? "page" : undefined}
                      onClick={() => {
                        if (page() === p) navigate();
                        show(false);
                      }}
                    >
                      {p.title}
                    </a>
                  )}
                </For>
              </Show>
            )}
          </For>
        </aside>
        <article>
          <div class="tools">
            <span>{page().group}</span>
            <CopyButton text={markdown()} />
            <button
              aria-label="Toggle text view"
              aria-pressed={raw()}
              onClick={() => source(!raw())}
            >
              <Code />
            </button>
          </div>
          <h1>{page().title}</h1>
          <Show when={!raw()} fallback={<pre>{markdown()}</pre>}>
            <For each={page().parts}>
              {([title, ...paras], i) => (
                <section id={page().id + "/" + i()}>
                  <h2>{title}</h2>
                  {paras.map((p) =>
                    p.startsWith("$") ? (
                      <pre>
                        <code>{p.slice(1)}</code>
                        <CopyButton text={p.slice(1)} />
                      </pre>
                    ) : (
                      <p>{p}</p>
                    ),
                  )}
                  {index() === 0 && i() === 0 && (
                    <a class="video" href="https://youtu.be/EelVyxJhD38">
                      <img src={asset("assets/walkthrough.png")} alt="" />
                      <span>
                        <Play /> Watch Kestrel in action
                      </span>
                    </a>
                  )}
                  {index() === 1 && i() === 0 && (
                    <a class="notes" href={asset("releases/")}>
                      Choose a Windows download <ArrowRight />
                    </a>
                  )}
                </section>
              )}
            </For>
          </Show>
          <div class="pager">
            {index() > 0 && (
              <a href={"#" + pages[index() - 1].id}>
                <ArrowLeft /> {pages[index() - 1].title}
              </a>
            )}
            {index() < pages.length - 1 && (
              <a href={"#" + pages[index() + 1].id}>
                {pages[index() + 1].title} <ArrowRight />
              </a>
            )}
          </div>
        </article>
        <div class="outline">
          <strong>
            <BookOpen /> On this page
          </strong>
          <For each={page().parts}>
            {([title], i) => (
              <a
                href={"#" + page().id + "/" + i()}
                onClick={() => source(false)}
              >
                {title}
              </a>
            )}
          </For>
        </div>
      </div>
    </>
  );
}
