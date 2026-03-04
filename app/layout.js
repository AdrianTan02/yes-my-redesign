import { Plus_Jakarta_Sans } from "next/font/google";
import { Agentation } from "agentation";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata = {
  title: "Yes | Uncap Yourself — No Data Cap, No Speed Cap",
  description:
    "Experience Malaysia's most advanced 5G network with uncapped data and uncapped speeds. Explore Postpaid, Prepaid, Broadband plans and the latest devices.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={plusJakarta.variable} suppressHydrationWarning>
        {children}
        {process.env.NODE_ENV === "development" && <Agentation />}
      </body>
    </html>
  );
}
