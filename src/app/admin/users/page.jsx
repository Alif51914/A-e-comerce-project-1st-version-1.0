"use client";
import { useState, useEffect } from "react";

export default function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      // ✅ Cookie auto send হবে, Token দরকার নেই
      const res = await fetch("/api/auth/users");
      const data = await res.json();
      if (data.success) {
        setUsers(data.data || []);
      }
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setLoading(false);
    }
  };

  const deleteUser = async (userId) => {
    if (!confirm("Are you sure you want to delete this user?")) return;

    try {
      // ✅ Cookie auto send হবে, Token দরকার নেই
      const res = await fetch(`/api/auth/users/${userId}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        alert("User deleted successfully!");
        fetchUsers();
      } else {
        alert(data.error || "Failed to delete user");
      }
    } catch (error) {
      console.error("Error deleting user:", error);
      alert("Something went wrong");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="text-center">
          <div className="inline-block w-10 h-10 border-4 border-[#333333] border-t-[#D4AF37] rounded-full animate-spin mb-3"></div>
          <p className="text-[#888888]">Loading users...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-[#D4AF37] mb-6">Users ({users.length})</h1>

      {users.length === 0 ? (
        <div className="bg-[#1A1A1A] border border-[#333333] rounded-xl p-6 text-center text-[#888888]">
          No users found.
        </div>
      ) : (
        <div className="bg-[#1A1A1A] border border-[#333333] rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-[#242424]">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-[#888888] uppercase tracking-wider">Name</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-[#888888] uppercase tracking-wider">Email</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-[#888888] uppercase tracking-wider">Role</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-[#888888] uppercase tracking-wider">Joined</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-[#888888] uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#333333]">
                {users.map((user) => (
                  <tr key={user._id} className="hover:bg-[#242424] transition-colors">
                    <td className="px-4 py-3 text-[#C0C0C0] text-sm">{user.name}</td>
                    <td className="px-4 py-3 text-[#C0C0C0] text-sm">{user.email}</td>
                    <td className="px-4 py-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        user.role === "admin"
                          ? "bg-red-900/30 text-red-400 border border-red-900"
                          : "bg-blue-900/30 text-blue-400 border border-blue-900"
                      }`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-[#888888] text-sm">
                      {new Date(user.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3">
                      {user.role !== "admin" && (
                        <button
                          onClick={() => deleteUser(user._id)}
                          className="text-red-400 hover:text-red-300 transition-colors text-sm font-medium"
                        >
                          Delete
                        </button>
                      )}
                      {user.role === "admin" && (
                        <span className="text-[#666666] text-xs">(Admin)</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}