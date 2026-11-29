function SessionStatus({ error }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 p-4">
      <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        {error ? (
          <>
            <h2 className="text-xl font-semibold text-red-600">
              Connection Error
            </h2>
            <p className="mt-3 text-sm text-slate-500">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-6 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
            >
              Try Again
            </button>
          </>
        ) : (
          <>
            <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
            <p className="mt-4 font-medium text-slate-700">
              Checking your session...
            </p>
            <p className="mt-1 text-sm text-slate-400">
              Please wait
            </p>
          </>
        )}
      </div>
    </main>
  );
}

export default SessionStatus;
