export default function BlockedPage() {
  return (
    <div className="min-h-screen flex items-center justify-center text-center">
      <div>
        <h1 className="text-4xl font-bold text-red-600">Access Denied</h1>
        <p className="mt-4 text-gray-600">
          Your account has been blocked by the administrator.
        </p>
      </div>
    </div>
  );
}
