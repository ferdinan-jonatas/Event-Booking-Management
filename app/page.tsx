"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useQuery } from "convex/react";
import { CalendarCheck2, Filter, MapPin, Sparkles } from "lucide-react";
import { api } from "../convex/_generated/api";
import { EventCard } from "@/components/event-card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import Header from "@/components/header";

export default function Home() {
  const events = useQuery(api.events.get);
  console.log("Events:", events);
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("all");
  const [sort, setSort] = useState<"soonest" | "latest">("soonest");

  const now = useMemo(() => new Date(), []);

  const locationOptions = useMemo(() => {
    const unique = new Set<string>();
    events?.forEach((event) => unique.add(event.location));
    return Array.from(unique);
  }, [events]);

  const filteredEvents = useMemo(() => {
    if (!events) return [];

    const normalizedSearch = search.trim().toLowerCase();

    const upcomingOnly = events.filter((event) => {
      const parsed = new Date(event.date);
      if (Number.isNaN(parsed.getTime())) return true;
      return parsed >= now;
    });

    const matchSearch = (value: string) =>
      value.toLowerCase().includes(normalizedSearch);

    const scoped = upcomingOnly
      .filter((event) =>
        normalizedSearch
          ? matchSearch(event.name) ||
            matchSearch(event.location) ||
            matchSearch(event.description)
          : true
      )
      .filter((event) => (location === "all" ? true : event.location === location))
      .sort((a, b) => {
        const dateA = new Date(a.date).getTime();
        const dateB = new Date(b.date).getTime();

        if (Number.isNaN(dateA) || Number.isNaN(dateB)) return 0;
        return sort === "soonest" ? dateA - dateB : dateB - dateA;
      });

    return scoped;
  }, [events, location, now, search, sort]);

  const nextEventDate = filteredEvents[0]?.date
    ? new Date(filteredEvents[0].date).toLocaleDateString()
    : "TBD";

  const totalCount = events?.length ?? 0;
  const upcomingCount = filteredEvents.length;

  const isLoading = events === undefined;

  return (
    <div>
    <Header />
      <div className="relative isolate overflow-hidden bg-gradient-to-b from-primary/5 via-background to-background">
      <div className="absolute inset-x-0 top-[-10rem] -z-10 transform-gpu overflow-hidden blur-3xl" aria-hidden>
        <div className="relative left-1/2 aspect-[1108/632] w-[72rem] -translate-x-1/2 bg-gradient-to-r from-primary/30 via-secondary/40 to-primary/20 opacity-80" />
      </div>

      <main className="container mx-auto px-4 py-12 space-y-12">
        <section className="relative overflow-hidden rounded-3xl border bg-card/80 p-10 shadow-xl backdrop-blur">
          <div className="absolute -right-10 -top-10 h-56 w-56 rounded-full bg-primary/10 blur-3xl" aria-hidden />
          <div className="absolute -left-12 bottom-0 h-48 w-48 rounded-full bg-secondary/30 blur-3xl" aria-hidden />

          <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="space-y-4 max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
                <Sparkles className="h-4 w-4" />
                Discover what's happening next
              </div>
              <div className="space-y-3">
                <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
                  Find your next event, faster.
                </h1>
                <p className="text-lg text-muted-foreground">
                  Browse curated experiences, meet inspiring people, and never miss a moment. Filter by city, sort by date, and jump into what matters most.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button size="lg" className="shadow-md">
                  Explore events
                </Button>
                <Button size="lg" variant="outline">
                  Suggest an event
                </Button>
              </div>
            </div>

            <div className="grid w-full max-w-md grid-cols-2 gap-3 rounded-2xl border bg-background/80 p-4 shadow-md backdrop-blur md:w-72">
              <div className="space-y-1 rounded-xl bg-primary/5 p-4">
                <p className="text-sm text-muted-foreground">Upcoming</p>
                <p className="text-3xl font-semibold">{upcomingCount}</p>
                <p className="text-xs text-primary">Updated live</p>
              </div>
              <div className="space-y-1 rounded-xl bg-secondary/10 p-4">
                <p className="text-sm text-muted-foreground">Total listed</p>
                <p className="text-3xl font-semibold">{totalCount}</p>
                <p className="text-xs text-secondary-foreground">All events</p>
              </div>
              <div className="col-span-2 flex items-center justify-between rounded-xl border bg-card/70 p-4">
                <div>
                  <p className="text-sm text-muted-foreground">Next date</p>
                  <p className="text-base font-medium">{nextEventDate}</p>
                </div>
                <div className="flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                  <CalendarCheck2 className="h-4 w-4" />
                  Auto-sorted
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-6">
          <div className="flex flex-col gap-4 rounded-2xl border bg-card/80 p-6 shadow-sm backdrop-blur">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                <Filter className="h-4 w-4" />
                Interactive filters help you find the perfect event.
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">
                  {location === "all" ? "All locations" : location}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
              <div className="md:col-span-2">
                <Input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by name, city, or keywords"
                  aria-label="Search events"
                />
              </div>

              <Select value={location} onValueChange={setLocation}>
                <SelectTrigger className="w-full" aria-label="Filter by location">
                  <SelectValue placeholder="Filter by location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All locations</SelectItem>
                  {locationOptions.map((loc) => (
                    <SelectItem key={loc} value={loc}>
                      {loc}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={sort} onValueChange={(value) => setSort(value as typeof sort)}>
                <SelectTrigger className="w-full" aria-label="Sort events">
                  <SelectValue placeholder="Sort events" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="soonest">Soonest first</SelectItem>
                  <SelectItem value="latest">Latest first</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSearch("");
                  setLocation("all");
                  setSort("soonest");
                }}
              >
                Reset filters
              </Button>
              <p className="text-sm text-muted-foreground">
                Showing {filteredEvents.length} of {upcomingCount || 0} upcoming events
              </p>
            </div>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-64 animate-pulse rounded-2xl border bg-card/60"
                />
              ))}
            </div>
          ) : filteredEvents.length ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredEvents.map((event) => (
                <EventCard key={event._id} event={event} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center gap-3 rounded-2xl border bg-card/70 p-10 text-center">
              <Sparkles className="h-10 w-10 text-primary" />
              <p className="text-lg font-semibold">No events match your filters</p>
              <p className="text-sm text-muted-foreground">
                Try clearing the search or picking another city to see more events.
              </p>
              <Button variant="outline" onClick={() => setSearch("")}>Clear search</Button>
            </div>
          )}
        </section>
      </main>
    </div>
    </div>
  );
}