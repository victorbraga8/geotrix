import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gotrix São Gonçalo | Mobilidade elétrica",
  description: "Motos, scooters e bikes elétricas para viver a cidade com mais leveza.",
  openGraph: {
    title: "Gotrix São Gonçalo | Mais caminho.",
    description: "Mobilidade elétrica para viver a cidade com mais leveza.",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
