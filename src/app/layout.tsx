import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic, Plus_Jakarta_Sans } from "next/font/google";
import ThemeToggle from "@/components/ThemeToggle";
import "./globals.css";

const arabicFont = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-arabic",
  display: "swap",
});

const latinFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-latin",
  display: "swap",
});

export const metadata: Metadata = {
  title: "نَمَط | Namat AI — اكتشف أسلوب التعلم والمذاكرة الأقرب لك بالذكاء الاصطناعي",
  description:
    "منصة ذكية تحلل تفضيلاتك الدراسية وتحدد أسلوب المذاكرة الأنسب لك لتقديم خطة وتوصيات مخصصة بالذكاء الاصطناعي.",
  keywords: ["أسلوب التعلم", "طرق المذاكرة", "ذكاء اصطناعي", "توصيات دراسية", "نَمَط AI"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={`${arabicFont.variable} ${latinFont.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const savedTheme = localStorage.getItem('namat_theme');
                if (savedTheme === 'light') {
                  document.documentElement.setAttribute('data-theme', 'light');
                  document.documentElement.classList.add('light');
                  document.documentElement.classList.remove('dark');
                } else {
                  document.documentElement.setAttribute('data-theme', 'dark');
                  document.documentElement.classList.add('dark');
                  document.documentElement.classList.remove('light');
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className="min-h-screen bg-mesh-pattern text-slate-100 antialiased selection:bg-cyan-500 selection:text-slate-900 transition-colors duration-200">
        <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/70 backdrop-blur-md header-container">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 shadow-md shadow-cyan-500/20 text-white font-bold text-lg">
                نَـ
              </div>
              <div>
                <span className="text-xl font-bold tracking-tight text-white brand-title flex items-center gap-1.5">
                  نَمَط <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 brand-badge">AI</span>
                </span>
                <p className="text-[11px] text-slate-400 brand-subtitle hidden sm:block">استكشاف أسلوب المذاكرة الفعال</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <ThemeToggle />
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800 text-xs text-slate-300 status-pill">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>النسخة التجريبية (MVP)</span>
              </div>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
          {children}
        </main>

        <footer className="border-t border-slate-800/60 bg-slate-950/40 py-8 text-center text-xs text-slate-400 footer-container">
          <div className="mx-auto max-w-5xl px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="footer-text">© {new Date().getFullYear()} نَمَط AI — تم تصميمه لمساعدة الطلاب على استكشاف تفضيلاتهم الدراسية بأحدث أدوات الذكاء الاصطناعي.</p>
            <p className="footer-subtext">توصيات مخصصة • تحليل معرفي • تجربة عربية</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
