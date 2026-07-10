import { lazy, Suspense } from 'react';
import MainLayout from './layout/MainLayout';

const Home = lazy(() => import('./pages/Home'));

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <MainLayout>
        <Home />
      </MainLayout>
    </Suspense>
  );
}

export default App;