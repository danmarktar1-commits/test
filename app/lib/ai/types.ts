export interface GenerateVariationsInput {
  sourceImageBase64: string;
  prompt?: string;
  variationCount?: number;
}

export interface NanoBananaImageClient {
  generateVariations(input: GenerateVariationsInput): Promise<string[]>;
}
