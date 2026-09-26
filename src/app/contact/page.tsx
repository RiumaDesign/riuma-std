import { ContactSection } from "@/components/ContactSection";

export const metadata = {
  title: "Contact — RIUMA STD & Slamet Rifaudin",
  description:
    "Direct contact channels, collaborations, and engineering discussions with Slamet Rifaudin at Riuma STD.",
};

export default function ContactPage() {
  return (
    <div className="w-full py-12 md:py-16">
      <ContactSection />
    </div>
  );
}
