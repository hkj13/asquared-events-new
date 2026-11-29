import type { Metadata } from "next";
import AdminDashboard from "./AdminDashboard";
import AdminLogin from "./AdminLogin";
import { adminConfigured, isAuthed } from "@/lib/auth";
import { mailConfigured } from "@/lib/mail";
import { razorpayConfigured } from "@/lib/razorpay";
import { read, storageBackend } from "@/lib/store";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

export default async function AdminPage() {
  if (!adminConfigured()) {
    return (
      <Shell>
        <h1 className="font-serif text-3xl text-ink">Admin is not configured</h1>
        <p className="mt-3 text-slate">
          Set the <code className="bg-mist px-1">ADMIN_PASSWORD</code> environment variable (and optionally{" "}
          <code className="bg-mist px-1">ADMIN_SESSION_SECRET</code>), then redeploy.
        </p>
      </Shell>
    );
  }
  if (!isAuthed()) {
    return (
      <Shell>
        <AdminLogin />
      </Shell>
    );
  }

  const [workshops, reflections, enquiries, registrations] = await Promise.all([
    read("workshops"),
    read("reflections"),
    read("enquiries"),
    read("registrations"),
  ]);

  return (
    <AdminDashboard
      workshops={workshops}
      reflections={reflections}
      enquiries={enquiries}
      registrations={registrations}
      status={{
        storage: storageBackend(),
        persistent: storageBackend() === "redis" || !process.env.VERCEL,
        mail: mailConfigured(),
        payments: razorpayConfigured(),
      }}
    />
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen items-center justify-center px-5">
      <div className="w-full max-w-md border border-divider bg-card p-10">{children}</div>
    </div>
  );
}
