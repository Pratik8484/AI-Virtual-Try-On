import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ShoppingCart, Trash2, Plus, Minus, Loader2, ShoppingBag } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { getCart, removeFromCart, updateQuantity, type CartItem } from "@/api/cart";
import AppHeader from "@/components/AppHeader";
import { toast } from "sonner";

const Cart = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchCart = () => {
    getCart()
      .then(setItems)
      .catch(() => toast.error("Failed to load cart"))
      .finally(() => setLoading(false));
  };

  useEffect(fetchCart, []);

  const handleRemove = async (itemId: number) => {
    try {
      await removeFromCart(itemId);
      setItems((prev) => prev.filter((i) => i.id !== itemId));
      toast.success("Item removed");
    } catch {
      toast.error("Failed to remove item");
    }
  };

  const handleQuantity = async (itemId: number, newQty: number) => {
    if (newQty <= 0) {
      handleRemove(itemId);
      return;
    }
    try {
      await updateQuantity(itemId, newQty);
      setItems((prev) =>
        prev.map((i) => (i.id === itemId ? { ...i, quantity: newQty } : i))
      );
    } catch {
      toast.error("Failed to update quantity");
    }
  };

  const total = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-4xl mx-auto px-2">
        <AppHeader />

        <h2 className="text-3xl font-bold text-gradient-hero mb-8">
          Shopping Cart
        </h2>

        {loading && (
          <div className="flex justify-center py-20">
            <Loader2 className="w-10 h-10 animate-spin text-primary" />
          </div>
        )}

        {!loading && items.length === 0 && (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingCart className="w-10 h-10 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Your cart is empty</h3>
            <p className="text-muted-foreground mb-6">
              Browse the catalog and add items you love.
            </p>
            <Button className="btn-gradient-primary" onClick={() => navigate("/try-on")}>
              <ShoppingBag className="w-4 h-4 mr-2" />
              Start Shopping
            </Button>
          </div>
        )}

        {!loading && items.length > 0 && (
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Items list */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <Card key={item.id} className="card-elegant">
                  <CardContent className="p-4">
                    <div className="flex gap-4">
                      <img
                        src={item.product.image_url}
                        alt={item.product.name}
                        className="w-24 h-28 object-cover rounded-lg flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold truncate">{item.product.name}</h4>
                        <p className="text-sm text-muted-foreground capitalize">
                          {item.product.category}
                          {item.size && ` · Size: ${item.size}`}
                          {item.color && ` · ${item.color}`}
                        </p>
                        <p className="text-primary font-bold text-lg mt-1">
                          ₹{item.product.price.toLocaleString()}
                        </p>
                        <div className="flex items-center gap-3 mt-2">
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => handleQuantity(item.id, item.quantity - 1)}
                          >
                            <Minus className="w-3 h-3" />
                          </Button>
                          <span className="font-medium w-6 text-center">{item.quantity}</span>
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => handleQuantity(item.id, item.quantity + 1)}
                          >
                            <Plus className="w-3 h-3" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive ml-auto"
                            onClick={() => handleRemove(item.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Order summary */}
            <Card className="card-elegant h-fit sticky top-4">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Items ({totalItems})</span>
                  <span>₹{total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className={total >= 999 ? "text-green-600" : ""}>
                    {total >= 999 ? "FREE" : "₹99"}
                  </span>
                </div>
                <Separator />
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span className="text-primary">
                    ₹{(total + (total >= 999 ? 0 : 99)).toLocaleString()}
                  </span>
                </div>
                {total < 999 && (
                  <p className="text-xs text-muted-foreground">
                    Add ₹{(999 - total).toLocaleString()} more for free shipping
                  </p>
                )}
                <Button className="w-full h-12 btn-gradient-primary text-lg" onClick={() => navigate("/checkout")}>
                  Proceed to Checkout
                </Button>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
