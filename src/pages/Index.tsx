import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Heart, Shield, BarChart3, Clock, ArrowRight } from "lucide-react";
import BackgroundSlideshow from "@/components/BackgroundSlideshow";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen">
      <BackgroundSlideshow />
      {/* Hero */}
      <header className="border-b border-border/10 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
              <Heart className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-heading font-bold text-white">BBUC Health</span>
          </div>
          <Button onClick={() => navigate("/auth")}>
            Sign In <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      </header>

      <main>
        <section className="container mx-auto px-6 py-24 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-extrabold text-white leading-tight max-w-3xl mx-auto drop-shadow-lg">
            Online Students Health Reporting System
          </h1>
          <p className="text-lg text-white/90 mt-4 max-w-2xl mx-auto drop-shadow-md">
            Bishop Barham University College — Digital health data collection, streamlined reporting, and real-time analytics for better student health management.
          </p>
          <div className="mt-8 flex gap-4 justify-center">
            <Button size="lg" onClick={() => navigate("/auth")} className="shadow-xl">
              Get Started <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </section>

        <section className="container mx-auto px-6 pb-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              {
                icon: Shield,
                title: "Secure & Private",
                description: "End-to-end encrypted health data with role-based access control.",
              },
              {
                icon: BarChart3,
                title: "Real-time Analytics",
                description: "Data-driven insights for institutional health decision-making.",
              },
              {
                icon: Clock,
                title: "Instant Reporting",
                description: "Submit health reports anytime and track their review status.",
              },
            ].map((feature) => (
              <div key={feature.title} className="dashboard-card text-center bg-white/10 backdrop-blur-md border-white/20 hover:bg-white/20 transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-heading font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-white/70">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-6 backdrop-blur-sm">
        <div className="container mx-auto px-6 text-center text-sm text-white/60">
          © {new Date().getFullYear()} Bishop Barham University College — Uganda Christian University
        </div>
      </footer>
    </div>
  );
};

export default Index;
