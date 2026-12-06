"use client";

import { useMemo, useState } from "react";
import { addTask, completeTask } from "@/app/actions/planning";
import type { Task } from "@/data/mock";
import { ProgressBar } from "@/components/ProgressBar";
import { StatusBadge } from "@/components/StatusBadge";
import { EmptyState } from "@/components/EmptyState";

export interface ChecklistProps {
  initialList: Task[];
}

type FilterMode = "All" | "Pending" | "Completed";

export function Checklist({ initialList }: ChecklistProps) {
  const [items, setItems] = useState<Task[]>(initialList);
  const [filter, setFilter] = useState<FilterMode>("All");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Planning");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const doneCount = items.filter((item) => item.done).length;

  const shown = useMemo(() => {
    if (filter === "Pending") return items.filter((item) => !item.done);
    if (filter === "Completed") return items.filter((item) => item.done);
    return items;
  }, [items, filter]);

  async function toggleTask(id: string, checked: boolean) {
    const result = await completeTask(id, checked);
    if ("error" in result) {
      setError(result.error);
      return;
    }
    setItems((previous) => previous.map((item) => item.id === id ? result.data : item));
    setError("");
  }

  async function handleAddTask(event: React.FormEvent) {
    event.preventDefault();
    setSuccess("");
    const result = await addTask({ title, category });
    if ("error" in result) {
      setError(result.error);
      return;
    }
    setItems((previous) => [result.data, ...previous]);
    setTitle("");
    setError("");
    setSuccess("Task added to your checklist.");
  }

  return (
    <div className="two-col">
      <div className="panel">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="eyebrow">THE LITTLE THINGS</div>
            <h2 className="mt-1 font-serif text-[28px] font-normal text-[#173943]">
              Our wedding checklist
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <StatusBadge
              label={doneCount === items.length && items.length > 0 ? "Done" : `${doneCount}/${items.length} done`}
              tone={doneCount === items.length && items.length > 0 ? "sage" : "neutral"}
            />
          </div>
        </div>

        <ProgressBar
          value={doneCount}
          max={items.length || 1}
          label="Wedding checklist completion"
        />

        <div className="mt-5 flex flex-wrap gap-2">
          {(["All", "Pending", "Completed"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`filter-chip ${filter === tab ? "active" : ""}`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="mt-5">
          {shown.length > 0 ? (
            shown.map((task) => (
              <label
                key={task.id}
                className="flex cursor-pointer items-center gap-3 border-b border-[#eee8df] py-4"
              >
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={(e) => toggleTask(task.id, e.target.checked)}
                  className="h-4 w-4 accent-[#173943]"
                />
                <span
                  className={`flex-1 text-sm ${
                    task.done ? "text-[#7a928e] line-through" : "text-[#173943]"
                  }`}
                >
                  {task.title}
                </span>
                <StatusBadge
                  label={task.category}
                  tone={task.done ? "sage" : "neutral"}
                />
              </label>
            ))
          ) : (
            <EmptyState
              title="No tasks in this view."
              description="Switch tabs or add a new planning milestone using the form."
            />
          )}
        </div>
      </div>

      <form onSubmit={handleAddTask} className="panel h-fit" noValidate>
        <div className="eyebrow">ADD A MILESTONE</div>
        <h2 className="mt-2 font-serif text-[27px] font-normal text-[#173943]">
          New planning task
        </h2>

        <label className="field-label" htmlFor="task-title">
          Task description
        </label>
        <input
          id="task-title"
          className="field"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Confirm welcome dinner menu"
        />

        <label className="field-label" htmlFor="task-category">
          Category
        </label>
        <select
          id="task-category"
          className="field"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="Planning">Planning</option>
          <option value="Venue">Venue</option>
          <option value="Guests">Guests</option>
          <option value="Vendor">Vendor</option>
          <option value="Décor">Décor</option>
          <option value="Food">Food</option>
          <option value="Logistics">Logistics</option>
        </select>

        <button type="submit" className="btn-gold mt-6 w-full">
          Add task
        </button>

        {error ? (
          <p role="alert" className="sans mt-3 text-xs text-[#a43b2f]">
            {error}
          </p>
        ) : null}
        {success ? (
          <p role="status" className="sans mt-3 text-xs text-[#2b6346]">
            {success}
          </p>
        ) : null}
      </form>
    </div>
  );
}
