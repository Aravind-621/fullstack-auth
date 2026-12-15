import { Outlet } from "react-router-dom";

import {
    ShieldCheck,
    CheckCircle2,
    LockKeyhole
} from "lucide-react";

function AuthLayout() {
    const features = [
        "Secure account authentication",
        "Personalized account dashboard",
        "Simple password recovery",
        "Role-based access control"
    ];

    return (
        <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-16">

            <div className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl lg:grid-cols-2">

                <div className="relative hidden flex-col justify-between overflow-hidden bg-linear-to-br from-slate-950 via-indigo-950 to-indigo-700 p-12 text-white lg:flex">

                    <div className="absolute -right-24 -top-24 size-80 rounded-full bg-indigo-400/10" />

                    <div className="relative">

                        <div className="mb-12 inline-flex rounded-2xl bg-white/10 p-4">
                            <ShieldCheck size={38} />
                        </div>

                        <p className="mb-4 text-xs font-bold tracking-widest text-indigo-300">
                            YOUR DIGITAL WORKSPACE
                        </p>

                        <h1 className="text-4xl font-bold leading-tight">
                            Your account.
                            <br />
                            Your control.
                        </h1>

                        <p className="mt-5 leading-relaxed text-indigo-200">
                            A simple and secure experience for
                            managing your digital identity.
                        </p>

                        <div className="mt-10 space-y-5">

                            {features.map(feature => (
                                <div
                                    key={feature}
                                    className="flex items-center gap-3 text-sm text-indigo-100"
                                >
                                    <CheckCircle2
                                        size={19}
                                        className="text-indigo-300"
                                    />

                                    {feature}
                                </div>
                            ))}

                        </div>

                    </div>

                    <div className="relative mt-16 flex items-center gap-3 border-t border-white/10 pt-6 text-sm text-indigo-200">

                        <LockKeyhole size={18} />

                        Your privacy matters.

                    </div>

                </div>

                <div className="flex items-center justify-center p-6 sm:p-10 lg:p-12">

                    <div className="w-full max-w-md animate-fade-in">
                        <Outlet />
                    </div>

                </div>

            </div>

        </section>
    );
}

export default AuthLayout;