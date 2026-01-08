import { Outlet } from "react-router-dom";

export default function Layout() {
    return (
        <div className="h-screen w-screen flex flex-col border-test" >
            <div className="flex justify-end gap-2">
            <button onClick={() => {
                document.documentElement.setAttribute("data-theme", "dark");
            }}>
                <span className="material-symbols-outlined">dark_mode</span>
            </button>

            <button  onClick={() => {
                document.documentElement.setAttribute("data-theme", "light");
            }}>
                <span className="material-symbols-outlined">light_mode</span>
            </button>
            </div>

            <div className="admin
                            mx-auto my-auto overflow-y-auto" >
                <Outlet />
            </div>

            <div className="fixed bottom-0 
                            w-full flex justify-between 
                            px-2 py-1  text-xs text-sub" >
                <p>ver. 0.0.1</p>
                <p>ToDoRPG © 2026 by Glen. All rights reserved.</p>
            </div>

        </div>
    )
}

