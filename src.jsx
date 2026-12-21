import { render } from "solid-js/web";
import { createSignal, onMount, For } from "solid-js";
import {
  Download,
  ArrowUpRight,
  Terminal,
  GitBranch,
  BookOpen,
  ChevronDown,
  ArrowRight,
  Play,
  Folder,
  FileCode,
  Columns2,
} from "lucide-solid";
import releases from "./data/releases.json";
import { Docs } from "./Docs";
import { motion, revealOnChange } from "./motion";
const asset = (p) => (globalThis.__BASE__ || "") + p;
const latest = releases.find(
  (r) => !r.preview && r.files.some((f) => f.name.endsWith("-setup.exe")),
);
const installer = latest?.files.find((f) => f.name.endsWith("-setup.exe"));
const DownloadButton = () => (
  <a class="btn" href={installer?.url || "releases/"}>
    <Download /> Download for Windows
  </a>
);
const steps = [
  [
    "Launch a terminal agent",
    "Open your project and choose an installed CLI from the plus menu. Run the agent beside the file you want to edit.",
    "agents-and-terminals",
    "Runtime",
    "PS C:\\studio> codex\n\n› Handle an empty name in greet().\n\n  Reading src/greet.ts",
  ],
  [
    "Send the relevant lines",
    "Select the function and press Ctrl+Alt+H to paste it into your active session. Check the excerpt before submitting.",
    "editor-and-previews",
    "greet.ts",
    'export function greet(name: string) {\n  return "Hello, " + name;\n}',
  ],
  [
    "Review the patch",
    "Compare the saved file with its contents when the project opened. Toggle the example below to see the effect of the edit.",
    "review-changes",
    "Changes",
    '− return "Hello, " + name;\n+ return "Hello, " + (name || "friend");',
  ],
];
const keys = [
  ["Split", "Keep an agent beside the file it’s editing."],
  ["Agents", "Give terminal sessions the full workspace."],
  ["Editor", "Focus on the code and switch between tabs."],
  ["CLI", "Run a build or check a command in the terminal."],
  ["Changes", "Check edits from every writer since opening the project."],
];
const sessions = [
  [
    "Codex",
    "codex",
    "Handle an empty name in greet().",
    "Updated src/greet.ts",
    "greet.ts",
    'export function greet(name: string) {\n  return "Hello, " + (name || "friend");\n}',
  ],
  [
    "Claude",
    "claude",
    "Add a test for the empty name case.",
    "Created tests/greet.test.ts",
    "greet.test.ts",
    'test("empty name", () => {\n  expect(greet("")).toBe("Hello, friend");\n});',
  ],
  [
    "PowerShell",
    "",
    "npm test",
    "1 passed",
    "Test results",
    "PASS  tests/greet.test.ts\n  ✓ empty name\n\nTests: 1 passed, 1 total",
  ],
];
const round = [
  ["Lead", "Antigravity", "Handle an empty name in greet().", 'I added a fallback for empty strings. The greeting now reads “Hello, friend”.', "Share report for review"],
  ["Review", "OpenCode", "Check the lead’s change for edge cases.", "A name made of spaces still passes the check. Trim it first and test both cases.", "Send reviews to lead"],
  ["Refine", "Antigravity", "Use the reviewer’s feedback.", "I trimmed the input and added tests for empty and whitespace-only names. Check the diff before committing.", "Restart example"],
];

function Team() {
  const [stage, setStage] = createSignal(0);
  const current = () => round[stage()];
  return (
    <section class="tour history" id="team">
      <div>
        <h2>One agent writes.<br /><em>Another reviews.</em></h2>
        <p>Open Team in Chat and pick a lead. You decide when to share
          its report with reviewers and whether to send their findings back for another pass.</p>
        <p>Prefer a conversation? Ask ChatGPT or OpenRouter about a file
          or selection in your workspace.</p>
        <a href="docs/#agent-team">Set up your agent team <ArrowRight /></a>
      </div>
      <div class="round">
        <div class="roundSteps" aria-label="Example review stages">
          <For each={round}>{([role], i) =>
            <button aria-pressed={stage() === i()} onClick={() => setStage(i())}>{i()+1}. {role}</button>
          }</For>
        </div>
        <div aria-live="polite">
          <p>{current()[2]}</p>
          <strong>{current()[1]}</strong>
          <p>{current()[3]}</p>
        </div>
        <button class="btn" onClick={() => setStage((stage()+1)%round.length)}>{current()[4]}</button>
        <small>Interactive example. No agents run here.</small>
      </div>
    </section>
  );
}
function Workbench() {
  const [active, select] = createSignal(0);
  revealOnChange(active, ".sessions [aria-live] > *, .source pre");
  const view = () => sessions[active()];
  return (
    <section class="tour bench">
      <h2>
        Two agents, <em>one folder.</em>
      </h2>
      <p>
        Ask Codex to fix a function and Claude to write its test. Run the test
        in a separate shell. Kestrel keeps each conversation in its own terminal
        while all three work in the same project.
      </p>
      <div class="workspace">
        <div class="caption">
          <img src={asset("assets/kestrel.png")} alt="" /> studio <GitBranch /> main{" "}
          <small>Interactive example</small>
        </div>
        <div class="panels">
          <div class="tree">
            <strong>
              <Folder /> studio
            </strong>
            src
            <br />
            　greet.ts
            <br />
            tests
            <br />
            　greet.test.ts
            <br />
            README.md
          </div>
          <div class="sessions">
            <div class="switches">
              {sessions.map(([name, logo], i) => (
                <button aria-pressed={i === active()} onClick={() => select(i)}>
                  {logo ? (
                    <img alt="" src={asset("assets/agents/" + logo + ".svg")} />
                  ) : (
                    <Terminal />
                  )}
                  {name}
                </button>
              ))}
            </div>
            <div aria-live="polite">
              <pre>PS C:\studio&gt; {view()[1] || view()[2]}</pre>
              {view()[1] && <p>› {view()[2]}</p>}
              <ins>✓ {view()[3]}</ins>
            </div>
          </div>
          <div class="source">
            <strong>
              <FileCode /> {view()[4]}
            </strong>
            <pre>{view()[5]}</pre>
          </div>
        </div>
      </div>
      <div class="beneath">
        <span>Switch tabs to follow the fix.</span>
        <a href="docs/#herdr-integration">
          How the embedded Herdr runtime works <ArrowRight />
        </a>
      </div>
    </section>
  );
}
function History() {
  const [git, change] = createSignal(false);
  revealOnChange(git, ".comparison [aria-live] > *");
  return (
    <section class="tour history">
      <div>
        <h2>
          What changed <em>since you opened the folder?</em>
        </h2>
        <p>
          Suppose you edited README.md yesterday and left it uncommitted. Today,
          two agents update the greeting and its test. Switch between the two
          views to see where yesterday’s edit shows up.
        </p>
        <a href="docs/#review-changes">
          Review and undo file edits <ArrowRight />
        </a>
      </div>
      <div class="comparison">
        <div class="switches">
          <button aria-pressed={!git()} onClick={() => change(false)}>
            <Columns2 /> Changes
          </button>
          <button aria-pressed={git()} onClick={() => change(true)}>
            <GitBranch /> Git
          </button>
        </div>
        <div aria-live="polite">
          {git() && (
            <strong>
              <FileCode />
              README.md <small>Modified</small>
            </strong>
          )}
          <strong>
            <FileCode />
            src/greet.ts <small>Modified</small>
          </strong>
          <strong>
            <FileCode />
            tests/greet.test.ts <small>{git() ? "Untracked" : "Added"}</small>
          </strong>
          <p>
            {git()
              ? "Git includes the earlier README edit because it is still in the working tree."
              : "Changes uses the opening snapshot, so only today’s two edits appear here."}
          </p>
        </div>
      </div>
    </section>
  );
}
function Home() {
  const [step, set] = createSignal(0),
    [key, pick] = createSignal(1),
    [patch, toggle] = createSignal(true);
  revealOnChange(key, ".screen span, .lab [aria-live]");
  revealOnChange(step, ".demo strong, .demo pre, #workflow details[open] p");
  revealOnChange(patch, ".demo [aria-live]");
  onMount(() => motion());
  return (
    <>
      <section class="hero">
        <div class="intro">
          <a class="version" href="releases/">
            <span />
            {latest ? `Kestrel ${latest.tag}` : "Latest releases"}
            <ArrowUpRight />
          </a>
          <h1>
            Your code and agents
            <br />
            <em>in one workspace.</em>
          </h1>
          <p>
            In Kestrel for Windows, give one agent a task, ask another to review
            it and check the diff before you commit.
          </p>
          <div class="actions">
            <DownloadButton />
            <a class="btn light" href="docs/">
              <BookOpen /> Read docs
            </a>
          </div>
        </div>
        <div class="stage">
          <canvas class="sky" aria-hidden="true" />
          <div class="orbit" />
          <div class="orbit other" />
          <a href="#workflow" class="float left" onClick={() => set(0)}>
            <strong>
              <Terminal /> Runtime <i />
            </strong>
            <code>
              › codex
              <br />
              <span>Editing greet.ts</span>
              <b />
            </code>
          </a>
          <a
            href="#workflow"
            onClick={() => {
              set(2);
              toggle(true);
            }}
            class="float right"
          >
            <strong>
              <GitBranch /> Changes
            </strong>
            <code>
              greet.ts　<ins>+1</ins> <del>−1</del>
            </code>
          </a>
          {[1, 2, 3, 4].map((n) => (
            <i class={"star s" + n} />
          ))}
          <img class="bot" src={asset("assets/robot.png")} alt="Kestrel robot" />
        </div>
      </section>
      <section class="agents">
        <p>Agent Team detects these installed tools</p>
        <div>
          <span>Codex</span><span>Antigravity</span><span>OpenCode</span>
          <span>Kiro CLI</span><span>Claude</span>
        </div>
      </section>
      <Team />
      <Workbench />
      <section class="tour" id="workflow">
        <h2>
          From prompt to <em>patch.</em>
        </h2>
        <div class="split">
          <div>
            {steps.map(([title, body, slug], i) => (
              <details open={step() === i}>
                <summary
                  onClick={(e) => {
                    e.preventDefault();
                    set(i);
                  }}
                >
                  {title}
                  <ChevronDown />
                </summary>
                <p>{body}</p>
                <a href={"docs/#" + slug}>
                  Read the guide <ArrowRight />
                </a>
              </details>
            ))}
          </div>
          <div class="demo">
            <div>
              <strong>
                <FileCode />
                {steps[step()][3]}
                <small>Example</small>
              </strong>
              <pre>{steps[step()][4]}</pre>
              {step() === 2 ? (
                <button onClick={() => toggle(!patch())}>
                  {patch() ? "Undo" : "Apply"} example edit
                </button>
              ) : (
                <button onClick={() => set(step() + 1)}>
                  Next step <ArrowRight />
                </button>
              )}
              {step() === 2 && (
                <p aria-live="polite">
                  greet("") → Hello, {patch() ? "friend" : ""}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
      <section class="lab">
        <div>
          <div class="keys">
            <div>
              <kbd>Ctrl</kbd>
              {keys.map(([name], i) => (
                <button
                  aria-label={name}
                  aria-pressed={key() === i + 1}
                  onClick={() => pick(i + 1)}
                >
                  {i + 1}
                </button>
              ))}
            </div>
            <div class="screen" data-mode={key()}>
              <span>
                <Folder /> studio
                <br />└ src
                <br />
                　greet.ts
              </span>
              {key() < 3 && (
                <span>
                  <Terminal /> Runtime
                  <br />
                  <br />› codex
                  <br />
                  Reading greet.ts
                </span>
              )}
              {(key() === 1 || key() === 3) && (
                <span>
                  <FileCode /> greet.ts
                  <br />
                  <br />
                  function greet()
                  <br />
                  　return name
                </span>
              )}
              {key() === 4 && (
                <span>
                  PS C:\studio&gt; npm test
                  <br />
                  <br />✓ 4 tests passed
                </span>
              )}
              {key() === 5 && (
                <span>
                  greet.ts　+1 −1
                  <br />
                  <br />
                  <del>− name</del>
                  <br />
                  <ins>+ name || "friend"</ins>
                </span>
              )}
            </div>
          </div>
          <div>
            <h2>
              Five views.
              <br />
              <em>One project.</em>
            </h2>
            <p>
              Try the numbered keys in this preview. In Kestrel, hold Ctrl and
              press the same number.
            </p>
            <div aria-live="polite">
              <strong>
                Ctrl + {key()}　{keys[key() - 1][0]}
              </strong>
              {keys[key() - 1][1]}
            </div>
          </div>
        </div>
      </section>
      <History />
      <section class="tour film">
        <div>
          <h2>
            Inside <em>Kestrel.</em>
          </h2>
          <p>
            Watch the original Windows walkthrough, from opening a folder to
            working with a terminal agent.
          </p>
          <a class="video" href="https://youtu.be/EelVyxJhD38">
            <img src={asset("assets/walkthrough.png")} alt="" />
            <span>
              <Play /> Watch walkthrough
            </span>
          </a>
        </div>
        <div>
          {[
            [
              "What runs on my PC?",
              "Kestrel uses Rust, Iced and WGPU for the desktop interface. Herdr runs locally and manages terminal panes through Windows ConPTY. Your agent may still send code to its model provider.",
            ],
            [
              "Can I open a project from Explorer?",
              "Enable Open with Kestrel during setup, then right-click a folder. If you also enable PATH, run kestrel . in a new terminal to open its current folder.",
            ],
            [
              "How does Herdr fit in?",
              "Kestrel ships with its own build of Herdr. It manages the sessions and panes you see inside Runtime.",
            ],
            [
              "Can I use another CLI?",
              "Add its executable and arguments in Agent settings. Authentication stays with your chosen CLI.",
            ],
            [
              "What happens to unsaved edits?",
              "If the file changes on disk, compare the two versions before saving. Kestrel also stores recovery copies of previous file versions.",
            ],
          ].map(([q, a]) => (
            <details>
              <summary>
                {q}
                <ChevronDown />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
      <section class="end">
        <h2>Open your first project.</h2>
        <DownloadButton />
        <a href="releases/">
          Portable EXE and release notes <ArrowRight />
        </a>
      </section>
    </>
  );
}
const menu = document.querySelector("#menu");
function openMenu(open) {
  menu.setAttribute("aria-expanded", open);
  document.querySelector("#nav").classList.toggle("open", open);
}
menu.onclick = () => openMenu(menu.getAttribute("aria-expanded") !== "true");
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") openMenu(false);
});
if (document.querySelector("#app"))
  render(
    () => (document.body.classList.contains("docs") ? <Docs /> : <Home />),
    document.querySelector("#app"),
  );
