import type { SocialLink, StorefrontFooterColumn } from "@raketech/ui";

export const STORE_NAME =
  process.env.NEXT_PUBLIC_STORE_NAME?.trim() || "Raketech 3D";

export const STORE_SUBTITLE = "Studio 3D Print";

export const STORE_DESCRIPTION =
  "Accesorios impresos en 3D para consolas y escritorios, con materiales elegidos para durar y un acabado que se siente premium.";

export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || "584227180378";

export const STORE_SOCIAL_LINKS: SocialLink[] = [
  { platform: "instagram", href: "https://www.instagram.com/raketech.ve" },
  { platform: "facebook", href: "https://www.facebook.com/Raketech.ve" },
  { platform: "tiktok", href: "https://www.tiktok.com/@raketech" },
];

export const STORE_FOOTER_COLUMNS: StorefrontFooterColumn[] = [
  {
    title: "Piezas",
    links: [
      { label: "Destacados", href: "/#featured" },
      { label: "Catálogo completo", href: "/catalog" },
      { label: "Diseño a medida", href: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("¡Hola! Quiero consultar por un diseño 3D personalizado.")}` },
    ],
  },
  {
    title: "Materiales",
    links: [
      { label: "PLA+", href: "/#catalog" },
      { label: "PETG", href: "/#catalog" },
      { label: "Resina", href: "/#catalog" },
    ],
  },
];
