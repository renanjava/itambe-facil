import { useQuery } from "@tanstack/react-query";
import { CategoryCard } from "@/components/CategoryCard";
import { BusinessCard } from "@/components/BusinessCard";
import { SearchBar } from "@/components/SearchBar";
import { SkeletonList } from "@/components/SkeletonList";
import {
  Utensils,
  Store,
  Wrench,
  Tag,
  Calendar,
  Moon,
  MapPin,
  Megaphone,
} from "lucide-react";
import { getPopularPlaces } from "@/lib/mockApi";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import type { Business } from "@/mocks/data";

export default function Home() {
  const [selectedBusiness, setSelectedBusiness] = useState<Business | null>(null);

  const { data: popularPlaces, isLoading } = useQuery({
    queryKey: ["popular-places"],
    queryFn: getPopularPlaces,
  });

  const categories = [
    { title: "Quero sair hoje à noite", icon: Moon, href: "/eventos", gradient: true },
    { title: "Quero comer agora", icon: Utensils, href: "/comer", gradient: true },
    { title: "Lojas", icon: Store, href: "/lojas" },
    { title: "Serviços", icon: Wrench, href: "/servicos" },
    { title: "Promoções de hoje", icon: Tag, href: "/promocoes" },
    { title: "Eventos de hoje", icon: Calendar, href: "/eventos" },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-hero text-white py-20 px-4">
        <div className="container mx-auto text-center space-y-6">
          <div className="flex items-center justify-center gap-2 mb-4">
            <MapPin className="h-12 w-12" />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">
            Bem-vindo ao Itambé Fácil
          </h1>
          <p className="text-xl md:text-2xl opacity-90 max-w-2xl mx-auto">
            O guia inteligente da sua cidade
          </p>
          <div className="mt-8">
            <SearchBar />
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="container mx-auto px-4 py-12">
        <div className="bg-gradient-hero text-white rounded-lg p-8 md:p-12 text-center">
          <Megaphone className="h-16 w-16 mx-auto mb-4" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Anuncie seu comércio aqui
          </h2>
          <p className="text-lg md:text-xl opacity-90 mb-6 max-w-2xl mx-auto">
            Apareça no guia de Itambé e alcance mais clientes na sua cidade
          </p>
          <Link to="/anunciar">
            <Button size="lg" variant="secondary">
              Começar agora
            </Button>
          </Link>
        </div>
      </section>

      {/* Categories Section */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold mb-8 text-center">
          O que você procura hoje?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <CategoryCard key={category.title} {...category} />
          ))}
        </div>
      </section>

      {/* Popular Places Section */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold mb-8">Locais populares</h2>
        {isLoading ? (
          <SkeletonList count={6} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularPlaces?.map((place) => (
              <BusinessCard
                key={place.id}
                business={place}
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
