import { useEffect, useRef, useState } from "react";
import { FiSearch, FiX } from "react-icons/fi";
import { projects } from "./content";

const commands = [
  ...["Home", "Journey", "Toolkit", "Projects", "Experience", "Education", "Contact"]
    .map((label) => ({ label, kind: "section", id: label.toLowerCase() })),
  ...projects.filter((project) => project.live).map((project) => ({
    label: "Open " + project.name + " live project", kind: "action", id: project.name, url: project.live,
  })),
  { label: "Open GitHub", kind: "action", id: "github", url: "https://github.com/Sureshshingade" },
  { label: "Download resume", kind: "action", id: "resume" },
  { label: "Copy email", kind: "action", id: "email" },
];

export default function CommandPalette({ onClose, onExecute }) {
  const dialog = useRef(null);
  const input = useRef(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const filtered = commands.filter((command) => command.label.toLowerCase().includes(query.trim().toLowerCase()));
  useEffect(() => {
    const element = dialog.current;
    if (!element.open) element.showModal();
    input.current?.focus();
  }, []);
  function execute(command) {
    if (!command) return;
    dialog.current.close();
    onExecute(command);
  }
  function onKeyDown(event) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (filtered.length) setActive((index) => (index + (event.key === "ArrowDown" ? 1 : -1) + filtered.length) % filtered.length);
    } else if (event.key === "Enter" && event.target === input.current) {
      event.preventDefault();
      execute(filtered[active]);
    }
  }
  return <dialog ref={dialog} className="command-dialog" aria-label="Command palette" onClose={onClose}
    onKeyDown={onKeyDown} onClick={(event) => { if (event.target === event.currentTarget) dialog.current.close(); }}>
    <div className="command-inner">
      <div className="command-search"><FiSearch />
        <input ref={input} value={query} placeholder="Search sections and actions…" aria-label="Search commands"
          aria-controls="command-results" aria-activedescendant={filtered[active] ? "command-" + filtered[active].id : undefined}
          role="combobox" aria-expanded="true" aria-autocomplete="list"
          onChange={(event) => { setQuery(event.target.value); setActive(0); }} />
        <button type="button" aria-label="Close command palette" onClick={() => dialog.current.close()}><FiX /></button>
      </div>
      <div id="command-results" role="listbox" aria-label="Commands" className="command-results">
        {filtered.length ? filtered.map((command, index) => <button type="button" role="option" key={command.id}
          id={"command-" + command.id} aria-selected={index === active} tabIndex={-1}
          onMouseEnter={() => setActive(index)} onClick={() => execute(command)}>
          <span>{command.label}</span><small>{command.kind === "section" ? "Section" : "Action"}</small>
        </button>) : <p>No matching commands.</p>}
      </div>
      <div className="command-hint">↑ ↓ Navigate <span>Enter to select · Esc to close</span></div>
    </div>
  </dialog>;
}
