import { Route, Routes } from 'react-router';
import * as demo from './demo';
import { docs, Home, Test } from './pages';
import { MainMenu, Mdx } from './ui';

const App = () => {
  return (
    <main className="max-w-210 mx-auto px-8">
      <MainMenu />
      <Routes>
        <Route index element={<Home />} />
        <Route path="test" element={<Test />} />

        {docs.map((page, i) => (
          <Route
            key={`${i}-${page.alias}`}
            path={page.alias}
            element={<Mdx file={page.element} components={demo} />}
          />
        ))}
      </Routes>
    </main>
  );
};

export default App;
