import { Cormorant_Garamond, Inter_Tight } from "next/font/google";

// Roman + italic garamond for display, a tight neo-grotesk for everything else.
// The archived studies' fonts live in design/studies/fonts.ts.
export const garamond = Cormorant_Garamond({
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--nf-garamond",
});
export const grotesk = Inter_Tight({ subsets: ["latin"], variable: "--nf-grotesk" });
