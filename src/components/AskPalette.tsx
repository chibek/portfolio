import type { TargetedKeyboardEvent } from "preact";
import { useEffect, useId, useMemo, useRef, useState } from "preact/hooks";
import { type Answer, rank, type Searchable } from "@lib/ask";
import type { Content } from "@lib/i18n/content";
import styles from "./AskPalette.module.css";

interface Link {
  label: string;
  href: string;
}

interface Props {
  text: Content["ask"];
  links: Link[];
  email: string;
}

type Item = Searchable & { id: string } & (
    | { kind: "questions"; answer: Answer }
    | { kind: "go"; href: string }
  );

const GROUPS = ["questions", "go"] as const;

function buildItems({ text, links }: Props): Item[] {
  return [
    ...text.answers.map((answer) => ({
      kind: "questions" as const,
      id: answer.id,
      title: answer.question,
      keywords: answer.keywords,
      body: answer.answer,
      answer,
    })),
    ...links.map(({ label, href }) => ({
      kind: "go" as const,
      id: `go-${href}`,
      title: label,
      keywords: text.keywords.go,
      href,
    })),
  ];
}

export default function AskPalette(props: Props) {
  const { text, email } = props;
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const baseId = useId();
  const [query, setQuery] = useState("");
  const [activeId, setActiveId] = useState<string | null>(null);

  const items = useMemo(() => buildItems(props), [props]);
  const results = useMemo(() => {
    const ranked = rank(items, query, text.stopWords);
    // Groups keep a fixed order, unless a search puts another one on top.
    const first = ranked[0]?.kind;
    const order = [...GROUPS].sort(
      (a, b) => Number(b === first) - Number(a === first),
    );
    return order.flatMap((kind) => ranked.filter((i) => i.kind === kind));
  }, [items, query, text.stopWords]);

  const active = results.find(({ id }) => id === activeId) ?? results[0];
  // `results` is already in group order.
  const groups = [...new Set(results.map(({ kind }) => kind))];
  const optionId = (id: string) => `${baseId}-${id}`;

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;

    const open = () => {
      if (element.open) return;
      setQuery("");
      setActiveId(null);
      element.showModal();
      input.current?.focus();
    };
    const onClick = (event: MouseEvent) => {
      const target = event.target as Element;
      if (target.closest("[data-open-ask]")) open();
      // Safari has no closedby="any" yet. Only the backdrop itself reports
      // the dialog as the target, because its content fills it edge to edge.
      if (target === element) element.close();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== "k") return;
      if (!(event.metaKey || event.ctrlKey) || event.shiftKey || event.altKey)
        return;
      event.preventDefault();
      if (element.open) element.close();
      else open();
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    list.current
      ?.querySelector('[aria-selected="true"]')
      ?.scrollIntoView({ block: "nearest" });
  }, [active?.id, query]);

  const go = (href: string) => {
    dialog.current?.close();
    window.location.href = href;
  };

  const run = (item: Item) => {
    if (item.kind === "questions") go(item.answer.href);
    if (item.kind === "go") go(item.href);
  };

  const onKeyDown = (event: TargetedKeyboardEvent<HTMLInputElement>) => {
    if (event.isComposing || !active) return;
    const index = results.indexOf(active);
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (step) {
      event.preventDefault();
      const next = (index + step + results.length) % results.length;
      setActiveId(results[next].id);
    }
    if (event.key === "Enter") {
      event.preventDefault();
      run(active);
    }
  };

  return (
    <dialog
      ref={dialog}
      class={styles.dialog}
      aria-label={text.title}
      // The list scrolls itself; Lenis would scroll the page behind it.
      data-lenis-prevent
      {...{ closedby: "any" }}
    >
      <div class={styles.body}>
        <div class={styles.bar}>
          <input
            ref={input}
            class={styles.input}
            type="text"
            role="combobox"
            aria-label={text.title}
            aria-expanded="true"
            aria-autocomplete="list"
            aria-controls={`${baseId}-list`}
            aria-activedescendant={active && optionId(active.id)}
            autocomplete="off"
            spellcheck={false}
            enterkeyhint="go"
            placeholder={text.placeholder}
            value={query}
            onInput={(event) => {
              setQuery(event.currentTarget.value);
              setActiveId(null);
            }}
            onKeyDown={onKeyDown}
          />
          <button
            type="button"
            class={styles.close}
            onClick={() => dialog.current?.close()}
          >
            {text.close}
          </button>
        </div>

        <div
          class={styles.answer}
          aria-live="polite"
          data-quiet={active && active.kind !== "questions" ? "" : undefined}
        >
          {active?.kind === "questions" && (
            <>
              <p class={styles.question}>{active.title}</p>
              <p>{active.answer.answer}</p>
              <button
                type="button"
                class={styles.source}
                onClick={() => run(active)}
              >
                {text.source}
              </button>
            </>
          )}
          {!active && (
            <p>
              {text.empty}{" "}
              <a class={styles.source} href={`mailto:${email}`}>
                {text.emptyLink}
              </a>
            </p>
          )}
        </div>

        <div
          ref={list}
          id={`${baseId}-list`}
          class={styles.list}
          role="listbox"
          aria-label={text.title}
        >
          {groups.map((kind) => {
            const group = results.filter((item) => item.kind === kind);
            return (
              <div key={kind} role="group" aria-label={text.groups[kind]}>
                <div class={styles.heading} aria-hidden="true">
                  {text.groups[kind]}
                </div>
                {group.map((item) => (
                  // The input owns the keyboard: arrows move, Enter picks.
                  // eslint-disable-next-line jsx-a11y/click-events-have-key-events
                  <div
                    key={item.id}
                    id={optionId(item.id)}
                    class={styles.option}
                    role="option"
                    tabIndex={-1}
                    aria-selected={item === active}
                    // Keeps focus, and the phone keyboard, in the input.
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => {
                      setActiveId(item.id);
                      if (item.kind !== "questions") run(item);
                    }}
                  >
                    {item.title}
                  </div>
                ))}
              </div>
            );
          })}
        </div>
        <p class={styles.note}>{text.note}</p>
      </div>
    </dialog>
  );
}
