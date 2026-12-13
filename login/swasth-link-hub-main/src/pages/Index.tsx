
import { User, Stethoscope, Pill } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import LoginCard from "@/components/LoginCard";
import LanguageDropdown from "@/components/LanguageDropdown";
import { useLanguage } from "@/contexts/LanguageContext";
import swasthlinkLogo from "@/assets/swasthlink-logo.jpeg";

const Index = () => {
  const { t } = useLanguage();

  const handleLogin = (userType: string) => {
    const routes: Record<string, string> = {
      [t.patient.title]: "/patient/",
      [t.doctor.title]: "/doctor/",
      [t.pharmacist.title]: "/pharmacist/",
    };

    const route = routes[userType];

    if (route) {
      window.location.href = route;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-healthcare-light/30 to-healthcare-accent/20">
      <header className="w-full py-6 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <img
              src={swasthlinkLogo}
              alt="SwasthLink Logo"
              className="w-16 h-16 object-contain"
            />
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-healthcare-primary to-healthcare-secondary bg-clip-text text-transparent">
              {t.appName}
            </h1>
          </div>

          <LanguageDropdown />
        </div>
      </header>

      <main className="flex-1 px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 space-y-6">
            <h2 className="text-2xl md:text-3xl font-semibold text-foreground">
              {t.tagline}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <LoginCard
              title={t.patient.title}
              description={t.patient.description}
              icon={User}
              onClick={() => handleLogin(t.patient.title)}
              variant="user"
            />

            <LoginCard
              title={t.doctor.title}
              description={t.doctor.description}
              icon={Stethoscope}
              onClick={() => handleLogin(t.doctor.title)}
              variant="doctor"
            />

            <LoginCard
              title={t.pharmacist.title}
              description={t.pharmacist.description}
              icon={Pill}
              onClick={() => handleLogin(t.pharmacist.title)}
              variant="pharmacist"
            />
          </div>

          <div className="text-center mt-16 pt-8 border-t border-border/50">
            <p className="text-sm text-muted-foreground">
              {t.footer}
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
