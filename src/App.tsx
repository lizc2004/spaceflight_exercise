import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router'
import HomePage from './pages/HomePage'
import ArticleDetail from './pages/ArticleDetail'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/article/:id" element={<ArticleDetail />} />
        <Route
          path="*"
          element={
            <div className="text-center mt-5">
              <h2>404 - Pagina non trovata</h2>
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
