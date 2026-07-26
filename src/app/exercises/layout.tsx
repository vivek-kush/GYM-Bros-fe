"use client";
import HomeLayout from "../home/layout";

export default function ExercisesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <HomeLayout>{children}</HomeLayout>;
}
