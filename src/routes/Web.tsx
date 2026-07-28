import { BrowserRouter, Route, Routes } from "react-router-dom";
import { VocherReferal } from "../pages/management/VocherReferal";

export function Web() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<VocherReferal />} />
                <Route path="/vocher-referal" element={<VocherReferal />} />

            </Routes>
        </BrowserRouter>
    )
}