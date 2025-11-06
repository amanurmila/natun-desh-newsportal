// app/not-found/layout.jsx
import { ThemeProvider } from "@/components/theme-provider";
import AuthContextWrapper from "@/components/AuthContextWrapper";

export default function NotFoundLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="mt-80 md:mt-64">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <AuthContextWrapper>{children}</AuthContextWrapper>
        </ThemeProvider>
      </body>
    </html>
  );
}
