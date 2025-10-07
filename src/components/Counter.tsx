
'use client';

import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { increment, decrement } from '@/store/features/counterSlice';
import { Button } from '@/components/ui/button';

export function Counter() {
  const count = useAppSelector((state) => state.counter.value);
  const dispatch = useAppDispatch();

  return (
    <div className="flex items-center gap-4">
      <Button onClick={() => dispatch(decrement())}>-</Button>
      <span>{count}</span>
      <Button onClick={() => dispatch(increment())}>+</Button>
    </div>
  );
}
