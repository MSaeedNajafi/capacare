import { Skeleton } from '@nextui-org/react';

const HomeLoading = () => {
  return (
    <Skeleton className="rounded-lg bg-slate-600">
      <div className="h-screen rounded-lg"></div>
    </Skeleton>
  );
};

export default HomeLoading;
