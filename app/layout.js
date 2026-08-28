import "./globals.css";
import { SubscribeProvider } from "@/lib/SubscribeContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SubscribePopup from "@/components/SubscribePopup";

export const metadata = {
  title: "Vanguard — Military & Defense News",
  description:
    "Vanguard delivers reporting across World, U.S., Business, Finance, Entertainment, Technology, Politics and Sports.",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <SubscribeProvider>
          <Header />
          {children}
          <Footer />
          <SubscribePopup />
        </SubscribeProvider>
      </body>
    </html>
  );
}
