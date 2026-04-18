import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft, 
  Sparkles, 
  Download, 
  Share2,
  ShoppingCart,
  Heart,
  RefreshCw
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import type { TryOnResult as TryOnResultType } from "@/api/tryon";
import { addToCart } from "@/api/cart";
import { toast } from "sonner";

const TryOnResult = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const result: TryOnResultType | undefined = location.state?.result;

  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-lg text-muted-foreground mb-4">No try-on result found.</p>
          <Button onClick={() => navigate("/try-on")}>Start a Try-On</Button>
        </div>
      </div>
    );
  }

  const { product } = result;

  const handleDownload = async () => {
    try {
      const res = await fetch(result.result_url);
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `tryon-${product.name.replace(/\s+/g, "-").toLowerCase()}.jpg`;
      a.click();
      URL.revokeObjectURL(url);
      toast.success("Image downloaded!");
    } catch {
      toast.error("Download failed");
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
              onClick={() => navigate(-1)}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-xl card-elegant flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gradient-hero">Virtual Try-On Result</h1>
                <p className="text-muted-foreground text-sm">See how it looks on you!</p>
              </div>
            </div>
          </div>
          <Button 
            variant="outline" 
            onClick={() => navigate("/try-on")}
          >
            New Try-On
          </Button>
        </header>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Panel - Try-On Result */}
          <Card className="card-elegant">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5" />
                  Your Virtual Try-On
                </span>
                <Badge variant="default" className="bg-green-500">
                  AI Generated
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative rounded-lg overflow-hidden bg-gray-50">
                <img 
                  src={result.result_url}
                  alt="Try-on result"
                  className="w-full max-h-[600px] object-contain mx-auto"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                  <div className="flex items-center justify-between text-white">
                    <div>
                      <h3 className="text-xl font-bold">{product.name}</h3>
                      <p className="text-sm opacity-90">Powered by IDM-VTON AI</p>
                    </div>
                    <Button size="sm" variant="secondary">
                      <Heart className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-3 gap-3 mt-6">
                <Button variant="outline" className="flex flex-col items-center h-auto py-3" onClick={handleDownload}>
                  <Download className="w-5 h-5 mb-1" />
                  <span className="text-xs">Download</span>
                </Button>
                <Button variant="outline" className="flex flex-col items-center h-auto py-3" onClick={() => toast.info("Share feature coming soon!")}>
                  <Share2 className="w-5 h-5 mb-1" />
                  <span className="text-xs">Share</span>
                </Button>
                <Button 
                  variant="outline" 
                  className="flex flex-col items-center h-auto py-3"
                  onClick={() => navigate(-1)}
                >
                  <RefreshCw className="w-5 h-5 mb-1" />
                  <span className="text-xs">Try Another</span>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Right Panel - Product Details */}
          <div className="space-y-6">
            {/* Product Info */}
            <Card className="card-elegant">
              <CardHeader>
                <CardTitle>Product Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="text-2xl font-bold mb-2">{product.name}</h3>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-3xl font-bold text-primary">₹{product.price.toLocaleString()}</span>
                    <Badge variant="secondary">{product.available ? "In Stock" : "Out of Stock"}</Badge>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Select Size</label>
                    <div className="flex gap-2 flex-wrap">
                      {product.sizes.map((size) => (
                        <Button key={size} variant="outline" className="h-12 min-w-[48px]">
                          {size}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Select Color</label>
                    <div className="flex gap-2">
                      {product.colors.map((color) => (
                        <div
                          key={color}
                          className="w-10 h-10 rounded-full border-2 border-border cursor-pointer hover:border-primary transition-colors"
                          style={{ backgroundColor: color.toLowerCase() }}
                          title={color}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <Button
                  className="w-full h-12 btn-gradient-primary text-lg font-semibold mt-6"
                  onClick={async () => {
                    try {
                      await addToCart({ product_id: product.id });
                      toast.success(`${product.name} added to cart!`);
                    } catch {
                      toast.error("Failed to add to cart");
                    }
                  }}
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Add to Cart
                </Button>
              </CardContent>
            </Card>

            {/* Features */}
            <Card className="card-elegant">
              <CardHeader>
                <CardTitle>Why You'll Love It</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Sparkles className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Premium Quality</p>
                      <p className="text-sm text-muted-foreground">Made with finest materials</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Sparkles className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Perfect Fit</p>
                      <p className="text-sm text-muted-foreground">Tailored for comfort</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Sparkles className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Free Shipping</p>
                      <p className="text-sm text-muted-foreground">On orders above ₹999</p>
                    </div>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TryOnResult;
