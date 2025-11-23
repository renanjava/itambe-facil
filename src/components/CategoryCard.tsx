import { Link } from "react-router-dom";
import { Card, CardContent } from "./ui/card";
import { LucideIcon } from "lucide-react";

interface CategoryCardProps {
  title: string;
  icon: LucideIcon;
  href: string;
  gradient?: boolean;
}

export function CategoryCard({ title, icon: Icon, href, gradient }: CategoryCardProps) {
  return (
    <Link to={href}>
      <Card className="group cursor-pointer transition-all duration-300 hover:shadow-hover hover:scale-105 overflow-hidden">
        <CardContent className={`p-6 flex flex-col items-center justify-center gap-4 min-h-[140px] ${
          gradient ? "bg-gradient-hero text-white" : ""
        }`}>
          <Icon className="h-10 w-10 transition-transform group-hover:scale-110" />
          <p className="text-center font-semibold text-lg">{title}</p>
        </CardContent>
      </Card>
    </Link>
  );
}
