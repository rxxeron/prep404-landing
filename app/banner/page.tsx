import Link from 'next/link';

export default function BannerPage() {
  return (
    <main className="min-h-screen bg-[#FFF2DF] flex flex-col items-center justify-center p-8 text-center">
      <div className="max-w-md w-full bg-white p-8 rounded-3xl shadow-xl border border-[#45204F]/10">
        <img
          src="/prep404_square_logo_cream.png"
          alt="Prep404 Master Logo"
          className="w-48 h-48 mx-auto object-contain"
        />
        <h1 className="mt-6 text-2xl font-black text-[#45204F]">Prep404</h1>
        <p className="text-sm font-bold uppercase tracking-wider text-[#F28C28] mt-1">Failure Not Found</p>
        <Link
          href="/"
          className="mt-6 inline-block bg-[#F28C28] text-white font-bold px-6 py-2.5 rounded-xl shadow-lg shadow-[#F28C28]/25 hover:bg-[#e07d1a] transition"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}
