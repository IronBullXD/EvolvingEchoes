'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import type { Character } from '@/lib/game-types';
import { useAppDispatch, useAppSelector, useAppStore } from '@/store/hooks';
import { setCharacter, setLoading } from '@/store/features/characterSlice';
import { addStoryMessage, setStory } from '@/store/features/storySlice';
import { saveGameState, loadGameState, deleteGameState } from '@/lib/save-load';
import {
  SidebarProvider,
  Sidebar,
  SidebarInset,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarTrigger,
  SidebarSeparator,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { LogOut, Save, FolderOpen, Trash2 } from 'lucide-react';
import CharacterStatus from '@/components/game/CharacterStatus';
import Inventory from '@/components/game/Inventory';
import WorldMap from '@/components/game/WorldMap';
import StoryDisplay from '@/components/game/StoryDisplay';
import ActionPanel from '@/components/game/ActionPanel';
import Posts from '@/components/game/Posts';
import { Skeleton } from '@/components/ui/skeleton';
import { originStories, initialInventory, locations } from '@/lib/game-data';
import { useToast } from '@/hooks/use-toast';

export default function PlayPage() {
  const router = useRouter();
  const store = useAppStore();
  const dispatch = useAppDispatch();
  const { data: character, isLoading } = useAppSelector(
    (state) => state.character,
  );
  const story = useAppSelector((state) => state.story.messages);
  const { toast } = useToast();
  const [actions, setActions] = useState<
    { text: string; action: () => void }[]
  >([]);

  useEffect(() => {
    const characterData = localStorage.getItem('character');
    if (!characterData) {
      router.replace('/character-creation');
    } else {
      const parsedData = JSON.parse(characterData);
      const origin = originStories.find((o) => o.id === parsedData.origin);

      const newCharacter: Character = {
        ...parsedData,
        class: 'Novice',
        hp: 100,
        maxHp: 100,
        xp: 0,
        level: 1,
      };
      dispatch(setCharacter(newCharacter));

      const welcomeMessage = `Your journey as ${newCharacter.name}, the ${origin?.title || 'Wanderer'}, begins. The air is thick with untold stories. What will you do first?`;
      dispatch(setStory([welcomeMessage]));

      setActions([
        {
          text: 'Survey your surroundings',
          action: () =>
            dispatch(
              addStoryMessage(
                'The area is quiet, for now. A gentle breeze rustles the leaves of nearby trees.',
              ),
            ),
        },
        {
          text: 'Check your pulse',
          action: () =>
            dispatch(
              addStoryMessage(
                "Your heart beats steadily. You are alive and ready for what's to come.",
              ),
            ),
        },
        {
          text: 'Think about your past',
          action: () =>
            dispatch(
              addStoryMessage(
                origin?.description ||
                  'You try to remember where you came from, but the memories are hazy.',
              ),
            ),
        },
        {
          text: 'Take a step forward',
          action: () =>
            dispatch(
              addStoryMessage(
                'You step onto the path, and the world seems to hold its breath. Your true adventure is about to unfold.',
              ),
            ),
        },
      ]);

      dispatch(setLoading(false));
    }
  }, [router, dispatch]);

  const handleSave = async () => {
    const fullState = store.getState();
    await saveGameState(fullState);
    toast({
      title: 'Game Saved',
      description: 'Your progress has been saved.',
    });
  };

  const handleLoad = async () => {
    const loadedState = await loadGameState();
    if (loadedState) {
      dispatch(setCharacter(loadedState.character.data!));
      dispatch(setStory(loadedState.story.messages));
      toast({
        title: 'Game Loaded',
        description: 'Your progress has been restored.',
      });
    } else {
      toast({
        title: 'Load Failed',
        description: 'No saved game found.',
        variant: 'destructive',
      });
    }
  };

  const handleReset = async () => {
    await deleteGameState();
    localStorage.removeItem('character');
    router.replace('/character-creation');
    toast({
      title: 'Game Reset',
      description: 'Your progress has been wiped.',
    });
  };

  const handleLogout = () => {
    localStorage.removeItem('character');
    router.push('/');
  };

  if (isLoading || !character) {
    return (
      <div className="flex h-screen items-center justify-center p-8">
        <div className="space-y-4 w-full max-w-md">
          <h2 className="text-2xl font-headline text-center text-muted-foreground">
            Loading your story...
          </h2>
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
            <h2 className="text-2xl font-bold font-headline">
              Evolving Echoes
            </h2>
            <SidebarTrigger />
          </div>
        </SidebarHeader>
        <SidebarContent className="custom-scrollbar">
          <CharacterStatus character={character} />
          <SidebarSeparator />
          <Inventory items={initialInventory} />
          <SidebarSeparator />
          <WorldMap
            locations={locations}
            onLocationSelect={(loc) =>
              dispatch(
                addStoryMessage(
                  `You consider traveling to ${loc.name}. ${loc.description}`,
                ),
              )
            }
          />
        </SidebarContent>
        <SidebarFooter className="grid grid-cols-1 gap-2">
          <Button variant="outline" onClick={handleSave}>
            <Save className="mr-2 h-4 w-4" />
            <span>Save Game</span>
          </Button>
          <Button variant="outline" onClick={handleLoad}>
            <FolderOpen className="mr-2 h-4 w-4" />
            <span>Load Game</span>
          </Button>
          <Button variant="destructive" onClick={handleReset}>
            <Trash2 className="mr-2 h-4 w-4" />
            <span>Reset Progress</span>
          </Button>
          <Button
            variant="ghost"
            onClick={handleLogout}
            className="w-full justify-start"
          >
            <LogOut className="mr-2 h-4 w-4" />
            <span>End Journey</span>
          </Button>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <div className="flex flex-col h-full p-4 md:p-8">
          <StoryDisplay story={story} />
          <ActionPanel actions={actions} />
          <div className="mt-8">
            <Posts />
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
