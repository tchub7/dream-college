// import { ProjectAcceptedCard } from '@/components/section/ProjectAccpectCard';
import { cn } from '@/lib/utils';
import React from 'react';

function page() {
  return (
    <div>
      <h1
        className={cn(
          ' bg-gray-950 min-h-dvh w-full flex items-center justify-center',
        )}>
        <div
          className={cn(
            'h-120 w-80 bg-neutral-50 overflow-hidden flex items-center justify-between flex-col rounded-2xl p-2',
          )}>
          <div
            className={cn(
              'h-60 w-75 rounded-2xl bg-indigo-100 border-blue-200/50 border-2 text-blue-950',
            )}>
            {' '}
            <span className={cn('font-bold text-3xl')}>hello</span>
          </div>
          <div className={cn('')}></div>
          <div
            className={cn(
              'h-20 w-75 rounded-2xl bg-neutral-100 flex items-center justify-center ',
            )}>
            <button
              className={cn(
                'px-18 py-2 rounded-2xl bg-blue-900 text-blue-100',
              )}>
              hello
            </button>
          </div>
        </div>
      </h1>
    </div>
  );
}

export default page;
