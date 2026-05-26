import React, { useState, useMemo } from "react";
import type { MstUser, MstTask } from "@prisma/client";
import { TaskDetailModal } from "./TaskDetailModal";
import { AvatarThumb } from "~/components/ui";

type TaskWithSpace = MstTask & { space: { name: string } | null };

interface AvailabilityGridProps {
  year: number;
  month: number; // 1-12
  users: (MstUser & { mstTeam: { teamName: string } | null })[];
  tasks: TaskWithSpace[];
}

interface ProcessedTask {
  task: TaskWithSpace;
  startDay: number;
  endDay: number;
  colSpan: number;
}

export function AvailabilityGrid({ year, month, users, tasks }: AvailabilityGridProps) {
  const [selectedTask, setSelectedTask] = useState<TaskWithSpace | null>(null);
  const [expandedUsers, setExpandedUsers] = useState<Record<string, boolean>>({});

  const toggleExpandUser = (userId: string) => {
    setExpandedUsers((prev) => ({ ...prev, [userId]: !prev[userId] }));
  };

  const [highlightedDays, setHighlightedDays] = useState<Record<number, boolean>>({});
  const [highlightedUsers, setHighlightedUsers] = useState<Record<string, boolean>>({});
  const [highlightedCells, setHighlightedCells] = useState<Record<string, boolean>>({});

  const toggleDay = (day: number) => setHighlightedDays(p => ({ ...p, [day]: !p[day] }));
  const toggleUser = (userId: string) => setHighlightedUsers(p => ({ ...p, [userId]: !p[userId] }));
  const toggleCell = (key: string) => setHighlightedCells(p => ({ ...p, [key]: !p[key] }));

  const daysInMonth = new Date(year, month, 0).getDate();
  const daysArray = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const isWeekendByDay = useMemo(() => {
    const map: Record<number, boolean> = {};
    for (let i = 1; i <= daysInMonth; i++) {
      const dayOfWeek = new Date(year, month - 1, i).getDay();
      map[i] = dayOfWeek === 0 || dayOfWeek === 6;
    }
    return map;
  }, [year, month, daysInMonth]);

  const dayNameByDay = useMemo(() => {
    const map: Record<number, string> = {};
    const names = ["อา.", "จ.", "อ.", "พ.", "พฤ.", "ศ.", "ส."];
    for (let i = 1; i <= daysInMonth; i++) {
      const dayOfWeek = new Date(year, month - 1, i).getDay();
      map[i] = names[dayOfWeek] ?? "";
    }
    return map;
  }, [year, month, daysInMonth]);

  // Helper to get local date
  const getLocalDate = (d: Date | null) => {
    if (!d) return null;
    return new Date(d);
  };

  const startOfMonth = new Date(year, month - 1, 1, 0, 0, 0).getTime();
  const endOfMonth = new Date(year, month, 0, 23, 59, 59, 999).getTime();

  // Pre-process user tasks
  const userRows = users.map((user) => {
    // 1. Get tasks for this user
    const userTasks = tasks.filter((t) =>
      // @ts-expect-error assignee relation loaded in backend
      t.assignees?.some((a: any) => a.assigneeId === user.id)
    );

    // 2. Map to days and filter relevant ones
    const processedTasks: ProcessedTask[] = [];
    let totalEst = 0;
    let totalAct = 0;

    userTasks.forEach((task) => {
      let sd = getLocalDate(task.startDate)?.getTime() ?? getLocalDate(task.dueDate)?.getTime();
      let ed = getLocalDate(task.dueDate)?.getTime() ?? sd;

      if (!sd || !ed) return;

      // Ensure sd <= ed
      if (sd > ed) {
        const temp = sd;
        sd = ed;
        ed = temp;
      }

      // If strictly outside the month, skip
      if (ed < startOfMonth || sd > endOfMonth) return;

      const taskStartObj = new Date(sd);
      const taskEndObj = new Date(ed);

      // Bound by month start/end
      const startDay = taskStartObj.getTime() < startOfMonth ? 1 : taskStartObj.getDate();
      const endDay = taskEndObj.getTime() > endOfMonth ? daysInMonth : taskEndObj.getDate();

      totalEst += task.estimatePoint;
      totalAct += task.actualPoint;

      processedTasks.push({
        task,
        startDay,
        endDay,
        colSpan: endDay - startDay + 1,
      });
    });

    // 3. Sort tasks by start day, then duration
    processedTasks.sort((a, b) => {
      if (a.startDay !== b.startDay) return a.startDay - b.startDay;
      return b.colSpan - a.colSpan;
    });

    // 4. Assign lanes (Sub-rows) to avoid overlap
    const lanes: ProcessedTask[][] = [];
    processedTasks.forEach((pt) => {
      let placed = false;
      for (let i = 0; i < lanes.length; i++) {
        const lane = lanes[i];
        if (!lane) continue;
        const lastTask = lane[lane.length - 1];
        if (!lastTask || lastTask.endDay < pt.startDay) {
          lane.push(pt);
          placed = true;
          break;
        }
      }
      if (!placed) {
        lanes.push([pt]);
      }
    });

    // If no tasks, we still want at least one empty lane to show the user row
    if (lanes.length === 0) {
      lanes.push([]);
    }

    return {
      user,
      lanes,
      totalEst,
      totalAct,
    };
  });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-neutral-200 overflow-hidden h-full flex flex-col">
      <div className="overflow-auto flex-1 min-h-0">
        <table className="w-full text-sm text-left border-collapse">
          <thead>
            <tr className="bg-neutral-50">
              <th className="px-4 py-3 font-semibold text-neutral-900  min-w-[200px] border-r border-b border-neutral-200  sticky left-0 top-0 z-40 bg-neutral-50 shadow-[inset_0_-1px_0_#e5e5e5]">
                User
              </th>
              {daysArray.map((day) => (
                <th
                  key={day}
                  onClick={() => toggleDay(day)}
                  className={`px-2 py-2 font-medium text-center w-[100px] min-w-[100px] border-r border-b border-neutral-200 last:border-r-0 sticky top-0 z-30 cursor-pointer select-none transition-colors shadow-[inset_0_-1px_0_#e5e5e5] ${
                    highlightedDays[day] ? "bg-blue-100 text-blue-700 font-bold" : isWeekendByDay[day] ? "bg-red-50 text-red-600 hover:bg-red-100" : "bg-neutral-50 text-neutral-500 hover:bg-neutral-100"
                  }`}
                >
                  <div className="text-[10px] leading-tight opacity-70 mb-0.5">{dayNameByDay[day]}</div>
                  <div className="leading-none">{day}</div>
                </th>
              ))}
              <th className="px-4 py-3 font-semibold text-neutral-900  text-center min-w-[80px] border-l border-b border-neutral-200  bg-neutral-50  sticky right-[80px] top-0 z-40 shadow-[inset_0_-1px_0_#e5e5e5]">
                Est
              </th>
              <th className="px-4 py-3 font-semibold text-neutral-900  text-center min-w-[80px] bg-neutral-50 border-b border-neutral-200 sticky right-0 top-0 z-40 shadow-[inset_0_-1px_0_#e5e5e5]">
                Act
              </th>
            </tr>
          </thead>
          <tbody className="bg-white">
            {userRows.map((row, rowIndex) => {
              const isExpanded = !!expandedUsers[row.user.id];
              const hasMore = row.lanes.length > 2;
              const visibleLanes = hasMore && !isExpanded ? row.lanes.slice(0, 2) : row.lanes;
              const rowSpanCount = visibleLanes.length;

              return (
                <React.Fragment key={row.user.id}>
                  {visibleLanes.map((lane, laneIndex) => {
                    const isLastVisibleLane = laneIndex === visibleLanes.length - 1;
                    const isRowBoundary = isLastVisibleLane;

                    return (
                      <tr
                        key={`${row.user.id}-lane-${laneIndex}`}
                        className={`hover:bg-neutral-50/50 transition-colors ${isRowBoundary
                            ? "border-b-2 border-neutral-300"
                            : "border-b border-neutral-100"
                          }`}
                      >
                        {/* User Info Column (Only show user name on the first lane) */}
                        {laneIndex === 0 ? (
                          <td
                            rowSpan={rowSpanCount}
                            onClick={() => toggleUser(row.user.id)}
                            className={`px-4 py-3 border-r border-neutral-200 sticky left-0 z-20 align-top cursor-pointer select-none transition-colors ${
                              highlightedUsers[row.user.id] ? "bg-blue-50" : "bg-white hover:bg-neutral-50/50"
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <AvatarThumb
                                label={row.user.name}
                                imageUrl={row.user.profilePictureUrl}
                                sizeClassName="h-8 w-8"
                                textClassName="text-[10px] font-bold"
                              />
                              <div className="min-w-0 flex-1">
                                <div className="font-medium text-neutral-900 truncate" title={row.user.name}>
                                  {row.user.name}
                                </div>
                                <div className="text-xs text-neutral-500 mt-0.5 truncate" title={row.user.mstTeam?.teamName ?? "No Team"}>
                                  {row.user.mstTeam?.teamName ?? "No Team"}
                                </div>
                              </div>
                            </div>
                            {hasMore && (
                              <div
                                className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-white bg-blue-500 hover:bg-blue-600 px-2.5 py-1.5 rounded-md cursor-pointer select-none transition-colors shadow-sm"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleExpandUser(row.user.id);
                                }}
                              >
                                {isExpanded ? (
                                  <>
                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="18 15 12 9 6 15"></polyline></svg>
                                    ย่อกลับ
                                  </>
                                ) : (
                                  <>
                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
                                    ดูเพิ่มอีก {row.lanes.length - 2} งาน
                                  </>
                                )}
                              </div>
                            )}
                          </td>
                        ) : null}

                        {/* Days Columns */}
                        {(() => {
                          const cells = [];
                          let currentDay = 1;

                          for (const pt of lane) {
                            // Empty cells before the task
                            while (currentDay < pt.startDay) {
                              const day = currentDay;
                              const cellKey = `${row.user.id}-${day}`;
                              const isHighlighted = highlightedDays[day] || highlightedUsers[row.user.id] || highlightedCells[cellKey];
                              cells.push(
                                <td
                                  key={`empty-${day}`}
                                  onClick={() => toggleCell(cellKey)}
                                  className={`border-r border-neutral-200 p-0 relative cursor-pointer transition-colors ${
                                    isHighlighted ? "bg-blue-100/60 hover:bg-blue-200/60" : isWeekendByDay[day] ? "bg-red-50/50 hover:bg-red-100/50" : "hover:bg-neutral-50"
                                  }`}
                                ></td>
                              );
                              currentDay++;
                            }

                            // The Task Cell
                            cells.push(
                              <td
                                key={`task-${pt.task.id}-${pt.startDay}`}
                                colSpan={pt.colSpan}
                                className="border-r border-neutral-200  p-1 relative group max-w-0"
                              >
                                <div
                                  onClick={() => setSelectedTask(pt.task)}
                                  className="bg-emerald-500 hover:bg-emerald-600 text-white text-xs px-2 py-1.5 rounded-md cursor-pointer truncate shadow-sm transition-colors border border-emerald-600/20"
                                  title={`${pt.task.space?.name ?? "No Space"}: ${pt.task.taskName} | Est: ${pt.task.estimatePoint}, Act: ${pt.task.actualPoint}`}
                                >
                                  <span className="font-semibold opacity-90">{pt.task.space?.name ?? ""}</span>
                                  {pt.task.space?.name ? " - " : ""}
                                  {pt.task.taskName}
                                </div>
                              </td>
                            );
                            currentDay += pt.colSpan;
                          }

                          // Empty cells after the last task
                          while (currentDay <= daysInMonth) {
                            const day = currentDay;
                            const cellKey = `${row.user.id}-${day}`;
                            const isHighlighted = highlightedDays[day] || highlightedUsers[row.user.id] || highlightedCells[cellKey];
                            cells.push(
                              <td
                                key={`empty-${day}`}
                                onClick={() => toggleCell(cellKey)}
                                className={`border-r border-neutral-200 p-0 relative cursor-pointer transition-colors ${
                                  isHighlighted ? "bg-blue-100/60 hover:bg-blue-200/60" : isWeekendByDay[day] ? "bg-red-50/50 hover:bg-red-100/50" : "hover:bg-neutral-50"
                                }`}
                              ></td>
                            );
                            currentDay++;
                          }

                          return cells;
                        })()}

                        {/* Totals Columns (Only show on the first lane) */}
                        {laneIndex === 0 ? (
                          <>
                            <td
                              rowSpan={rowSpanCount}
                              className="px-4 py-3 text-center border-l border-neutral-200  font-mono text-neutral-700  bg-white  sticky right-[80px] z-20 align-middle"
                            >
                              {row.totalEst}
                            </td>
                            <td
                              rowSpan={rowSpanCount}
                              className="px-4 py-3 text-center font-mono text-neutral-700  bg-white  sticky right-0 z-20 align-middle"
                            >
                              {row.totalAct}
                            </td>
                          </>
                        ) : null}
                      </tr>
                    );
                  })}


                </React.Fragment>
              );
            })}

            {userRows.length === 0 && (
              <tr>
                <td colSpan={daysInMonth + 3} className="px-4 py-8 text-center text-neutral-500 ">
                  ไม่พบข้อมูลพนักงานในทีมหรือเดือนที่เลือก
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {selectedTask && (
        <TaskDetailModal task={selectedTask} onClose={() => setSelectedTask(null)} />
      )}
    </div>
  );
}
