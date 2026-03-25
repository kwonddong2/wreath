import type { PropsWithChildren, ReactNode } from "react";

type ShellProps = PropsWithChildren<{
  header: ReactNode;
  actions?: ReactNode;
}>;

export function Shell({ header, actions, children }: ShellProps) {
  return (
    <div className="min-h-screen bg-[#0a0f18] text-slate-100">
      <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>{header}</div>
          {actions ? <div className="flex flex-wrap gap-3">{actions}</div> : null}
        </div>
        {children}
      </div>
    </div>
  );
}
