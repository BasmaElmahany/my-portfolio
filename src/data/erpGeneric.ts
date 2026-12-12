import type { LayerKind } from "../types";

// Content for the interactive ERPGeneric diagrams. Text may contain `code`.

export type PipelineStep = { name: string; kind: LayerKind; title: string; text: string };

export const pipeline: PipelineStep[] = [
  {
    name: "Controller",
    kind: "backend",
    title: "Thin controller",
    text: "Accepts `[FromQuery] string? schemaName = null`, passes it to the command, and delegates to `IMediator`. No business logic lives here.",
  },
  {
    name: "Validation",
    kind: "rule",
    title: "ValidationBehavior",
    text: "Runs the command’s FluentValidation rules: `SchemaName`, `Id`, and nested DTOs through `SetValidator`.",
  },
  {
    name: "Transaction",
    kind: "rule",
    title: "TransactionBehavior",
    text: "The second global pipeline behavior. Transactions open through `BeginTransactionAsync(cancellationToken)` on the active schema context.",
  },
  {
    name: "Handler",
    kind: "backend",
    title: "Command or query handler",
    text: "Applies the business rules. It belongs to the Application layer, so it never references `Microsoft.EntityFrameworkCore`.",
  },
  {
    name: "Unit of Work",
    kind: "backend",
    title: "Repository and Unit of Work",
    text: "`Repository<T>(schemaName)` works on the tenant’s schema. `SaveChangesAsync(cancellationToken)` acts on the contexts tracked for this request.",
  },
  {
    name: "Schema",
    kind: "data",
    title: "Tenant schema in SQL Server",
    text: "Data is read and written in the tenant’s own schema, such as `tenant_ab9c2a`. Shared metadata stays in `dbo`.",
  },
  {
    name: "Response",
    kind: "frontend",
    title: "ApiResponse<T>",
    text: "The controller returns `StatusCode(result.Code, result)` with `Success`, `Data`, an Arabic `Message` and the HTTP `Code`.",
  },
];

export type Layer = { id: string; name: string; role: string; holds: string[]; boundary: string };

export const layers: Layer[] = [
  {
    id: "api",
    name: "ERPGeneric.API",
    role: "Receives requests",
    holds: ["Thin controllers", "`IMediator` calls", "`ApiResponse<T>` results"],
    boundary: "Business logic is delegated to the Application layer through `IMediator`.",
  },
  {
    id: "infrastructure",
    name: "ERPGeneric.Infrastructure",
    role: "Talks to the database and files",
    holds: ["`DbContext` implementations", "EF Core migrations and runners", "Repositories and Unit of Work", "File and external services"],
    boundary: "EF Core stays here. Handlers reach data through the repository and Unit of Work interfaces.",
  },
  {
    id: "application",
    name: "ERPGeneric.Application",
    role: "Runs the use cases",
    holds: ["Commands and queries", "Handlers and validators", "Filters as `Expression<Func<T, bool>>`"],
    boundary: "Zero EF Core dependency. `Microsoft.EntityFrameworkCore` is never imported.",
  },
  {
    id: "domain",
    name: "ERPGeneric.Domain",
    role: "Defines the business",
    holds: ["Pure entities", "Enums"],
    boundary: "No dependency on Infrastructure or EF Core.",
  },
];

export type EntityKind = "warehouse" | "supplier";
export type LifecycleEvent = "create" | "fail" | "rename" | "delete";

export const entityInfo: Record<EntityKind, { label: string; field: string; parent: string }> = {
  warehouse: { label: "warehouse", field: "Warehouse.InventoryAccountId", parent: "مخزون" },
  supplier: { label: "supplier", field: "Supplier.PayableAccountId", parent: "الموردين" },
};

export function lifecycleSteps(entity: EntityKind, event: LifecycleEvent): string[] {
  const { label, field, parent } = entityInfo[entity];
  const create = [
    `Find the parent account "${parent}" in \`ChartOFAccounts\`.`,
    "Generate the next sequential child `AccountCode`.",
    `Create the \`ChartOFAccounts\` and \`DetailedAccount\` records with the ${label}’s name, and save them.`,
  ];

  switch (event) {
    case "create":
      return [...create, `Set \`${field}\` to the new \`DetailedAccount.Id\`.`];
    case "fail":
      return [...create, `Creating the ${label} fails.`, "Rollback cleanup removes the new accounts."];
    case "rename":
      return [`The ${label} gets a new name.`, "`ChartOFAccounts.AccountName` is updated to match."];
    case "delete":
      return [
        "Check the linked account for journal lines.",
        "No journal lines: the unused linked accounts are deleted.",
        "Journal lines exist: the linked accounts are not deleted.",
      ];
  }
}
