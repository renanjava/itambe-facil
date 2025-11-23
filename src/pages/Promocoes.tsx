import { useQuery } from "@tanstack/react-query";
import { PromotionCard } from "@/components/PromotionCard";
import { SkeletonList } from "@/components/SkeletonList";
import { SearchBar } from "@/components/SearchBar";
import { getPromotions } from "@/lib/mockApi";
import { Tag } from "lucide-react";

export default function Promocoes() {
  const { data: promotions, isLoading } = useQuery({
    queryKey: ["promotions"],
    queryFn: getPromotions,
  });

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-r from-destructive/10 to-primary/10 py-12 px-4">
        <div className="container mx-auto text-center space-y-4">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Tag className="h-10 w-10 text-destructive" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold">Promoções</h1>
          <p className="text-xl text-muted-foreground">
            As melhores ofertas de Itambé em um só lugar
          </p>
          <div className="mt-6">
            <SearchBar />
          </div>
        </div>
      </section>

      {/* Promotions List */}
      <section className="container mx-auto px-4 py-12">
        <div className="mb-6">
          <h2 className="text-2xl font-bold">Promoções de hoje</h2>
          <p className="text-muted-foreground">
            {promotions?.length || 0} promoções ativas
          </p>
        </div>

        {isLoading ? (
          <SkeletonList count={6} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {promotions?.map((promotion) => (
              <PromotionCard key={promotion.id} promotion={promotion} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
