import { PageHeader } from "@/components/PageHeader";
import { DeleteVendorForm, VendorForm } from "@/components/VendorForm";
import { requireAdmin } from "@/lib/access";
import { prisma } from "@/lib/prisma";
import { vendorFields } from "@/lib/records";

export default async function AdminPage() {
  await requireAdmin();
  const [vendors, enquiries] = await Promise.all([
    prisma.vendor.findMany({ select: vendorFields, orderBy: { name: "asc" } }),
    prisma.enquiry.findMany({
      select: { id: true, name: true, email: true, subject: true, message: true, createdAt: true },
      orderBy: { createdAt: "desc" },
      take: 25,
    }),
  ]);

  return (
    <main className="page-shell">
      <PageHeader eyebrow="STUDIO ADMINISTRATION" title="Vendor directory."
        description="Add and maintain the vendors shown in the public directory." />
      <section className="panel mb-6">
        <h2 className="display mb-3 text-2xl">Add a vendor</h2>
        <VendorForm />
      </section>
      <div className="two-col">
        {vendors.map((vendor) => (
          <section className="panel" key={vendor.id}>
            <h2 className="display mb-3 text-2xl">{vendor.name}</h2>
            <VendorForm vendor={vendor} />
            <DeleteVendorForm id={vendor.id} />
          </section>
        ))}
      </div>
      <section className="panel mt-6">
        <h2 className="display mb-4 text-2xl">Latest enquiries</h2>
        {enquiries.length === 0 && <p>No enquiries yet.</p>}
        {enquiries.map((item) => (
          <article key={item.id} className="border-t border-stone-200 py-4">
            <h3 className="font-semibold">{item.subject}</h3>
            <p className="muted">{item.name} · {item.email}</p>
            <p className="mt-2 whitespace-pre-wrap break-words">{item.message}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
