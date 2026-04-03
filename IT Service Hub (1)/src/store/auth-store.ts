import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { auth, table } from '@devvai/devv-code-backend';

// Master admin email - has full system control
const MASTER_ADMIN_EMAIL = 'biran8062@gmail.com';

interface User {
  uid: string;
  email: string;
  name: string;
  isMasterAdmin: boolean;
  role: 'master' | 'admin';
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  setUser: (user: User | null) => void;
  login: (email: string, otp: string) => Promise<void>;
  logout: () => Promise<void>;
  sendOTP: (email: string) => Promise<void>;
  isMasterAdmin: () => boolean;
  checkAdminAccess: (email: string) => Promise<{ hasAccess: boolean; role: 'master' | 'admin' | null }>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,

      setUser: (user) => set({ user, isAuthenticated: !!user }),

      checkAdminAccess: async (email: string) => {
        // Check if master admin
        if (email.toLowerCase() === MASTER_ADMIN_EMAIL.toLowerCase()) {
          return { hasAccess: true, role: 'master' };
        }

        // Check admin_users table - get all admin users and filter by email
        // Since we don't have _uid yet (user hasn't logged in), we need to scan the table
        try {
          console.log('Checking admin access for email:', email);
          
          // Get all admin users (no query filter, just scan the table)
          const response = await table.getItems('fcjp6eod8mbk', {
            limit: 100, // Get all admin users
          });

          console.log('Admin users found:', response.items);

          if (response.items && response.items.length > 0) {
            // Find active admin user with matching email
            const adminUser = response.items.find((item: any) => 
              item.email?.toLowerCase() === email.toLowerCase() && 
              item.status === 'active'
            );
            
            console.log('Matching admin user:', adminUser);
            
            if (adminUser) {
              return { hasAccess: true, role: (adminUser.role as 'admin') || 'admin' };
            }
          }
          
          console.log('No active admin found for email:', email);
          return { hasAccess: false, role: null };
        } catch (error) {
          console.error('Error checking admin access:', error);
          return { hasAccess: false, role: null };
        }
      },

      sendOTP: async (email: string) => {
        try {
          set({ isLoading: true });
          // Send OTP without checking admin access first
          // Admin access will be validated after OTP verification in login()
          await auth.sendOTP(email);
        } finally {
          set({ isLoading: false });
        }
      },

      login: async (email: string, otp: string) => {
        try {
          set({ isLoading: true });
          
          // First verify the OTP to authenticate the user
          const response = await auth.verifyOTP(email, otp);
          
          // After successful authentication, check if user has admin access
          const { hasAccess, role } = await get().checkAdminAccess(email);
          if (!hasAccess) {
            // User is authenticated but doesn't have admin access
            await auth.logout(); // Clean up the auth session
            throw new Error('Access Denied: Your account does not have admin privileges. Please contact the system administrator.');
          }

          // User is authenticated AND has admin access
          const user = {
            uid: response.user.uid,
            email: response.user.email,
            name: response.user.name || (role === 'master' ? 'Master Admin' : 'Admin'),
            isMasterAdmin: role === 'master',
            role: role || 'admin',
          };
          set({ user, isAuthenticated: true });
        } finally {
          set({ isLoading: false });
        }
      },

      logout: async () => {
        try {
          await auth.logout();
          set({ user: null, isAuthenticated: false });
        } catch (error) {
          console.error('Logout error:', error);
        }
      },

      isMasterAdmin: () => {
        const state = get();
        return state.user?.isMasterAdmin || false;
      },
    }),
    {
      name: 'auth-storage',
    }
  )
);
