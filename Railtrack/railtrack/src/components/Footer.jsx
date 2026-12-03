import { TrainFront } from 'lucide-react'
import React from 'react'

const Footer = () => {
  return (
      <div className="flex flex-col p-3 border-t border-slate-300 bg-white gap-4 md:flex-row md:items-center md:justify-between">

      
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-[#902D41] p-2">
            <TrainFront size={18} className="text-white" />
          </div>

          <div>
            <h2 className="text-sm font-bold text-slate-800">
              Railtrack Lite
              <span className="text-xs font-normal text-slate-400">
             • © 2026 Train Journey Planner
            </span> 
            </h2>
          </div>
      </div>
       <div className="flex flex-wrap gap-5 text-sm text-slate-500">
          <a href="/myplans" className="hover:text-[#902D41]">
            Myplans
          </a>

          <a href="/planjourney" className="hover:text-[#902D41]">
            planjourney
          </a>

          <a href="/travelstatus" className="hover:text-[#902D41]">
            Travel Status
          </a>
        </div>
      </div>

  )
}

export default Footer