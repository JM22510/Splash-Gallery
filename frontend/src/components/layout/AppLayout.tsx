import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

export default function AppLayout() {
    return (
        <div className="flex min-h-screen flex-wrap">
            <Sidebar/>
            <main className="min-w-0 flex-[999_1_480px] px-77 py-6">
                <Outlet/>
            </main>
        </div>
    )
}