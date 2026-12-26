import { metadataOf, Shell } from "@/components/Shell";

export { viewport } from "@/components/Shell";
export const metadata = metadataOf("ar");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell lang="ar">{children}</Shell>;
}
