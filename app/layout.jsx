import "./globals.css";

export const metadata = {
  title: "User greeting",
  description:
    "This web application connects users with experts for real-time advice and support, enhancing decision-making and problem-solving across various topics.",
  robots: {
    index: false,
    follow: false,
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
