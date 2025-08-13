import {Inter} from "next/font/google";

const inter = Inter({subsets: ["latin"]});

export default function AppLayout({children}: {children: React.ReactNode}) {
  return (
    <div className={inter.className}>
      <nav className="border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-semibold">App</h1>
            </div>
          </div>
        </div>
      </nav>
      <main>{children}</main>
    </div>
  );
}
