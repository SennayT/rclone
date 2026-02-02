"use client"
import {
  IconArrowUpRightCircle,
  IconChartBar,
  IconChevronDown,
  IconHome,
  IconLayoutDashboard,
  IconPlus,
} from "@tabler/icons-react";
import React, { useState } from "react";

type NavItemProps = {
  icon: React.ReactNode;
  label: string;
};

function NavItem({ icon, label }: NavItemProps) {
  return (
    <div className="flex items-center gap-3 rounded-md px-4 py-2 text-gray-200 hover:bg-[#1A282D] cursor-pointer transition-colors">
      {icon}
      <span className="text-sm font-medium">{label}</span>
    </div>
  );
}

type AccordionProps = {
  title: string;
  children?: React.ReactNode;
};

function Accordion({ title, children }: AccordionProps) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="mt-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between px-4 py-2 text-xs font-bold text-gray-500 hover:bg-[#1A282D] uppercase tracking-wider transition-colors"
      >
        {title}
        <IconChevronDown
          className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </button>
      {isOpen && <div className="mt-1">{children}</div>}
    </div>
  );
}

export default function Sidebar() {
  return (
    <aside className="hidden lg:flex h-[calc(100vh-3.5rem)] w-[270px] flex-col overflow-y-auto border-r border-gray-800 bg-[#0B1416] py-4">
      {/* Main Navigation */}
      <div className="space-y-1 px-2">
        <NavItem icon={<IconHome className="h-5 w-5" />} label="Home" />
        <NavItem
          icon={<IconArrowUpRightCircle className="h-5 w-5" />}
          label="Popular"
        />
        <NavItem
          icon={<IconLayoutDashboard className="h-5 w-5" />}
          label="Explore"
        />
        <NavItem icon={<IconChartBar className="h-5 w-5" />} label="All" />
      </div>

      <div className="mt-4 px-4 border-b border-gray-800 pb-4">
          <button className="flex w-full items-center gap-2 rounded-full border border-gray-700 p-2 hover:bg-[#1A282D] transition-colors justify-center">
            <IconPlus className="h-5 w-5 text-gray-200" />
            <span className="text-sm font-medium text-gray-200">Start a community</span>
          </button>
      </div>

      {/* Accordion Sections */}
      <div className="">
          
        <Accordion title="Games on Reddit">
           <div className="px-4 py-2 text-sm text-gray-400">
               {/* Placeholder content */}
               <div className="hover:bg-[#1A282D] p-2 rounded cursor-pointer">Valheim</div>
               <div className="hover:bg-[#1A282D] p-2 rounded cursor-pointer">Genshin Impact</div>
               <div className="hover:bg-[#1A282D] p-2 rounded cursor-pointer">Minecraft</div>
               <div className="hover:bg-[#1A282D] p-2 rounded cursor-pointer">Pokimane</div>
           </div>
        </Accordion>

        <Accordion title="Custom Feeds">
           <div className="px-2">
             <NavItem icon={<IconPlus className="h-5 w-5" />} label="Create Custom Feed" />
           </div>
        </Accordion>
        
        <Accordion title="Communities">
              <div className="px-4 py-2 text-sm text-gray-400">
                  <div className="hover:bg-[#1A282D] p-2 rounded cursor-pointer">r/reactjs</div>
                  <div className="hover:bg-[#1A282D] p-2 rounded cursor-pointer">r/nextjs</div>
              </div>
        </Accordion>
        
        <Accordion title="Resources">
             <div className="px-4 py-2 text-sm text-gray-400">
                  <div className="hover:bg-[#1A282D] p-2 rounded cursor-pointer">About Reddit</div>
                  <div className="hover:bg-[#1A282D] p-2 rounded cursor-pointer">Advertise</div>
                  <div className="hover:bg-[#1A282D] p-2 rounded cursor-pointer">Help</div>
                  <div className="hover:bg-[#1A282D] p-2 rounded cursor-pointer">Blog</div>
                  <div className="hover:bg-[#1A282D] p-2 rounded cursor-pointer">Careers</div>
                  <div className="hover:bg-[#1A282D] p-2 rounded cursor-pointer">Press</div>
             </div>
        </Accordion>

      </div>

      {/* Footer */}
      <div className="mt-auto px-6 py-4 text-xs text-gray-500">
        <p>Reddit, Inc. © 2026. All rights reserved.</p>
      </div>
    </aside>
  );
}
