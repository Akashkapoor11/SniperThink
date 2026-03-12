import { useState } from 'react';
import './index.css';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import StrategyFlow from './components/StrategyFlow';
import FileUpload from './components/FileUpload';
import InterestModal from './components/InterestModal';
import Footer from './components/Footer';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedStep, setSelectedStep] = useState(null);

  const openInterest = (step = null) => {
    setSelectedStep(step);
    setModalOpen(true);
  };

  const closeInterest = () => {
    setModalOpen(false);
  };

  return (
    <>
      <Navbar onOpenInterest={openInterest} />
      <main>
        <HeroSection onOpenInterest={openInterest} />
        <StrategyFlow onOpenInterest={openInterest} />
        <FileUpload />
      </main>
      <Footer />
      <InterestModal isOpen={modalOpen} onClose={closeInterest} selectedStep={selectedStep} />
    </>
  );
}
