import type { INav } from "../../types/room.types"

interface CardProps {
  navOption: INav[],
  className: string
}

export default function StatsCard({ navOption, className }: CardProps){
  return(
    <div className={`${className}`}>
      {navOption.map((nav, index) => {
        return(
          <div key={index} className="border border-[#dfe5ed] bg-white p-5 rounded-xl space-y-2.5">
            <div className="flex items-center justify-between text-gray-500">
              <h4>{nav.label}</h4>
              <div className="border border-[#dfe5ed] flex items-center justify-center p-1.5 rounded-md bg-gray-50">
                <nav.icon size={22}/>
              </div>
            </div>
            <div className="text-4xl font-bold text-[#243E59]">{nav.rooms}</div>
            <p className="text-xs text-gray-500">{nav.desc}</p>
          </div>
        )
      })}
    </div>
  )
}