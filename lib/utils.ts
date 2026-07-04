import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Strips everything but digits/leading + so phone strings can build tel: links. */
export function telHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

/** Strips everything but digits/leading + so phone strings can build sms: links. */
export function smsHref(phone: string) {
  return `sms:${phone.replace(/[^\d+]/g, "")}`;
}
