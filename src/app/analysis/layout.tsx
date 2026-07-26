"use client";
import HomeLayout from "../home/layout";

export default function AnalysisLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <HomeLayout>{children}</HomeLayout>;
}
