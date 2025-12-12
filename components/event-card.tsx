import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Doc } from "@/convex/_generated/dataModel";
import { CalendarIcon, MapPinIcon, ClockIcon, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EventCardProps {
  event: Doc<"events">;
}

export function EventCard({ event }: EventCardProps) {
  const eventDate = new Date(event.date);
  const hasValidDate = !Number.isNaN(eventDate.getTime());
  const timeUntil = hasValidDate
    ? Math.max(0, Math.ceil((eventDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24)))
    : null;

  return (
    <Card className="group flex h-full flex-col overflow-hidden border bg-card/80 shadow-sm transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg">
      <div className="h-1 w-full bg-gradient-to-r from-primary via-secondary to-primary" aria-hidden />
      <div className="px-6 pt-4">
        <div className="flex items-center gap-4">
          <div
            className="flex h-14 w-14 flex-col items-center justify-center rounded-lg bg-gradient-to-br from-primary to-secondary text-white shadow"
            aria-hidden
          >
            <span className="text-xs font-medium">
              {hasValidDate
                ? eventDate.toLocaleString(undefined, { month: "short" }).toUpperCase()
                : "TBA"}
            </span>
            <span className="text-lg font-semibold leading-none">
              {hasValidDate ? eventDate.getDate() : "-"}
            </span>
          </div>
          <div className="flex-1">
            <CardTitle className="leading-tight text-lg">{event.name}</CardTitle>
            <CardDescription className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              <CalendarIcon className="h-4 w-4" />
              <span>{hasValidDate ? eventDate.toLocaleDateString() : "Date TBA"}</span>
              {timeUntil !== null && (
                <span className="ml-2 rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                  {timeUntil === 0 ? "Today" : `In ${timeUntil} day${timeUntil === 1 ? "" : "s"}`}
                </span>
              )}
            </CardDescription>
          </div>
        </div>
      </div>
      <CardContent className="flex-grow space-y-4 px-6">
        <p className="text-sm text-muted-foreground line-clamp-4">{event.description}</p>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <MapPinIcon className="h-4 w-4" />
            <span>{event.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <ClockIcon className="h-4 w-4" />
            <span>{hasValidDate ? eventDate.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "Time TBA"}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="gap-3">
        <Button className="flex-1" variant="default">
          View Details
        </Button>
        <Button className="w-10 p-0" variant="ghost" aria-label="Share">
          <Share2 className="h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}
