import { createContext, useContext, useEffect, useRef, useState } from 'react';

const ModalContext = createContext(null);
const SUBMITTED_KEY = 'aadishala_demo_submitted';
const TWO_MINUTES_MS = 2 * 60 * 1000;

export function ModalProvider({ children }) {
  const [activeModal, setActiveModal] = useState(null); // 'demo' | null
  const [demoSubmitted, setDemoSubmitted] = useState(() => {
    try {
      return localStorage.getItem(SUBMITTED_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const activeModalRef = useRef(activeModal);
  activeModalRef.current = activeModal;

  const openBookDemo = () => setActiveModal('demo');
  const closeModal = () => setActiveModal(null);

  const markDemoSubmitted = () => {
    setDemoSubmitted(true);
    try {
      localStorage.setItem(SUBMITTED_KEY, 'true');
    } catch {
      // ignore storage errors
    }
  };

  // Auto-open on first site visit & repeat every 2 minutes until visitor submits the form
  useEffect(() => {
    if (demoSubmitted) return;

    const initialTimer = setTimeout(() => {
      if (activeModalRef.current === null) {
        setActiveModal('demo');
      }
    }, 800);

    const repeatTimer = setInterval(() => {
      if (activeModalRef.current === null) {
        setActiveModal('demo');
      }
    }, TWO_MINUTES_MS);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(repeatTimer);
    };
  }, [demoSubmitted]);

  return (
    <ModalContext.Provider
      value={{
        activeModal,
        demoSubmitted,
        openBookDemo,
        closeModal,
        markDemoSubmitted,
      }}
    >
      {children}
    </ModalContext.Provider>
  );
}

export function useModals() {
  const ctx = useContext(ModalContext);
  if (!ctx) throw new Error('useModals must be used inside ModalProvider');
  return ctx;
}
