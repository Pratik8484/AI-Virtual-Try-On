import { Button } from "@/components/ui/button";
import {
  Sparkles,
  Upload,
  Shirt,
  Wand2,
  ArrowRight,
  Shield,
  ChevronRight,
  Camera,
  Zap,
  Eye,
  ShoppingBag,
  Star,
  UserCheck,
  Baby,
  User,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

const Index = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const steps = [
    {
      num: "01",
      icon: Upload,
      title: "Upload Your Photo",
      desc: "Take a selfie or upload a full-body photo. Our AI works with any clear photo of you.",
      color: "from-blue-500 to-cyan-400",
    },
    {
      num: "02",
      icon: Shirt,
      title: "Pick a Look",
      desc: "Browse shirts, jackets, dresses, pants and more across Men, Women & Kids.",
      color: "from-purple-500 to-pink-400",
    },
    {
      num: "03",
      icon: Wand2,
      title: "See Yourself In It",
      desc: "Our diffusion model generates a hyper-realistic preview of you wearing the outfit.",
      color: "from-orange-500 to-red-400",
    },
  ];

  const features = [
    { icon: Zap, title: "Fast Processing", desc: "Results in under 30 seconds" },
    { icon: Eye, title: "Realistic Output", desc: "Diffusion-model quality renders" },
    { icon: Camera, title: "Camera Support", desc: "Capture directly from webcam" },
    { icon: ShoppingBag, title: "Shop & Cart", desc: "Add to cart and checkout" },
    { icon: Shield, title: "Privacy First", desc: "Photos are never shared publicly" },
    { icon: Star, title: "Free to Use", desc: "No credit card required" },
  ];

  const categories = [
    { icon: User, label: "Men", count: "20+ items", color: "from-blue-500 to-indigo-600" },
    { icon: UserCheck, label: "Women", count: "20+ items", color: "from-pink-500 to-rose-600" },
    { icon: Baby, label: "Children", count: "10+ items", color: "from-green-500 to-emerald-600" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* ── Navbar ──────────────────────────────────────────────── */}
      <nav className="fixed top-0 inset-x-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg shadow-primary/25">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold tracking-tight text-gradient-hero">
              TryOnAI
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              className="hidden sm:inline-flex"
              onClick={() =>
                document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              How it Works
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="hidden sm:inline-flex"
              onClick={() =>
                document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Features
            </Button>
            <Button
              size="sm"
              className="btn-gradient-primary"
              onClick={() => navigate(user ? "/dashboard" : "/auth")}
            >
              {user ? "Dashboard" : "Sign In"}
            </Button>
          </div>
        </div>
      </nav>

      {/* ── Hero ───────────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-16">
        {/* Animated background blobs */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-purple-50/90 via-pink-50/40 to-white" />
          <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-primary/8 rounded-full blur-[140px] animate-move-around" />
          <div className="absolute top-1/3 -left-40 w-[500px] h-[500px] bg-secondary/8 rounded-full blur-[120px] animate-drift" />
          <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-blue-300/10 rounded-full blur-[100px] animate-slide-diagonal" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-28 md:pt-28 md:pb-36">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left copy */}
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 bg-primary/5 border border-primary/15 rounded-full px-4 py-1.5 mb-7">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
                </span>
                <span className="text-sm font-medium text-primary">
                  Powered by IDM-VTON AI
                </span>
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight mb-7">
                Try Before
                <br />
                You{" "}
                <span className="text-gradient-hero relative">
                  Buy
                  <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" fill="none">
                    <path d="M2 8 C50 2, 150 2, 198 8" stroke="url(#grad)" strokeWidth="3" strokeLinecap="round" />
                    <defs>
                      <linearGradient id="grad" x1="0" y1="0" x2="200" y2="0">
                        <stop offset="0%" stopColor="hsl(267,84%,45%)" />
                        <stop offset="100%" stopColor="hsl(15,85%,60%)" />
                      </linearGradient>
                    </defs>
                  </svg>
                </span>
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-9 max-w-md">
                Upload your photo, pick any outfit from our catalog, and our AI
                generates a realistic preview of you wearing it — in seconds.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="btn-gradient-primary h-14 px-10 text-base font-semibold shadow-xl shadow-primary/30"
                  onClick={() => navigate(user ? "/dashboard" : "/auth")}
                >
                  Get Started Free
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-14 px-8 text-base font-semibold border-gray-200"
                  onClick={() =>
                    document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  See How It Works
                </Button>
              </div>

              {/* Trust line */}
              <div className="flex items-center gap-4 mt-10 text-sm text-muted-foreground">
                <div className="flex -space-x-2">
                  {["bg-blue-400", "bg-pink-400", "bg-green-400", "bg-orange-400"].map((c, i) => (
                    <div key={i} className={`w-8 h-8 rounded-full ${c} border-2 border-white flex items-center justify-center text-white text-xs font-bold`}>
                      {["P", "A", "R", "S"][i]}
                    </div>
                  ))}
                </div>
                <span>Join hundreds of users trying on outfits virtually</span>
              </div>
            </div>

            {/* Right visual — stacked cards mockup */}
            <div className="hidden lg:block relative">
              <div className="relative mx-auto w-[420px] h-[500px]">
                {/* Main card */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-slate-50 to-white border shadow-2xl shadow-gray-200/60 overflow-hidden">
                  <div className="absolute top-0 inset-x-0 h-1/2 bg-gradient-to-br from-primary/5 via-secondary/5 to-transparent" />
                  <div className="relative flex flex-col items-center justify-center h-full p-10 text-center">
                    <div className="w-28 h-28 rounded-full bg-gradient-to-br from-primary/15 to-secondary/15 flex items-center justify-center mb-8 animate-pulse-glow">
                      <Wand2 className="w-14 h-14 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold mb-3">Virtual Try-On</h3>
                    <p className="text-muted-foreground text-sm max-w-[260px] leading-relaxed">
                      Upload any photo and see yourself wearing outfits from our catalog using state-of-the-art diffusion AI
                    </p>
                  </div>
                </div>

                {/* Floating accent cards */}
                <div className="absolute -bottom-6 -left-10 w-44 rounded-2xl shadow-xl border bg-white p-5 flex flex-col items-center animate-float z-10">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center mb-3">
                    <Shirt className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-sm font-bold">50+ Products</span>
                  <span className="text-xs text-muted-foreground">Men, Women & Kids</span>
                </div>

                <div className="absolute -top-5 -right-8 w-40 rounded-2xl shadow-xl border bg-white p-5 flex flex-col items-center animate-float z-10" style={{ animationDelay: "1.5s" }}>
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-400 flex items-center justify-center mb-3">
                    <Camera className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-sm font-bold">Live Camera</span>
                  <span className="text-xs text-muted-foreground">Snap & try on</span>
                </div>

                <div className="absolute top-1/2 -right-12 w-36 rounded-2xl shadow-xl border bg-white p-4 flex items-center gap-3 animate-float z-10" style={{ animationDelay: "3s" }}>
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500 to-emerald-400 flex items-center justify-center flex-shrink-0">
                    <Zap className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <span className="text-xs font-bold block">~30s</span>
                    <span className="text-[10px] text-muted-foreground">AI Processing</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 inset-x-0">
          <svg viewBox="0 0 1440 60" fill="none" className="w-full">
            <path d="M0 30 Q360 0 720 30 T1440 30 V60 H0Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* ── Categories Preview ─────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-3">
              Shop by Category
            </h2>
            <p className="text-muted-foreground text-lg max-w-lg mx-auto">
              Browse our curated catalog across all age groups.
            </p>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.label}
                  onClick={() => navigate(user ? "/try-on" : "/auth")}
                  className="group relative rounded-2xl border bg-white p-8 text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  <div className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${cat.color} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-1">{cat.label}</h3>
                  <p className="text-sm text-muted-foreground">{cat.count}</p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── How It Works ───────────────────────────────────────── */}
      <section id="how-it-works" className="py-24 bg-slate-50/80">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block text-sm font-semibold text-primary bg-primary/5 border border-primary/15 rounded-full px-4 py-1 mb-4">
              Simple 3-Step Process
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              How It Works
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Three simple steps to see yourself in a brand-new look.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.num} className="relative group">
                  <div className="rounded-2xl bg-white border p-8 h-full hover:shadow-xl hover:border-primary/20 transition-all duration-300">
                    <span className="text-6xl font-black text-primary/[0.06] absolute top-4 right-6 select-none">
                      {step.num}
                    </span>
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-6 shadow-lg`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Features Grid ──────────────────────────────────────── */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block text-sm font-semibold text-primary bg-primary/5 border border-primary/15 rounded-full px-4 py-1 mb-4">
              Why TryOnAI
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Built for a Great Experience
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Everything you need for a seamless virtual try-on experience.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.title}
                  className="rounded-2xl border bg-slate-50/50 p-7 hover:bg-white hover:shadow-lg hover:border-primary/20 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-bold text-lg mb-1">{f.title}</h3>
                  <p className="text-sm text-muted-foreground">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ─────────────────────────────────────────── */}
      <section className="py-20 bg-slate-50/80">
        <div className="max-w-4xl mx-auto px-6">
          <div className="rounded-3xl bg-gradient-to-br from-primary via-primary/90 to-secondary p-12 md:p-20 text-center text-white relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-72 h-72 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/5 rounded-full blur-2xl" />
            <div className="relative z-10">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-white/15 backdrop-blur flex items-center justify-center mb-8">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-5">
                Ready to Try It?
              </h2>
              <p className="text-white/75 text-lg md:text-xl mb-10 max-w-md mx-auto">
                Create a free account and start your virtual try-on experience
                today. No credit card needed.
              </p>
              <Button
                size="lg"
                className="h-14 px-12 text-base font-semibold bg-white text-primary hover:bg-gray-100 shadow-xl"
                onClick={() => navigate(user ? "/dashboard" : "/auth")}
              >
                {user ? "Go to Dashboard" : "Create Free Account"}
                <ChevronRight className="w-5 h-5 ml-1" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ─────────────────────────────────────────────── */}
      <footer className="border-t bg-white py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="font-semibold text-gradient-hero">TryOnAI</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Shield className="w-4 h-4" />
              <span>Your photos are processed securely and never stored publicly.</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
