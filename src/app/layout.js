
import "./globals.css";
import { ProductProvider } from "./context/ProductContext";


export const metadata = {
  title: "Stockroom | Inventory Management",
  description:
    "Manage your products, stock levels, categories and inventory analytics.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ProductProvider>
          {children}
        </ProductProvider>
      </body>
    </html>
  );
}
