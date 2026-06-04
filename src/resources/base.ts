import type { ApiMask } from "../client.js";

export abstract class Resource {
  protected readonly client: ApiMask;

  constructor(client: ApiMask) {
    this.client = client;
  }
}
