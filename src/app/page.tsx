import { Metadata } from 'next';
import { fetchApi } from '@/lib/api';
import type { SystemAdminOverview } from '@/lib/types';
import SystemAdminClient from './SystemAdminClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'System Admin Dashboard | Loyalti',
  description:
    'System-wide administration for Loyalti merchants, customer accounts, transactions, and Fonnte WhatsApp logs.',
};

export default async function SystemAdminPage() {
  let initialOverview: SystemAdminOverview | null = null;

  try {
    const res = await fetchApi('/api/system-admin/overview');
    if (res.ok) {
      const data = await res.json();
      initialOverview = data.overview ?? null;
    }
  } catch {
    // API offline or unauthenticated; client will prompt login or retry
  }

  return <SystemAdminClient initialOverview={initialOverview} />;
}
