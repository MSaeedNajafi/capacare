import { Section } from '@/components/section';
import { Skeleton } from '@nextui-org/react';
export default function Loading() {
  return (
    <>
      {/* hero slider */}
      <Skeleton className="bg-slate-600">
        <div className="h-screen rounded-lg"></div>
      </Skeleton>

      {/* sponsor */}
      <Section backgroundColor="secondary">
        <div className="flex w-1/2 flex-col gap-2 ">
          <Skeleton className="h-8 w-48 rounded bg-slate-600"></Skeleton>

          <Skeleton className="h-6 w-64 rounded bg-slate-600"></Skeleton>
        </div>
        <div className="mt-8 flex w-full flex-col items-center gap-8 md:flex-row">
          <div className="flex w-full  justify-center   space-x-4 md:w-1/2">
            <Skeleton className="h-20 w-32 self-center rounded-lg bg-slate-600"></Skeleton>
            <Skeleton className="h-28 w-44 rounded-lg bg-slate-600 md:h-40 md:w-64"></Skeleton>
            <Skeleton className="h-20 w-32 self-center rounded-lg bg-slate-600"></Skeleton>
          </div>

          <div className="flex w-full flex-col space-y-4">
            <Skeleton className="h-40 w-full rounded bg-slate-600 md:h-80"></Skeleton>
          </div>
        </div>
      </Section>

      {/* news */}
      <Section>
        <div className="flex w-1/2 flex-col gap-2 ">
          <Skeleton className="h-8 w-48 rounded bg-slate-600"></Skeleton>

          <Skeleton className="h-6 w-64 rounded bg-slate-600"></Skeleton>
        </div>
        <div className="mt-8 h-full w-full gap-6 sm:flex">
          <div className="flex flex-grow basis-[70%] flex-col gap-6 ">
            <Skeleton className="h-40 w-full rounded bg-slate-600 "></Skeleton>
            <Skeleton className=" h-40 w-full rounded bg-slate-600"></Skeleton>
          </div>
          <div className="flex h-auto flex-grow basis-[30%] flex-col gap-6 sm:hidden lg:flex">
            <Skeleton className="h-full w-full  rounded bg-slate-600 "></Skeleton>
          </div>
        </div>
      </Section>
    </>
  );
}
