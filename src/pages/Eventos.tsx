import { useQuery } from "@tanstack/react-query";
import { EventCard } from "@/components/EventCard";
import { SkeletonList } from "@/components/SkeletonList";
import { SearchBar } from "@/components/SearchBar";
import { getEvents } from "@/lib/mockApi";
import { Calendar } from "lucide-react";

export default function Eventos() {
  const { data: events, isLoading } = useQuery({
    queryKey: ["events"],
    queryFn: getEvents,
  });

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-r from-secondary/10 to-primary/10 py-12 px-4">
        <div className="container mx-auto text-center space-y-4">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Calendar className="h-10 w-10 text-secondary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold">Eventos</h1>
          <p className="text-xl text-muted-foreground">
            Não perca nenhum evento em Itambé
          </p>
          <div className="mt-6">
            <SearchBar />
          </div>
        </div>
      </section>

      {/* Events List */}
      <section className="container mx-auto px-4 py-12">
        <div className="mb-6">
          <h2 className="text-2xl font-bold">Eventos de hoje e da semana</h2>
          <p className="text-muted-foreground">
            {events?.length || 0} eventos programados
          </p>
        </div>

        {isLoading ? (
          <SkeletonList count={6} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events?.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
