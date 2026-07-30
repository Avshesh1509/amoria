import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import { SearchProvider } from "@/context/SearchContext";
import { CategoryProvider } from "@/context/CategoryContext";
import { SortProvider } from "@/context/SortContext";
import { AuthProvider } from "@/context/AuthContext";
import { ProductProvider } from "@/context/ProductContext";
import { OrderProvider } from "@/context/OrderContext";
import { CustomOrderProvider } from "@/context/CustomOrderContext";

import { Toaster } from "react-hot-toast";
import WhatsAppButton from "@/components/WhatsAppButton";

import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Amoria",
  description: "Resin Art Store",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <CartProvider>
          <WishlistProvider>
            <ProductProvider>
              <OrderProvider>
                <CustomOrderProvider>
                  <SearchProvider>
                    <CategoryProvider>
                      <SortProvider>
                        <AuthProvider>

                          {children}

                          <WhatsAppButton />

                          <Toaster
                            position="bottom-right"
                            reverseOrder={false}
                            toastOptions={{
                              duration: 2500,
                              style: {
                                background: "#fff",
                                color: "#6d28d9",
                                border: "1px solid #ddd",
                                borderRadius: "12px",
                                padding: "16px",
                                fontWeight: "600",
                              },
                            }}
                          />

                        </AuthProvider>
                      </SortProvider>
                    </CategoryProvider>
                  </SearchProvider>
                </CustomOrderProvider>
              </OrderProvider>
            </ProductProvider>
          </WishlistProvider>
        </CartProvider>
      </body>
    </html>
  );
}