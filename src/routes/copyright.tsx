import { createFileRoute } from "@tanstack/react-router";
import { PolicyPage } from "@/components/legal-links";

export const Route = createFileRoute("/copyright")({
  head: () => ({
    meta: [
      { title: "Copyright · SK Computer and Education Centre" },
      {
        name: "description",
        content: "Copyright notice of SK Computer and Education Centre, Bareilly. All rights reserved, 2026.",
      },
    ],
  }),
  component: CopyrightPage,
});

function CopyrightPage() {
  return (
    <PolicyPage title="Copyright">
      <p className="font-semibold text-navy">SK Computer & Education Centre</p>
      <p>© 2026 SK Computer & Education Centre. All Rights Reserved.</p>
      <p>
        This website, skcomputeredu.github.io, and all material published on it belong to SK Computer & Education Centre,
        Defence Colony, Air Force Gate, Izzat Nagar, Bareilly, Uttar Pradesh - 243122, unless a different owner is named.
      </p>
      <h2 className="pt-2 font-semibold text-navy">1. What This Notice Covers</h2>
      <p>The following are protected by copyright and may not be copied for any other use without written permission:</p>
      <ul className="list-disc space-y-1 pl-4">
        <li>Website text, page design, layout, and graphics.</li>
        <li>The centre name, SK logo, banners, and course posters.</li>
        <li>Course descriptions, notes, syllabi, and training material shown on this website.</li>
        <li>Photographs of the centre, lab, and classes.</li>
        <li>Admission forms, fee receipts, and certificates issued by the centre.</li>
      </ul>
      <h2 className="pt-2 font-semibold text-navy">2. What You May Do</h2>
      <ul className="list-disc space-y-1 pl-4">
        <li>Read this website for personal information about our courses and admission.</li>
        <li>Share the website link with a student or parent.</li>
        <li>Print your own admission form or fee receipt for your own record.</li>
      </ul>
      <h2 className="pt-2 font-semibold text-navy">3. What You May Not Do</h2>
      <ul className="list-disc space-y-1 pl-4">
        <li>Copy the website, logo, banners, or course material onto another site or social page as your own.</li>
        <li>Use our name, logo, or posters to advertise another institute or business.</li>
        <li>Sell, record, or distribute our notes, videos, or class material.</li>
        <li>Change our pages or forms and present them as issued by this centre.</li>
      </ul>
      <h2 className="pt-2 font-semibold text-navy">4. Student Material</h2>
      <p>
        Notes and files given to an enrolled student are for that student’s own study. They are not a licence to copy the
        material for a class, shop, or another institute.
      </p>
      <h2 className="pt-2 font-semibold text-navy">5. Permission</h2>
      <p>
        To use any part of this website, logo, or course material, write to us first and wait for written permission. A
        request does not grant permission by itself.
      </p>
      <h2 className="pt-2 font-semibold text-navy">6. Contact</h2>
      <div className="leading-5">
        <p>Institute Name: SK Computer & Education Centre</p>
        <p>Address: Defence Colony, Air Force Gate, Izzat Nagar, Bareilly, Uttar Pradesh - 243122</p>
        <p>Phone / WhatsApp: +91 8410932860</p>
        <p>Email: skcomputerbly@gmail.com</p>
        <p>Website: skcomputeredu.github.io</p>
      </div>
    </PolicyPage>
  );
}
