import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

const Auth = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [userType, setUserType] = useState<"student" | "alumni">("student");

  const handleAuth = (type: "signin" | "signup") => {
    toast({
      title: type === "signin" ? "Signed in successfully!" : "Account created!",
      description: "Redirecting to dashboard...",
    });
    
    // Simulate authentication - in production, this would connect to backend
    setTimeout(() => {
      navigate("/dashboard");
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-hero flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Button
          variant="ghost"
          onClick={() => navigate("/")}
          className="mb-6 text-primary-foreground hover:bg-primary-foreground/10"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Home
        </Button>

        <Card className="shadow-large">
          <CardHeader className="space-y-1">
            <div className="flex items-center justify-center mb-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-hero flex items-center justify-center">
                <span className="text-2xl font-bold text-primary-foreground">RL</span>
              </div>
            </div>
            <CardTitle className="text-2xl text-center">Welcome to RAMAIAH LINK</CardTitle>
            <CardDescription className="text-center">
              Connect with mentors and grow your career
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="signin" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="signin">Sign In</TabsTrigger>
                <TabsTrigger value="signup">Sign Up</TabsTrigger>
              </TabsList>

              <TabsContent value="signin">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleAuth("signin");
                  }}
                  className="space-y-4"
                >
                  <div className="space-y-2">
                    <Label htmlFor="signin-email">RUAS Email</Label>
                    <Input
                      id="signin-email"
                      type="email"
                      placeholder="your.name@ruas.ac.in"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="signin-password">Password</Label>
                    <Input
                      id="signin-password"
                      type="password"
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full bg-gradient-hero">
                    Sign In
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="signup">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleAuth("signup");
                  }}
                  className="space-y-4"
                >
                  <div className="space-y-3">
                    <Label>I am a</Label>
                    <RadioGroup value={userType} onValueChange={(value) => setUserType(value as "student" | "alumni")}>
                      <div className="flex items-center space-x-2 p-3 border border-border rounded-lg cursor-pointer hover:bg-muted/50">
                        <RadioGroupItem value="student" id="student" />
                        <Label htmlFor="student" className="cursor-pointer flex-1">
                          Student (Mentee)
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2 p-3 border border-border rounded-lg cursor-pointer hover:bg-muted/50">
                        <RadioGroupItem value="alumni" id="alumni" />
                        <Label htmlFor="alumni" className="cursor-pointer flex-1">
                          Alumni / Faculty (Mentor)
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="signup-name">Full Name</Label>
                    <Input
                      id="signup-name"
                      type="text"
                      placeholder="John Doe"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="signup-email">RUAS Email</Label>
                    <Input
                      id="signup-email"
                      type="email"
                      placeholder="your.name@ruas.ac.in"
                      required
                    />
                    <p className="text-xs text-muted-foreground">
                      You'll receive a verification email
                    </p>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="signup-password">Password</Label>
                    <Input
                      id="signup-password"
                      type="password"
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full bg-gradient-hero">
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
