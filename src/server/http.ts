// The thrown value's message when it has one, otherwise the caller's fallback text
export function errorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}
