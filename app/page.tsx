'use client';
import Image from 'next/image';
import DataTable from '@/components/DataTable';

export default function Home() {
  return (
    <div className="container">
      <header className="mb-4">
        <Image
          src="/next.svg"
          alt="Next.js logo"
          width={180}
          height={38}
          priority
        />
        <h1>User Management Dashboard</h1>
      </header>

      <main>
        <DataTable />
      </main>
    </div>
  );
}