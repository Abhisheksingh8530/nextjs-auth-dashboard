interface User {
  id: number;
  name: string;
  email: string;
}

interface DataTableProps {
  users: User[];
}

export default function DataTable({
  users,
}: DataTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
      <table className="w-full">
        <thead className="bg-slate-100">
          <tr>
            <th className="px-5 py-4 text-left">
              ID
            </th>

            <th className="px-5 py-4 text-left">
              Name
            </th>

            <th className="px-5 py-4 text-left">
              Email
            </th>
          </tr>
        </thead>

        <tbody>
          {users.length > 0 ? (
            users.map((user) => (
              <tr
                key={user.id}
                className="border-t hover:bg-slate-50"
              >
                <td className="px-5 py-4">
                  {user.id}
                </td>

                <td className="px-5 py-4 font-medium">
                  {user.name}
                </td>

                <td className="px-5 py-4">
                  {user.email}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={3}
                className="py-6 text-center text-slate-500"
              >
                No users found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}