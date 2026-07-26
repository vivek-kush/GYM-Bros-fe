"use client";
import HomeLayout from "../home/layout";

export default function ProfileLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <HomeLayout>{children}</HomeLayout>;
}
