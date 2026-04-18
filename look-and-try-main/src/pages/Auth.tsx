import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { CountrySelect } from "@/components/ui/country-select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sparkles, Smartphone, MessageSquare, Star, Zap, Shield, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

const Auth = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const { login, signup, sendOtp: sendOtpApi, loginWithOtp, user } = useAuth();

  useEffect(() => {
    if (user) navigate("/dashboard", { replace: true });
  }, [user, navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await login(email, password);
      toast.success("Logged in successfully!");
      navigate("/dashboard");
    } catch (err: any) {
      toast.error(err.message || "Login failed");
    } finally {
      setSubmitting(false);
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await signup(name, email, mobile, countryCode, password);
      toast.success("Account created successfully!");
      navigate("/dashboard");
    } catch (err: any) {
      toast.error(err.message || "Signup failed");
    } finally {
      setSubmitting(false);
    }
  };

  const handleMobileLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (otpSent) {
      setSubmitting(true);
      try {
        await loginWithOtp(mobile, countryCode, otp);
        toast.success("Logged in successfully!");
        navigate("/dashboard");
      } catch (err: any) {
        toast.error(err.message || "OTP verification failed");
      } finally {
        setSubmitting(false);
      }
    }
  };

  const sendOtp = async () => {
    if (mobile.length < 10) return;
    setSubmitting(true);
    try {
      await sendOtpApi(mobile, countryCode);
      setOtpSent(true);
      setCountdown(60);
      toast.success("OTP sent! Use 1234 for testing.");
    } catch (err: any) {
      toast.error(err.message || "Failed to send OTP");
    } finally {
      setSubmitting(false);
    }
  };

  const resendOtp = async () => {
    try {
      await sendOtpApi(mobile, countryCode);
      setCountdown(60);
      toast.success("OTP resent!");
    } catch (err: any) {
      toast.error(err.message || "Failed to resend OTP");
    }
  };

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (countdown > 0) {
      timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [countdown]);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative">
      {/* Creative fashion background */}
      <div className="absolute inset-0 overflow-hidden">
        <div 
          className="absolute inset-0 bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100 opacity-60"
        ></div>
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10"></div>
        <div className="absolute -top-40 -right-32 w-80 h-80 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute -bottom-40 -left-32 w-80 h-80 bg-gradient-to-br from-secondary/20 to-primary/20 rounded-full blur-3xl animate-float" style={{animationDelay: '1.5s'}}></div>
      </div>

      <div className="relative z-10 w-full max-w-md">
        {/* Enhanced Logo and branding */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-3xl card-elegant mb-6 animate-pulse-glow relative">
            <Sparkles className="w-10 h-10 text-gradient-primary" />
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
              <Star className="w-3 h-3 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gradient-hero mb-3">
            AI Virtual Try-On
          </h1>
          <p className="text-lg text-muted-foreground mb-4">
            Experience fashion with AI technology
          </p>
          <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-yellow-500" />
              <span>Instant Results</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-green-500" />
              <span>Secure & Private</span>
            </div>
          </div>
        </div>

        <Card className="card-elegant backdrop-blur-sm bg-white/95 border-2 border-white/50">
          <CardHeader className="text-center space-y-4 pb-6">
            <div className="flex items-center justify-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-r from-primary to-secondary rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <CardTitle className="text-3xl font-bold text-gradient-hero">Welcome Back</CardTitle>
            </div>
            <CardDescription className="text-lg">
              Transform your style with AI-powered virtual try-ons
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="login" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="login">Email</TabsTrigger>
                <TabsTrigger value="mobile">Mobile</TabsTrigger>
                <TabsTrigger value="signup">Sign Up</TabsTrigger>
              </TabsList>
              
              <TabsContent value="login" className="space-y-4 mt-6">
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Input
                      type="email"
                      placeholder="Email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="h-12"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Input
                      type="password"
                      placeholder="Password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="h-12"
                      required
                    />
                  </div>
                  <Button 
                    type="submit" 
                    className="w-full h-12 btn-gradient-primary text-lg font-semibold"
                    disabled={submitting}
                  >
                    {submitting ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : null}
                    Sign In
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="mobile" className="space-y-4 mt-6">
                <form onSubmit={handleMobileLogin} className="space-y-4">
                  <div className="space-y-2">
                    <div className="relative flex">
                      <CountrySelect value={countryCode} onValueChange={setCountryCode} />
                      <div className="relative flex-1 ml-2">
                        <Smartphone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <Input
                          type="tel"
                          placeholder="98765 43210"
                          value={mobile}
                          onChange={(e) => setMobile(e.target.value)}
                          className="h-12 pl-12"
                          required
                          disabled={otpSent}
                        />
                      </div>
                    </div>
                  </div>
                  
                  {!otpSent ? (
                    <Button 
                      type="button"
                      onClick={sendOtp}
                      className="w-full h-12 btn-gradient-primary text-lg font-semibold"
                      disabled={mobile.length < 10 || submitting}
                    >
                      {submitting ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : null}
                      Send OTP
                    </Button>
                  ) : (
                    <>
                      <div className="space-y-2">
                        <div className="flex flex-col items-center space-y-2">
                          <MessageSquare className="w-5 h-5 text-muted-foreground" />
                          <InputOTP 
                            maxLength={4} 
                            value={otp} 
                            onChange={(value) => setOtp(value)}
                          >
                            <InputOTPGroup>
                              <InputOTPSlot index={0} />
                              <InputOTPSlot index={1} />
                              <InputOTPSlot index={2} />
                              <InputOTPSlot index={3} />
                            </InputOTPGroup>
                          </InputOTP>
                          <p className="text-xs text-muted-foreground">Enter 4-digit OTP</p>
                        </div>
                      </div>
                      <div className="flex gap-3">
                        <Button 
                          type="button"
                          variant="outline"
                          onClick={() => {setOtpSent(false); setOtp(""); setCountdown(0);}}
                          className="flex-1 h-12"
                        >
                          Change Number
                        </Button>
                        <Button 
                          type="submit" 
                          className="flex-1 h-12 btn-gradient-primary text-lg font-semibold"
                          disabled={otp.length < 4 || submitting}
                        >
                          {submitting ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : null}
                          Verify OTP
                        </Button>
                      </div>
                      <div className="text-center space-y-2">
                        <p className="text-sm text-muted-foreground">
                          OTP sent to {countryCode} {mobile}
                        </p>
                        {countdown > 0 ? (
                          <p className="text-sm text-primary font-medium">
                            Resend OTP in {Math.floor(countdown / 60)}:{(countdown % 60).toString().padStart(2, '0')} min
                          </p>
                        ) : (
                          <Button 
                            type="button"
                            variant="link"
                            onClick={resendOtp}
                            className="text-sm p-0 h-auto"
                          >
                            Resend OTP
                          </Button>
                        )}
                      </div>
                    </>
                  )}
                </form>
              </TabsContent>
              
              <TabsContent value="signup" className="space-y-4 mt-6">
                <form onSubmit={handleSignup} className="space-y-4">
                  <div className="space-y-2">
                    <Input
                      type="text"
                      placeholder="Full name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="h-12"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Input
                      type="email"
                      placeholder="Email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="h-12"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="relative flex">
                      <CountrySelect value={countryCode} onValueChange={setCountryCode} />
                      <div className="relative flex-1 ml-2">
                        <Smartphone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <Input
                          type="tel"
                          placeholder="98765 43210"
                          value={mobile}
                          onChange={(e) => setMobile(e.target.value)}
                          className="h-12 pl-12"
                          required
                        />
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Input
                      type="password"
                      placeholder="Create password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="h-12"
                      required
                    />
                  </div>
                  <Button 
                    type="submit" 
                    className="w-full h-12 btn-gradient-primary text-lg font-semibold"
                    disabled={submitting}
                  >
                    {submitting ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : null}
                    Create Account
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Auth;