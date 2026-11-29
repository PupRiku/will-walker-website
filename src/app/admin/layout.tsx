import AdminShell from './AdminShell';

// Admin pages must never be prerendered or cached at the CDN. When they were
// static, Vercel's edge cached an empty 304 response for /admin/plays with a
// one-year s-maxage, and every later visit got a blank page.
export const dynamic = 'force-dynamic';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AdminShell>{children}</AdminShell>;
}
