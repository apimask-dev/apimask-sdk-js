import { ResumeResource } from "./resources/resume.js";
import { AppStoreResource } from "./resources/appstore.js";
import { PdfResource } from "./resources/pdf.js";
import { OcrResource } from "./resources/ocr.js";
import { DevResource } from "./resources/dev.js";
import { ContentResource } from "./resources/content.js";

export interface ApiMaskOptions {
  apiKey: string;
  baseUrl?: string;
}

/**
 * ApiMask base client. Handles auth, retries, and error parsing.
 * Phase 0 scaffold — resource methods are stubbed.
 */
export class ApiMask {
  readonly apiKey: string;
  readonly baseUrl: string;

  readonly resume: ResumeResource;
  readonly appstore: AppStoreResource;
  readonly pdf: PdfResource;
  readonly ocr: OcrResource;
  readonly dev: DevResource;
  readonly content: ContentResource;

  constructor(options: ApiMaskOptions) {
    if (!options.apiKey) {
      throw new Error("ApiMask: `apiKey` is required");
    }
    this.apiKey = options.apiKey;
    this.baseUrl = options.baseUrl ?? "https://api.apimask.dev";

    this.resume = new ResumeResource(this);
    this.appstore = new AppStoreResource(this);
    this.pdf = new PdfResource(this);
    this.ocr = new OcrResource(this);
    this.dev = new DevResource(this);
    this.content = new ContentResource(this);
  }

  /** Low-level request helper. Not yet implemented. */
  async request<T>(_path: string, _body?: unknown): Promise<T> {
    throw new Error("ApiMask.request is not implemented yet");
  }
}
