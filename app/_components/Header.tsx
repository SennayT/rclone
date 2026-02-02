import {
  IconAd,
  IconBellMinus,
  IconMessageCircle,
  IconPlus,
  IconSearch,
  IconMenu2,
} from "@tabler/icons-react";
import { SignInButton, SignedIn, SignedOut, UserButton } from "@clerk/nextjs";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 flex h-14 w-full items-center justify-between border-b border-gray-800 bg-[#0B1416] px-4">
      {/* Left Section: Logo */}
      <div className="flex items-center gap-2">
        <button className="lg:hidden text-gray-200">
          <IconMenu2 className="h-6 w-6" />
        </button>
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="hidden md:block h-8 w-8 rounded-full bg-orange-600">
             {/* Simple circle for logo if no asset */}
            <svg viewBox="0 0 20 20" fill="currentColor" className="w-full h-full text-white p-1">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
            </svg>
          </div>
          <span className="text-xl font-bold text-white hidden md:block">Shreddit</span>
          {/* Mobile Text Logo replacement if needed */}
             <span className="text-xl font-bold text-white md:hidden">Shreddit</span>
        </div>
      </div>

      {/* Center Section: Search Bar */}
      <div className="mx-4 flex-1 max-w-2xl">
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <IconSearch className="h-5 w-5 text-gray-400 group-focus-within:text-white transition-colors" />
          </div>
          <input
            type="text"
            className="block w-full rounded-full border border-gray-700 bg-[#1A282D] py-2 pl-10 pr-3 text-sm text-gray-200 placeholder-gray-500 focus:border-white focus:bg-[#1A282D] focus:outline-none focus:ring-1 focus:ring-white transition-all"
            placeholder="Find anything" // Reddit placeholder
          />
        </div>
      </div>

      {/* Right Section: Actions */}
      <div className="flex items-center gap-3">
        {/* Actions for authenticated/general use */}
        <div className="hidden md:flex items-center gap-2">
            
          <button className="flex items-center gap-2 rounded-full px-3 py-1.5 text-gray-200 hover:bg-[#1A282D] transition-colors">
            <IconAd className="h-5 w-5" />
          </button>
          
           <button className="flex items-center gap-2 rounded-full px-3 py-1.5 text-gray-200 hover:bg-[#1A282D] transition-colors">
            <IconMessageCircle className="h-5 w-5" />
          </button>

          <button className="flex items-center gap-2 rounded-full px-3 py-1.5 text-gray-200 hover:bg-[#1A282D] transition-colors">
            <IconPlus className="h-5 w-5" />
            <span className="text-sm font-medium">Create</span>
          </button>

          <button className="flex items-center justify-center rounded-full p-2 text-gray-200 hover:bg-[#1A282D] transition-colors relative">
            <IconBellMinus className="h-5 w-5" />
             <span className="absolute top-1 right-1 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-[#0B1416]" />
          </button>
        </div>
        
        {/* Auth Buttons */}
        <div className="flex items-center">
            <SignedOut>
                <SignInButton mode="modal">
                    <button className="rounded-full bg-orange-600 px-4 py-1.5 text-sm font-bold text-white hover:bg-orange-500 transition-colors">
                        Log In
                    </button>
                </SignInButton>
            </SignedOut>
            <SignedIn>
                <UserButton
                    appearance={{
                        elements: {
                            avatarBox: "h-8 w-8"
                        }
                    }}
                />
            </SignedIn>
        </div>
      </div>
    </header>
  );
}
