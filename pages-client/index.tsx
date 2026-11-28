import { createRoot } from "react-dom/client";
import Home from "../app/page";
import { lazy, Suspense } from "react";
import { appPath } from "../lib/site-urls";
import "../app/globals.css";

const Account = lazy(() => import("../app/account/page"));
const isAccount = location.pathname.replace(/\/$/, "") === appPath("/account");
createRoot(document.getElementById("root")!).render(isAccount ? <Suspense fallback={<main className="loading-screen">Opening account…</main>}><Account /></Suspense> : <Home />);
