import { Card, CardContent, CardFooter, CardHeader } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { MapPin, Phone, Clock, Star } from "lucide-react";
import type { Business } from "@/mocks/data";

interface BusinessCardProps {
  business: Business;
  onSelect?: (business: Business) => void;
}

export function BusinessCard({ business, onSelect }: BusinessCardProps) {
  const openWhatsApp = () => {
    window.open(`https://wa.me/${business.whatsapp}`, "_blank");
  };

  return (
    <Card className="group cursor-pointer transition-all duration-300 hover:shadow-hover overflow-hidden">
      <div className="relative h-48 overflow-hidden">
        <img
          src={business.image}
          alt={business.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        {business.isOpen && (
          <Badge className="absolute top-3 right-3 bg-secondary">Aberto</Badge>
        )}
      </div>
      
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-bold text-lg">{business.name}</h3>
            <p className="text-sm text-muted-foreground">{business.category}</p>
          </div>
          <div className="flex items-center gap-1 text-sm">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span className="font-semibold">{business.rating}</span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-2">
        <p className="text-sm text-muted-foreground line-clamp-2">
          {business.description}
        </p>
        
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4" />
          <span className="line-clamp-1">{business.address}</span>
        </div>

        {business.hours && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>{business.hours}</span>
          </div>
        )}

        <div className="flex items-center gap-2">
          <Badge variant="outline">{business.priceRange}</Badge>
        </div>
      </CardContent>

      <CardFooter className="gap-2">
        <Button
          variant="outline"
          size="sm"
          className="flex-1"
          onClick={() => onSelect?.(business)}
        >
          Ver Detalhes
        </Button>
        <Button size="sm" className="flex-1" onClick={openWhatsApp}>
          <Phone className="h-4 w-4 mr-1" />
          WhatsApp
        </Button>
      </CardFooter>
    </Card>
  );
}
