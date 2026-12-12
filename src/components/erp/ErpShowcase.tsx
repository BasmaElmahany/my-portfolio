import { useState } from "react";
import { Reveal } from "../Reveal";
import { Tabs } from "../Tabs";
import type { TabItem } from "../Tabs";
import { AccountsView } from "./AccountsView";
import { LayersView } from "./LayersView";
import { PipelineView } from "./PipelineView";
import { TenancyView } from "./TenancyView";

type View = "pipeline" | "layers" | "tenancy" | "accounts";

const views: readonly TabItem<View>[] = [
  { id: "pipeline", label: "Request pipeline" },
  { id: "layers", label: "Layers" },
  { id: "tenancy", label: "Tenant resolution" },
  { id: "accounts", label: "Ledger sync" },
];

/** `onOpen` is undefined until the project data has loaded. */
export function ErpShowcase({ onOpen }: { onOpen?: () => void }) {
  const [view, setView] = useState<View>("pipeline");

  return (
    <section className="section erp" id="erpgeneric">
      <div className="wrap">
        <Reveal className="erp-intro">
          <h2>ERPGeneric</h2>
          <div>
            <p>
              A multi-tenant ERP on ASP.NET Core and .NET 8. Each tenant’s accounting and inventory
              data lives in its own SQL Server schema, and every warehouse and supplier is tied to a
              ledger account.
            </p>
            <button type="button" className="btn btn-light" disabled={!onOpen} onClick={onOpen}>
              Read the full case study
            </button>
          </div>
        </Reveal>

        <Reveal className="explorer">
          <Tabs name="erp" label="ERPGeneric architecture" items={views} active={view} onChange={setView} />
          <div
            className="explorer-panel"
            role="tabpanel"
            id="erp-panel"
            aria-labelledby={`erp-tab-${view}`}
            key={view}
          >
            {view === "pipeline" && <PipelineView />}
            {view === "layers" && <LayersView />}
            {view === "tenancy" && <TenancyView />}
            {view === "accounts" && <AccountsView />}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
