import "./globals.css";
import NavBar from "../components/NavBar";
import { Inter } from "next/font/google";

export const metadata = {
  title: "Casa Móvil Sur — Feria Barcelona",
  description: "Mobilhomes y casas modulares. Ofertas exclusivas en la feria de Barcelona.",
};

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="font-sans antialiased noise overflow-x-hidden">
        <NavBar />
        {children}
      </body>
    </html>
  );
}
