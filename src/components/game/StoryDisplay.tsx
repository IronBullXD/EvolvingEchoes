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
          const content = isPlayerAction ? text.substring(2) : text;
          return (
            <div
              key={index}
              className={`text-lg/relaxed font-body animate-fade-in flex ${
                isPlayerAction
                  ? 'justify-end text-muted-foreground/80 italic'
                  : 'justify-start text-foreground/90'
              }`}
            >
              <p
                className={`max-w-[85%] ${
                  isPlayerAction
                    ? 'bg-muted/50 rounded-lg px-4 py-2'
                    : 'border-b border-border pb-1'
                }`}
              >
                {content}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
