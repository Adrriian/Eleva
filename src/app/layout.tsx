import "./globals.css";
import { ThemeProvider } from "../contexts/themeMode";
import { UserProvider } from "@/contexts/userContext";
import ThemeSync from "../components/theme/functions/ThemeSync";
import { Inter, Poppins } from "next/font/google";
import { Comfortaa } from "next/font/google";

const comfortaa = Comfortaa({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700",],
  variable: "--font-comfortaa",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900",],
  variable: "--font-inter",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900",],
  variable: "--font-poppins",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className={`${inter.variable} ${poppins.variable} ${comfortaa.variable}`}>
      <body>
        <UserProvider>
          <ThemeProvider>
            <ThemeSync />
            {children}
          </ThemeProvider>
        </UserProvider>
      </body>
    </html>
  );
}
