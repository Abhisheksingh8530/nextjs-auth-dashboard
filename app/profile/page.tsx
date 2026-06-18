export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-slate-50 p-10">
      <div className="mx-auto max-w-3xl rounded-xl border bg-white p-8 shadow-sm">
        <h1 className="mb-4 text-3xl font-bold">
          Profile Page
        </h1>

        <p className="text-slate-600">
          This is a protected route accessible
          only to authenticated users.
        </p>

        <div className="mt-6 rounded-lg bg-slate-100 p-4">
          <p>
            Name: Admin User
          </p>

          <p>
            Email: admin@test.com
          </p>
        </div>
      </div>
    </div>
  );
}