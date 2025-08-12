import { Route, Routes } from "react-router-dom"
import { HomePage } from "../pages/HomePage"
import { DetailPage } from "../pages/DetailPage"

export const AppRouter = () => {
  return (
    <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/detail/:id" element={<DetailPage />} />
    </Routes>
  )
}
