# Shared UI Components Guide

This project now uses shared UI components to keep table-style pages consistent.

## Purpose

- Reduce duplicated table/card styles across screens
- Make new pages follow the same visual standard by default
- Provide one source of truth for humans and AI assistants

## Components

### `AppCard`

**Path:** `src/components/ui/AppCard.tsx`

Use as the default container for white card sections.

```tsx
import { AppCard } from "~/components/ui";

<AppCard className="p-4">...</AppCard>;
```

### `DataTable`

**Path:** `src/components/ui/DataTable.tsx`

Generic table renderer for most CRUD/list pages.

```tsx
import { DataTable, type DataTableColumn } from "~/components/ui";

type Row = { id: string; name: string };

const columns: DataTableColumn<Row>[] = [
  { key: "name", header: "Name", render: (row) => row.name },
];

<DataTable<Row>
  columns={columns}
  rows={rows}
  rowKey={(row) => row.id}
  emptyMessage="No rows"
/>;
```

### `StatusPill`

**Path:** `src/components/ui/StatusPill.tsx`

Use for status badges with standard tones.

```tsx
import { StatusPill } from "~/components/ui";

<StatusPill label="Active" tone="success" />;
```

Available tones: `success`, `warning`, `danger`, `neutral`.

## Export Index

Import from a single barrel:

```tsx
import { AppCard, DataTable, StatusPill } from "~/components/ui";
```

## Current Adoption

- `ClickupUserScopeScreen`
- `ClickupSpaceScopeScreen`
- `TeamSetupScreen`
- `DataViewerScreen`
- `TeamPointsDataTable` (container normalization)

## Rules For Humans and AI

1. For new table/list pages, start with `AppCard` + `DataTable`.
2. Do not re-create card/table class strings if shared components can express the same UI.
3. Use `StatusPill` instead of custom badge markup unless the page has a unique design requirement.
4. Keep business logic in feature screens; keep style/layout primitives in `src/components/ui`.
5. If a component is reused in 2+ screens, move it to `src/components/ui` and document it here.

## When NOT to use `DataTable`

Skip `DataTable` when table behavior is highly custom (for example: sticky column + custom footer math as a first-class part of the layout). In that case, still use `AppCard` to keep section style consistent.
