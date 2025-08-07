import { Inter, Lusitana } from "next/font/google";

export const inter = Inter({
  subsets: ["latin"],
  // Inter has many weights, so you can omit weight if you want the default
});

export const lusitana = Lusitana({
  subsets: ["latin"],
  weight: ["400", "700"], // REQUIRED for Lusitana
});
