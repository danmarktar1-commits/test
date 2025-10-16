export function assertServerOnly(): void {
  if (typeof window !== "undefined") {
    throw new Error("Database utilities can only be used on the server.");
  }
}
