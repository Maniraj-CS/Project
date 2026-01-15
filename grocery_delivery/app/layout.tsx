import type { Metadata } from "next";
import "./globals.css";
import Provider from "@/util/components/Provider";
import StoreProvider from "@/util/redux/StoreProvider";
import InitUser from "@/util/components/InitUser";


export const metadata: Metadata = {
  title: "Snapcart | 10 minutes glocery delivery app",
  description: "10 minutes glocery delivery app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="w-full min-h-screen bg-linear-to-b from-green-50 to-white">
        <Provider>
          <StoreProvider>
            <InitUser></InitUser>
             {children}
          </StoreProvider>
        </Provider>
      </body>
    </html>
  );
}
