import { Compass, Gift, GraduationCap, LayoutGrid, LibraryBig, Route, ShieldCheck, Sparkles } from "lucide-react";

export const navigation = [
  {
    label: "Workspace",
    links: [
      { href: "/", title: "Overview", icon: LayoutGrid },
      { href: "/start-here", title: "Start Here", icon: Compass },
      { href: "/roadmap", title: "7-Day Roadmap", icon: Route },
      { href: "/university", title: "Digital Product University", icon: GraduationCap },
    ],
  },
  {
    label: "Resources",
    links: [
      { href: "/product-library", title: "Product Library", icon: LibraryBig },
      { href: "/bonuses", title: "Bonuses", icon: Gift },
      { href: "/ai-tools", title: "AI Tools & Marketing", icon: Sparkles },
      { href: "/faq-licensing", title: "FAQ & Licensing", icon: ShieldCheck },
    ],
  },
];

export const destinationByGroup: Record<string, string> = {
  library: "/product-library",
  bonus: "/bonuses",
  university: "/university",
  licensing: "/faq-licensing",
  guide: "/start-here",
};
