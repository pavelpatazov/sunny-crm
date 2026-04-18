"use client";
import { useState } from "react";

export default function Home() {
  const [open, setOpen] = useState(false);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [action, setAction] = useState("");
  const [time, setTime] = useState("");

  const [tasks, setTasks] = useState<any[]>([]);
  const [clients, setClients] = useState<any[]>([]);

  const overdue = tasks.filter((t) => t.column === "overdue");
  const today = tasks.filter((t) => t.column === "today");
  const upcoming = tasks.filter((t) => t.column === "upcoming");

  const isEmpty = tasks.length === 0;

  return (
    <main className="min-h-screen bg-neutral-100 p-6 text-neutral-800">
      <h1 className="mb-6 text-3xl font-bold text-neutral-900">
        Workboard
      </h1>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <Column title="Просрочени" tasks={overdue} />
        <Column title="Днес" tasks={today} />
        <Column title="Предстоящи" tasks={upcoming} />
      </div>

      {/* Tooltip + бутон */}
      <div className="fixed bottom-6 right-6 flex flex-col items-end gap-3">
        {isEmpty && (
          <div className="relative">
            <div className="rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-800 shadow-sm">
              Създай първия си клиент
            </div>

            {/* стрелка */}
            <div className="absolute bottom-[-6px] right-6 h-3 w-3 rotate-45 bg-white border-r border-b border-neutral-200"></div>
          </div>
        )}

        <button
          onClick={() => setOpen(true)}
          className="h-14 w-14 rounded-xl bg-amber-400 text-2xl text-black shadow-lg transition hover:scale-105"
        >
          +
        </button>
      </div>

      {/* POPUP */}
      {open && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 text-neutral-800 shadow-xl">
            <h2 className="mb-4 text-xl font-bold text-neutral-900">
              Нов проспект
            </h2>

            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Име на обекта"
              className="mb-2 w-full rounded-lg border border-neutral-300 p-2 text-neutral-800 placeholder-neutral-400"
            />

            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Телефон"
              className="mb-2 w-full rounded-lg border border-neutral-300 p-2 text-neutral-800 placeholder-neutral-400"
            />

            <input
              value={action}
              onChange={(e) => setAction(e.target.value)}
              placeholder="Действие"
              className="mb-2 w-full rounded-lg border border-neutral-300 p-2 text-neutral-800 placeholder-neutral-400"
            />

            <input
              value={time}
              onChange={(e) => setTime(e.target.value)}
              placeholder="Дата / час"
              className="mb-4 w-full rounded-lg border border-neutral-300 p-2 text-neutral-800 placeholder-neutral-400"
            />

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setOpen(false)}
                className="rounded-lg border border-neutral-300 px-4 py-2 text-neutral-700"
              >
                Cancel
              </button>

              <button
                onClick={() => {
                  if (!name || !action) return;

                  const newClient = {
                    id: Date.now(),
                    name,
                    phone,
                    status: "prospect",
                  };

                  const newTask = {
                    id: Date.now() + 1,
                    name,
                    phone,
                    action,
                    time,
                    column: "today",
                    clientId: newClient.id,
                    status: newClient.status,
                  };

                  setClients([newClient, ...clients]);
                  setTasks([newTask, ...tasks]);

                  setOpen(false);

                  setName("");
                  setPhone("");
                  setAction("");
                  setTime("");
                }}
                className="rounded-lg bg-black px-4 py-2 text-white"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function Column({ title, tasks }: any) {
  return (
    <div className="min-h-[220px] rounded-2xl bg-white p-4 shadow text-neutral-800">
      <h2 className="mb-4 font-bold text-neutral-900">{title}</h2>

      <div className="space-y-3">
        {tasks.length === 0 ? (
          <div className="h-24 rounded-xl border border-dashed border-neutral-200 bg-neutral-50" />
        ) : (
          tasks.map((task: any) => (
            <Card key={task.id} task={task} />
          ))
        )}
      </div>
    </div>
  );
}

function Card({ task }: any) {
  return (
    <div className="rounded-lg border bg-neutral-50 p-3 text-neutral-800">
      <p className="font-bold text-neutral-900">{task.name}</p>
<p className="text-[11px] uppercase tracking-wide text-neutral-500">
  {task.status || "prospect"}
</p>
<p className="text-sm text-neutral-700">{task.action}</p>
      <p className="text-xs text-neutral-500">{task.time}</p>

      <div className="mt-2 flex gap-2">
        <button className="rounded bg-black px-2 py-1 text-xs text-white">
          Call
        </button>
        <button className="rounded border px-2 py-1 text-xs text-neutral-700">
          Done
        </button>
        <button className="rounded border px-2 py-1 text-xs text-neutral-700">
          Next
        </button>
      </div>
    </div>
  );
}