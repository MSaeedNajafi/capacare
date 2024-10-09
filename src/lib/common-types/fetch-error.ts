export class SanityFetchError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'SanityFetchError';
  }
}
