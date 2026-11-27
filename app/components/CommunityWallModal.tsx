// Community Wall Modal - Auth disabled
export async function CommunityWallModal() {
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70">
      <div className="flex min-h-screen items-center justify-center">
        <div className="rounded-lg bg-white p-8 text-center">
          <h2 className="text-2xl font-bold">Community Wall</h2>
          <p className="mt-4 text-gray-600">Feature temporarily disabled</p>
        </div>
      </div>
    </div>
  );
}
