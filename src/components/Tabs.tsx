import { useRef } from "react";
import type { KeyboardEvent } from "react";

export type TabItem<Id extends string> = {
  id: Id;
  label: string;
  tone?: string;
};

type TabsProps<Id extends string> = {
  /** Prefix for tab ids (`${name}-tab-x`) and the shared panel (`${name}-panel`). */
  name: string;
  label: string;
  items: readonly TabItem<Id>[];
  active: Id;
  onChange: (id: Id) => void;
};

export function Tabs<Id extends string>({ name, label, items, active, onChange }: TabsProps<Id>) {
  const listRef = useRef<HTMLDivElement>(null);

  const onKeyDown = (event: KeyboardEvent) => {
    const current = items.findIndex((item) => item.id === active);
    const target = {
      ArrowRight: (current + 1) % items.length,
      ArrowLeft: (current - 1 + items.length) % items.length,
      Home: 0,
      End: items.length - 1,
    }[event.key];
    if (target === undefined) return;

    event.preventDefault();
    onChange(items[target].id);
    (listRef.current?.children[target] as HTMLElement | undefined)?.focus();
  };

  return (
    <div className="tabs" role="tablist" aria-label={label} ref={listRef} onKeyDown={onKeyDown}>
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          role="tab"
          id={`${name}-tab-${item.id}`}
          aria-controls={`${name}-panel`}
          aria-selected={item.id === active}
          tabIndex={item.id === active ? 0 : -1}
          data-tone={item.tone}
          onClick={() => onChange(item.id)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
