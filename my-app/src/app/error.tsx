'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  console.error(error);
  
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-4xl font-bold mb-4 text-red-400">Something went wrong!</h2>
        <p className="text-lg mb-6">An error occurred while loading this page.</p>
        <button 
          onClick={() => reset()}
          className="inline-block px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg transition-colors"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
