import type { Driver } from "../types/results.types";

export function driverName(driver: Driver) {
  return `${driver.givenName} ${driver.familyName}`;
}

export function driverCode(driver: Driver) {
  if (driver.code) return driver.code;
  return driver.familyName
    .normalize("NFD")
    .replace(/[^A-Za-z]/g, "")
    .slice(0, 3)
    .toUpperCase();
}
