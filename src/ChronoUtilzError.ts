/**
 * ChronoUtilz error class
 */
export class ChronoUtilzError extends Error {
  constructor(message: string) {
    super(`ChronoUtilz Error: ${message}`);
    this.name = 'ChronoUtilzError';

    // V8 (Node, Chrome) can omit this constructor from the stack trace; other engines lack the hook.
    const engine = Error as { captureStackTrace?: (target: object, constructor: unknown) => void };
    if (engine.captureStackTrace) {
      engine.captureStackTrace(this, ChronoUtilzError);
    }
  }
}
