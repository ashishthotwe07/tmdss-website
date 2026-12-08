import "./globals.css";

export const metadata = {
  title: "Trinity Mahalsa Durga Sales & Services | Industrial Power Solutions",
  description:
    "Trinity Mahalsa Durga Sales & Services — Cummins dealership enquiries for engines, power generation products, genuine spare parts and service support.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
