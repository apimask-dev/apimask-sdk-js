import { ApiMask } from "@apimask/sdk";

const client = new ApiMask({ apiKey: process.env.APIMASK_API_KEY! });

// Phase 1: resource methods become available, e.g.:
// const result = await client.resume.analyze({ resumeText: "..." });
void client;
