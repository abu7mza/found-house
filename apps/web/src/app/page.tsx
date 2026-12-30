import { ItemStatus } from '@foundhouse/shared';

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center gap-6 px-6 text-center">
      <h1 className="text-4xl font-semibold tracking-tight">FoundHouse</h1>
      <p className="text-stone-600">
        Community lost and found. Workspace ready (default status: {ItemStatus.ACTIVE}).
      </p>
    </main>
  );
}
