import { useState } from "react";
import { Choice } from "../Choice";
import { RichText } from "../RichText";

type Token = "tenant" | "admin";
type Param = "given" | "none";

const schema = "tenant_ab9c2a";

function resolve(token: Token, param: Param) {
  if (param === "given") {
    return {
      reached: true,
      title: "Resolved from request.SchemaName",
      text: "`schemaName` was provided, so the handler uses it without depending on `TenantContext.SchemaName`.",
    };
  }
  if (token === "tenant") {
    return {
      reached: true,
      title: "Resolved from the token",
      text: "`schemaName` was left out, so the handler falls back to the tenant in the token’s `TenantSchema` claim.",
    };
  }
  return {
    reached: false,
    title: "No schema resolved",
    text: "There is no tenant to use. Reading `TenantContext.SchemaName` here throws `InvalidOperationException`, so it is never called without a check.",
  };
}

export function TenancyView() {
  const [token, setToken] = useState<Token>("admin");
  const [param, setParam] = useState<Param>("given");
  const result = resolve(token, param);

  return (
    <div className="split">
      <div className="tenancy-inputs">
        <p>Change the request to see which schema it reaches.</p>
        <Choice
          legend="Who is calling"
          name="erp-token"
          value={token}
          onChange={setToken}
          options={[
            { value: "admin", label: "SuperAdmin" },
            { value: "tenant", label: "Tenant user" },
          ]}
        />
        <Choice
          legend="schemaName in the query"
          name="erp-param"
          value={param}
          onChange={setParam}
          options={[
            { value: "given", label: "Provided" },
            { value: "none", label: "Left out" },
          ]}
        />
        <p className="claim">
          Token claim <code>TenantSchema: "{token === "tenant" ? schema : ""}"</code>
        </p>
      </div>

      <div>
        <ul className="schemas" aria-label="Schemas in the database">
          <li className={result.reached ? "is-target" : ""}>
            <code>{schema}</code>
            <span>{result.reached ? "Request lands here" : "Not reached"}</span>
          </li>
          <li>
            <code>dbo</code>
            <span>Shared metadata</span>
          </li>
        </ul>
        <div aria-live="polite">
          <div className="panel-detail" key={`${token}-${param}`} data-state={result.reached ? "ok" : "blocked"}>
            <h3>{result.title}</h3>
            <p>
              <RichText text={result.text} />
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
