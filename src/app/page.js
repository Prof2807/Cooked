import { TextInputCard , HeroText } from "@/components/InputCard";

export default function HeroSection() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center p-6">
      <HeroText 
        intro="Your taste is raw" 
        midsentence="Let's get it" 
        highlight="Cooked" 
        credits=" Aman"
      />
      
      <TextInputCard 
        LabelText="Search" 
        PlaceholderText="Enter your domain..." 
        ButtonText="Get Started" 
      />
    </main>
  );
}
