import {
  useAdminListUsers,
  useAdminListServers,
  useAdminCreateUser,
  useAdminDeleteUser,
  useAdminCreateServer,
  getAdminListUsersQueryKey,
  getAdminListServersQueryKey,
  RegisterRequest,
  AdminCreateServerRequest
} from "@workspace/api-client-react";
import { getAuthHeaders } from "@/lib/auth";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";

export function useAdminData() {
  const users = useAdminListUsers({ request: { headers: getAuthHeaders() }});
  const servers = useAdminListServers({ request: { headers: getAuthHeaders() }});
  return { users, servers };
}

export function useAdminMutations() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const handleSuccess = (message: string, queryKey: any) => {
    toast({ title: "Success", description: message });
    queryClient.invalidateQueries({ queryKey });
  };

  const createUser = useAdminCreateUser({
    request: { headers: getAuthHeaders() },
    mutation: {
      onSuccess: () => handleSuccess("User created", getAdminListUsersQueryKey()),
      onError: (err: any) => toast({ variant: "destructive", title: "Error", description: err?.error || "Failed to create user" })
    }
  });

  const deleteUser = useAdminDeleteUser({
    request: { headers: getAuthHeaders() },
    mutation: {
      onSuccess: () => handleSuccess("User deleted", getAdminListUsersQueryKey()),
      onError: (err: any) => toast({ variant: "destructive", title: "Error", description: err?.error || "Failed to delete user" })
    }
  });

  const createServer = useAdminCreateServer({
    request: { headers: getAuthHeaders() },
    mutation: {
      onSuccess: () => handleSuccess("Server assigned to user", getAdminListServersQueryKey()),
      onError: (err: any) => toast({ variant: "destructive", title: "Error", description: err?.error || "Failed to create server" })
    }
  });

  return {
    createUser: (data: RegisterRequest) => createUser.mutate({ data }),
    isCreatingUser: createUser.isPending,
    deleteUser: (id: number) => deleteUser.mutate({ id }),
    isDeletingUser: deleteUser.isPending,
    createServer: (data: AdminCreateServerRequest) => createServer.mutate({ data }),
    isCreatingServer: createServer.isPending,
  };
}
