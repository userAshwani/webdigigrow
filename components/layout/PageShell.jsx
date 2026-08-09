import ChatPopup from '@/components/common/ChatPopup';
import CustomCursor from '@/components/common/CustomCursor';
import FloatingActions from '@/components/common/FloatingActions';
import MobileContactBar from '@/components/common/MobileContactBar';
import MobileNav from '@/components/common/MobileNav';
import PopupInteractions from '@/components/common/PopupInteractions';
import Preloader from '@/components/common/Preloader';
import SearchPopup from '@/components/common/SearchPopup';
import SidebarWidget from '@/components/common/SidebarWidget';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';

export default function PageShell({ children, showPreloader = false }) {
  return (
    <>
      <CustomCursor />
      {showPreloader ? <Preloader /> : null}
      <ChatPopup />
      <SidebarWidget />
      <div className="page-wrapper">
        <Header />
        {children}
        <Footer />
      </div>
      <MobileNav />
      <SearchPopup />
      <FloatingActions />
      <MobileContactBar />
      <PopupInteractions />
    </>
  );
}
