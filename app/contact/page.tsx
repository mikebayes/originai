import type { Metadata } from "next";
import ContactPage from "@/components/ContactPage";
import Footer from "@/components/Footer";
import { pageOpenGraph } from "@/lib/open-graph";

const title = "Get started | Origin AI";
const description =
  "Tell us about your business and the work you want to improve. Origin AI is a Winnipeg-based AI solutions and training company.";
const canonical = "https://www.originai.ca/contact";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: pageOpenGraph(title, description, canonical),
};

export default function ContactRoute() {
  return (
    <main>
      <ContactPage />
      <Footer />
    </main>
  );
}
