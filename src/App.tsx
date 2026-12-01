import { Route, Routes } from 'react-router';
import { components, DropdownMenu } from './docs';
import { Test } from './test';
import { MainMenu, Mdx } from './ui';

const App = () => {
  return (
    <main className="max-w-210 mx-auto px-8">
      <MainMenu />
      <Routes>
        <Route index element={<h1>Home</h1>} />
        <Route path="test" element={<Test />} />
        <Route
          path="dropdown-menu"
          element={<Mdx file={DropdownMenu} components={components} />}
        />
      </Routes>
    </main>
  );
};

export default App;
