import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { CreditCard, Check } from "lucide-react";

const ITAMBE_CEP_PREFIX = "35460";

export default function AnunciarNegocio() {
  const navigate = useNavigate();
  const [showPayment, setShowPayment] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    description: "",
    address: "",
    cep: "",
    phone: "",
    hours: "",
    priceRange: "",
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const validateCEP = (cep: string): boolean => {
    const cleanCEP = cep.replace(/\D/g, "");
    return cleanCEP.startsWith(ITAMBE_CEP_PREFIX);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validações
    if (!formData.name || !formData.category || !formData.description || !formData.cep) {
      toast({
        title: "Campos obrigatórios",
        description: "Por favor, preencha todos os campos obrigatórios.",
        variant: "destructive",
      });
      return;
    }

    if (!validateCEP(formData.cep)) {
      toast({
        title: "CEP inválido",
        description: "Apenas CEPs de Itambé são aceitos (35460-XXX).",
        variant: "destructive",
      });
      return;
    }

    // Abrir modal de pagamento
    setShowPayment(true);
  };

  const handlePayment = async () => {
    setIsProcessing(true);
    
    // Simular processamento de pagamento
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsProcessing(false);
    setShowPayment(false);
    
    toast({
      title: "Pagamento aprovado! 🎉",
      description: "Seu anúncio foi criado e já está visível no Itambé Fácil!",
    });

    // Simular delay e redirecionar para home
    setTimeout(() => {
      navigate("/");
    }, 1500);
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl">Anuncie seu comércio aqui</CardTitle>
            <CardDescription>
              Preencha os dados do seu negócio e apareça no guia de Itambé
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">Nome do negócio *</Label>
                <Input
                  id="name"
                  placeholder="Ex: Restaurante do João"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="category">Categoria *</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) => handleInputChange("category", value)}
                  required
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione uma categoria" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="restaurante">Restaurante</SelectItem>
                    <SelectItem value="bar">Bar</SelectItem>
                    <SelectItem value="lanchonete">Lanchonete</SelectItem>
                    <SelectItem value="pizzaria">Pizzaria</SelectItem>
                    <SelectItem value="loja">Loja</SelectItem>
                    <SelectItem value="servico">Serviço</SelectItem>
                    <SelectItem value="mercado">Mercado</SelectItem>
                    <SelectItem value="farmacia">Farmácia</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Descrição *</Label>
                <Textarea
                  id="description"
                  placeholder="Descreva seu negócio..."
                  value={formData.description}
                  onChange={(e) => handleInputChange("description", e.target.value)}
                  rows={4}
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="cep">CEP *</Label>
                  <Input
                    id="cep"
                    placeholder="35460-000"
                    value={formData.cep}
                    onChange={(e) => handleInputChange("cep", e.target.value)}
                    maxLength={9}
                    required
                  />
                  <p className="text-xs text-muted-foreground">
                    Apenas CEPs de Itambé são aceitos
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Telefone/WhatsApp</Label>
                  <Input
                    id="phone"
                    placeholder="(33) 99999-9999"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Endereço</Label>
                <Input
                  id="address"
                  placeholder="Rua, número, bairro"
                  value={formData.address}
                  onChange={(e) => handleInputChange("address", e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="hours">Horário de funcionamento</Label>
                  <Input
                    id="hours"
                    placeholder="Seg-Sex: 8h-18h"
                    value={formData.hours}
                    onChange={(e) => handleInputChange("hours", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="priceRange">Faixa de preço</Label>
                  <Select
                    value={formData.priceRange}
                    onValueChange={(value) => handleInputChange("priceRange", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="$">$ - Econômico</SelectItem>
                      <SelectItem value="$$">$$ - Moderado</SelectItem>
                      <SelectItem value="$$$">$$$ - Alto</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex gap-4">
                <Button type="submit" size="lg" className="flex-1">
                  <CreditCard className="mr-2 h-4 w-4" />
                  Realizar anúncio
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={() => navigate("/")}
                >
                  Cancelar
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Payment Modal */}
      <Dialog open={showPayment} onOpenChange={setShowPayment}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Finalizar pagamento</DialogTitle>
            <DialogDescription>
              Valor do anúncio: R$ 29,90/mês
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="p-6 bg-muted rounded-lg text-center">
              <CreditCard className="h-16 w-16 mx-auto mb-4 text-primary" />
              <p className="text-sm text-muted-foreground mb-4">
                Ambiente de demonstração - Pagamento simulado
              </p>
              <p className="font-semibold text-2xl">R$ 29,90</p>
              <p className="text-sm text-muted-foreground">Anúncio mensal</p>
            </div>

            <Button
              onClick={handlePayment}
              disabled={isProcessing}
              className="w-full"
              size="lg"
            >
              {isProcessing ? (
                <>Processando pagamento...</>
              ) : (
                <>
                  <Check className="mr-2 h-4 w-4" />
                  Confirmar pagamento
                </>
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
