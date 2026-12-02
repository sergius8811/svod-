import { useLayoutEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Subjects } from './pages/Subjects';
import { SubjectPage } from './pages/SubjectPage';
import { TopicPage } from './pages/TopicPage';
import { SearchPage } from './pages/SearchPage';
import { Bookmarks } from './pages/Bookmarks';
import { Library } from './pages/Library';
import { BookPage } from './pages/BookPage';
import { ChapterPage } from './pages/ChapterPage';
import { ShelfPage } from './pages/ShelfPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '') || undefined}>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="subjects" element={<Subjects />} />
          <Route path="subjects/:subjectId" element={<SubjectPage />} />
          <Route path="subjects/:subjectId/:topicId" element={<TopicPage />} />
          <Route path="study" element={<ShelfPage shelf="study" />} />
          <Route path="study/:bookId/:chapterId" element={<ShelfPage shelf="study" />} />
          <Route path="growth" element={<ShelfPage shelf="growth" />} />
          <Route path="growth/:bookId/:chapterId" element={<ShelfPage shelf="growth" />} />
          <Route path="library" element={<Library />} />
          <Route path="library/:bookId" element={<BookPage />} />
          <Route path="library/:bookId/:chapterId" element={<ChapterPage />} />
          <Route path="search" element={<SearchPage />} />
          <Route path="bookmarks" element={<Bookmarks />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
