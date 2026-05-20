import type { MstTaskAssigneeChip } from "~/types/mstTaskTableRow";

/** SQL fragment — outer query must alias MST_TASK as `t` */
export const MST_TASK_ASSIGNEE_PEOPLE_JSON_SQL = `
(
  SELECT COALESCE(
    (
      SELECT json_agg(sub.obj ORDER BY sub.sort_name)
      FROM (
        SELECT DISTINCT ON (a."ASSIGNEE_ID")
          json_build_object(
            'id', a."ASSIGNEE_ID",
            'name', COALESCE(NULLIF(TRIM(a."ASSIGNEE_NAME"), ''), u."name", a."ASSIGNEE_ID"),
            'profilePictureUrl', u."profilePictureUrl"
          ) AS obj,
          COALESCE(NULLIF(TRIM(a."ASSIGNEE_NAME"), ''), u."name", a."ASSIGNEE_ID") AS sort_name
        FROM "MST_TASK_ASSIGNEE" a
        LEFT JOIN "MST_USER" u ON u."id" = a."ASSIGNEE_ID"
        WHERE a."TASK_ID" = t."id"
        ORDER BY a."ASSIGNEE_ID"
      ) sub
    ),
    '[]'::json
  )
)
`.trim();

/**
 * One LATERAL pass over MST_TASK_ASSIGNEE per task row (vs two correlated subqueries).
 * Outer query must alias MST_TASK as `t`; read assignees / assigneePeople from alias `ap`.
 */
export const MST_TASK_ASSIGNEE_LATERAL_JOIN_SQL = `
LEFT JOIN LATERAL (
  WITH per AS (
    SELECT DISTINCT ON (a."ASSIGNEE_ID")
      TRIM(COALESCE(a."ASSIGNEE_NAME", '')) AS name_raw,
      COALESCE(NULLIF(TRIM(a."ASSIGNEE_NAME"), ''), u."name", a."ASSIGNEE_ID") AS disp,
      u."profilePictureUrl" AS pic,
      a."ASSIGNEE_ID" AS aid
    FROM "MST_TASK_ASSIGNEE" a
    LEFT JOIN "MST_USER" u ON u."id" = a."ASSIGNEE_ID"
    WHERE a."TASK_ID" = t."id"
    ORDER BY a."ASSIGNEE_ID"
  )
  SELECT
    COALESCE(
      NULLIF(
        (
          SELECT STRING_AGG(sub.n, ', ' ORDER BY sub.n)
          FROM (SELECT DISTINCT p.name_raw AS n FROM per p WHERE p.name_raw <> '') sub
        ),
        ''
      ),
      NULLIF(TRIM(COALESCE(t."assignee", '')), ''),
      '-'
    ) AS assignees,
    COALESCE(
      (
        SELECT json_agg(
          json_build_object('id', p.aid, 'name', p.disp, 'profilePictureUrl', p.pic)
          ORDER BY p.disp
        )
        FROM per p
      ),
      '[]'::json
    ) AS "assigneePeople"
) ap ON TRUE
`.trim();

export function parseAssigneePeopleJson(raw: unknown): MstTaskAssigneeChip[] {
  if (raw == null) return [];
  if (Array.isArray(raw)) {
    return raw
      .map((x) => {
        if (!x || typeof x !== "object") return null;
        const o = x as Record<string, unknown>;
        const id = o.id != null ? String(o.id) : "";
        const name = typeof o.name === "string" ? o.name : id || "?";
        const pic =
          typeof o.profilePictureUrl === "string" && o.profilePictureUrl.trim()
            ? o.profilePictureUrl.trim()
            : null;
        if (!id) return null;
        return { id, name, profilePictureUrl: pic };
      })
      .filter((x): x is MstTaskAssigneeChip => x != null);
  }
  if (typeof raw === "string") {
    try {
      const v = JSON.parse(raw) as unknown;
      return parseAssigneePeopleJson(v);
    } catch {
      return [];
    }
  }
  return [];
}
