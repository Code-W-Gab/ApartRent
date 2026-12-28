import { useState } from "react";
import AdminLayout from "../../components/layout/AdminLayout";

const tabs = [
  "Apartment Profile",
  "Payment Instruction",
  "Rent Reminders",
  "Account & Security",
  "Data Export",
] as const;

type Tab = (typeof tabs)[number];

export default function SettingsPage() {
  const [active, setActive] = useState<Tab>("Apartment Profile");

  return (
    <main>
      <AdminLayout>
        <div className="p-6">
          <header>
            <div className="space-y-2">
              <h3 className="text-xs text-[#D6B36A]">SETTINGS</h3>
              <h1 className="text-3xl font-semibold text-[#243E59]">Settings</h1>
            </div>
            <div className="mt-2 text-sm text-gray-500">
              The thoughtful details that keep everything running smoothly.
            </div>
          </header>

          <section className="mt-8 space-y-8">
            <div className="rounded-xl border border-[#dfe5ed] bg-white">
              <div className="flex items-center gap-6 border-b border-[#dfe5ed] p-4">
                {tabs.map((tab) => (
                  <button
                    key={tab}
                    className={`cursor-pointer hover:text-black ${
                      active === tab ? "text-[#dda428]" : "text-gray-500"
                    }`}
                    onClick={() => setActive(tab)}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="p-4">
                {active === "Apartment Profile" && <div>profile</div>}
                {active === "Payment Instruction" && <div>payment</div>}
              </div>
            </div>
          </section>
        </div>
      </AdminLayout>
    </main>
  );
}