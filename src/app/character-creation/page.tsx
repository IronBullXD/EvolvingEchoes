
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
  gender: z.enum(['male', 'female', 'non-binary'], {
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
    <div className="flex min-h-screen items-center justify-center bg-background p-4 font-body">
      <div className="w-full max-w-6xl">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 md:gap-12">

              {/* Left Column */}
              <div className="space-y-8 flex flex-col justify-center">
                  <div className="text-center md:text-left">
                    <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tighter text-foreground">
                      Create Your Character
                    </h1>
                    <p className="text-lg text-muted-foreground mt-2">
                      Define who you are before you set out on your journey.
                    </p>
                  </div>
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-lg">Character Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Elara" {...field} className="py-6 text-lg max-w-sm"/>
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
                      <FormItem className="space-y-4">
                        <FormLabel className="text-lg">Gender</FormLabel>
                         <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="flex items-center space-x-6 pt-2"
                          >
                            <FormItem className="flex items-center space-x-3 space-y-0">
                              <FormControl>
                                <RadioGroupItem value="female" id="female" />
                              </FormControl>
                              <Label htmlFor="female" className="text-base font-normal cursor-pointer">Female</Label>
                            </FormItem>
                            <FormItem className="flex items-center space-x-3 space-y-0">
                              <FormControl>
                                <RadioGroupItem value="male" id="male"/>
                              </FormControl>
                              <Label htmlFor="male" className="text-base font-normal cursor-pointer">Male</Label>
                            </FormItem>
                            <FormItem className="flex items-center space-x-3 space-y-0">
                              <FormControl>
                                <RadioGroupItem value="non-binary" id="non-binary" />
                              </FormControl>
                              <Label htmlFor="non-binary" className="text-base font-normal cursor-pointer">Non-binary</Label>
                            </FormItem>
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="flex justify-center md:justify-start pt-8">
                    <Button type="submit" size="lg" className="text-lg px-10 py-7 shadow-lg hover:shadow-primary/50 transition-shadow">
                      Begin Your Journey
                    </Button>
                  </div>
              </div>

              {/* Right Column */}
              <div className="space-y-8 mt-12 md:mt-0">
                <FormField
                  control={form.control}
                  name="class"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-lg">Class</FormLabel>
                      <FormDescription>
                        Your class defines your abilities and role in the world.
                      </FormDescription>
                      <Carousel setApi={setClassApi} className="w-full">
                        <CarouselContent>
                          {characterClasses.map((characterClass, index) => (
                            <CarouselItem
                              key={characterClass.id}
                              className="basis-full md:basis-1/2 lg:basis-1/2"
                            >
                              <div className="p-1">
                                <Card
                                  className={cn(
                                    'transition-all border-2',
                                    currentClass === index
                                      ? 'border-primary shadow-primary/30 shadow-lg'
                                      : 'border-border',
                                  )}
                                >
                                  <CardContent className="flex flex-col items-center justify-center p-6 space-y-2 aspect-square">
                                    <span className="text-xl font-semibold font-headline">
                                      {characterClass.name}
                                    </span>
                                    <p className="text-sm text-center text-muted-foreground grow">
                                      {characterClass.description}
                                    </p>
                                  </CardContent>
                                </Card>
                              </div>
                            </CarouselItem>
                          ))}
                        </CarouselContent>
                        <CarouselPrevious type="button" className="-left-4" />
                        <CarouselNext type="button" className="-right-4"/>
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
                      <FormLabel className="text-lg">Origin</FormLabel>
                      <FormDescription>
                        Your origin determines your starting point in the world.
                      </FormDescription>
                      <Carousel setApi={setOriginApi} className="w-full">
                        <CarouselContent>
                          {originStories.map((origin, index) => (
                            <CarouselItem
                              key={origin.id}
                              className="basis-full md:basis-1/2 lg:basis-1/2"
                            >
                              <div className="p-1">
                                <Card
                                  className={cn(
                                    'transition-all border-2',
                                    currentOrigin === index
                                      ? 'border-primary shadow-primary/30 shadow-lg'
                                      : 'border-border',
                                  )}
                                >
                                  <CardContent className="flex flex-col items-center justify-center p-6 space-y-2 aspect-square">
                                    <span className="text-xl font-semibold font-headline text-center">
                                      {origin.title}
                                    </span>
                                    <p className="text-sm text-center text-muted-foreground grow">
                                      {origin.description}
                                    </p>
                                  </CardContent>
                                </Card>
                              </div>
                            </CarouselItem>
                          ))}
                        </CarouselContent>
                        <CarouselPrevious type="button" className="-left-4" />
                        <CarouselNext type="button" className="-right-4" />
                      </Carousel>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </form>
          </Form>
        </div>
    </div>
  );
}
