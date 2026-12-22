import { notFound } from "next/navigation";
import Sections from "@/components/site/Sections";
import { PAGES } from "@/lib/site/pages";

export const dynamicParams = false;
type Props = { params: Promise<{ slug: string[] }> };
export const generateStaticParams = () => Object.keys(PAGES).map((p) => ({ slug: p.split("/") }));
export async function generateMetadata({ params }: Props) {
  const page = PAGES[(await params).slug.join("/")];
  return page && { title: page.title, description: page.description };
}
export default async function Page({ params }: Props) {
  const page = PAGES[(await params).slug.join("/")];
  if (!page) notFound();
  return <Sections list={page.sections} />;
}
