import type { ReactNode } from "react";

// The real root layout (with <html>) lives in app/[locale]/layout.tsx.
// This pass-through only exists so app/page.tsx can redirect to the default locale.
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
