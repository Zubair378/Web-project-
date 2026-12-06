"use client";

import { useState } from "react";
import { addExpense, removeExpense, saveBudgetTarget } from "@/app/actions/planning";
import { Trash2 } from "lucide-react";
import type { BudgetItem } from "@/data/mock";
import { StatCard } from "@/components/StatCard";
import { ProgressBar } from "@/components/ProgressBar";
import { EmptyState } from "@/components/EmptyState";

export interface BudgetTrackerProps {
  initialItems: BudgetItem[];
  defaultTarget: number;
}

export function BudgetTracker({
  initialItems,
  defaultTarget,
}: BudgetTrackerProps) {
  const [items, setItems] = useState<BudgetItem[]>(initialItems);
  const [targetBudget, setTargetBudget] = useState<number>(defaultTarget);
  const [label, setLabel] = useState("");
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const total = items.reduce((sum, item) => sum + item.amount, 0);
  const remaining = targetBudget - total;
  const isOverBudget = remaining < 0;

  async function handleAdd(event: React.FormEvent) {
    event.preventDefault();
    setSuccess("");
    const result = await addExpense({ category: label, amount });
    if ("error" in result) {
      setError(result.error);
      return;
    }
    setItems((previous) => [result.data, ...previous]);
    setLabel("");
    setAmount("");
    setError("");
    setSuccess("Expense added to your budget.");
  }

  async function handleRemove(id: string) {
    const result = await removeExpense(id);
    if ("error" in result) {
      setError(result.error);
      return;
    }
    setItems((previous) => previous.filter((item) => item.id !== id));
    setSuccess("Expense removed.");
    setError("");
  }

  async function handleTargetChange() {
    if (targetBudget === defaultTarget) return;
    const result = await saveBudgetTarget(targetBudget);
    if ("error" in result) {
      setError(result.error);
      setTargetBudget(defaultTarget);
      return;
    }
    setError("");
    setSuccess("Budget ceiling saved.");
  }

  return (
    <div className="space-y-6">
      <div className="stat-grid">
        <StatCard
          label="Target budget"
          value={`PKR ${(targetBudget / 100000).toFixed(2)}L`}
          note="Adjustable total limit"
        />
        <StatCard
          label="Planned spend"
          value={`PKR ${(total / 100000).toFixed(2)}L`}
          note={`${items.length} budget categories`}
        />
        <StatCard
          label={isOverBudget ? "Over target" : "Remaining"}
          value={`PKR ${(Math.abs(remaining) / 100000).toFixed(2)}L`}
          note={isOverBudget ? "Consider adjusting categories" : "Available within target"}
        />
        <StatCard
          label="Allocation used"
          value={`${targetBudget > 0 ? Math.round((total / targetBudget) * 100) : 0}%`}
          note="Of planned ceiling"
        />
      </div>

      <div className="two-col">
        <div className="panel">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="eyebrow">THE NUMBERS, BEAUTIFULLY</div>
              <h2 className="mt-1 font-serif text-[38px] font-normal leading-tight text-[#173943]">
                PKR {total.toLocaleString()}
              </h2>
              <p className="muted sans mt-1 text-xs">
                Total planned spend
              </p>
            </div>
            <div className="w-full sm:w-52">
              <label className="field-label mt-0" htmlFor="target-budget">
                Target ceiling (PKR)
              </label>
              <input
                id="target-budget"
                onBlur={handleTargetChange}
                type="number"
                min="1"
                className="field"
                value={targetBudget}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setTargetBudget(Number.isFinite(val) && val >= 0 ? val : 0);
                }}
              />
            </div>
          </div>

          <div className="my-5">
            <ProgressBar
              value={total}
              max={targetBudget || 1}
              label="Budget allocation progress"
              tone={isOverBudget ? "rose" : "sage"}
            />
          </div>

          {items.length > 0 ? (
            <div>
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-4 border-b border-[#eee8df] py-4 text-sm"
                >
                  <span className="text-[#173943]">{item.category}</span>
                  <div className="flex items-center gap-4">
                    <strong className="font-serif text-base font-normal text-[#173943]">
                      PKR {item.amount.toLocaleString()}
                    </strong>
                    <button
                      type="button"
                      onClick={() => handleRemove(item.id)}
                      aria-label={`Remove ${item.category}`}
                      className="cursor-pointer border-0 bg-transparent p-1 text-[#7a928e] transition hover:text-[#a43b2f]"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              title="No expenses added yet."
              description="Add a wedding category on the right to start estimating your celebration budget."
            />
          )}
        </div>

        <form onSubmit={handleAdd} className="panel h-fit" noValidate>
          <div className="eyebrow">ADD AN EXPENSE</div>
          <h2 className="mt-2 font-serif text-[27px] font-normal text-[#173943]">
            Another detail
          </h2>

          <label className="field-label" htmlFor="budget-category">
            Category
          </label>
          <input
            id="budget-category"
            className="field"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            placeholder="e.g. Florist or Invitations"
          />

          <label className="field-label" htmlFor="budget-amount">
            Amount (PKR)
          </label>
          <input
            id="budget-amount"
            className="field"
            type="number"
            min="1"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="25000"
          />

          <button type="submit" className="btn-gold mt-6 w-full">
            Add expense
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
    </div>
  );
}
