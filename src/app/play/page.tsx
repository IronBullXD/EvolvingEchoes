"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import type { Character } from "@/lib/game-types";
import {
  SidebarProvider,
  Sidebar,
  SidebarInset,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarTrigger,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";
import CharacterStatus from "@/components/game/CharacterStatus";
import Inventory from "@/components/game/Inventory";
import WorldMap from "@/components/game/WorldMap";
import StoryDisplay from "@/components/game/StoryDisplay";
import ActionPanel from "@/components/game/ActionPanel";
import { Skeleton } from "@/components/ui/skeleton";
import { originStories, initialInventory, locations } from "@/lib/game-data";

export default function PlayPage() {
  const router = useRouter();
  const [character, setCharacter] = useState<Character | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [story, setStory] = useState<string[]>([]);
  const [actions, setActions] = useState<{ text: string; action: () => void }[]>([]);

  useEffect(() => {
    const characterData = localStorage.getItem("character");
    if (!characterData) {
      router.replace("/character-creation");
    } else {
      const parsedData = JSON.parse(characterData);
      const origin = originStories.find(o => o.id === parsedData.origin);

      const newCharacter: Character = {
        ...parsedData,
        class: "Novice",
        hp: 100,
        maxHp: 100,
        xp: 0,
        level: 1,
      };
      setCharacter(newCharacter);
      
      const welcomeMessage = `Your journey as ${newCharacter.name}, the ${origin?.title || 'Wanderer'}, begins. The air is thick with untold stories. What will you do first?`;
      setStory([welcomeMessage]);

      setActions([
          { text: "Survey your surroundings", action: () => addStory("The area is quiet, for now. A gentle breeze rustles the leaves of nearby trees.") },
          { text: "Check your pulse", action: () => addStory("Your heart beats steadily. You are alive and ready for what's to come.") },
          { text: "Think about your past", action: () => addStory(origin?.description || 'You try to remember where you came from, but the memories are hazy.') },
          { text: "Take a step forward", action: () => addStory("You step onto the path, and the world seems to hold its breath. Your true adventure is about to unfold.") },
      ]);
      
      setIsLoading(false);
    }
  }, [router]);

  const addStory = (text: string) => {
    setStory(prev => [...prev, text]);
  }

  const handleLogout = () => {
    localStorage.removeItem("character");
    router.push("/");
  };

  if (isLoading || !character) {
    return (
      <div className="flex h-screen items-center justify-center p-8">
        <div className="space-y-4 w-full max-w-md">
            <h2 className="text-2xl font-headline text-center text-muted-foreground">Loading your story...</h2>
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-3/4 mx-auto" />
            <Skeleton className="h-10 w-full" />
        </div>
      </div>
    );
  }

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center justify-between">
             <h2 className="text-2xl font-bold font-headline">Evolving Echoes</h2>
             <SidebarTrigger />
          </div>
        </SidebarHeader>
        <SidebarContent className="custom-scrollbar">
            <CharacterStatus character={character} />
            <SidebarSeparator />
            <Inventory items={initialInventory} />
            <SidebarSeparator />
            <WorldMap locations={locations} onLocationSelect={(loc) => addStory(`You consider traveling to ${loc.name}. ${loc.description}`)} />
        </SidebarContent>
        <SidebarFooter>
            <Button variant="ghost" onClick={handleLogout} className="w-full justify-start">
                <LogOut className="mr-2 h-4 w-4" />
                <span>End Journey</span>
            </Button>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <div className="flex flex-col h-full p-4 md:p-8">
            <StoryDisplay story={story} />
            <ActionPanel actions={actions} />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
