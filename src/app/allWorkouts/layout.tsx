"use client";
import HomeLayout from "../home/layout";

export default function PreviousWorkoutsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <HomeLayout>{children}</HomeLayout>;
}
