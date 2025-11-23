import { useQuery } from "@tanstack/react-query";
import { BusinessCard } from "@/components/BusinessCard";
import { SkeletonList } from "@/components/SkeletonList";
import { SearchBar } from "@/components/SearchBar";
import { getRestaurants } from "@/lib/mockApi";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Business } from "@/mocks/data";
import { Utensils, Filter } from "lucide-react";

export default function Comer() {
  const [selectedBusiness, setSelectedBusiness] = useState<Business | null>(null);
  const [filterOpen, setFilterOpen] = useState(false);

  const { data: restaurants, isLoading } = useQuery({
    queryKey: ["restaurants"],
    queryFn: getRestaurants,
  });

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-r from-primary/10 to-secondary/10 py-12 px-4">
        <div className="container mx-auto text-center space-y-4">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Utensils className="h-10 w-10 text-primary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold">Comer & Beber</h1>
          <p className="text-xl text-muted-foreground">
            Descubra os melhores lugares para saborear
          </p>
          <div className="mt-6">
            <SearchBar />
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="container mx-auto px-4 py-6">
        <div className="flex flex-wrap gap-3 items-center justify-between">
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-white transition-colors">
              Aberto agora
            </Badge>
            <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-white transition-colors">
              $
            </Badge>
            <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-white transition-colors">
              $$
            </Badge>
            <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-white transition-colors">
              $$$
            </Badge>
          </div>
          <Button variant="outline" size="sm" onClick={() => setFilterOpen(!filterOpen)}>
            <Filter className="h-4 w-4 mr-2" />
            Mais Filtros
          </Button>
        </div>
      </section>

      {/* Restaurants List */}
      <section className="container mx-auto px-4 pb-12">
        {isLoading ? (
          <SkeletonList count={6} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {restaurants?.map((restaurant) => (
              <BusinessCard
                key={restaurant.id}
                business={restaurant}
                onSelect={setSelectedBusiness}
              />
            ))}
          </div>
        )}
      </section>

      {/* Business Details Modal */}
      <Dialog open={!!selectedBusiness} onOpenChange={() => setSelectedBusiness(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{selectedBusiness?.name}</DialogTitle>
          </DialogHeader>
          {selectedBusiness && (
            <div className="space-y-4">
              <img
                src={selectedBusiness.image}
                alt={selectedBusiness.name}
                className="w-full h-64 object-cover rounded-lg"
              />
              <div>
                <h3 className="font-semibold mb-2">Sobre</h3>
                <p className="text-muted-foreground">{selectedBusiness.description}</p>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="font-semibold">Categoria</p>
                  <p className="text-muted-foreground">{selectedBusiness.category}</p>
                </div>
                <div>
                  <p className="font-semibold">Avaliação</p>
                  <p className="text-muted-foreground">⭐ {selectedBusiness.rating}</p>
                </div>
                <div>
                  <p className="font-semibold">Horário</p>
                  <p className="text-muted-foreground">{selectedBusiness.hours}</p>
                </div>
                <div>
                  <p className="font-semibold">Faixa de preço</p>
                  <p className="text-muted-foreground">{selectedBusiness.priceRange}</p>
                </div>
              </div>
              <div>
                <p className="font-semibold mb-1">Endereço</p>
                <p className="text-muted-foreground">{selectedBusiness.address}</p>
              </div>
              <div>
                <p className="font-semibold mb-1">Contato</p>
                <p className="text-muted-foreground">{selectedBusiness.phone}</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
