import {
  useListFiles,
  useGetFileContent,
  useSaveFileContent,
  useUploadFile,
  getListFilesQueryKey,
  getGetFileContentQueryKey,
} from "@workspace/api-client-react";
import { getAuthHeaders } from "@/lib/auth";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";

export function useServerFiles(id: number, path: string = "/") {
  return useListFiles(id, { path }, {
    request: { headers: getAuthHeaders() }
  });
}

export function useFileContent(id: number, path: string) {
  return useGetFileContent(id, { path }, {
    request: { headers: getAuthHeaders() },
    query: { enabled: !!path && !path.endsWith('/') }
  });
}

export function useFileMutations(serverId: number, currentPath: string) {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const saveContent = useSaveFileContent({
    request: { headers: getAuthHeaders() },
    mutation: {
      onSuccess: (_, variables) => {
        toast({ title: "Saved", description: "File content saved successfully." });
        queryClient.invalidateQueries({ queryKey: getGetFileContentQueryKey(serverId, { path: variables.params.path }) });
      },
      onError: (err: any) => {
        toast({ variant: "destructive", title: "Error", description: err?.error || "Failed to save file" });
      }
    }
  });

  const uploadFile = useUploadFile({
    request: { headers: getAuthHeaders() },
    mutation: {
      onSuccess: () => {
        toast({ title: "Uploaded", description: "File uploaded successfully." });
        queryClient.invalidateQueries({ queryKey: getListFilesQueryKey(serverId, { path: currentPath }) });
      },
      onError: (err: any) => {
        toast({ variant: "destructive", title: "Error", description: err?.error || "Failed to upload file" });
      }
    }
  });

  return {
    saveContent: (path: string, content: string) => saveContent.mutate({ id: serverId, params: { path }, data: { content } }),
    isSaving: saveContent.isPending,
    upload: (file: File) => uploadFile.mutate({ id: serverId, params: { path: currentPath }, data: { file } }),
    isUploading: uploadFile.isPending
  };
}
