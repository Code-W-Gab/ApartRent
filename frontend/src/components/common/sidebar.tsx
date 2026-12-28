import { BookOpen, BuildingComplex, DoorOpen, FileText, LayoutDashboard, Megaphone, Settings, UsersRound, WalletMinimal } from "lucide-react"
import type React from "react"
import { Link } from "react-router-dom"

export default function sidebar(){

  interface INav {
    name: string,
    icon: React.ElementType,
    to: string
  }

  const navOption: INav[] = [
    { name: "Dashboard", icon: LayoutDashboard, to: "/dashboard" }, 
    { name: "Rooms", icon:  DoorOpen, to: "/rooms" }, 
    { name: "Tenants", icon: UsersRound, to: "/tenants" },
    { name: "Leases", icon: FileText, to: "/leases" },  
    { name: "Rent & Payments", icon: WalletMinimal, to: "/rents&payment" }, 
    { name: "House Rules", icon: BookOpen, to: "/rules" }, 
    { name: "Announcements", icon: Megaphone, to: "/announcements" }, 
    { name: "Settings", icon: Settings, to: "/settings"}
  ]


  return(
    <div className="bg-[#243E59] px-6 space-y-3">
      <div className="py-6 flex items-center gap-3 px-2.5">
        <BuildingComplex size={26} className="text-[#D6B36A]"/>
        <div className="text-2xl font-bold text-white">Apart<span className="text-gray-400">Rent</span></div>
      </div>
      <div>
        <div>
          <h1 className="text-xs text-gray-400 tracking-[4px] mb-3 px-2.5">WORKSPACE</h1>
        </div>
        <nav className="flex flex-col gap-3">
          {navOption.map(nav => {
            const active = location.pathname === nav.to;

            return(
              <Link to={nav.to} key={nav.name} className={`flex items-center gap-4 font-medium text-[17px] px-2.5 py-2.5 rounded-md hover:bg-gray-500 cursor-pointer ${active ? "bg-gray-500 text-[#ecbe5b] " : "text-gray-300"}`}>
                <nav.icon size={24}/>
                <span>{nav.name}</span>
              </Link>
            )
          })}
        </nav>
      </div>
    </div>
  )
}