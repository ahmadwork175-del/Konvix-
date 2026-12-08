import Image from "next/image";
import Button from "@/components/common/Button";

export default function LandingPage() {
  return (
    <div className="flex h-screen w-screen flex-col items-center justify-center gap-8">
      <Image src="/logo.png" alt="Konvix logo" width={160} height={160} priority />
      <Button href="/dashboard" size="lg">
        Enter Dashboard
      </Button>
    </div>
  );
}
