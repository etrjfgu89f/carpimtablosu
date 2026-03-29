import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";
import { 
  useLogin, 
  useRegister,
  LoginRequest,
  RegisterRequest,
  useGetMe,
  getGetMeQueryKey
} from "@workspace/api-client-react";
import { setToken, removeToken, getAuthHeaders, getToken } from "@/lib/auth";

export function useAuthActions() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const loginMutation = useLogin({
    mutation: {
      onSuccess: (data) => {
        setToken(data.token);
        queryClient.invalidateQueries({ queryKey: getGetMeQueryKey() });
        toast({ title: "Welcome back!", description: "Successfully logged in." });
        setLocation("/");
      },
      onError: (err: any) => {
        toast({ 
          variant: "destructive", 
          title: "Login failed", 
          description: err?.error || "Invalid credentials" 
        });
      }
    }
  });

  const registerMutation = useRegister({
    mutation: {
      onSuccess: (data) => {
        setToken(data.token);
        queryClient.invalidateQueries({ queryKey: getGetMeQueryKey() });
        toast({ title: "Welcome to LexorPanel!", description: "Your account has been created." });
        setLocation("/");
      },
      onError: (err: any) => {
        toast({ 
          variant: "destructive", 
          title: "Registration failed", 
          description: err?.error || "Could not create account" 
        });
      }
    }
  });

  const logout = () => {
    removeToken();
    queryClient.clear();
    setLocation("/auth/login");
  };

  return {
    login: (data: LoginRequest) => loginMutation.mutate({ data }),
    isLoggingIn: loginMutation.isPending,
    register: (data: RegisterRequest) => registerMutation.mutate({ data }),
    isRegistering: registerMutation.isPending,
    logout
  };
}

export function useCurrentUser() {
  const token = getToken();
  return useGetMe({
    query: {
      enabled: !!token,
      retry: false,
    },
    request: {
      headers: getAuthHeaders()
    }
  });
}
