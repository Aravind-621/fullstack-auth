import { Outlet } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import Navbar from "../components/layout/Navbar";

function MainLayout() {
    return (
        <div className="flex min-h-screen flex-col">

            <Navbar />

            <main className="flex-1">
                <Outlet />
            </main>

            <footer className="border-t border-slate-200 bg-white">

                <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-6">

                    <div className="flex items-center gap-2 font-bold">
                        <ShieldCheck
                            size={22}
                            className="text-indigo-600"
                        />

                        AuthApp
                    </div>

                    <p className="text-sm text-slate-500">
                        © {new Date().getFullYear()} AuthApp.
                        All rights reserved.
                    </p>

                </div>

            </footer>

        </div>
    );
}

export default MainLayout;