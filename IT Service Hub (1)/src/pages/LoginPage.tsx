import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuthStore } from '@/store/auth-store';
import { useToast } from '@/hooks/use-toast';
import { Mail, Shield } from 'lucide-react';

export default function LoginPage() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { sendOTP, login, isLoading } = useAuthStore();
  const [step, setStep] = useState<'email' | 'otp'>('email');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [canResend, setCanResend] = useState(false);
  const [resendTimer, setResendTimer] = useState(60);

  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await sendOTP(email);
      setStep('otp');
      setCanResend(false);
      setResendTimer(60);
      toast({
        title: 'OTP Sent',
        description: 'Check your email for the verification code.',
      });
    } catch (error: any) {
      console.error('Send OTP error:', error);
      toast({
        title: 'Error',
        description: error?.message || 'Failed to send OTP. Please try again.',
        variant: 'destructive',
      });
    }
  };

  const handleResendOTP = async () => {
    try {
      await sendOTP(email);
      setCanResend(false);
      setResendTimer(60);
      setOtp(''); // Clear the OTP field
      toast({
        title: 'OTP Resent',
        description: 'A new verification code has been sent to your email.',
      });
    } catch (error: any) {
      console.error('Resend OTP error:', error);
      toast({
        title: 'Error',
        description: error?.message || 'Failed to resend OTP. Please try again.',
        variant: 'destructive',
      });
    }
  };

  // Countdown timer for resend button
  useEffect(() => {
    if (step === 'otp' && resendTimer > 0) {
      const timer = setTimeout(() => {
        setResendTimer(resendTimer - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (resendTimer === 0) {
      setCanResend(true);
    }
  }, [step, resendTimer]);

  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate OTP format
    const cleanOTP = otp.trim();
    if (cleanOTP.length !== 6) {
      toast({
        title: 'Invalid OTP',
        description: 'Please enter all 6 digits of the verification code.',
        variant: 'destructive',
      });
      return;
    }
    
    if (!/^\d{6}$/.test(cleanOTP)) {
      toast({
        title: 'Invalid OTP',
        description: 'OTP must contain only numbers.',
        variant: 'destructive',
      });
      return;
    }
    
    try {
      await login(email, cleanOTP);
      toast({
        title: 'Login Successful',
        description: 'Welcome to the admin dashboard.',
      });
      navigate('/admin');
    } catch (error: any) {
      console.error('Verify OTP error:', error);
      
      // Provide more specific error messages
      let errorMessage = 'Invalid OTP. Please try again.';
      
      if (error?.message?.includes('Invalid verification code')) {
        errorMessage = 'The code you entered is incorrect or has expired. Please request a new code.';
      } else if (error?.message?.includes('Access Denied')) {
        errorMessage = error.message; // Use the custom admin access error message
      }
      
      toast({
        title: 'Error',
        description: errorMessage,
        variant: 'destructive',
      });
      
      // If OTP is invalid, allow user to easily request new code
      if (error?.message?.includes('Invalid verification code')) {
        setOtp(''); // Clear the OTP field
      }
    }
  };

  return (
    <div className="min-h-screen pt-20 flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-muted">
      <div className="max-w-md w-full">
        <div className="bg-card border border-border rounded-2xl p-8 shadow-xl">
          <div className="text-center mb-8">
            <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold mb-2">Admin Login</h1>
            <p className="text-muted-foreground">
              {step === 'email' ? 'Enter your email to receive OTP' : 'Enter the OTP sent to your email'}
            </p>
          </div>

          {step === 'email' ? (
            <form key="email" onSubmit={handleSendOTP} className="space-y-6">
              <div>
                <Label htmlFor="email">Email Address</Label>
                <div className="relative mt-1">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="pl-10"
                    placeholder="Enter your admin email"
                  />
                </div>
              </div>

              <Button type="submit" size="lg" className="w-full gradient-primary text-white" disabled={isLoading}>
                {isLoading ? 'Sending...' : 'Send OTP'}
              </Button>
            </form>
          ) : (
            <form key="otp" onSubmit={handleVerifyOTP} className="space-y-6">
              <div>
                <Label htmlFor="otp">Verification Code</Label>
                <Input
                  id="otp"
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  required
                  placeholder="Enter 6-digit code"
                  maxLength={6}
                  className="text-center text-2xl tracking-widest"
                />
              </div>

              <div className="space-y-3">
                <Button type="submit" size="lg" className="w-full gradient-primary text-white" disabled={isLoading}>
                  {isLoading ? 'Verifying...' : 'Verify & Login'}
                </Button>
                
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="ghost"
                    size="lg"
                    className="flex-1"
                    onClick={() => setStep('email')}
                  >
                    Back to Email
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    className="flex-1"
                    onClick={handleResendOTP}
                    disabled={!canResend || isLoading}
                  >
                    {canResend ? 'Resend Code' : `Resend (${resendTimer}s)`}
                  </Button>
                </div>
                
                <p className="text-xs text-center text-muted-foreground mt-2">
                  Didn't receive the code? Check your spam folder or wait {resendTimer}s to resend.
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
