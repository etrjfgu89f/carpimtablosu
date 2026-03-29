import { 
  useListServers, 
  useGetServer, 
  useCreateServer, 
  useDeleteServer,
  useStartServer,
  useStopServer,
  useRestartServer,
  useSendCommand,
  getListServersQueryKey,
  getGetServerQueryKey,
  CreateServerRequest,
  CommandRequest
} from "@workspace/api-client-react";
import { getAuthHeaders } from "@/lib/auth";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";

export function useServersList() {
  return useListServers({
    request: { headers: getAuthHeaders() }
  });
}

export function useServerDetail(id: number) {
  return useGetServer(id, {
    request: { headers: getAuthHeaders() },
    query: { refetchInterval: 5000 } // Poll for status updates
  });
}

export function useServerMutations() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const handleSuccess = (message: string) => {
    toast({ title: "Success", description: message });
    queryClient.invalidateQueries({ queryKey: getListServersQueryKey() });
  };

  const handleError = (action: string, err: any) => {
    toast({ 
      variant: "destructive", 
      title: `${action} Failed`, 
      description: err?.error || `Could not ${action.toLowerCase()} server` 
    });
  };

  const create = useCreateServer({
    request: { headers: getAuthHeaders() },
    mutation: {
      onSuccess: () => handleSuccess("Server created successfully"),
      onError: (err) => handleError("Create", err)
    }
  });

  const deleteSrv = useDeleteServer({
    request: { headers: getAuthHeaders() },
    mutation: {
      onSuccess: () => handleSuccess("Server deleted successfully"),
      onError: (err) => handleError("Delete", err)
    }
  });

  const start = useStartServer({
    request: { headers: getAuthHeaders() },
    mutation: {
      onSuccess: (_, variables) => {
        handleSuccess("Server is starting...");
        queryClient.invalidateQueries({ queryKey: getGetServerQueryKey(variables.id) });
      },
      onError: (err) => handleError("Start", err)
    }
  });

  const stop = useStopServer({
    request: { headers: getAuthHeaders() },
    mutation: {
      onSuccess: (_, variables) => {
        handleSuccess("Server is stopping...");
        queryClient.invalidateQueries({ queryKey: getGetServerQueryKey(variables.id) });
      },
      onError: (err) => handleError("Stop", err)
    }
  });

  const restart = useRestartServer({
    request: { headers: getAuthHeaders() },
    mutation: {
      onSuccess: (_, variables) => {
        handleSuccess("Server is restarting...");
        queryClient.invalidateQueries({ queryKey: getGetServerQueryKey(variables.id) });
      },
      onError: (err) => handleError("Restart", err)
    }
  });

  const sendCmd = useSendCommand({
    request: { headers: getAuthHeaders() },
    mutation: {
      onError: (err) => handleError("Send Command", err)
    }
  });

  return {
    createServer: (data: CreateServerRequest) => create.mutate({ data }),
    isCreating: create.isPending,
    deleteServer: (id: number) => deleteSrv.mutate({ id }),
    isDeleting: deleteSrv.isPending,
    startServer: (id: number) => start.mutate({ id }),
    isStarting: start.isPending,
    stopServer: (id: number) => stop.mutate({ id }),
    isStopping: stop.isPending,
    restartServer: (id: number) => restart.mutate({ id }),
    isRestarting: restart.isPending,
    sendCommand: (id: number, data: CommandRequest) => sendCmd.mutate({ id, data }),
    isSendingCommand: sendCmd.isPending,
  };
}
