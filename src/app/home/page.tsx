// app/home/page.tsx
import Link from "next/link";
import ReelLayout from "../(reels)/layout";
import { redirect } from "next/navigation";

export default function HomePage() {
  redirect("/reels")
}
