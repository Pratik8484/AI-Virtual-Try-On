import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  ArrowLeft, 
  Sparkles, 
  ShoppingCart, 
  Heart,
  Star,
  Filter,
  Loader2,
  Wand2,
  Brain,
  CheckCircle2
} from "lucide-react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { getProducts, type Product } from "@/api/products";
import { createTryOn } from "@/api/tryon";
import { addToCart } from "@/api/cart";
import { toast } from "sonner";

const AI_PROGRESS_STAGES = [
  { message: "Uploading images to AI model...", icon: Wand2, duration: 4000 },
  { message: "AI is analyzing your photo...", icon: Brain, duration: 8000 },
  { message: "Generating your virtual try-on...", icon: Sparkles, duration: 20000 },
  { message: "Almost there, adding final touches...", icon: CheckCircle2, duration: 0 },
];

const ProductCatalog = () => {
  const navigate = useNavigate();
  const { category } = useParams();
  const location = useLocation();
  const photoId: number | null = location.state?.photoId ?? null;

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [tryingOn, setTryingOn] = useState<number | null>(null);
  const [aiStage, setAiStage] = useState(0);
  const stageTimerRef = useRef<ReturnType<typeof setTimeout>>();
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [sortBy, setSortBy] = useState("featured");

  const categoryTitle: Record<string, string> = {
    men: "Men's Fashion",
    women: "Women's Fashion",
    child: "Children's Wear",
  };

  useEffect(() => {
    setLoading(true);
    getProducts(category, sortBy)
      .then(setProducts)
      .catch(() => toast.error("Failed to load products"))
      .finally(() => setLoading(false));
  }, [category, sortBy]);

  const advanceStage = (stage: number) => {
    if (stage >= AI_PROGRESS_STAGES.length - 1) return;
    const next = stage + 1;
    stageTimerRef.current = setTimeout(() => {
      setAiStage(next);
      advanceStage(next);
    }, AI_PROGRESS_STAGES[stage].duration);
  };

  const handleTryOn = async (product: Product) => {
    if (!photoId) {
      toast.error("No photo uploaded. Go back and upload a photo first.");
      return;
    }
    setTryingOn(product.id);
    setAiStage(0);
    advanceStage(0);
    try {
      const result = await createTryOn(photoId, product.id);
      navigate("/try-on-result", { state: { result } });
    } catch (err: any) {
      toast.error(err.message || "Try-on failed");
    } finally {
      clearTimeout(stageTimerRef.current);
      setTryingOn(null);
      setAiStage(0);
    }
  };

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => navigate("/try-on")}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-xl card-elegant flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gradient-hero">
                  {categoryTitle[category || ""] || "Products"}
                </h1>
                <p className="text-muted-foreground text-sm">Choose your perfect fit</p>
              </div>
            </div>
          </div>
        </header>

        {/* Filters */}
        <Card className="card-elegant mb-6">
          <CardContent className="p-4">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4" />
                <span className="text-sm font-medium">Filters:</span>
              </div>
              
              <Select value={selectedSize} onValueChange={setSelectedSize}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Size" />
                </SelectTrigger>
                <SelectContent className="bg-background border shadow-lg">
                  <SelectItem value="all">All Sizes</SelectItem>
                  <SelectItem value="XS">XS</SelectItem>
                  <SelectItem value="S">S</SelectItem>
                  <SelectItem value="M">M</SelectItem>
                  <SelectItem value="L">L</SelectItem>
                  <SelectItem value="XL">XL</SelectItem>
                </SelectContent>
              </Select>

              <Select value={selectedColor} onValueChange={setSelectedColor}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Color" />
                </SelectTrigger>
                <SelectContent className="bg-background border shadow-lg">
                  <SelectItem value="all">All Colors</SelectItem>
                  <SelectItem value="Black">Black</SelectItem>
                  <SelectItem value="White">White</SelectItem>
                  <SelectItem value="Blue">Blue</SelectItem>
                  <SelectItem value="Red">Red</SelectItem>
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent className="bg-background border shadow-lg">
                  <SelectItem value="featured">Featured</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Loading */}
        {loading && (
          <div className="flex justify-center py-20">
            <Loader2 className="w-10 h-10 animate-spin text-primary" />
          </div>
        )}

        {/* Products Grid */}
        {!loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <Card key={product.id} className="card-elegant hover:shadow-lg transition-all duration-200">
                <CardContent className="p-0">
                  <div className="relative">
                    <img 
                      src={product.image_url} 
                      alt={product.name}
                      className="w-full h-48 object-cover rounded-t-lg"
                    />
                    <div className="absolute top-2 right-2 flex gap-2">
                      <Button size="sm" variant="secondary" className="w-8 h-8 p-0">
                        <Heart className="w-4 h-4" />
                      </Button>
                      {!product.available && (
                        <Badge variant="destructive" className="text-xs">
                          Out of Stock
                        </Badge>
                      )}
                    </div>
                  </div>
                  
                  <div className="p-4 space-y-3">
                    <div>
                      <h3 className="font-semibold text-lg">{product.name}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star 
                              key={i} 
                              className={`w-3 h-3 ${i < Math.floor(product.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                            />
                          ))}
                        </div>
                        <span className="text-sm text-muted-foreground">({product.rating})</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold text-primary">₹{product.price}</span>
                      <Badge variant="secondary">{product.available ? 'In Stock' : 'Out of Stock'}</Badge>
                    </div>

                    <div className="space-y-2">
                      <div>
                        <span className="text-sm font-medium">Colors: </span>
                        <div className="flex gap-1 mt-1">
                          {product.colors.slice(0, 3).map((color, idx) => (
                            <div
                              key={idx}
                              className="w-4 h-4 rounded-full border border-gray-300"
                              style={{ backgroundColor: color.toLowerCase() }}
                              title={color}
                            />
                          ))}
                          {product.colors.length > 3 && (
                            <span className="text-xs text-muted-foreground ml-1">+{product.colors.length - 3}</span>
                          )}
                        </div>
                      </div>
                      
                      <div>
                        <span className="text-sm font-medium">Sizes: </span>
                        <span className="text-sm text-muted-foreground">
                          {product.sizes.join(", ")}
                        </span>
                      </div>
                    </div>

                    <div className="flex gap-2 pt-2">
                      <Button 
                        onClick={() => handleTryOn(product)}
                        className="flex-1 btn-gradient-primary"
                        disabled={!product.available || tryingOn !== null}
                      >
                        {tryingOn === product.id ? (
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        ) : (
                          <Sparkles className="w-4 h-4 mr-2" />
                        )}
                        {tryingOn === product.id ? "AI Working..." : "Try On"}
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        disabled={!product.available}
                        onClick={async () => {
                          try {
                            await addToCart({ product_id: product.id });
                            toast.success(`${product.name} added to cart!`);
                          } catch {
                            toast.error("Failed to add to cart");
                          }
                        }}
                      >
                        <ShoppingCart className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* No products */}
        {!loading && products.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">
            <p className="text-lg">No products found in this category.</p>
          </div>
        )}
      </div>

      {/* AI Processing Overlay */}
      {tryingOn !== null && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="bg-background rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl">
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Loader2 className="w-10 h-10 text-primary animate-spin" />
              </div>
              <h3 className="text-xl font-bold mb-2">AI Virtual Try-On</h3>
              <p className="text-muted-foreground text-sm">This may take up to 30 seconds</p>
            </div>
            <div className="space-y-3">
              {AI_PROGRESS_STAGES.map((stage, idx) => {
                const StageIcon = stage.icon;
                const isActive = idx === aiStage;
                const isDone = idx < aiStage;
                return (
                  <div
                    key={idx}
                    className={`flex items-center gap-3 p-3 rounded-lg transition-all ${
                      isActive
                        ? "bg-primary/10 border border-primary/20"
                        : isDone
                        ? "opacity-60"
                        : "opacity-30"
                    }`}
                  >
                    {isDone ? (
                      <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                    ) : isActive ? (
                      <Loader2 className="w-5 h-5 text-primary animate-spin flex-shrink-0" />
                    ) : (
                      <StageIcon className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                    )}
                    <span className={`text-sm ${isActive ? "font-medium" : ""}`}>
                      {stage.message}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductCatalog;
