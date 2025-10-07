
'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import type { Character, GameItem } from '@/lib/game-types';
import { useAppDispatch, useAppSelector, useAppStore } from '@/store/hooks';
import {
  setCharacter,
  setLoading as setCharacterLoading,
} from '@/store/features/characterSlice';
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import {
  Home,
  LogOut,
  Save,
  FolderOpen,
  Trash2,
  Loader2,
  Archive,
} from 'lucide-react';
import CharacterStatus from '@/components/game/CharacterStatus';
import Inventory from '@/components/game/Inventory';
import WorldMap from '@/components/game/WorldMap';
import StoryDisplay from '@/components/game/StoryDisplay';
import ActionPanel from '@/components/game/ActionPanel';
import { Skeleton } from '@/components/ui/skeleton';
import {
  originStories,
  initialInventory,
  locations,
  characterClasses,
} from '@/lib/game-data';
import { useToast } from '@/hooks/use-toast';
import { generateGameUpdate } from '@/ai/flows/game-flow';
import type { GameState } from '@/ai/flows/game-schemas';
import EquipmentPanel from '@/components/game/EquipmentPanel';

export default function PlayPage() {
  const router = useRouter();
  const store = useAppStore();
  const dispatch = useAppDispatch();
  const { data: character, isLoading: isCharacterLoading } = useAppSelector(
    (state) => state.character,
  );
  const story = useAppSelector((state) => state.story.messages);
  const { toast } = useToast();
  const [actions, setActions] = useState<string[]>([]);
  const [isGameLoading, setGameLoading] = useState(true);

  // TODO: Replace with a real inventory system
  const inventoryItems = initialInventory.filter((i) => i.type !== 'weapon');
  const equippedItems = initialInventory.filter((i) => i.type === 'weapon');

  const handleAction = useCallback(
    async (actionText: string) => {
      if (!character) return;
      setGameLoading(true);

      dispatch(addStoryMessage(`> ${actionText}`));

      const currentState: GameState = {
        character,
        story: store.getState().story.messages.slice(-5), // Send last 5 messages
        playerAction: actionText,
      };

      try {
        const update = await generateGameUpdate(currentState);
        dispatch(addStoryMessage(update.story));
        setActions(update.actions);
      } catch (error) {
        console.error('AI update failed:', error);
        toast({
          title: 'The threads of fate are tangled.',
          description:
            'The connection to the story wavered. Please try again.',
          variant: 'destructive',
        });
        // Restore previous actions on failure
        setActions(actions);
      } finally {
        setGameLoading(false);
      }
    },
    [character, dispatch, store, toast, actions],
  );

  useEffect(() => {
    const characterData = localStorage.getItem('character');
    if (!characterData) {
      router.replace('/character-creation');
    } else if (!character) {
      const parsedData = JSON.parse(characterData);
      const origin = originStories.find((o) => o.id === parsedData.origin);
      const characterClass = characterClasses.find(
        (c) => c.id === parsedData.class,
      );

      const newCharacter: Character = {
        ...parsedData,
        class: characterClass?.name || 'Novice',
        hp: 100,
        maxHp: 100,
        xp: 0,
        level: 1,
        resource: 100,
        maxResource: 100,
        resourceName: characterClass?.resource || 'Stamina',
        hpColor: characterClass?.hpColor || 'hsl(var(--chart-1))',
        resourceColor:
          characterClass?.resourceColor || 'hsl(var(--chart-2))',
      };
      dispatch(setCharacter(newCharacter));

      const welcomeMessage = `Your journey as ${newCharacter.name}, the ${
        origin?.title || 'Wanderer'
      } ${
        newCharacter.class
      }, begins. The air is thick with untold stories. What will you do first?`;
      dispatch(setStory([welcomeMessage]));

      setActions([
        'Survey your surroundings',
        'Check your pulse',
        'Think about your past',
        'Take a step forward',
      ]);

      setGameLoading(false);
      dispatch(setCharacterLoading(false));
    }
  }, [router, dispatch, character]);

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
      // A simple way to get new actions after loading
      handleAction('I take a moment to re-assess the situation.');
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

  const handleExit = () => {
    router.push('/');
  };

  if (isCharacterLoading || !character) {
    return (
      <div className="flex h-screen items-center justify-center p-8">
        <div className="space-y-4 w-full max-w-md">
          <h2 className="text-2xl font-headline text-center text-muted-foreground">
            Waking from a dream...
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
          <div className="p-2">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" className="w-full justify-start">
                  <Archive className="mr-2 h-4 w-4" />
                  <span>Inventory</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Inventory & Equipment</DialogTitle>
                  <DialogDescription>
                    The items you carry and what you have equipped.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
                  <div className="md:col-span-2">
                    <h3 className="mb-4 text-lg font-medium">Carried Items</h3>
                    <Inventory items={inventoryItems} />
                  </div>
                  <div>
                    <h3 className="mb-4 text-lg font-medium">Equipped</h3>
                    <EquipmentPanel items={equippedItems} />
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
          <SidebarSeparator />
          <WorldMap
            locations={locations}
            onLocationSelect={(loc) =>
              handleAction(`I consider traveling to ${loc.name}.`)
            }
          />
        </SidebarContent>
        <SidebarFooter className="grid grid-cols-1 gap-2">
          <Button
            variant="outline"
            onClick={handleSave}
            disabled={isGameLoading}
          >
            <Save className="mr-2 h-4 w-4" />
            <span>Save Game</span>
          </Button>
          <Button
            variant="outline"
            onClick={handleLoad}
            disabled={isGameLoading}
          >
            <FolderOpen className="mr-2 h-4 w-4" />
            <span>Load Game</span>
          </Button>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" disabled={isGameLoading}>
                <Trash2 className="mr-2 h-4 w-4" />
                <span>Reset Progress</span>
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete
                  your character and all saved game data.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={handleReset}>
                  Yes, reset everything
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
          <Button
            variant="ghost"
            onClick={handleExit}
            className="w-full justify-start"
          >
            <Home className="mr-2 h-4 w-4" />
            <span>Exit to Main Menu</span>
          </Button>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <div className="flex flex-col h-full p-4 md:p-8">
          <StoryDisplay story={story} />
          <ActionPanel
            actions={actions}
            onAction={handleAction}
            isLoading={isGameLoading}
          />
        </div>
        {isGameLoading && (
          <div className="absolute inset-0 bg-background/50 backdrop-blur-sm z-50 flex items-center justify-center">
            <div className="flex items-center space-x-2 text-foreground">
              <Loader2 className="h-6 w-6 animate-spin" />
              <span className="text-lg font-medium">
                The world is changing...
              </span>
            </div>
          </div>
        )}
      </SidebarInset>
    </SidebarProvider>
  );
}
