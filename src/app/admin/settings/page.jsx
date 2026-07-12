"use client";
import { useState } from "react";

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState({
    siteName: "My Store",
    siteEmail: "admin@example.com",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    alert("Settings saved! (API coming soon)");
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-[#D4AF37] mb-6">Settings</h1>
      <form onSubmit={handleSubmit} className="bg-[#1A1A1A] border border-[#333333] rounded-xl p-6 max-w-2xl">
        <div className="mb-4">
          <label className="block text-[#C0C0C0] mb-2 text-sm font-medium">Site Name</label>
          <input
            type="text"
            value={settings.siteName}
            onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
            className="w-full p-2.5 bg-[#242424] border border-[#333333] rounded-lg text-[#C0C0C0] focus:border-[#D4AF37] outline-none transition-all placeholder-[#666666]"
          />
        </div>
        <div className="mb-4">
          <label className="block text-[#C0C0C0] mb-2 text-sm font-medium">Site Email</label>
          <input
            type="email"
            value={settings.siteEmail}
            onChange={(e) => setSettings({ ...settings, siteEmail: e.target.value })}
            className="w-full p-2.5 bg-[#242424] border border-[#333333] rounded-lg text-[#C0C0C0] focus:border-[#D4AF37] outline-none transition-all placeholder-[#666666]"
          />
        </div>
        <button
          type="submit"
          className="bg-[#D4AF37] text-[#0A0A0A] font-bold px-6 py-2.5 rounded-lg hover:bg-[#F4D03F] transition-all duration-300"
        >
          Save Settings
        </button>
      </form>
    </div>
  );
}