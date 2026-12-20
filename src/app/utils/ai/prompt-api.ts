export interface PromptSession {
  prompt(message: string): Promise<string>;
  destroy(): void;
}

interface LanguageModelAPI {
  availability(): Promise<
    "available" | "downloadable" | "downloading" | "unavailable"
  >;

  create(options?: {
    monitor?: (monitor: EventTarget) => void;
  }): Promise<PromptSession>;
}

export async function checkPromptAPI() {
  const api = (window as any).LanguageModel as
    | LanguageModelAPI
    | undefined;

  if (!api) {
    return {
      supported: false,
      availability: "unavailable",
    };
  }

  const availability = await api.availability();

  return {
    supported: availability !== "unavailable",
    availability,
  };
}

export async function createPromptSession(
  onProgress?: (progress: number) => void
): Promise<PromptSession> {
  const api = (window as any).LanguageModel as
    | LanguageModelAPI
    | undefined;

  if (!api) {
    throw new Error("Prompt API is not supported by this browser.");
  }

  const availability = await api.availability();

  if (availability === "unavailable") {
    throw new Error("The AI model is unavailable on this device.");
  }

  return api.create({
    monitor(monitor) {
      monitor.addEventListener("downloadprogress", (event: Event) => {
        const progressEvent = event as ProgressEvent;
        onProgress?.(progressEvent.loaded);
      });
    },
  });
}
