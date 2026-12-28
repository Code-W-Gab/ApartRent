interface LayoutProps {
  children?: React.ReactNode,
  label: string,
  title: string,
  description: string
}

export default function PageHeader({children, label, title, description}: LayoutProps){
  return(
    <header>
      <div className="flex items-center justify-between">
        <div className="space-y-2.5">
          <h3 className="text-xs text-[#D6B36A] tracking-[3px] font-medium">{label}</h3>
          <h1 className="text-4xl font-bold text-[#243E59]">{title}</h1>
        </div>
        {children}
      </div>
      <div className="text-gray-500 mt-2.5">{description}</div>
    </header>
  )
}