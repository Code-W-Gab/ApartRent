import type { status } from "../../types/room.types";

interface statusProps {
  status: status,
}

export default function Status({status}: statusProps) {
  // return(
  //   <div className={`
  //     ${filterType === "grid" 
  //       ? "absolute top-2 right-2 flex items-center gap-2 text-sm border border-white px-2 py-0.5 rounded-sm" 
  //       : "inline-flex max-w-full flex-wrap items-center bg-blue-100 rounded-md px-2 py-0.5 text-xs [&>svg]:shrink-0"
  //     }
  //     ${
  //     status === "Available" ? "text-green-500 bg-white/90" 
  //     : status === "Occupied" ? "text-blue-500 bg-white/90"
  //     : "text-violet-500 bg-violet-100"
  //     }`}>
  //     <span>{status}</span>
  //   </div>
  // )

  return(
    <div className={`inline-flex items-center gap-2 px-2 py-0.5 rounded-md text-sm 
      ${status === "Available" ? "text-green-500 bg-green-100": 
        status === "Occupied" ? "text-blue-500 bg-blue-100" : ""
      }
    `}>
      <div className={`rounded-full size-1
        ${status === "Available" ? "bg-green-500" : 
          status === "Occupied" ? "bg-blue-500" : ""
        }
      `}></div>
      <span>{status}</span>
    </div>
  )
}