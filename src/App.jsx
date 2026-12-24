import { BrowserRouter as NoxTools , Routes , Route , Outlet } from "react-router-dom"
import Home from "./Pages/Home"

function App() {
  return (
    <NoxTools>
      <Routes>
        <Route path="/" element={<Outlet />}>
          <Route index element={<Home />} />
        </Route>
      </Routes>
    </NoxTools>
  )
}

export default App