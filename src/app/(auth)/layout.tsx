import { UserProvider } from "@/contexts/userContext";

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html>
            <body>
                <div className="flex flex-col h-screen w-full lg:items-center lg:justify-center">
                    <UserProvider>
                    {children}
                    </UserProvider>
                </div>
            </body>
        </html>
    );
}
