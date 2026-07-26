"use client";
import HomeLayout from "../home/layout";

export default function WorkoutsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <HomeLayout>{children}</HomeLayout>;
}
