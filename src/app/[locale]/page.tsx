import { Header } from "@/components/layout/Header";
import { Playground } from "@/components/Playground";

export default function Home() {
  return (
    <div className="flex flex-col h-screen">
      <Header />
      <Playground />
    </div>
  );
}
