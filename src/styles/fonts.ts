import { Shippori_Mincho, Cormorant_Garamond, Zen_Kaku_Gothic_New } from "next/font/google";

export const shipporiMincho = Shippori_Mincho({
    weight: ["400", "500", "600", "700", "800"],
    subsets: ["latin"],
    variable: "--font-serif-jp",
    display: "swap",
});

export const cormorantGaramond = Cormorant_Garamond({
    weight: ["300", "400", "500", "600", "700"],
    subsets: ["latin"],
    variable: "--font-serif-en",
    display: "swap",
});

export const zenKakuGothicNew = Zen_Kaku_Gothic_New({
    weight: ["300", "400", "500", "700"],
    subsets: ["latin"],
    variable: "--font-sans-jp",
    display: "swap",
});
