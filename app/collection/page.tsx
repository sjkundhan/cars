import Collection from "@/components/Collection";
import Link from "next/link";

export default function CollectionPage() {
  return (
    <main className="min-h-screen bg-[#050505]">
      <div className="fixed top-8 left-8 z-50">
        <Link 
          href="/" 
          className="text-white/40 hover:text-white transition-colors flex items-center gap-2 text-xs font-orbitron uppercase tracking-[0.3em]"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Origin
        </Link>
      </div>
      <Collection />
    </main>
  );
}
