import { TEAM_POINTS_PERIOD_COUNT } from "~/server/api/lib/teamPointsReport";

export type SpaceTeamPointsRow = {
  periods: number[];
  total: number;
};

export type SpaceTeamPointsTeamRow = SpaceTeamPointsRow & {
  teamId: number;
  teamName: string;
};

export type SpaceTeamPointsSpaceGroup = {
  spaceId: string;
  spaceName: string;
  allRow: SpaceTeamPointsRow;
  teams: SpaceTeamPointsTeamRow[];
};

export type SpaceTeamPointsAggInput = {
  spaceId: string;
  spaceName: string;
  teamId: number;
  teamName: string;
  dueDate: Date;
  actualPoint: number;
};

export type SpaceTeamPointsScaffold = {
  spaces: Array<{ spaceId: string; spaceName: string }>;
  teams: Array<{ teamId: number; teamName: string }>;
};

function emptyPeriods(): number[] {
  return Array.from({ length: TEAM_POINTS_PERIOD_COUNT }, () => 0);
}

function sumPeriods(periods: readonly number[]): number {
  return periods.reduce((a, b) => a + b, 0);
}

/** Bangkok calendar month index (0–11) from dueDate instant. */
export function bkkMonthIndex(dueDate: Date): number {
  const bkkTime = new Date(dueDate.getTime() + 7 * 60 * 60 * 1000);
  return bkkTime.getUTCMonth();
}

function buildAllRow(teams: readonly SpaceTeamPointsTeamRow[]): SpaceTeamPointsRow {
  const allPeriods = emptyPeriods();
  for (const t of teams) {
    for (let i = 0; i < TEAM_POINTS_PERIOD_COUNT; i++) {
      allPeriods[i] = (allPeriods[i] ?? 0) + (t.periods[i] ?? 0);
    }
  }
  return { periods: allPeriods, total: sumPeriods(allPeriods) };
}

/**
 * Aggregate assignee-level task rows into space × team monthly totals.
 * Pre-seeds every (space, team) in scaffold with zeros, then overlays task data.
 */
export function buildSpaceTeamPointsReport(
  rows: readonly SpaceTeamPointsAggInput[],
  scaffold: SpaceTeamPointsScaffold,
): SpaceTeamPointsSpaceGroup[] {
  type TeamBucket = { teamName: string; periods: number[] };
  type SpaceBucket = { spaceName: string; teams: Map<number, TeamBucket> };

  const bySpace = new Map<string, SpaceBucket>();

  for (const space of scaffold.spaces) {
    const teams = new Map<number, TeamBucket>();
    for (const team of scaffold.teams) {
      teams.set(team.teamId, {
        teamName: team.teamName,
        periods: emptyPeriods(),
      });
    }
    bySpace.set(space.spaceId, { spaceName: space.spaceName, teams });
  }

  for (const row of rows) {
    const space = bySpace.get(row.spaceId);
    if (!space) continue;

    const team = space.teams.get(row.teamId);
    if (!team) continue;

    const monthIndex = bkkMonthIndex(row.dueDate);
    team.periods[monthIndex] = (team.periods[monthIndex] ?? 0) + row.actualPoint;
  }

  const spaces: SpaceTeamPointsSpaceGroup[] = scaffold.spaces.map((space) => {
    const bucket = bySpace.get(space.spaceId)!;
    const teams: SpaceTeamPointsTeamRow[] = scaffold.teams.map((team) => {
      const t = bucket.teams.get(team.teamId)!;
      return {
        teamId: team.teamId,
        teamName: t.teamName,
        periods: t.periods,
        total: sumPeriods(t.periods),
      };
    });

    return {
      spaceId: space.spaceId,
      spaceName: space.spaceName,
      allRow: buildAllRow(teams),
      teams,
    };
  });

  spaces.sort((a, b) => a.spaceName.localeCompare(b.spaceName, "th"));
  return spaces;
}
