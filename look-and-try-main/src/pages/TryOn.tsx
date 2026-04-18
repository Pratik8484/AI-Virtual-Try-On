import { useState, useRef, useCallback, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Camera,
  Upload,
  Sparkles,
  Users,
  Baby,
  User,
  UserCheck,
  ArrowRight,
  Image as ImageIcon,
  Wand2,
  Loader2,
  X,
  SwitchCamera,
  CircleDot,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { uploadPhoto } from "@/api/photos";
import AppHeader from "@/components/AppHeader";
import { toast } from "sonner";

const TryOn = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [uploadedImage, setUploadedImage] = useState<string>("");
  const [photoId, setPhotoId] = useState<number | null>(null);
  const [uploading, setUploading] = useState(false);
  const [cameraOpen, setCameraOpen] = useState(false);
  const [facingMode, setFacingMode] = useState<"user" | "environment">("user");
  const [cameraReady, setCameraReady] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const navigate = useNavigate();

  const categories = [
    { id: "men", title: "Men", icon: User, description: "Shirts, pants, jackets & more", color: "bg-blue-500" },
    { id: "women", title: "Women", icon: UserCheck, description: "Dresses, tops, skirts & more", color: "bg-pink-500" },
    { id: "child", title: "Children", icon: Baby, description: "Kids clothing & more", color: "bg-green-500" },
  ];

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setCameraOpen(false);
    setCameraReady(false);
  }, []);

  const openCamera = useCallback(() => {
    setCameraOpen(true);
  }, []);

  // Acquire the media stream once the video element is rendered
  useEffect(() => {
    if (!cameraOpen) return;
    let cancelled = false;

    (async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode, width: { ideal: 1280 }, height: { ideal: 720 } },
          audio: false,
        });
        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.onloadedmetadata = () => setCameraReady(true);
        }
      } catch {
        if (!cancelled) {
          toast.error("Could not access camera. Please allow camera permission.");
          setCameraOpen(false);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [cameraOpen, facingMode]);

  const flipCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setCameraReady(false);
    setFacingMode((m) => (m === "user" ? "environment" : "user"));
  }, []);

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
      }
    };
  }, []);

  const capturePhoto = useCallback(async () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d")!;
    if (facingMode === "user") {
      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(video, 0, 0);
    stopCamera();

    const dataUrl = canvas.toDataURL("image/jpeg", 0.92);
    setUploadedImage(dataUrl);

    const blob = await new Promise<Blob>((res) =>
      canvas.toBlob((b) => res(b!), "image/jpeg", 0.92)
    );
    const file = new File([blob], `camera-${Date.now()}.jpg`, { type: "image/jpeg" });

    setUploading(true);
    try {
      const result = await uploadPhoto(file);
      setPhotoId(result.id);
      toast.success("Photo captured and uploaded!");
    } catch (err: any) {
      toast.error(err.message || "Upload failed");
      setUploadedImage("");
    } finally {
      setUploading(false);
    }
  }, [facingMode, stopCamera]);

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => setUploadedImage(e.target?.result as string);
    reader.readAsDataURL(file);

    setUploading(true);
    try {
      const res = await uploadPhoto(file);
      setPhotoId(res.id);
      toast.success("Photo uploaded successfully!");
    } catch (err: any) {
      toast.error(err.message || "Photo upload failed");
      setUploadedImage("");
    } finally {
      setUploading(false);
    }
  };

  const handleStartTryOn = () => {
    if (!selectedCategory) { toast.error("Please select a category first!"); return; }
    if (!photoId) { toast.error("Please upload an image or take a photo!"); return; }
    navigate(`/catalog/${selectedCategory}`, { state: { photoId } });
  };

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-7xl mx-auto px-2">
        <AppHeader />

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {/* Image Upload / Camera */}
            <Card className="card-elegant">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ImageIcon className="w-5 h-5" />
                  Upload Your Photo
                </CardTitle>
                <CardDescription>Upload a photo or take one with your camera</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Camera view */}
                {cameraOpen && (
                  <div className="relative rounded-lg overflow-hidden bg-black">
                    <video
                      ref={videoRef}
                      autoPlay
                      playsInline
                      muted
                      className="w-full h-72 object-cover"
                      style={facingMode === "user" ? { transform: "scaleX(-1)" } : undefined}
                    />
                    <canvas ref={canvasRef} className="hidden" />

                    {!cameraReady && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/60">
                        <Loader2 className="w-8 h-8 text-white animate-spin" />
                      </div>
                    )}

                    {/* Camera controls */}
                    <div className="absolute bottom-4 inset-x-0 flex items-center justify-center gap-6">
                      <Button
                        size="icon"
                        variant="secondary"
                        className="rounded-full w-11 h-11 bg-white/20 backdrop-blur text-white hover:bg-white/40"
                        onClick={flipCamera}
                      >
                        <SwitchCamera className="w-5 h-5" />
                      </Button>
                      <button
                        onClick={capturePhoto}
                        disabled={!cameraReady}
                        className="w-16 h-16 rounded-full border-4 border-white bg-white/30 backdrop-blur flex items-center justify-center hover:bg-white/50 transition-colors disabled:opacity-40"
                      >
                        <CircleDot className="w-8 h-8 text-white" />
                      </button>
                      <Button
                        size="icon"
                        variant="secondary"
                        className="rounded-full w-11 h-11 bg-white/20 backdrop-blur text-white hover:bg-white/40"
                        onClick={stopCamera}
                      >
                        <X className="w-5 h-5" />
                      </Button>
                    </div>
                  </div>
                )}

                {/* Uploaded image preview */}
                {!cameraOpen && uploadedImage && (
                  <div className="relative">
                    <img src={uploadedImage} alt="Uploaded" className="w-full h-64 object-cover rounded-lg" />
                    {uploading && (
                      <div className="absolute inset-0 bg-black/40 rounded-lg flex items-center justify-center">
                        <Loader2 className="w-8 h-8 text-white animate-spin" />
                      </div>
                    )}
                    <Button
                      size="sm"
                      variant="secondary"
                      className="absolute top-2 right-2"
                      onClick={() => { setUploadedImage(""); setPhotoId(null); }}
                    >
                      Change
                    </Button>
                  </div>
                )}

                {/* Empty state */}
                {!cameraOpen && !uploadedImage && (
                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                    <div className="flex flex-col items-center gap-4">
                      <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center">
                        <ImageIcon className="w-8 h-8 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="text-lg font-medium mb-2">No image selected</p>
                        <p className="text-sm text-muted-foreground">Choose how to add your photo</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Action buttons */}
                {!cameraOpen && (
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" id="file-upload" />
                      <label htmlFor="file-upload">
                        <Button variant="outline" className="w-full h-12" asChild>
                          <span className="flex items-center gap-2">
                            <Upload className="w-4 h-4" />
                            Upload File
                          </span>
                        </Button>
                      </label>
                    </div>
                    <Button variant="outline" className="h-12" onClick={openCamera}>
                      <Camera className="w-4 h-4 mr-2" />
                      Open Camera
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Category Selection */}
            <Card className="card-elegant">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Select Category
                </CardTitle>
                <CardDescription>Choose the clothing category you want to try</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  {categories.map((category) => {
                    const Icon = category.icon;
                    const isSelected = selectedCategory === category.id;
                    return (
                      <div
                        key={category.id}
                        className={`p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 hover:scale-105 ${
                          isSelected ? "border-primary bg-primary/5 shadow-lg" : "border-border hover:border-primary/50"
                        }`}
                        onClick={() => setSelectedCategory(category.id)}
                      >
                        <div className="flex flex-col items-center text-center space-y-2">
                          <div className={`w-12 h-12 ${category.color} rounded-full flex items-center justify-center`}>
                            <Icon className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <h3 className="font-semibold">{category.title}</h3>
                            <p className="text-xs text-muted-foreground">{category.description}</p>
                          </div>
                          {isSelected && <Badge variant="default" className="text-xs">Selected</Badge>}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Panel */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="card-elegant">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Wand2 className="w-5 h-5" />
                  Virtual Try-On Preview
                </CardTitle>
                <CardDescription>Your AI-powered fashion preview will appear here</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="aspect-video bg-gradient-to-br from-muted/50 to-muted rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse-glow">
                      <Sparkles className="w-8 h-8 text-primary" />
                    </div>
                    <p className="text-lg font-medium mb-2">Ready for Magic!</p>
                    <p className="text-sm text-muted-foreground">Upload an image and select category to start</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="card-elegant">
              <CardContent className="pt-6">
                <Button
                  onClick={handleStartTryOn}
                  className="w-full h-14 btn-gradient-primary text-lg font-semibold"
                  disabled={!selectedCategory || !photoId || uploading}
                >
                  <Wand2 className="w-5 h-5 mr-2" />
                  Start Virtual Try-On
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                {(!selectedCategory || !photoId) && (
                  <p className="text-center text-sm text-muted-foreground mt-3">
                    {!photoId && "Upload an image"}
                    {!photoId && !selectedCategory && " and "}
                    {!selectedCategory && "select a category"} to continue
                  </p>
                )}
              </CardContent>
            </Card>

            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="w-12 h-12 bg-white rounded-lg card-elegant flex items-center justify-center mx-auto mb-2">
                  <Sparkles className="w-6 h-6 text-primary" />
                </div>
                <p className="text-sm font-medium">AI Powered</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-white rounded-lg card-elegant flex items-center justify-center mx-auto mb-2">
                  <Camera className="w-6 h-6 text-primary" />
                </div>
                <p className="text-sm font-medium">Real-time</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-white rounded-lg card-elegant flex items-center justify-center mx-auto mb-2">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <p className="text-sm font-medium">All Categories</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TryOn;
