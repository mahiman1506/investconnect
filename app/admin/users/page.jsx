"use client";

import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { useAuth } from "@/context/AuthContext";
import { Search, Plus, MoreVertical } from "lucide-react";
import { db } from "@/lib/firebase/firebase";

const avatarColors = [
  // Neutral (5)
  "bg-slate-500/20 text-slate-400",
  "bg-gray-500/20 text-gray-400",
  "bg-zinc-500/20 text-zinc-400",
  "bg-neutral-500/20 text-neutral-400",
  "bg-stone-500/20 text-stone-400",

  // Colors (17)
  "bg-red-500/20 text-red-400",
  "bg-orange-500/20 text-orange-400",
  "bg-amber-500/20 text-amber-400",
  "bg-yellow-500/20 text-yellow-400",
  "bg-lime-500/20 text-lime-400",
  "bg-green-500/20 text-green-400",
  "bg-emerald-500/20 text-emerald-400",
  "bg-teal-500/20 text-teal-400",
  "bg-cyan-500/20 text-cyan-400",
  "bg-sky-500/20 text-sky-400",
  "bg-blue-500/20 text-blue-400",
  "bg-indigo-500/20 text-indigo-400",
  "bg-violet-500/20 text-violet-400",
  "bg-purple-500/20 text-purple-400",
  "bg-fuchsia-500/20 text-fuchsia-400",
  "bg-pink-500/20 text-pink-400",
  "bg-rose-500/20 text-rose-400",
];

const getAvatarColor = (name = "") => {
  let hash = 0;

  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }

  return avatarColors[Math.abs(hash) % avatarColors.length];
};

export default function UsersPage() {
  const { loading, role } = useAuth();

  const [users, setUsers] = useState([]);
  const [pageLoading, setPageLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const snapshot = await getDocs(collection(db, "user"));

        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setUsers(data);
      } catch (error) {
        console.error("Error fetching users:", error);
      } finally {
        setPageLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading || pageLoading) {
    return (
      <div className="flex h-[60vh] items-center justify-center text-slate-400">
        Loading users...
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6 text-white">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Users</h1>
          <p className="text-slate-400 text-sm">
            Manage platform users and permissions
          </p>
        </div>

        {role === "Admin" && (
          <button className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-black px-4 py-2 rounded-lg font-medium">
            <Plus size={18} />
            Add User
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-4 bg-[#0B1228]/70 border border-white/10 rounded-xl p-4">
        <div className="relative flex-1">
          <Search
            className="absolute left-3 top-2.5 text-slate-400"
            size={18}
          />
          <input
            placeholder="Search users by name, email, ID..."
            className="w-full bg-transparent border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-emerald-500"
          />
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-[#0B1228]/70 border border-white/10 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-black/30">
            <tr className="text-left text-slate-400">
              <th className="px-6 py-4">User</th>
              <th>Role</th>
              <th>Status</th>
              <th>KYC</th>
              <th>Joined</th>
              <th>Last Active</th>
              <th className="text-right px-6">Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map((u) => (
              <tr
                key={u.id}
                className="border-t border-white/5 hover:bg-white/5 transition"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`h-9 w-9 rounded-full flex items-center justify-center font-semibold uppercase ${getAvatarColor(
                        u.name
                      )}`}
                    >
                      {u.name
                        ?.split(" ")
                        .filter(Boolean)
                        .map((word) => word[0])
                        .join("")}
                    </div>

                    <div>
                      <p className="font-medium">{u.name}</p>
                      <p className="text-slate-400 text-xs">{u.email}</p>
                    </div>
                  </div>
                </td>

                <td>{u.role}</td>

                <td>
                  <span
                    className={`px-2 py-1 rounded-md text-xs font-medium ${
                      u.status === "Active"
                        ? "bg-emerald-500/20 text-emerald-400"
                        : "bg-yellow-500/20 text-yellow-400"
                    }`}
                  >
                    {/* {u.status} */}
                    Active
                  </span>
                </td>

                <td>
                  <span className="px-2 py-1 rounded-md bg-blue-500/20 text-blue-400 text-xs">
                    {/* {u.kyc} */}
                    Verified
                  </span>
                </td>

                {/* <td>{u.joined?.toDate?.().toLocaleDateString?.()}</td> */}
                <td>12 Jan 2026</td>
                <td className="text-slate-400">
                  {/* {u.lastActive?.toDate?.().toLocaleDateString?.()} */}
                  Online
                </td>

                <td className="px-6 text-right">
                  <button className="p-2 hover:bg-white/10 rounded-lg">
                    <MoreVertical size={18} />
                  </button>
                </td>
              </tr>
            ))}

            {users.length === 0 && (
              <tr>
                <td
                  colSpan="7"
                  className="px-6 py-10 text-center text-slate-400"
                >
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Pagination (UI only) */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-white/10 text-sm text-slate-400">
          <p>
            Showing 1–{users.length} of {users.length} users
          </p>
          <div className="flex gap-2">
            <button className="px-3 py-1 border border-white/10 rounded-lg">
              Prev
            </button>
            <button className="px-3 py-1 border border-white/10 rounded-lg">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
