"use client";

import {
  Activity,
  ArrowUpRight,
  CalendarDays,
  ChevronRight,
  Clock3,
  Dumbbell,
  Flame,
  Footprints,
  Target,
  Utensils,
  Weight,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";

const meals = [
  {
    name: "Breakfast",
    time: "08:00 AM",
    calories: 520,
    status: "completed",
  },
  {
    name: "Morning Snack",
    time: "11:00 AM",
    calories: 180,
    status: "completed",
  },
  {
    name: "Lunch",
    time: "02:00 PM",
    calories: 650,
    status: "upcoming",
  },
  {
    name: "Afternoon Snack",
    time: "05:00 PM",
    calories: 180,
    status: "upcoming",
  },
  {
    name: "Dinner",
    time: "08:00 PM",
    calories: 550,
    status: "upcoming",
  },
];

const activity = [
  { day: "Mon", value: 85 },
  { day: "Tue", value: 60 },
  { day: "Wed", value: 100 },
  { day: "Thu", value: 45 },
  { day: "Fri", value: 75 },
  { day: "Sat", value: 30 },
  { day: "Sun", value: 0 },
];

export default function Home() {
  const calorieGoal = 2200;
  const caloriesConsumed = 1350;
  const calorieProgress = Math.round(
    (caloriesConsumed / calorieGoal) * 100
  );

  return (
    <main className="min-h-screen bg-muted/40">
      <div className="mx-auto max-w-7xl space-y-6 p-6 lg:p-8">
        {/* Header */}
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-muted-foreground">
              Monday, August 17, 2026
            </p>

            <h1 className="mt-1 text-3xl font-bold tracking-tight">
              Good morning, Carlos 👋
            </h1>

            <p className="mt-1 text-muted-foreground">
              Here&apos;s your health and training overview for today.
            </p>
          </div>

          <Button>
            <Dumbbell className="mr-2 h-4 w-4" />
            Start workout
          </Button>
        </header>

        {/* Main statistics */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">
                    Calories
                  </p>

                  <p className="mt-2 text-2xl font-bold">
                    {caloriesConsumed.toLocaleString()}
                  </p>

                  <p className="text-xs text-muted-foreground">
                    of {calorieGoal.toLocaleString()} kcal
                  </p>
                </div>

                <div className="rounded-full bg-orange-100 p-3 text-orange-600 dark:bg-orange-950">
                  <Flame className="h-5 w-5" />
                </div>
              </div>

              <Progress
                value={calorieProgress}
                className="mt-4 h-2"
              />
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">
                    Current weight
                  </p>

                  <p className="mt-2 text-2xl font-bold">
                    82.4 kg
                  </p>

                  <p className="flex items-center gap-1 text-xs text-emerald-600">
                    <ArrowUpRight className="h-3 w-3" />
                    0.8 kg this month
                  </p>
                </div>

                <div className="rounded-full bg-blue-100 p-3 text-blue-600 dark:bg-blue-950">
                  <Weight className="h-5 w-5" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">
                    Training
                  </p>

                  <p className="mt-2 text-2xl font-bold">
                    4 / 5
                  </p>

                  <p className="text-xs text-muted-foreground">
                    sessions this week
                  </p>
                </div>

                <div className="rounded-full bg-violet-100 p-3 text-violet-600 dark:bg-violet-950">
                  <Activity className="h-5 w-5" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">
                    Daily goal
                  </p>

                  <p className="mt-2 text-2xl font-bold">
                    68%
                  </p>

                  <p className="text-xs text-muted-foreground">
                    overall completion
                  </p>
                </div>

                <div className="rounded-full bg-green-100 p-3 text-green-600 dark:bg-green-950">
                  <Target className="h-5 w-5" />
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Main dashboard */}
        <section className="grid gap-6 lg:grid-cols-3">
          {/* Today's workout */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Today&apos;s workout</CardTitle>

                  <p className="mt-1 text-sm text-muted-foreground">
                    Upper Body · 60 min
                  </p>
                </div>

                <Badge variant="secondary">
                  Scheduled
                </Badge>
              </div>
            </CardHeader>

            <CardContent>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-lg border p-4">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Dumbbell className="h-4 w-4" />
                    <span className="text-sm">Exercises</span>
                  </div>

                  <p className="mt-2 text-2xl font-semibold">
                    6
                  </p>
                </div>

                <div className="rounded-lg border p-4">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock3 className="h-4 w-4" />
                    <span className="text-sm">Duration</span>
                  </div>

                  <p className="mt-2 text-2xl font-semibold">
                    60 min
                  </p>
                </div>

                <div className="rounded-lg border p-4">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Footprints className="h-4 w-4" />
                    <span className="text-sm">Cardio</span>
                  </div>

                  <p className="mt-2 text-2xl font-semibold">
                    15 min
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between rounded-lg bg-muted p-4">
                <div>
                  <p className="font-medium">
                    Next session
                  </p>

                  <p className="text-sm text-muted-foreground">
                    Today at 6:00 PM
                  </p>
                </div>

                <Button variant="outline">
                  View workout
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Daily calories */}
          <Card>
            <CardHeader>
              <CardTitle>Daily nutrition</CardTitle>
            </CardHeader>

            <CardContent>
              <div className="flex items-center justify-center py-4">
                <div className="relative flex h-40 w-40 items-center justify-center rounded-full border-[12px] border-muted">
                  <div className="text-center">
                    <p className="text-3xl font-bold">
                      {calorieProgress}%
                    </p>

                    <p className="text-xs text-muted-foreground">
                      completed
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    Consumed
                  </span>

                  <span className="font-medium">
                    1,350 kcal
                  </span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    Remaining
                  </span>

                  <span className="font-medium">
                    850 kcal
                  </span>
                </div>
              </div>

              <Button className="mt-5 w-full" variant="outline">
                <Utensils className="mr-2 h-4 w-4" />
                View diet
              </Button>
            </CardContent>
          </Card>
        </section>

        {/* Bottom section */}
        <section className="grid gap-6 lg:grid-cols-3">
          {/* Meals */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Today&apos;s meals</CardTitle>

                <Button variant="ghost" size="sm">
                  View diet
                  <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              </div>
            </CardHeader>

            <CardContent>
              <div className="space-y-4">
                {meals.map((meal, index) => (
                  <div key={meal.name}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-9 w-9 items-center justify-center rounded-full ${
                            meal.status === "completed"
                              ? "bg-primary/10 text-primary"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          <Utensils className="h-4 w-4" />
                        </div>

                        <div>
                          <p className="font-medium">
                            {meal.name}
                          </p>

                          <p className="text-xs text-muted-foreground">
                            {meal.time}
                          </p>
                        </div>
                      </div>

                      <div className="text-right">
                        <p className="text-sm font-medium">
                          {meal.calories} kcal
                        </p>

                        <p className="text-xs text-muted-foreground">
                          {meal.status === "completed"
                            ? "Completed"
                            : "Upcoming"}
                        </p>
                      </div>
                    </div>

                    {index < meals.length - 1 && (
                      <Separator className="mt-4" />
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Reminders */}
          <Card>
            <CardHeader>
              <CardTitle>Upcoming reminders</CardTitle>
            </CardHeader>

            <CardContent className="space-y-5">
              <div className="flex gap-3">
                <div className="rounded-lg bg-primary/10 p-2 text-primary">
                  <Dumbbell className="h-4 w-4" />
                </div>

                <div>
                  <p className="text-sm font-medium">
                    Workout
                  </p>

                  <p className="text-xs text-muted-foreground">
                    Today · 6:00 PM
                  </p>
                </div>
              </div>

              <Separator />

              <div className="flex gap-3">
                <div className="rounded-lg bg-primary/10 p-2 text-primary">
                  <Utensils className="h-4 w-4" />
                </div>

                <div>
                  <p className="text-sm font-medium">
                    Dinner
                  </p>

                  <p className="text-xs text-muted-foreground">
                    Today · 8:00 PM
                  </p>
                </div>
              </div>

              <Separator />

              <div className="flex gap-3">
                <div className="rounded-lg bg-primary/10 p-2 text-primary">
                  <CalendarDays className="h-4 w-4" />
                </div>

                <div>
                  <p className="text-sm font-medium">
                    Nutrition consultation
                  </p>

                  <p className="text-xs text-muted-foreground">
                    Friday · 10:00 AM
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Weekly activity */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Weekly activity</CardTitle>

                <p className="mt-1 text-sm text-muted-foreground">
                  Training completion this week
                </p>
              </div>

              <Badge variant="outline">
                4 sessions
              </Badge>
            </div>
          </CardHeader>

          <CardContent>
            <div className="grid grid-cols-7 gap-3">
              {activity.map((item) => (
                <div
                  key={item.day}
                  className="flex flex-col items-center gap-2"
                >
                  <div className="flex h-32 w-full items-end justify-center rounded-md bg-muted">
                    <div
                      className="w-full rounded-md bg-primary transition-all"
                      style={{
                        height: `${item.value}%`,
                      }}
                    />
                  </div>

                  <span className="text-xs text-muted-foreground">
                    {item.day}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}