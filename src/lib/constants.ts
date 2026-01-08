export const SITE_CONFIG = {
    name: "和食屋 なごみ",
    description: "四季を味わう、大人の隠れ家。",
    address: "〒100-0000 東京都千代田区...", // Placeholder
    phone: "03-0000-0000",
    hours: {
        lunch: "11:30 - 14:30 (L.O. 14:00)",
        dinner: "17:30 - 22:00 (L.O. 21:00)",
    },
    closed: "毎週水曜日、第一・第三火曜日",
};

export const NAV_ITEMS = [
    { label: "お祝い・法事", href: "#concept" }, // Temporarily mapping to concept/story
    { label: "お料理", href: "#menu" },
    { label: "お部屋", href: "#interior" },
    { label: "店舗情報", href: "#access" },
] as const;
