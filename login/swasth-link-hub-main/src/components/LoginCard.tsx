import { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface LoginCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  onClick: () => void;
  variant?: "user" | "doctor" | "pharmacist" | "official";
}

const LoginCard = ({ title, description, icon: Icon, onClick, variant = "user" }: LoginCardProps) => {
  const variantStyles = {
    user: "bg-healthcare-primary hover:bg-healthcare-primary/90 text-white shadow-[0_8px_30px_rgb(0,0,0,0.12)]",
    doctor: "bg-healthcare-secondary hover:bg-healthcare-secondary/90 text-white shadow-[0_8px_30px_rgb(0,0,0,0.12)]",
    pharmacist: "bg-gradient-to-br from-healthcare-primary to-healthcare-secondary hover:from-healthcare-primary/90 hover:to-healthcare-secondary/90 text-white shadow-[0_8px_30px_rgb(0,0,0,0.12)]",
    official: "bg-gradient-to-br from-healthcare-secondary to-healthcare-primary hover:from-healthcare-secondary/90 hover:to-healthcare-primary/90 text-white shadow-[0_8px_30px_rgb(0,0,0,0.12)]"
  };

  return (
    <Card 
      className={`
        cursor-pointer transition-all duration-300 transform hover:scale-105 hover:shadow-2xl 
        ${variantStyles[variant]}
        border-0 h-48 md:h-56
      `}
      onClick={onClick}
    >
      <CardContent className="flex flex-col items-center justify-center h-full p-6 text-center space-y-4">
        <div className="rounded-full bg-white/20 p-4 backdrop-blur-sm">
          <Icon size={32} className="text-current" />
        </div>
        <div className="space-y-2">
          <h3 className="text-xl font-semibold">{title}</h3>
          <p className="text-sm text-white/80">
            {description}
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default LoginCard;