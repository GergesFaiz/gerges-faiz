import { metadataOf, Shell } from "@/components/Shell";

export { viewport } from "@/components/Shell";
export const metadata = metadataOf("en");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell lang="en">{children}</Shell>;
}
