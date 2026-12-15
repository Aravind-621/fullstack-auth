import { Outlet } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";

function DashboardLayout() {
    return (
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">

            <div className="grid items-start gap-6 lg:grid-cols-[250px_minmax(0,1fr)]">

                <Sidebar />

                <div className="min-w-0 animate-fade-in">
                    <Outlet />
                </div>

            </div>

        </div>
    );
}

export default DashboardLayout;