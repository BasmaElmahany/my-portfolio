import { useState } from "react";
import type { CSSProperties } from "react";
import { entityInfo, lifecycleSteps } from "../../data/erpGeneric";
import type { EntityKind, LifecycleEvent } from "../../data/erpGeneric";
import { Choice } from "../Choice";
import { RichText } from "../RichText";

export function AccountsView() {
  const [entity, setEntity] = useState<EntityKind>("warehouse");
  const [event, setEvent] = useState<LifecycleEvent>("create");
  const info = entityInfo[entity];

  return (
    <>
      <div className="account-inputs">
        <Choice
          legend="Record"
          name="erp-entity"
          value={entity}
          onChange={setEntity}
          options={[
            { value: "warehouse", label: "Warehouse" },
            { value: "supplier", label: "Supplier" },
          ]}
        />
        <Choice
          legend="What happens"
          name="erp-event"
          value={event}
          onChange={setEvent}
          options={[
            { value: "create", label: "Create" },
            { value: "fail", label: "Create fails" },
            { value: "rename", label: "Rename" },
            { value: "delete", label: "Delete" },
          ]}
        />
      </div>

      <div className="split">
        <div aria-live="polite">
          <ul className="lifecycle stagger" key={`${entity}-${event}`}>
            {lifecycleSteps(entity, event).map((step, index) => (
              <li key={step} style={{ "--order": index } as CSSProperties}>
                <RichText text={step} />
              </li>
            ))}
          </ul>
        </div>

        <div className="ledger-link">
          <code>{info.field}</code>
          <i aria-hidden="true" />
          <code>DetailedAccount.Id</code>
          <i aria-hidden="true" />
          <code lang="ar">{info.parent}</code>
          <span>Parent in ChartOFAccounts</span>
        </div>
      </div>
    </>
  );
}
