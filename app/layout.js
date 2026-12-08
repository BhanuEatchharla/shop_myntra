import "./globals.css";
import StoreProvider from "@/components/StoreProvider";

export const metadata = {
  title: "SHOPIFY — Good finds. Great everyday living.",
  description: "Discover considered essentials across technology, fashion, home and lifestyle."
};

// Applies the saved (or system) theme before first paint to avoid a light flash.
const themeScript = `(function(){try{var t=localStorage.getItem("shopify:theme");if(t!=="light"&&t!=="dark")t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.classList.toggle("dark",t==="dark")}catch(e){}})()`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body><StoreProvider>{children}</StoreProvider></body>
    </html>
  );
}
