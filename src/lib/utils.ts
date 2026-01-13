import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: Date | string | number, options?: Intl.DateTimeFormatOptions): string {
  const d = new Date(date);
  return d.toLocaleDateString("en-US", options ?? {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function formatTime(date: Date | string | number): string {
  const d = new Date(date);
  const hours = d.getHours().toString().padStart(2, "0");
  const minutes = d.getMinutes().toString().padStart(2, "0");
  return `${hours}:${minutes}`;
}

export function isSameDay(dateLeft: Date, dateRight: Date): boolean {
  return (
    dateLeft.getFullYear() === dateRight.getFullYear() &&
    dateLeft.getMonth() === dateRight.getMonth() &&
    dateLeft.getDate() === dateRight.getDate()
  );
}

export function isBeforeDate(date: Date, dateToCompare: Date): boolean {
  return date.getTime() < dateToCompare.getTime();
}

export function setDateTime(date: Date, hours: number, minutes: number): Date {
  const newDate = new Date(date);
  newDate.setHours(hours);
  newDate.setMinutes(minutes);
  return newDate;
}

/**
 * Transforms an input string to a standardized name format:
 * - Max length: 48 characters
 * - Only alphanumeric, spaces, dashes (-), and underscores (_)
 * - Converts all characters to uppercase
 */
export function transformNameInput(value: string): string {
  return value
    .replace(/[^a-zA-Z0-9\s-_]/g, "")
    .toUpperCase()
    .slice(0, 48);
}
