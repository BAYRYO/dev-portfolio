import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] px-6 text-center">
      <h2 className="text-4xl font-bold mb-4">404 - Page Non Trouvée</h2>
      <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-8">
        Oups, la page que vous cherchez n&apos;existe pas.
      </p>
      <Button asChild>
        <Link href="/">Retour à l&apos;accueil</Link>
      </Button>
    </div>
  );
}
