import "./globals.css";
import NavBar from "../components/NavBar";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata = {
  title: "Casa Móvil Sur — Feria Barcelona",
  description: "Mobilhomes y casas modulares. Ofertas exclusivas en la feria de Barcelona.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className={`${inter.variable} font-sans antialiased`}>
        <NavBar />
        {children}
      </body>
    </html>
  );
}
