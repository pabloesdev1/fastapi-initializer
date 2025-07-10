import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";


const inter = Inter({ subsets: ["latin"] });

const styles = {
  backgroundColor: 'rgba(26,32,44,255)',
  color: 'white',
  padding: '50px',
  paddingTop: "30px",
  fontSize: '0.9rem'
}

export const metadata: Metadata = {
  title: "FastAPI Initializr",
  description: "",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet"
          integrity="sha384-QWTKZyjpPEjISv5WaRU9OFeRpok6YctnYmDr5pNlyT2bRjXh0JMhjY6hW+ALEwIH" crossOrigin="anonymous"/>
      </head>
      <body className={inter.className} style={styles}>{children}</body>
    </html>
  );
}
