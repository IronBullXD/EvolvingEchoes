'use client';

import React, { useEffect, useRef } from 'react';

type StoryDisplayProps = {
  story: string[];
};

export default function StoryDisplay({ story }: StoryDisplayProps) {
  const lastStoryElementRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (lastStoryElementRef.current) {
      lastStoryElementRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'end',
      });
    }
  }, [story]);

  return (
    <div className="flex-grow overflow-y-auto pr-4 -mr-4 mb-8 custom-scrollbar">
      <div className="space-y-6">
        {story.map((text, index) => (
          <p
            key={index}
            ref={index === story.length - 1 ? lastStoryElementRef : null}
            className="text-lg/relaxed text-foreground/90 font-body animate-fade-in"
          >
            {text}
          </p>
        ))}
      </div>
    </div>
  );
}
