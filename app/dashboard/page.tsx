"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import DataTable from "../components/DataTable";
import { User } from "../types/user";

export default function DashboardPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [order, setOrder] = useState("asc");

  const router = useRouter();

  const handleLogout = () => {
    Cookies.remove("token");
    router.push("/login");
  };

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `/api/users?page=${page}&limit=10&search=${search}&sortBy=${sortBy}&order=${order}`,
      );

      if (!response.ok) {
        throw new Error("Failed to load users");
      }

      const result = await response.json();

      setUsers(result.users || []);
    } catch (error) {
      console.error(error);
      setError("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [page, search, sortBy, order]);

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">
              User Dashboard
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Protected dashboard with server-side pagination
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="/profile"
              className="rounded-lg bg-blue-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-600"
            >
              Profile
            </a>

            <button
              onClick={handleLogout}
              className="rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-600"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl p-6">
        <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl border bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Total Users</p>

            <h2 className="mt-2 text-3xl font-bold">100</h2>
          </div>

          <div className="rounded-xl border bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Current Page</p>

            <h2 className="mt-2 text-3xl font-bold">{page}</h2>
          </div>

          <div className="rounded-xl border bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Search Results</p>

            <h2 className="mt-2 text-3xl font-bold">{users.length}</h2>
          </div>
        </div>

       <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
  <input
    type="text"
    placeholder="Search by name or email..."
    value={search}
    onChange={(e) => {
      setPage(1);
      setSearch(e.target.value);
    }}
    className="w-full max-w-md rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500"
  />

  <div className="flex gap-3">
    <select
      value={sortBy}
      onChange={(e) => setSortBy(e.target.value)}
      className="rounded-lg border bg-white px-4 py-3"
    >
      <option value="id">Sort By ID</option>
      <option value="name">Sort By Name</option>
      <option value="email">Sort By Email</option>
    </select>

    <select
      value={order}
      onChange={(e) => setOrder(e.target.value)}
      className="rounded-lg border bg-white px-4 py-3"
    >
      <option value="asc">Ascending</option>
      <option value="desc">Descending</option>
    </select>
  </div>
</div>

       

        {error && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-4 text-red-600">
            {error}
          </div>
        )}

        {loading && (
          <div className="mb-4 rounded-lg bg-white p-4 text-center shadow-sm">
            Loading users...
          </div>
        )}

        <DataTable users={users} />

        <div className="mt-6 flex items-center justify-between">
          <button
            onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
            className="rounded-lg border bg-white px-4 py-2 hover:bg-slate-50"
          >
            Previous
          </button>

          <span className="font-medium">Page {page}</span>

          <button
            onClick={() => setPage((prev) => prev + 1)}
            className="rounded-lg border bg-white px-4 py-2 hover:bg-slate-50"
          >
            Next
          </button>
        </div>
      </main>
    </div>
  );
}
