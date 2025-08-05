"use client";
import { Toaster, toast } from "sonner";
import { Button } from "../components/ui/button";


export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center h-screen gap-4">
      <h1 className="text-4xl font-bold">Next.js 15 + Tailwind + shadcn/ui</h1>
      <Button onClick={() => toast.success("Hello from Sonner!")}>Show Toast</Button>
      <Toaster />
    </main>
  );
}
