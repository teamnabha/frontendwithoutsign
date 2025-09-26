import { LanguageProvider } from "@/contexts/LanguageContext";
import SymptomChecker from "@/components/SymptomChecker";

const Index = () => {
  return (
    <LanguageProvider>
      <SymptomChecker />
    </LanguageProvider>
  );
};

export default Index;
