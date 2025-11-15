import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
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

interface OTPModalProps {
  isOpen: boolean;
  onClose: () => void;
  email: string;
  password: string;
}

export function OTPModal({ isOpen, onClose, email, password }: OTPModalProps) {
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const handleConfirm = async () => {
    if (otp) {
      setIsLoading(true);
      try {
        const response = await fetch("/api/auth/verify-otp", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password, otp }),
          credentials: "include",
        });

        if (response.ok) {
          // Invalidate the auth query to trigger a refetch
          await queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
          toast({
            title: "Success!",
            description: "Registered and logged in successfully!",
          });
          onClose();
        } else {
          const errorData = await response.json();
          toast({
            title: "Error",
            description: errorData.message || "Failed to verify OTP. Please try again.",
            variant: "destructive",
          });
        }
      } catch (error) {
        console.error("Registration failed:", error);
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

  const maskedEmail = email ? `${email.substring(0, 2)}***@${email.substring(email.indexOf('@') + 1)}` : '';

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
          <p className="text-center text-sm text-muted-foreground">
            OTP sent to <span className="font-semibold text-foreground">{maskedEmail}</span>
          </p>
          
          <div className="space-y-2">
            <Label htmlFor="otp">Enter OTP:</Label>
            <Input
              id="otp"
              type="text"
              placeholder="Enter 6-digit OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="bg-blue-50"
              maxLength={6}
            />
          </div>
          
          <Button 
            onClick={handleConfirm} 
            className="w-full bg-green-600 hover:bg-green-700"
            disabled={isLoading || otp.length < 6}
            data-testid="button-verify-otp"
          >
            {isLoading ? "Verifying..." : "Verify & Complete Registration"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
