import { MapPin, Mail, Phone, Megaphone } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "./ui/button";

export function Footer() {
  return (
    <footer className="border-t bg-muted/30 mt-20">
      <div className="container px-4 py-12">
        {/* Call to Action */}
        <div className="bg-gradient-hero text-white rounded-lg p-8 mb-12 text-center">
          <Megaphone className="h-12 w-12 mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-2">Anuncie seu comércio aqui</h3>
          <p className="mb-6 opacity-90">
            Apareça no guia de Itambé e alcance mais clientes
          </p>
          <Link to="/anunciar">
            <Button size="lg" variant="secondary">
              Começar agora
            </Button>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 font-bold text-lg mb-4">
              <MapPin className="h-5 w-5 text-primary" />
              <span>Itambé Fácil</span>
            </div>
            <p className="text-sm text-muted-foreground">
              O guia inteligente da sua cidade. Encontre tudo em Itambé de forma
              rápida e simples.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Links Rápidos</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Comer & Beber</li>
              <li>Lojas</li>
              <li>Serviços</li>
              <li>Promoções</li>
              <li>Eventos</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Contato</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>(33) 99999-9999</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>contato@itambefacil.com.br</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2025 Itambé Fácil. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
