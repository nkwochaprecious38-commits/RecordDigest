import AuthForm from "@/components/AuthForm";
export const metadata = { title: "Sign in" };
export default async function Page({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  return <AuthForm mode="login" linkError={(await searchParams).error === "link"} />;
}
