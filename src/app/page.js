import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
       <main className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="max-w-2xl p-8 bg-white shadow-md rounded-2xl">
        <h1 className="text-3xl font-semibold mb-2">Greenhithe Football — Tailwind Test</h1>
        <p className="text-slate-600 text-6xl">If you see this styled correctly — Tailwind is working!</p>
      </div>
    </main>
    </div>
  );
}
