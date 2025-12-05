import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export default function About() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <Breadcrumb className="mb-6">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>À propos</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <h1 className="text-4xl font-bold mb-6">À propos de moi</h1>
      <div className="prose dark:prose-invert">
        <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-6">
          Bonjour ! Je suis Alex, un développeur web basé à Paris. J&apos;aime
          construire des applications web rapides, accessibles et belles.
        </p>
        <h2 className="text-2xl font-semibold mb-4">Mon Parcours</h2>
        <p className="text-zinc-600 dark:text-zinc-400 mb-6">
          J&apos;ai commencé à coder il y a quelques années et je n&apos;ai
          jamais arrêté depuis. J&apos;ai travaillé sur divers projets, allant
          de simples sites vitrines à des applications web complexes.
        </p>
        <h2 className="text-2xl font-semibold mb-4">Compétences</h2>
        <ul className="list-disc list-inside text-zinc-600 dark:text-zinc-400 space-y-2">
          <li>React / Next.js</li>
          <li>TypeScript</li>
          <li>Tailwind CSS</li>
          <li>Node.js</li>
        </ul>
      </div>
    </div>
  );
}
