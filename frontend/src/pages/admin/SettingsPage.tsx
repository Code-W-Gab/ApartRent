import { useState } from "react";
import AdminLayout from "../../components/layout/AdminLayout";
import PageHeader from "../../components/common/PageHeader";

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
        <div>
          <PageHeader label="SETTINGS" title="Settings" description="The thoughtful details that keep everything running smoothly."/>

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