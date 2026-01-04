import "./globals.css";
import { Inter } from "next/font/google";
import Sidebar from "@/app/components/Sidebar";
import TOC from "@/app/components/TOC";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Docs Site",
  description: "Static documentation site",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="layout">

          {/* Left Sidebar */}
          <Sidebar />

          {/* Main content + TOC wrapper */}
          <div style={{ display: "flex", flex: 1 }}>
            
            {/* Page Content */}
            <main className="main">
              {children}
            </main>

            {/* Right TOC */}
            <aside
              style={{
                width: "250px",
                padding: "20px",
                borderLeft: "1px solid #eee",
                position: "sticky",
                top: "0",
                height: "100vh",
              }}
            >

              <TOC />
            </aside>

          </div>
        </div>
      </body>
    </html>
  );
}
