import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Nguyen Huynh Tien Khai | 2212385",
  description: "Trang giới thiệu cá nhân của Nguyen Huynh Tien Khai - CTK46A.",
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
