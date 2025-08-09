import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ultra Clean",
  description: "Minimal Next.js app to ensure Vercel build passes"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body style={{margin:0, background:'#0b0b0f', color:'#fff'}}>
        <div style={{minHeight:'100vh', padding:'24px'}}>{children}</div>
      </body>
    </html>
  );
}
