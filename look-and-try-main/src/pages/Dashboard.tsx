import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Wand2, Clock, Sparkles, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { getTryOnHistory, type TryOnResult } from "@/api/tryon";
import AppHeader from "@/components/AppHeader";
import { toast } from "sonner";

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [history, setHistory] = useState<TryOnResult[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getTryOnHistory()
      .then(setHistory)
      .catch(() => toast.error("Failed to load history"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-7xl mx-auto px-2">
        <AppHeader />

        {/* Welcome */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gradient-hero mb-2">
            Welcome back, {user?.name?.split(" ")[0] || "there"}!
          </h2>
          <p className="text-muted-foreground text-lg">
            Here's your virtual try-on activity.
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
          <Card
            className="card-elegant cursor-pointer hover:shadow-lg transition-all hover:scale-[1.02]"
            onClick={() => navigate("/try-on")}
          >
            <CardContent className="flex items-center gap-4 p-6">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0">
                <Wand2 className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">New Try-On</h3>
                <p className="text-sm text-muted-foreground">Upload a photo and try on clothes</p>
              </div>
            </CardContent>
          </Card>
          <Card
            className="card-elegant cursor-pointer hover:shadow-lg transition-all hover:scale-[1.02]"
            onClick={() => navigate("/profile")}
          >
            <CardContent className="flex items-center gap-4 p-6">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">My Profile</h3>
                <p className="text-sm text-muted-foreground">View and edit your account details</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Try-On History */}
        <Card className="card-elegant">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              Try-On History
              {!loading && history.length > 0 && (
                <Badge variant="secondary" className="ml-2">{history.length}</Badge>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {loading && (
              <div className="flex justify-center py-16">
                <Loader2 className="w-10 h-10 animate-spin text-primary" />
              </div>
            )}

            {!loading && history.length === 0 && (
              <div className="text-center py-16">
                <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
                  <Wand2 className="w-10 h-10 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-2">No try-ons yet</h3>
                <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                  Upload a photo and pick a product to see yourself in new styles.
                </p>
                <Button
                  className="btn-gradient-primary"
                  onClick={() => navigate("/try-on")}
                >
                  <Wand2 className="w-4 h-4 mr-2" />
                  Start Your First Try-On
                </Button>
              </div>
            )}

            {!loading && history.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {history.map((item) => (
                  <div
                    key={item.id}
                    className="group cursor-pointer rounded-xl border overflow-hidden hover:shadow-lg transition-all hover:scale-[1.02]"
                    onClick={() => navigate("/try-on-result", { state: { result: item } })}
                  >
                    <div className="relative aspect-video bg-muted">
                      <img
                        src={item.result_url}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-2 right-2">
                        <Badge className="bg-green-500 text-white text-[10px]">AI Generated</Badge>
                      </div>
                    </div>
                    <div className="p-3">
                      <h4 className="font-semibold truncate">{item.product.name}</h4>
                      <div className="flex items-center justify-between mt-1">
                        <span className="text-primary font-bold">
                          ₹{item.product.price.toLocaleString()}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {new Date(item.created_at).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
