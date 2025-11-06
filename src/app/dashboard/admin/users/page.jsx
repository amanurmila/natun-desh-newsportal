import BlockUserButton from "@/components/Admin/BlockUserButton";
import DeleteUser from "@/components/Admin/DeleteUser";
import { FaUserCircle, FaTrash, FaBlog } from "react-icons/fa";

export const dynamic = "force-dynamic";

async function getUsers() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_WEBSITE_URL}/api/users`, {
    cache: "no-store",
  });

  return res.json();
}

export default async function UsersPage() {
  const users = await getUsers();

  return (
    <div className="min-h-screen p-6 overflow-x-auto">
      <h1 className="text-3xl font-bold mb-8 text-center bg-gradient-to-r from-[#025D3A] to-[#D22233] bg-clip-text text-transparent">
        All Users
      </h1>

      <table className="min-w-full divide-y divide-gray-200 bg-white dark:bg-gray-900 rounded-xl shadow-md overflow-hidden">
        <thead className="bg-orange-50 dark:bg-gray-800">
          <tr>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600 dark:text-gray-300">
              Profile
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600 dark:text-gray-300">
              Name
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600 dark:text-gray-300">
              Email
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600 dark:text-gray-300">
              Role
            </th>
            <th className="px-6 py-3 text-center text-sm font-semibold text-gray-600 dark:text-gray-300">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
          {users.map((user) => (
            <tr
              key={user._id}
              className="hover:bg-orange-50 dark:hover:bg-gray-800 transition"
            >
              <td className="px-6 py-4 whitespace-nowrap">
                {user.image ? (
                  <img
                    src={user.image}
                    alt={user.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                ) : (
                  <FaUserCircle className="w-10 h-10 text-gray-400" />
                )}
              </td>
              <td className="px-6 py-4 text-sm font-medium text-gray-900 dark:text-gray-100">
                {user.name}
              </td>
              <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                {user.email}
              </td>
              <td className="px-6 py-4">
                <span className="inline-block px-3 py-1 text-xs font-medium bg-orange-100 bg-gradient-to-r from-[#025D3A] to-[#D22233] bg-clip-text text-transparent rounded-full">
                  {user.role}
                </span>
              </td>
              <td className="px-6 py-4 text-center">
                <div className="flex justify-center items-center space-x-4 text-gray-500 dark:text-gray-400">
                  <BlockUserButton userId={user._id} isBlocked={user.blocked} />
                  <DeleteUser userId={user._id} />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
