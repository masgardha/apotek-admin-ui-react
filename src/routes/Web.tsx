import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { VocherReferal } from "../pages/management/VocherReferal";
import AdminLayout from "../layouts/AdminLayout";
import type { ReactNode } from "react";
import { getStorage, STORAGE_KEY } from "../config/LocalStorage";
import { Login } from "../pages/auth/Login";

type RequireAuthProps = {
	children: ReactNode;
};

// Komponen proteksi route
function RequireAuth({ children }: RequireAuthProps) {
	const token = getStorage(STORAGE_KEY.token);
	// const hiddenMenus = getHiddenMenus();
	// const currentPath = window.location.pathname;

	if (!token) {
		return <Navigate to="/login" replace />;
	}

	// if (hiddenMenus.includes(currentPath)) {
	// 	return <Navigate to="/dashboard" replace />;
	// }

	return children;
}

// Redirect saat akses root
// function RedirectIfAuthenticated() {
// 	const token = getStorage(STORAGE_KEY.token);
// 	if (token) {
// 		return <Navigate to="/dashboard" replace />;
// 	} else {
// 		return <Navigate to="/login" replace />;
// 	}
// }

export function Web() {
    return (
        <BrowserRouter>
            <Routes>
                {/* <Route path="/" element={<RedirectIfAuthenticated />} /> */}
                <Route path="/login" element={<Login />} />

                <Route
					element={
						<RequireAuth>
							<AdminLayout />
						</RequireAuth>
					}
				>

                    <Route path="/vocher-referal" element={<VocherReferal />} />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}