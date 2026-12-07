import {
  addImageDownloads,
  cancelImageDownload,
  getImageDownloads,
  onGalleryJobsChanged,
  retryImageDownload,
} from "../lib/api/gallery";
import type {
  AddImageDownloadRequest,
  ImageDownloadJob,
} from "../types/gallery";
import {
  createJobQueueStore,
  formatErrorMessage,
  useQueueEvents,
} from "./createJobQueueStore";

interface GalleryJobsExtra {
  hydrate: () => Promise<void>;
  enqueueMany: (items: AddImageDownloadRequest[]) => Promise<void>;
}

export const useGalleryJobs = createJobQueueStore<
  ImageDownloadJob,
  GalleryJobsExtra
>(cancelImageDownload, retryImageDownload, (set) => ({
  hydrate: async () => {
    try {
      const jobs = await getImageDownloads();
      set({ jobs, error: null });
    } catch (error) {
      set({ error: formatErrorMessage(error) });
    }
  },
  enqueueMany: async (items) => {
    if (items.length === 0) return;
    set({ error: null });
    try {
      await addImageDownloads(items);
    } catch (error) {
      set({ error: formatErrorMessage(error) });
      throw error;
    }
  },
}));

function handleGalleryJobsChanged(jobs: ImageDownloadJob[]) {
  useGalleryJobs.setState({ jobs });
}

export function useGalleryJobEvents(): void {
  const hydrate = useGalleryJobs((state) => state.hydrate);
  useQueueEvents(hydrate, onGalleryJobsChanged, handleGalleryJobsChanged);
}
