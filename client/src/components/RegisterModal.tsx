import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

interface RegisterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToOTP: (email: string, password: string) => void;
}

export function RegisterModal({ isOpen, onClose, onSwitchToOTP }: RegisterModalProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleRegister = async () => {
    if (email && password) {
      setIsLoading(true);
      try {
        const response = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });

        if (response.ok) {
          toast({
            title: "OTP Sent!",
            description: `An OTP has been sent to ${email}. Please enter it to complete registration.`,
          });
          onSwitchToOTP(email, password);
        } else {
          const errorData = await response.json();
          toast({
            title: "Error",
            description: errorData.message || "Registration failed. Please try again.",
            variant: "destructive",
          });
        }
      } catch (error) {
        console.error("Registration error:", error);
        toast({
          title: "Error",
          description: "An error occurred. Please try again.",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader className="pb-4">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-2">
              <span className="text-[#4a7c59]">WILDLIFE</span>{" "}
              <span className="text-[#6b4423]">GUARDIAN</span>
            </h1>
          </div>
        </DialogHeader>
        
        <div className="space-y-4">
          <h2 className="text-center text-lg font-bold uppercase">Register for Wildlife Guardian!</h2>
          
          <div className="space-y-2">
            <Label htmlFor="reg-email">Email:</Label>
            <Input
              id="reg-email"
              type="email"
              placeholder="user@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-blue-50"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="reg-password">Password:</Label>
            <Input
              id="reg-password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-blue-50"
            />
          </div>
          
          <Button 
            onClick={handleRegister} 
            className="w-full bg-blue-500 hover:bg-blue-600"
            disabled={isLoading}
            data-testid="button-register-submit"
          >
            {isLoading ? "Sending OTP..." : "Register Now"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
