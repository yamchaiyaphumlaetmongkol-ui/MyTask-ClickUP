import Head from "next/head";
import React, { useState, useEffect, useRef } from "react";
import { useSession } from "next-auth/react";
import { api } from "~/utils/api";
import { AvailabilityGrid } from "~/components/availability/AvailabilityGrid";
import { PageHeader } from "~/components/ui/PageHeader";

const MONTHS = [
  "มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน",
  "พฤษภาคม", "มิถุนายน", "กรกฎาคม", "สิงหาคม",
  "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"
];

export default function AvailabilityPage() {
  const currentJsDate = new Date();
  const [selectedYear, setSelectedYear] = useState<number>(currentJsDate.getFullYear());
  const [selectedMonth, setSelectedMonth] = useState<number>(currentJsDate.getMonth() + 1); // 1-12
  const [selectedTeamId, setSelectedTeamId] = useState<number | "all">("all");

  const { status } = useSession();
  const appliedTeamDefault = useRef(false);

  const identityQ = api.userIdentity.getMe.useQuery(undefined, {
    enabled: status === "authenticated",
    staleTime: 30_000,
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    if (appliedTeamDefault.current) return;
    if (status !== "authenticated") return;
    if (!identityQ.data) return;
    const tid = identityQ.data.mstTeamId;
    if (tid == null) return;
    appliedTeamDefault.current = true;
    setSelectedTeamId(tid);
  }, [status, identityQ.data]);

  const { data: teamsData } = api.teamManagement.getTeams.useQuery();
  
  const { data: availabilityData, isLoading } = api.availability.getAvailability.useQuery(
    { year: selectedYear, month: selectedMonth, teamId: selectedTeamId },
    { refetchOnWindowFocus: false }
  );

  const yearsOptions = Array.from({ length: 5 }, (_, i) => currentJsDate.getFullYear() - 2 + i);

  return (
    <>
      <Head>
        <title>Availability - Sig Job Report</title>
        <meta name="description" content="View team member availability and tasks" />
      </Head>

      <div className="h-[calc(100vh-56px)] overflow-hidden bg-gradient-to-br from-slate-50 via-white to-sky-50/30 flex flex-col">
        <div className="mx-auto w-[98%] max-w-none py-4 space-y-4 flex-1 flex flex-col min-h-0">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0">
            <PageHeader
              title="Team Availability"
              description="ตารางแสดงงานและความพร้อมของสมาชิกในแต่ละวัน"
            />

            <div className="flex flex-wrap items-center gap-3 bg-white  p-2 rounded-xl border border-neutral-200  shadow-sm">
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(Number(e.target.value))}
                className="bg-neutral-50  border-neutral-200  text-neutral-900  text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2"
              >
                {MONTHS.map((m, idx) => (
                  <option key={idx + 1} value={idx + 1}>
                    {m}
                  </option>
                ))}
              </select>

              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(Number(e.target.value))}
                className="bg-neutral-50  border-neutral-200  text-neutral-900  text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2"
              >
                {yearsOptions.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>

              <select
                value={selectedTeamId === "all" ? "all" : selectedTeamId.toString()}
                onChange={(e) => {
                  const val = e.target.value;
                  setSelectedTeamId(val === "all" ? "all" : Number(val));
                }}
                className="bg-neutral-50  border-neutral-200  text-neutral-900  text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2 min-w-[150px]"
              >
                <option value="all">All Teams</option>
                {teamsData?.map((t) => (
                  <option key={t.id} value={t.id.toString()}>
                    {t.teamName}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="relative flex-1 min-h-0 flex flex-col">
            {isLoading ? (
              <div className="absolute inset-0 flex items-center justify-center bg-white/50  backdrop-blur-sm z-20 rounded-xl">
                <div className="flex flex-col items-center gap-3">
                  <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                  <span className="text-sm font-medium text-neutral-500 ">Loading availability...</span>
                </div>
              </div>
            ) : null}

            {availabilityData && (
              <div className="animate-in fade-in duration-300 h-full flex flex-col min-h-0">
                <AvailabilityGrid
                  year={selectedYear}
                  month={selectedMonth}
                  users={availabilityData.users}
                  tasks={availabilityData.tasks}
                />
              </div>
            )}
          </div>
          
        </div>
      </div>
    </>
  );
}
