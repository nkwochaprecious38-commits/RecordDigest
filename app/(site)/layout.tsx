import "@fontsource-variable/work-sans";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <div className="site relative"><Header /><main>{children}</main><Footer /></div>;
}
