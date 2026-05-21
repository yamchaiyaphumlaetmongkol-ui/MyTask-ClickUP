"use client";

import { useState } from "react";
import { AppCard, useAlert } from "~/components/ui";
import { api } from "~/utils/api";

export function MstStatusSetup() {
  const { showAlert } = useAlert();
  const utils = api.useUtils();
  
  const { data, isLoading } = api.dataViewer.getSnapshot.useQuery({ take: 500 });
  
  const createMut = api.dataViewer.createMstStatus.useMutation({
    onSuccess: async () => {
      await utils.dataViewer.getSnapshot.invalidate();
      showAlert("เพิ่ม Status สำเร็จ", "success");
      setNewName("");
      setNewSpaceId("");
      setNewDesc("");
      setNewColor("#e2e8f0");
    },
    onError: (err) => {
      showAlert(`เพิ่มไม่สำเร็จ: ${err.message}`, "error");
    }
  });

  const syncStatusesMut = api.clickup.syncSpaceStatusesToDb.useMutation({
    onSuccess: async (res) => {
      await utils.dataViewer.getSnapshot.invalidate();
      showAlert(`ซิงก์สำเร็จ: อัปเดต Status ทั้งหมด ${res.syncedStatuses} รายการจาก ClickUp Spaces`, "success");
    },
    onError: (err) => {
      showAlert(`ซิงก์ไม่สำเร็จ: ${err.message}`, "error");
    }
  });

  const deleteMut = api.dataViewer.deleteMstStatus.useMutation({
    onSuccess: async () => {
      await utils.dataViewer.getSnapshot.invalidate();
      showAlert("ลบ Status สำเร็จ", "success");
    },
    onError: (err) => {
      showAlert(`ลบไม่สำเร็จ: ${err.message}`, "error");
    }
  });

  const createGroupMut = api.dataViewer.createMstStatusGroup.useMutation({
    onSuccess: async () => {
      await utils.dataViewer.getSnapshot.invalidate();
      showAlert("สร้าง Group สำเร็จ", "success");
      setNewGroupName("");
    },
    onError: (err) => {
      showAlert(`สร้าง Group ไม่สำเร็จ: ${err.message}`, "error");
    }
  });

  const deleteGroupMut = api.dataViewer.deleteMstStatusGroup.useMutation({
    onSuccess: async () => {
      await utils.dataViewer.getSnapshot.invalidate();
      showAlert("ลบ Group สำเร็จ", "success");
    },
    onError: (err) => {
      showAlert(`ลบ Group ไม่สำเร็จ: ${err.message}`, "error");
    }
  });

  const [newName, setNewName] = useState("");
  const [newSpaceId, setNewSpaceId] = useState("");
  const [newGroupId, setNewGroupId] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newColor, setNewColor] = useState("#e2e8f0");
  const [newGroupName, setNewGroupName] = useState("");

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    createMut.mutate({
      name: newName.trim(),
      spaceId: newSpaceId.trim() || null,
      groupId: newGroupId.trim() || null,
      description: newDesc.trim() || null,
      color: newColor,
    });
  };

  const handleAddGroup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGroupName.trim()) return;
    createGroupMut.mutate({ name: newGroupName.trim() });
  };

  const statuses = (data?.rows.mstStatus ?? []) as Array<{ id: string, name: string, spaceId: string | null, groupId: string | null, description: string | null, color: string | null, isDefault: boolean }>;
  const groups = (data?.rows.mstStatusGroup ?? []) as Array<{ id: string, name: string }>;

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => syncStatusesMut.mutate()}
          disabled={syncStatusesMut.isPending}
          className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
        >
          {syncStatusesMut.isPending ? "กำลังซิงก์..." : "Sync Statuses จาก ClickUp"}
        </button>
      </div>
      {/*<AppCard className="p-4 bg-sky-50/50 border-sky-100">
        <h3 className="text-sm font-semibold text-slate-800 mb-3">เพิ่ม Status ใหม่</h3>
        <form onSubmit={handleAdd} className="flex flex-wrap items-end gap-3">
          <div className="flex flex-col gap-1 flex-1 min-w-[150px]">
            <label className="text-xs font-medium text-slate-600">Name *</label>
            <input 
              type="text" 
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              className="rounded-md border border-slate-300 px-3 py-1.5 text-sm"
              placeholder="e.g. In Progress"
              required
            />
          </div>
          <div className="flex flex-col gap-1 flex-1 min-w-[150px]">
            <label className="text-xs font-medium text-slate-600">Space ID</label>
            <input 
              type="text" 
              value={newSpaceId}
              onChange={(e) => setNewSpaceId(e.target.value)}
              className="rounded-md border border-slate-300 px-3 py-1.5 text-sm"
              placeholder="e.g. 12345 (Optional)"
            />
          </div>
          <div className="flex flex-col gap-1 flex-1 min-w-[150px]">
            <label className="text-xs font-medium text-slate-600">Group</label>
            <select
              value={newGroupId}
              onChange={(e) => setNewGroupId(e.target.value)}
              className="rounded-md border border-slate-300 px-3 py-1.5 text-sm bg-white"
            >
              <option value="">No Group</option>
              {groups.map(g => (
                <option key={g.id} value={g.id}>{g.name}</option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1 flex-1 min-w-[200px]">
            <label className="text-xs font-medium text-slate-600">Description</label>
            <input 
              type="text" 
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              className="rounded-md border border-slate-300 px-3 py-1.5 text-sm"
              placeholder="Optional description"
            />
          </div>
          <div className="flex flex-col gap-1 w-24">
            <label className="text-xs font-medium text-slate-600">Color</label>
            <input 
              type="color" 
              value={newColor}
              onChange={(e) => setNewColor(e.target.value)}
              className="h-[34px] w-full cursor-pointer rounded-md border border-slate-300 bg-white px-1 py-0.5"
            />
          </div>
          <button 
            type="submit" 
            disabled={createMut.isPending || !newName.trim()}
            className="rounded-md bg-sky-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-sky-700 disabled:opacity-50 h-[34px]"
          >
            {createMut.isPending ? "Adding..." : "Add"}
          </button>
        </form>
      </AppCard> */}

      <AppCard className="overflow-hidden">
        <table className="w-full text-left text-sm border-collapse">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-4 py-2 font-semibold text-slate-700 w-1/4">Name</th>
              <th className="px-4 py-2 font-semibold text-slate-700">Group</th>
              <th className="px-4 py-2 font-semibold text-slate-700">Space ID</th>
              <th className="px-4 py-2 font-semibold text-slate-700">Description</th>
              <th className="px-4 py-2 font-semibold text-slate-700 w-24">Color</th>
              <th className="px-4 py-2 font-semibold text-slate-700 w-24 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {isLoading ? (
              <tr><td colSpan={6} className="px-4 py-8 text-center text-slate-500">Loading statuses...</td></tr>
            ) : statuses.length === 0 ? (
              <tr><td colSpan={6} className="px-4 py-8 text-center text-slate-500">ยังไม่มีข้อมูล Status</td></tr>
            ) : (
              statuses.map(s => (
                <tr key={s.id} className="hover:bg-slate-50">
                  <td className="px-4 py-2 font-medium text-slate-800">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: s.color || '#ccc' }} />
                      {s.name}
                    </div>
                  </td>
                  <td className="px-4 py-2 text-slate-600 text-sm font-medium">
                    {groups.find(g => g.id === s.groupId)?.name || "-"}
                  </td>
                  <td className="px-4 py-2 text-slate-600 font-mono text-xs">{s.spaceId || "Global"}</td>
                  <td className="px-4 py-2 text-slate-600">{s.description || "-"}</td>
                  <td className="px-4 py-2 text-slate-600 font-mono text-xs">{s.color || "-"}</td>
                  <td className="px-4 py-2 text-right">
                    <button
                      type="button"
                      onClick={() => {
                        if (confirm(`ยืนยันลบ status '${s.name}'?`)) {
                          deleteMut.mutate({ id: s.id });
                        }
                      }}
                      disabled={deleteMut.isPending}
                      className="text-red-600 hover:text-red-800 disabled:opacity-50"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </AppCard>

      {/* <AppCard className="p-4 border-slate-200">
        <h3 className="text-sm font-semibold text-slate-800 mb-3">จัดการ Status Groups</h3>
        
        <form onSubmit={handleAddGroup} className="flex gap-2 items-end mb-4">
          <div className="flex flex-col gap-1 flex-1 max-w-[300px]">
            <label className="text-xs font-medium text-slate-600">Group Name *</label>
            <input 
              type="text" 
              value={newGroupName}
              onChange={(e) => setNewGroupName(e.target.value)}
              className="rounded-md border border-slate-300 px-3 py-1.5 text-sm"
              placeholder="e.g. Development"
              required
            />
          </div>
          <button 
            type="submit" 
            disabled={createGroupMut.isPending || !newGroupName.trim()}
            className="rounded-md bg-indigo-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50 h-[34px]"
          >
            {createGroupMut.isPending ? "Creating..." : "Create Group"}
          </button>
        </form>

        <div className="border border-slate-200 rounded-md overflow-hidden">
          <table className="w-full text-left text-sm border-collapse">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-4 py-2 font-semibold text-slate-700">Group Name</th>
                <th className="px-4 py-2 font-semibold text-slate-700 text-right w-24">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {groups.length === 0 ? (
                <tr><td colSpan={2} className="px-4 py-4 text-center text-slate-500">ไม่มีกลุ่ม Status</td></tr>
              ) : (
                groups.map(g => (
                  <tr key={g.id} className="hover:bg-slate-50">
                    <td className="px-4 py-2 text-slate-800 font-medium">{g.name}</td>
                    <td className="px-4 py-2 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          if (confirm(`ยืนยันลบกลุ่ม '${g.name}'?`)) {
                            deleteGroupMut.mutate({ id: g.id });
                          }
                        }}
                        disabled={deleteGroupMut.isPending}
                        className="text-red-600 hover:text-red-800 disabled:opacity-50"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </AppCard> */}
    </div>
  );
}
