import Scene from "@/components/Scene";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <main className="h-screen w-full bg-black overflow-hidden relative">
      <Navbar />
      <Scene />
    </main>
  );
}