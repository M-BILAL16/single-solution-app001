import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function scrollToSection(id: string) {
  const target = document.querySelector(id);

  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}
