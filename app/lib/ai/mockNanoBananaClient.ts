import type { GenerateVariationsInput, NanoBananaImageClient } from "./types";

const PLACEHOLDER_PROMPTS = [
  "Ultra detailed matte painting",
  "Studio lighting portrait",
  "Cinematic sci-fi render",
  "Fine art watercolor",
  "Vibrant editorial look"
];

export class MockNanoBananaClient implements NanoBananaImageClient {
  async generateVariations(input: GenerateVariationsInput): Promise<string[]> {
    const { variationCount = 3 } = input;

    // Artificial delay to mimic remote processing
    await new Promise((resolve) => setTimeout(resolve, 750));

    return Array.from({ length: variationCount }, (_, index) => {
      const prompt = PLACEHOLDER_PROMPTS[index % PLACEHOLDER_PROMPTS.length];
      const seed = Buffer.from(`${input.sourceImageBase64}:${prompt}:${index}`).toString("base64url");
      // Using picsum as a visual stand-in for generated imagery.
      return `https://picsum.photos/seed/${seed}/512/512`;
    });
  }
}
