// Heights follow the real components so the page doesn't shift when they arrive.
const Bone = ({ className, style }: { className: string; style?: React.CSSProperties }) => <div className={`bone ${className}`} style={style} />;

const Shell = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div role="status" className="mt-8 overflow-hidden rounded-container bg-ink">
    <span className="sr-only">{label}</span>
    <div className="flex h-14 items-center border-b border-frame-line px-4 sm:px-6"><Bone className="h-4 w-24" /></div>
    {children}
  </div>
);

export function ChartSkeleton() {
  return (
    <div data-skeleton className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]" aria-hidden="true">
      <div>
        <Bone className="h-6 w-64 max-w-full max-[375px]:h-12" />
        <div className="mt-8 flex h-64 items-end gap-2 sm:mt-6 sm:pl-14">
          {[54, 60, 69, 79, 85, 78, 63, 61, 68, 72, 73, 60].map((h, i) => <Bone key={i} className="flex-1" style={{ height: `${h}%` }} />)}
        </div>
        <Bone className="mt-2 sm:ml-14 h-6" />
      </div>
      <div>
        <Bone className="h-5 w-40" />
        {[100, 55, 41].map((w) => <div key={w} className="mt-4 h-[57px]"><Bone className="h-6 w-28" /><Bone className="mt-2 h-2" style={{ width: `${w}%` }} /></div>)}
      </div>
    </div>
  );
}

export const DashboardSkeleton = () => (
  <Shell label="Loading dashboard">
    <div className="p-4 sm:p-6">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="w-80 max-w-full"><Bone className="h-6 w-40" /><Bone className="my-2 h-10" /><Bone className="h-6 w-64 max-w-full" /></div>
        <div className="flex flex-wrap items-end gap-4"><Bone className="h-16 w-[128px]" /><Bone className="h-16 w-[128px]" /><Bone className="h-10 w-[88px]" /></div>
      </div>
      <ChartSkeleton />
      <Bone className="mt-8 h-10 w-72 max-w-full" />
    </div>
  </Shell>
);

export const DispatchSkeleton = () => (
  <Shell label="Loading dispatch app">
    <div data-skeleton className="p-4 sm:p-6">
      <Bone className="h-40 sm:h-10" />
      <div className="mt-8 grid gap-6 md:grid-cols-3">{[0, 1, 2].map((i) => <div key={i}><Bone className="h-6" /><Bone className="mt-4 h-36" /></div>)}</div>
    </div>
  </Shell>
);
