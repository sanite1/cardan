import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import ScrollToTop from '@/components/shared/ScrollToTop';
import ScrollProgress from '@/components/shared/ScrollProgress';
import IntroLoader from '@/components/shared/IntroLoader';
import ChatWidget from '@/components/shared/ChatWidget';

export default function PlatformLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <IntroLoader />
      <ScrollToTop />
      <ScrollProgress />
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
}
