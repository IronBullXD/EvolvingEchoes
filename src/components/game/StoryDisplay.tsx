'use client';
import React, { useEffect, useRef } from 'react';

type StoryDisplayProps = {
  story: string[];
};

export default function StoryDisplay({ story }: StoryDisplayProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop =
        scrollContainerRef.current.scrollHeight;
    }
  }, [story]);

  return (
    <div
      ref={scrollContainerRef}
      className="flex-grow overflow-y-auto pr-4 -mr-4 mb-8 custom-scrollbar"
    >
      <div className="space-y-6">
        {story.map((text, index) => {
          const isPlayerAction = text.startsWith('> ');
          return (
            <div
              key={index}
              className={`text-lg/relaxed font-body animate-fade-in ${
                isPlayerAction
                  ? 'text-muted-foreground italic'
                  : 'text-foreground/90'
              }`}
            >
              <p className="ml-4">
                {isPlayerAction ? text : `› ${text}`}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
