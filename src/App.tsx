
import { Navigate, Route, Routes } from 'react-router-dom';

function Home() {
  return (
    <main>
      <h1>M&M Tech Innovation</h1>
      <p>
        Technology-driven innovation.
        Building solutions for tomorrow.
      </p>
    </main>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
