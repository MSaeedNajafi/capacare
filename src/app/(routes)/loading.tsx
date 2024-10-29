import { Section } from '@/components/section';
import { Card, Skeleton } from '@nextui-org/react';

export default function App() {
  return (
    <div className="bg-secondary p-10 md:flex-row">
      <div className="w-full space-y-5 rounded-none border-none bg-none p-4 shadow-none ">
        <Skeleton className="rounded-lg bg-slate-500">
          <div className="h-24 rounded-l"></div>
        </Skeleton>
      </div>

      <div className="flex w-full flex-col md:flex-row">
        <Card className="w-full space-y-5 rounded-none  p-4 shadow-none">
          <Skeleton className="rounded-lg bg-slate-500">
            <div className="h-24 rounded-lg "></div>
          </Skeleton>
          <div className="space-y-3">
            <Skeleton className="w-3/5 rounded-lg bg-slate-500">
              <div className="h-3 w-3/5 rounded-lg"></div>
            </Skeleton>
            <Skeleton className="w-4/5 rounded-lg bg-slate-500">
              <div className="h-3 w-4/5 rounded-lg "></div>
            </Skeleton>
            <Skeleton className="w-2/5 rounded-lg bg-slate-500">
              <div className="h-3 w-2/5 rounded-lg "></div>
            </Skeleton>
          </div>
        </Card>
        <div className="w-full space-y-5 rounded-none p-4 shadow-none">
          <Skeleton className="rounded-lg bg-slate-500">
            <div className="h-24 rounded-lg "></div>
          </Skeleton>
          <div className="flex w-full max-w-[300px] items-center gap-3">
            <div>
              <Skeleton className="flex h-12 w-12 rounded-full bg-slate-500" />
            </div>
            <div className="flex w-full flex-col gap-2">
              <Skeleton className="h-3 w-3/5 rounded-lg bg-slate-500" />
              <Skeleton className="h-3 w-4/5 rounded-lg bg-slate-500" />
              <Skeleton className="h-3 w-2/5 rounded-lg bg-slate-500" />
            </div>
          </div>
        </div>
        <div className="w-full space-y-5 rounded-none p-4 shadow-none">
          <Skeleton className="rounded-lg bg-slate-500">
            <div className="h-24 rounded-lg "></div>
          </Skeleton>
          <div className="space-y-3">
            <Skeleton className="w-3/5 rounded-lg bg-slate-500">
              <div className="h-3 w-3/5 rounded-lg "></div>
            </Skeleton>
            <Skeleton className="w-4/5 rounded-lg bg-slate-500">
              <div className="h-3 w-4/5 rounded-lg "></div>
            </Skeleton>
            <Skeleton className="w-2/5 rounded-lg bg-slate-500">
              <div className="h-3 w-2/5 rounded-lg "></div>
            </Skeleton>
          </div>
        </div>
      </div>
    </div>
  );
}
