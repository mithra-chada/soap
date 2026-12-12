import { Suspense } from 'react';
import { StoryPage } from '../views/StoryPage';

export default function HomePage() {
  return (
    <Suspense fallback={null}>
      <StoryPage />
    </Suspense>
  );
}
