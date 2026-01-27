import type { Metadata } from "next";
import { Poppins, IBM_Plex_Sans } from "next/font/google";
import StyledComponentsRegistry from "./lib/registry";
import { ProviderTheme } from "./providers/theme-provider";
import { Header } from "./components/header";
import { ReactQueryClientProvider } from "./providers/react-query";
import { ProviderRedux } from "./providers/provider-redux";
import { Toaster } from "sonner";
import { Foother } from "./components/footer";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const ibm = IBM_Plex_Sans({
  variable: "--ibm-plex-sans",
  subsets: ["greek"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "NFT Stars Marketplace | Compre e Venda Ativos Digitais",
  description:
    "O NFT Stars é um marketplace responsivo e interativo de NFTs. Explore coleções exclusivas, utilize nosso carrinho de compras inteligente e aproveite uma experiência de usuário fluida e moderna.",
  keywords: [
    "NFT",
    "Marketplace",
    "Next.js",
    "Blockchain",
    "Frontend Challenge",
    "React",
  ],
  authors: [{ name: "StarSoft" }],
  openGraph: {
    title: "NFT Stars Marketplace",
    description:
      "O NFT Stars é um marketplace responsivo e interativo de NFTs. Explore coleções exclusivas, utilize nosso carrinho de compras inteligente e aproveite uma experiência de usuário fluida e moderna.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.className} ${ibm.variable} antialiased`}>
        <StyledComponentsRegistry>
          <ProviderRedux>
            <ProviderTheme>
              <ReactQueryClientProvider>
                <Header />
                {children}
                <Foother />
                <Toaster richColors position="top-right" />
              </ReactQueryClientProvider>
            </ProviderTheme>
          </ProviderRedux>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
