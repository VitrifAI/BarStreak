import "./globals.css";

export const metadata = {
  title: "BarStreak — 12 minutes at a time",
  description:
    "Spaced-repetition drills for the 2026 Philippine Bar. One question per tap, graded, streaked.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#10141F",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Zilla+Slab:wght@500;600;700&family=Public+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
