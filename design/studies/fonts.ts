// Fonts used only by the archived homepage studies (v1 Couture Catalogue, v3 Vitrine).
// Moved out of app/fonts.ts so the live site doesn't preload them.
import { Archivo, Hanken_Grotesk, Italiana, Monsieur_La_Doulaise, Oranienbaum } from "next/font/google";

// v1 Couture: ultra-condensed didone + copperplate script + wide-tracked label caps
export const didone = Oranienbaum({ weight: "400", subsets: ["latin"], variable: "--nf-didone" });
export const script = Monsieur_La_Doulaise({ weight: "400", subsets: ["latin"], variable: "--nf-script" });
export const label = Archivo({ subsets: ["latin"], variable: "--nf-label" });

// v3 Vitrine: hairline display caps + museum-label grotesk
export const italiana = Italiana({ weight: "400", subsets: ["latin"], variable: "--nf-italiana" });
export const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--nf-hanken" });
