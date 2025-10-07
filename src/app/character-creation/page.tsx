
'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { characterClasses, originStories } from '@/lib/game-data';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { cn } from '@/lib/utils';

const formSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  gender: z.enum(['male', 'female'], {
    required_error: 'Please select a gender.',
  }),
  class: z.string({
    required_error: 'Please select a class for your character.',
  }),
  origin: z.string({
    required_error: 'Please select an origin for your character.',
  }),
});

export default function CharacterCreationPage() {
  const router = useRouter();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      gender: 'female',
    },
  });

  const [originApi, setOriginApi] = useState<CarouselApi>();
  const [currentOrigin, setCurrentOrigin] = useState(0);

  const [classApi, setClassApi] = useState<CarouselApi>();
  const [currentClass, setCurrentClass] = useState(0);

  useEffect(() => {
    if (!originApi) {
      return;
    }

    setCurrentOrigin(originApi.selectedScrollSnap());
    if (originStories.length > 0) {
      form.setValue('origin', originStories[0].id);
    }

    const onSelect = () => {
      const selectedIndex = originApi.selectedScrollSnap();
      setCurrentOrigin(selectedIndex);
      form.setValue('origin', originStories[selectedIndex].id);
    };

    originApi.on('select', onSelect);

    return () => {
      originApi.off('select', onSelect);
    };
  }, [originApi, form]);

  useEffect(() => {
    if (!classApi) {
      return;
    }

    setCurrentClass(classApi.selectedScrollSnap());
    if (characterClasses.length > 0) {
      form.setValue('class', characterClasses[0].id);
    }

    const onSelect = () => {
      const selectedIndex = classApi.selectedScrollSnap();
      setCurrentClass(selectedIndex);
      form.setValue('class', characterClasses[selectedIndex].id);
    };

    classApi.on('select', onSelect);

    return () => {
      classApi.off('select', onSelect);
    };
  }, [classApi, form]);


  function onSubmit(values: z.infer<typeof formSchema>) {
    localStorage.setItem('character', JSON.stringify(values));
    router.push('/play');
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle className="font-headline text-3xl">
            Create Your Character
          </CardTitle>
          <CardDescription>
            Define who you are before you set out on your journey.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Character Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Elara" {...field} />
                    </FormControl>
                    <FormDescription>
                      This is your character&apos;s name.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="gender"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel>Gender</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-1"
                      >
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="female" />
                          </FormControl>
                          <FormLabel className="font-normal">Female</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="male" />
                          </FormControl>
                          <FormLabel className="font-normal">Male</FormLabel>
                        </FormItem>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="class"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Class</FormLabel>
                    <FormDescription>
                      Your class defines your abilities and role in the world.
                    </FormDescription>
                    <Carousel setApi={setClassApi} className="w-full">
                      <CarouselContent>
                        {characterClasses.map((characterClass, index) => (
                          <CarouselItem
                            key={characterClass.id}
                            className="basis-full"
                          >
                            <div className="p-1">
                              <Card
                                className={cn(
                                  'transition-all',
                                  currentClass === index
                                    ? 'border-primary'
                                    : 'border-border',
                                )}
                              >
                                <CardContent className="flex flex-col items-center justify-center p-6 space-y-2">
                                  <span className="text-lg font-semibold">
                                    {characterClass.name}
                                  </span>
                                  <p className="text-sm text-center text-muted-foreground">
                                    {characterClass.description}
                                  </p>
                                </CardContent>
                              </Card>
                            </div>
                          </CarouselItem>
                        ))}
                      </CarouselContent>
                      <CarouselPrevious type="button" className="ml-4" />
                      <CarouselNext type="button" className="mr-4" />
                    </Carousel>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="origin"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Origin</FormLabel>
                     <FormDescription>
                      Your origin determines your starting point in the world.
                    </FormDescription>
                    <Carousel setApi={setOriginApi} className="w-full">
                      <CarouselContent>
                        {originStories.map((origin, index) => (
                          <CarouselItem
                            key={origin.id}
                            className="basis-full"
                          >
                            <div className="p-1">
                              <Card
                                className={cn(
                                  'transition-all',
                                  currentOrigin === index
                                    ? 'border-primary'
                                    : 'border-border',
                                )}
                              >
                                <CardContent className="flex flex-col items-center justify-center p-6 space-y-2">
                                  <span className="text-lg font-semibold">
                                    {origin.title}
                                  </span>
                                  <p className="text-sm text-center text-muted-foreground">
                                    {origin.description}
                                  </p>
                                </CardContent>
                              </Card>
                            </div>
                          </CarouselItem>
                        ))}
                      </CarouselContent>
                      <CarouselPrevious type="button" className="ml-4" />
                      <CarouselNext type="button" className="mr-4" />
                    </Carousel>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="flex justify-center">
                <Button type="submit">
                  Begin Your Journey
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
        <CardFooter>
          <p className="text-center text-sm text-muted-foreground">
            Your choices will shape the world to come.
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
