import type { ReactNode } from "react";

export interface EmptyStateProps {
  title: string;
  description: string;
  action?: ReactNode;
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="border border-[#dce6df] bg-white px-6 py-10 text-center">
      <p className="font-serif text-xl text-[#173943]">{title}</p>
      <p className="mx-auto mt-2 max-w-md font-sans text-xs leading-relaxed text-[#6f8585]">
        {description}
      </p>
      {action ? <div className="mt-5 flex justify-center">{action}</div> : null}
    </div>
  );
}
