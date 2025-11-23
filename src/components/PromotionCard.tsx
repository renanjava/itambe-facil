import { Card, CardContent, CardFooter, CardHeader } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Calendar, Tag } from "lucide-react";
import type { Promotion } from "@/mocks/data";

interface PromotionCardProps {
  promotion: Promotion;
}

export function PromotionCard({ promotion }: PromotionCardProps) {
  return (
    <Card className="group cursor-pointer transition-all duration-300 hover:shadow-hover overflow-hidden">
      <div className="relative h-48 overflow-hidden">
        <img
          src={promotion.image}
          alt={promotion.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <Badge className="absolute top-3 right-3 bg-destructive text-white font-bold">
          {promotion.discount}
        </Badge>
      </div>

      <CardHeader>
        <h3 className="font-bold text-lg">{promotion.title}</h3>
        <p className="text-sm text-muted-foreground">{promotion.businessName}</p>
      </CardHeader>

      <CardContent className="space-y-3">
        <p className="text-sm">{promotion.description}</p>
        
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="h-4 w-4" />
          <span>Válido até {new Date(promotion.validUntil).toLocaleDateString("pt-BR")}</span>
        </div>
      </CardContent>

      <CardFooter>
        <Button className="w-full">
          <Tag className="h-4 w-4 mr-2" />
          Ver Promoção
        </Button>
      </CardFooter>
    </Card>
  );
}
