import { ArrowUpRight, DoorOpen, FileText, Mail, Plus, Search, UsersRound, X } from "lucide-react"
import AdminLayout from "../../components/layout/AdminLayout"
import type { DropdownOption, INav, tenantStatus } from "../../types/tenant.types"
import Dropdown from "../../components/common/dropdown"
import { useState } from "react"
import AddTenantModal from "../../components/overlays/AddTenantModal"
import { useTenant } from "../../hook/useTenant"
import PageHeader from "../../components/common/PageHeader"
import StatsCard from "../../components/common/StatsCard"
import { useLease } from "../../hook/useLease"
import { formatDate } from "../../utils/date"
import { useRoom } from "../../hook/useRoom"
import { getInitials } from "../../utils/initials"

const tenantsOptions: DropdownOption<tenantStatus | "">[] = [
  { option: "All tenants", value: "" },
  { option: "Active", value: "Active" },
  { option: "Pending invitation", value: "Pending" },
  { option: "Ending soon", value: "EndingSoon" },
  { option: "Moved out", value: "MovedOut" },
];

export default function TenantsPage() {
  const [addTenantModal, setAddTenantModal] = useState(false);
  const [fullNameSearch, setFullNameSearch] = useState("");
  const { 
    tenants, 
    filterTenants, 
    handleCreateTenant 
  } = useTenant(fullNameSearch);
  const { leases } = useLease();
  const { rooms } = useRoom();

  const clearFilters = () => {
    setFullNameSearch("")
  }

  const navOption:INav[] = [
    { label: "Active tenants", rooms: tenants.length, desc: "Across your property", icon: UsersRound },
    { label: "Pending invitations", rooms: 0, desc: "Waiting to be welcomed", icon: Mail },
    { label: "Expiring leases", rooms: 0, desc: "In the next 30 days", icon: FileText },
    { label: "Recently moved out", rooms: 1, desc: "This month", icon: DoorOpen }
  ]
  

  return(
    <main>
      <AdminLayout>
        <div>
          <PageHeader label="TENANT DIRECTORY" title="Tenants" description="Keep your tenant information organized, connected, and easy to find.">
            <div>
              <button onClick={() => setAddTenantModal(true)} className="flex items-center gap-2 px-4 py-3 rounded-md text-white bg-[#243E59] cursor-pointer">
                <Plus size={18}/>
                <span className="text-sm">Add tenant</span>
              </button>
            </div>
          </PageHeader>
            
          <section className="mt-8 space-y-8">
            <StatsCard navOption={navOption} className="grid grid-cols-4 gap-4"/>

            <div className="border border-[#dfe5ed] rounded-xl bg-white">
              <div className="p-4 flex items-center justify-between border-b border-[#dfe5ed]">
                <div className="inline-flex items-center gap-2 w-70 border border-[#dfe5ed] px-3 py-2 rounded-lg">
                  <Search size={18} className="text-gray-500"/>
                  <input 
                    type="text" 
                    placeholder="Search by tenant name..."
                    className="text-sm focus:outline-none text-gray-600 w-full"
                    value={fullNameSearch}
                    onChange={(e) => setFullNameSearch(e.target.value)}
                  />
                </div>
                <div className="flex items-center gap-4">
                  <Dropdown dropdownOptions={tenantsOptions} selectClassName="py-2"/>
                  { 
                    fullNameSearch !== ""
                    ? <div className="border-l pl-3 border-[#dfe5ed]">
                        <button onClick={() => clearFilters()} className="flex items-center gap-1 text-sm px-2 py-2 rounded-lg text-white bg-blue-500 cursor-pointer hover:bg-blue-400">
                          <X size={16}/>
                          <span>Clear Filters</span>
                        </button>
                      </div>
                    : ""
                  }
                </div>
              </div>

              <div className="border-b border-[#dfe5ed]">
                <div className="grid grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,0.8fr)] *:min-w-0 *:wrap-anywhere items-center gap-4 p-4 text-sm bg-[#F6F8FB] text-gray-500 ">
                  <span>Tenant</span>
                  <span>Type</span>
                  <span>Leases ends</span>
                  <span>Monthly rent</span>
                  <span>Balance</span>
                  <span>Account</span>
                  <span>Action</span>
                </div>

                {
                filterTenants.length === 0 
                  ? <div className="col-span-3 text-sm text-gray-500 p-4">No tenant found. Try a different tenant name or add a tenant.</div>
                  : filterTenants.map(tenant => {
                    
                    const leaseTenant = leases.find((lease) => lease.tenant === tenant._id)
                    const roomNumber = rooms.find((room) => room._id === leaseTenant?.room)?.floor;
                    return(
                      <div key={tenant._id} className="grid grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,0.8fr)] *:min-w-0 *:wrap-anywhere items-center gap-4 p-4 text-gray-500 ">
                        <div className="flex items-center gap-2">
                          <div className="rounded-full flex items-center justify-center size-9 text-sm font-medium text-red-600 bg-red-100">
                            {getInitials({fullName: tenant.fullName})}
                          </div>
                          <div className="flex flex-col">
                            <span className="text-gray-600 font-medium">{tenant.fullName}</span>
                            <span className="text-xs">{tenant.emailAddress}</span>
                          </div>
                        </div>
                        <span>{roomNumber?? "Unassigned"}</span>
                        <span>{formatDate(leaseTenant?.endDate)}</span>
                        <span>₱{leaseTenant?.monthlyRent}</span>
                        <span>₱0</span>
                        <div>
                          <div className="inline-flex items-center gap-2 px-2 py-0.5 rounded-md text-sm bg-green-100 text-green-700">
                            <div className="rounded-full size-1.5 bg-green-700"></div>
                            <span>{leaseTenant?.status}</span>
                          </div>
                        </div>
                        <button 
                          className="flex flex-wrap items-center gap-1.5 hover:underline hover:text-gray-700 cursor-pointer"
                        >
                          <span>View</span>
                          <ArrowUpRight size={16}/>
                        </button>
                      </div>
                    )
                  })
                }
              </div>

              <div className="p-4 text-sm text-gray-500">{tenants.length} tenants</div>
            </div>
          </section>

          {addTenantModal && (
            <div className="fixed inset-0 flex bg-gray-800/50 items-center justify-center z-40">
              <div className="z-50">
                <AddTenantModal
                  onClose={() => setAddTenantModal(false)}
                  handleCreateRoom={handleCreateTenant}
                />
              </div>
            </div>
          )}
        </div>
      </AdminLayout>
    </main>
  )
}