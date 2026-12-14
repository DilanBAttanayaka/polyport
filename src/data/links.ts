export interface ExternalLinkItem {
  id:
    | "instagram"
    | "youtube"
    | "twitter"
    | "tiktok"
    | "facebook"
    | "artstation"
    | "pinterest"
    | "discord"
    | "unity"
    | "fab"
    | "itch"
    | "cgtrader";
  label: string;
  href: string;
}

export const SOCIAL_LINKS: ExternalLinkItem[] = [
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/polyport_studio/",
  },
  {
    id: "youtube",
    label: "YouTube",
    href: "https://youtube.com/@polyport_studio?si=09QOcmwpNT_F42pv",
  },
  {
    id: "twitter",
    label: "X / Twitter",
    href: "https://x.com/Studio_polyport",
  },
  {
    id: "tiktok",
    label: "TikTok",
    href: "https://www.tiktok.com/@polyport3",
  },
  {
    id: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61590437253713",
  },
  {
    id: "artstation",
    label: "ArtStation",
    href: "https://www.artstation.com/polyport_studio",
  },
  {
    id: "pinterest",
    label: "Pinterest",
    href: "https://www.pinterest.com/polyport_studio/",
  },
  {
    id: "discord",
    label: "Discord",
    href: "https://discord.gg/2AxzVfmkrk",
  },
];

export const STORE_LINKS: ExternalLinkItem[] = [
  {
    id: "unity",
    label: "Unity Asset Store",
    href: "https://assetstore.unity.com/publishers/150926?preview=1",
  },
  {
    id: "fab",
    label: "Unreal Fab",
    href: "https://www.fab.com/sellers/Studio%20Polyport",
  },
  {
    id: "itch",
    label: "itch.io",
    href: "https://polyport-studio.itch.io/",
  },
  {
    id: "cgtrader",
    label: "CGTrader",
    href: "https://www.cgtrader.com/designers/polyport-studio",
  },
];
