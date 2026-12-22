import { Geist, Geist_Mono , Outfit} from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import ConvexClientProvider from "./ConvexClientProvider";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

const outfit = Outfit({subsets:['latin']});

export const metadata = {
  title: "AI Video Generator",
  description: "Turn a topic into a short video with an AI script, voiceover, images and captions.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning={true}>
      <body
        className={outfit.className}
      >
        <ConvexClientProvider>
          {children}
          <Toaster theme="dark" richColors />
        </ConvexClientProvider>
      </body>
    </html>
  );
}
