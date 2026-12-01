export interface SlugifyOptions {
  /** String placed between tokens. Default: "-" */
  separator?: string;
  /** Lowercase the result. Default: true */
  lower?: boolean;
  /** Regex of characters to keep as-is (CJK, emoji). Default: null */
  keep?: RegExp | null;
}

export function slugify(input: unknown, options?: SlugifyOptions): string;

export function camelCase(input: unknown): string;
export function snakeCase(input: unknown): string;
export function kebabCase(input: unknown): string;
export function titleCase(input: unknown): string;
export function truncate(input: unknown, length?: number, end?: string): string;
export function pad(input: unknown, length?: number, char?: string): string;

export const VERSION: string;
