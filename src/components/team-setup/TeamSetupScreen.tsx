"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import { AppCard, DataTable, StatusPill, type DataTableColumn, SearchableDropdown, LoadingOverlay, useAlert } from "~/components/ui";
import { api } from "~/utils/api";

type Step = 1 | 2 | 3;

export function TeamSetupScreen() {
  const utils = api.useUtils();
  const { showAlert } = useAlert();

  const [step, setStep] = useState<Step>(1);
  const [teamName, setTeamName] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [selectedTeamId, setSelectedTeamId] = useState<number | null>(null);
  const [selectedAddUserIds, setSelectedAddUserIds] = useState<Set<string>>(
    () => new Set(),
  );
  const [selectedRemoveUserIds, setSelectedRemoveUserIds] = useState<Set<string>>(
    () => new Set(),
  );
  const [addQuery, setAddQuery] = useState("");
  const [removeQuery, setRemoveQuery] = useState("");

  const teamsQuery = api.teamManagement.getTeams.useQuery(undefined, {
    staleTime: 15_000,
    refetchOnWindowFocus: false,
  });
  const usersQuery = api.teamManagement.getUsers.useQuery(undefined, {
    staleTime: 15_000,
    refetchOnWindowFocus: false,
  });

  const createTeam = api.teamManagement.createTeam.useMutation({
    onSuccess: async (team) => {
      await utils.teamManagement.getTeams.invalidate();
      setSelectedTeamId(team.id);
      setStep(2);
      setTeamName("");
      setOwnerName("");
      showAlert(`สร้างทีม "${team.teamName}" สำเร็จ`, "success");
    },
    onError: (err) => showAlert(`สร้างทีมไม่สำเร็จ: ${err.message}`, "error"),
  });

  const assignUsers = api.teamManagement.assignUsersToTeam.useMutation({
    onSuccess: async (result) => {
      await Promise.all([
        utils.teamManagement.getUsers.invalidate(),
        utils.teamManagement.getTeams.invalidate(),
      ]);
      const activeTeamName =
        teamsQuery.data?.find((t) => t.id === selectedTeamId)?.teamName ?? "ทีมที่เลือก";
      showAlert(`เพิ่ม user เข้า ${activeTeamName} สำเร็จ ${result.assigned} คน`, "success");
      setSelectedAddUserIds(new Set());
    },
    onError: (err) => showAlert(`เพิ่ม user เข้าทีมไม่สำเร็จ: ${err.message}`, "error"),
  });
  const removeUsers = api.teamManagement.removeUsersFromTeam.useMutation({
    onSuccess: async (result) => {
      await Promise.all([
        utils.teamManagement.getUsers.invalidate(),
        utils.teamManagement.getTeams.invalidate(),
      ]);
      const activeTeamName =
        teamsQuery.data?.find((t) => t.id === selectedTeamId)?.teamName ?? "ทีมที่เลือก";
      showAlert(`เอา user ออกจาก ${activeTeamName} สำเร็จ ${result.removed} คน`, "success");
      setSelectedRemoveUserIds(new Set());
    },
    onError: (err) => showAlert(`เอา user ออกจากทีมไม่สำเร็จ: ${err.message}`, "error"),
  });

  const users = usersQuery.data ?? [];
  const teams = teamsQuery.data ?? [];
  const addUsers = useMemo(
    () => users.filter((u) => u.mstTeamId == null),
    [users],
  );
  const removeUsersInTeam = useMemo(
    () =>
      users.filter((u) =>
        selectedTeamId == null ? false : u.mstTeamId === selectedTeamId,
      ),
    [selectedTeamId, users],
  );

  const filteredAddUsers = useMemo(() => {
    const q = addQuery.trim().toLowerCase();
    if (!q) return addUsers;
    return addUsers.filter((u) => {
      const role = u.role ?? "";
      return (
        u.name.toLowerCase().includes(q) ||
        role.toLowerCase().includes(q) ||
        u.id.toLowerCase().includes(q)
      );
    });
  }, [addQuery, addUsers]);
  const filteredRemoveUsers = useMemo(() => {
    const q = removeQuery.trim().toLowerCase();
    if (!q) return removeUsersInTeam;
    return removeUsersInTeam.filter((u) => {
      const role = u.role ?? "";
      return (
        u.name.toLowerCase().includes(q) ||
        role.toLowerCase().includes(q) ||
        u.id.toLowerCase().includes(q)
      );
    });
  }, [removeQuery, removeUsersInTeam]);

  const onToggleAddUser = useCallback((id: string) => {
    setSelectedAddUserIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);
  const onToggleRemoveUser = useCallback((id: string) => {
    setSelectedRemoveUserIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  useEffect(() => {
    setSelectedAddUserIds(new Set());
    setSelectedRemoveUserIds(new Set());
  }, [selectedTeamId]);

  const addAllInViewSelected = useMemo(
    () =>
      filteredAddUsers.length > 0 &&
      filteredAddUsers.every((u) => selectedAddUserIds.has(u.id)),
    [filteredAddUsers, selectedAddUserIds],
  );
  const removeAllInViewSelected = useMemo(
    () =>
      filteredRemoveUsers.length > 0 &&
      filteredRemoveUsers.every((u) => selectedRemoveUserIds.has(u.id)),
    [filteredRemoveUsers, selectedRemoveUserIds],
  );
  const toggleSelectAllAddInView = useCallback(() => {
    setSelectedAddUserIds((prev) => {
      if (filteredAddUsers.length === 0) return prev;
      const everyInView = filteredAddUsers.every((u) => prev.has(u.id));
      const next = new Set(prev);
      if (everyInView) {
        for (const u of filteredAddUsers) next.delete(u.id);
      } else {
        for (const u of filteredAddUsers) next.add(u.id);
      }
      return next;
    });
  }, [filteredAddUsers]);
  const toggleSelectAllRemoveInView = useCallback(() => {
    setSelectedRemoveUserIds((prev) => {
      if (filteredRemoveUsers.length === 0) return prev;
      const everyInView = filteredRemoveUsers.every((u) => prev.has(u.id));
      const next = new Set(prev);
      if (everyInView) {
        for (const u of filteredRemoveUsers) next.delete(u.id);
      } else {
        for (const u of filteredRemoveUsers) next.add(u.id);
      }
      return next;
    });
  }, [filteredRemoveUsers]);

  const selectedTeam = teams.find((t) => t.id === selectedTeamId) ?? null;
  const userColumnsForAdd = useMemo<
    DataTableColumn<(typeof filteredAddUsers)[number]>[]
  >(
    () => [
      {
        key: "selector",
        header: (
          <input
            type="checkbox"
            checked={addAllInViewSelected}
            disabled={filteredAddUsers.length === 0}
            onChange={toggleSelectAllAddInView}
            className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500 disabled:opacity-40"
            aria-label="เลือกทั้งหมดในมุมมองนี้"
          />
        ),
        thClassName: "w-10",
        render: (u) => (
          <input
            type="checkbox"
            checked={selectedAddUserIds.has(u.id)}
            onChange={() => onToggleAddUser(u.id)}
            className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
          />
        ),
      },
      {
        key: "name",
        header: "Name",
        render: (u) => <span className="font-medium text-slate-900">{u.name}</span>,
      },
      { key: "role", header: "Role", render: (u) => <span>{u.role ?? "-"}</span> },
      {
        key: "status",
        header: "Status",
        render: (u) => (
          <StatusPill
            label={u.status}
            tone={u.status === "Active" ? "success" : "warning"}
          />
        ),
      },
      {
        key: "team",
        header: "Current Team",
        render: (u) => (
          <span>{teams.find((t) => t.id === u.mstTeamId)?.teamName ?? "-"}</span>
        ),
      },
    ],
    [
      addAllInViewSelected,
      filteredAddUsers.length,
      onToggleAddUser,
      selectedAddUserIds,
      teams,
      toggleSelectAllAddInView,
    ],
  );
  const userColumnsForRemove = useMemo<
    DataTableColumn<(typeof filteredRemoveUsers)[number]>[]
  >(
    () => [
      {
        key: "selector",
        header: (
          <input
            type="checkbox"
            checked={removeAllInViewSelected}
            disabled={filteredRemoveUsers.length === 0}
            onChange={toggleSelectAllRemoveInView}
            className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500 disabled:opacity-40"
            aria-label="เลือกทั้งหมดในมุมมองนี้"
          />
        ),
        thClassName: "w-10",
        render: (u) => (
          <input
            type="checkbox"
            checked={selectedRemoveUserIds.has(u.id)}
            onChange={() => onToggleRemoveUser(u.id)}
            className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
          />
        ),
      },
      {
        key: "name",
        header: "Name",
        render: (u) => <span className="font-medium text-slate-900">{u.name}</span>,
      },
      { key: "role", header: "Role", render: (u) => <span>{u.role ?? "-"}</span> },
      {
        key: "status",
        header: "Status",
        render: (u) => (
          <StatusPill
            label={u.status}
            tone={u.status === "Active" ? "success" : "warning"}
          />
        ),
      },
      {
        key: "team",
        header: "Current Team",
        render: (u) => (
          <span>{teams.find((t) => t.id === u.mstTeamId)?.teamName ?? "-"}</span>
        ),
      },
    ],
    [
      filteredRemoveUsers.length,
      onToggleRemoveUser,
      removeAllInViewSelected,
      selectedRemoveUserIds,
      teams,
      toggleSelectAllRemoveInView,
    ],
  );

  const onSubmitCreateTeam = () => {
    if (!teamName.trim()) {
      showAlert("กรอกชื่อทีมก่อน", "warning");
      return;
    }
    createTeam.mutate({
      teamName: teamName.trim(),
      ownerName: ownerName.trim() || undefined,
    });
  };

  const onSubmitAssignUsers = () => {
    if (!selectedTeamId) {
      showAlert("เลือกทีมก่อน", "warning");
      return;
    }
    if (selectedAddUserIds.size === 0) {
      showAlert("เลือก user อย่างน้อย 1 คน", "warning");
      return;
    }
    assignUsers.mutate({
      teamId: selectedTeamId,
      userIds: [...selectedAddUserIds],
    });
  };

  const onSubmitRemoveUsers = () => {
    if (!selectedTeamId) {
      showAlert("เลือกทีมก่อน", "warning");
      return;
    }
    if (selectedRemoveUserIds.size === 0) {
      showAlert("เลือก user อย่างน้อย 1 คน", "warning");
      return;
    }
    removeUsers.mutate({
      teamId: selectedTeamId,
      userIds: [...selectedRemoveUserIds],
    });
  };

  return (
    <div className="mx-auto w-full max-w-[1200px] space-y-6 px-4 py-8">
      <LoadingOverlay isLoading={createTeam.isPending || assignUsers.isPending || removeUsers.isPending} showProgress={true} />
      <header className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Team Setup</h1>
        <p className="text-sm text-slate-600">
          ตั้งค่าทีมแบบ 3 ขั้นตอน: สร้างทีม เพิ่มผู้ใช้ และเอาผู้ใช้ออกจากทีม
        </p>
      </header>

      <AppCard className="flex items-center gap-2 p-3">
        <StepButton label="1) Create Team" active={step === 1} onClick={() => setStep(1)} />
        <StepButton label="2) Add Users" active={step === 2} onClick={() => setStep(2)} />
        <StepButton label="3) Remove Users" active={step === 3} onClick={() => setStep(3)} />
      </AppCard>

      {step === 1 ? (
        <AppCard className="space-y-4 p-5">
          <h2 className="text-base font-semibold text-slate-900">Create Team</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-1">
              <span className="text-sm font-medium text-slate-700">Team name</span>
              <input
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                placeholder="เช่น Core Platform"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
              />
            </label>
            <label className="space-y-1">
              <span className="text-sm font-medium text-slate-700">Owner name (optional)</span>
              <input
                value={ownerName}
                onChange={(e) => setOwnerName(e.target.value)}
                placeholder="เช่น Somchai"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
              />
            </label>
          </div>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={onSubmitCreateTeam}
              disabled={createTeam.isPending}
              className="rounded-lg border border-sky-600 bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-700 disabled:opacity-50"
            >
              {createTeam.isPending ? "Creating..." : "Create Team"}
            </button>
          </div>
        </AppCard>
      ) : step === 2 ? (
        <AppCard className="space-y-4 p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-base font-semibold text-slate-900">Add Users To Team</h2>
            <div className="flex items-center gap-2">
              <SearchableDropdown
                label="Team"
                items={[
                  { id: "", label: " Select Team " },
                  ...teams.map((team) => ({
                    id: String(team.id),
                    label: `${team.teamName} (${team._count.users} users)`,
                  })),
                ]}
                valueId={selectedTeamId ? String(selectedTeamId) : ""}
                onChange={(val) => setSelectedTeamId(val ? Number(val) : null)}
                minWidthClassName="min-w-[15rem]"
              />
            </div>
          </div>

          <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
            Search User
            <input
              type="search"
              value={addQuery}
              onChange={(e) => setAddQuery(e.target.value)}
              placeholder="ค้นหาชื่อ/role/id..."
              className="mt-1 w-full max-w-md rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
            />
          </label>

          <DataTable
            columns={userColumnsForAdd}
            rows={filteredAddUsers}
            rowKey={(u) => u.id}
            emptyMessage="ไม่พบ user"
            minWidthClassName="min-w-[700px]"
          />

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-600">
              Team: <span className="font-semibold text-slate-900">{selectedTeam?.teamName ?? "-"}</span>{" "}
              · Selected users:{" "}
              <span className="font-semibold text-slate-900">{selectedAddUserIds.size}</span>
            </p>
            <button
              type="button"
              onClick={onSubmitAssignUsers}
              disabled={
                !selectedTeamId ||
                selectedAddUserIds.size === 0 ||
                assignUsers.isPending ||
                removeUsers.isPending
              }
              className="rounded-lg border border-sky-600 bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {assignUsers.isPending ? "Assigning..." : "Add Users To Team"}
            </button>
          </div>
        </AppCard>
      ) : (
        <AppCard className="space-y-4 p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-base font-semibold text-slate-900">Remove Users From Team</h2>
            <div className="flex items-center gap-2">
              <SearchableDropdown
                label="Team"
                items={[
                  { id: "", label: " Select Team " },
                  ...teams.map((team) => ({
                    id: String(team.id),
                    label: `${team.teamName} (${team._count.users} users)`,
                  })),
                ]}
                valueId={selectedTeamId ? String(selectedTeamId) : ""}
                onChange={(val) => setSelectedTeamId(val ? Number(val) : null)}
                minWidthClassName="min-w-[15rem]"
              />
            </div>
          </div>

          <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
            Search User
            <input
              type="search"
              value={removeQuery}
              onChange={(e) => setRemoveQuery(e.target.value)}
              placeholder="ค้นหาชื่อ/role/id..."
              className="mt-1 w-full max-w-md rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
            />
          </label>

          <DataTable
            columns={userColumnsForRemove}
            rows={filteredRemoveUsers}
            rowKey={(u) => u.id}
            emptyMessage="ไม่พบ user ในทีมนี้"
            minWidthClassName="min-w-[700px]"
          />

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-600">
              Team: <span className="font-semibold text-slate-900">{selectedTeam?.teamName ?? "-"}</span>{" "}
              · Selected users:{" "}
              <span className="font-semibold text-slate-900">{selectedRemoveUserIds.size}</span>
            </p>
            <button
              type="button"
              onClick={onSubmitRemoveUsers}
              disabled={
                !selectedTeamId ||
                selectedRemoveUserIds.size === 0 ||
                assignUsers.isPending ||
                removeUsers.isPending
              }
              className="rounded-lg border border-rose-600 bg-rose-600 px-4 py-2 text-sm font-medium text-white hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {removeUsers.isPending ? "Removing..." : "Remove Users From Team"}
            </button>
          </div>
        </AppCard>
      )}

      {(teamsQuery.isLoading || usersQuery.isLoading) && (
        <p className="text-sm text-slate-500">กำลังโหลดข้อมูล...</p>
      )}
      {(teamsQuery.isError || usersQuery.isError) && (
        <p className="text-sm text-red-700">
          โหลดข้อมูลไม่สำเร็จ:{" "}
          {teamsQuery.error?.message ?? usersQuery.error?.message ?? "Unknown error"}
        </p>
      )}
    </div>
  );
}

function StepButton({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-lg border px-3 py-1.5 text-sm font-medium ${active
        ? "border-sky-700 bg-sky-700 text-white"
        : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
        }`}
    >
      {label}
    </button>
  );
}
