import "./globals.css";
import { ThemeProvider } from "../contexts/themeMode";
import { UserProvider } from "@/contexts/userContext";
import ThemeSync from "../components/theme/functions/ThemeSync";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>
        <UserProvider>
          <ThemeProvider>
            <ThemeSync/>
            {children}
          </ThemeProvider>
        </UserProvider>
      </body>
    </html>
  );
}
