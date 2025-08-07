import "../app/globals.css";
import Navbar from "../components/Navbar";
import { SearchProvider } from "../context/SearchContext";

export const metadata = {
  title: "Product Gallery",
  description: "Browse our curated selection of products.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="pt-16 bg-gray-50 text-gray-800">
        <Navbar />
        <main className="max-w-6xl mx-auto px-4">{children}</main>
      </body>
    </html>
  );
}
