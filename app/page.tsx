import Header from "./_components/Header";
import Sidebar from "./_components/Sidebar";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0B1416]">
       <Header />
       <div className="flex justify-center">
         <div className="flex w-full max-w-[1600px]">
            <Sidebar />
            <main className="flex-1 p-4">
                {/* Placeholder for page content */}
                <div className="text-gray-400 text-center mt-10">
                    Page Content
                </div>
            </main>
         </div>
       </div>
    </div>
  );
}
