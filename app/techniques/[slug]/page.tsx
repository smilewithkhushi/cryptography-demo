import Link from "next/link";
import { notFound } from "next/navigation";
import TechniqueTool from "@/components/TechniqueTool";
import { getTechniqueBySlug, techniques } from "@/lib/crypto-techniques";

type Props = {
  params: { slug: string };
};

export function generateStaticParams() {
  return techniques.map((item) => ({ slug: item.slug }));
}

export default function TechniquePage({ params }: Props) {
  const technique = getTechniqueBySlug(params.slug);

  if (!technique) {
    notFound();
  }

  return (
    <main className="page-wrap page-detail">
      <Link href="/" className="back-link">
        Back to techniques
      </Link>
      <TechniqueTool technique={technique} />
    </main>
  );
}
