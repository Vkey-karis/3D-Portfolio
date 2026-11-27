import { useCallback, useRef, useState } from 'react';

export const APP_MODES = {
  BOOT: 'BOOT',
  INTRO: 'INTRO',
  EXPLORE: 'EXPLORE',
  PANEL: 'PANEL',
  QUICKVIEW: 'QUICKVIEW',
  PAUSED: 'PAUSED',
  ERROR: 'ERROR',
};

const VALID_QV_SECTIONS = new Set([
  'about',
  'skills',
  'projects',
  'experience',
  'education',
  'contact',
]);

export function parseQuickViewFromUrl() {
  if (typeof window === 'undefined') return null;
  const params = new URLSearchParams(window.location.search);
  const viewParam = params.get('view');
  if (viewParam) {
    if (viewParam === 'text') return 'about';
    if (VALID_QV_SECTIONS.has(viewParam)) return viewParam;
  }

  const hash = window.location.hash.replace(/^#/, '');
  if (hash === 'quickview') return 'about';
  if (hash.startsWith('quickview/')) {
    const sec = hash.slice('quickview/'.length);
    return VALID_QV_SECTIONS.has(sec) ? sec : 'about';
  }
  return null;
}

/**
 * Finite state machine for the portfolio experience:
 * BOOT -> INTRO -> EXPLORE <-> PANEL <-> QUICKVIEW, plus PAUSED / ERROR.
 * Guards all input, modal, and world transitions through explicit modes.
 */
export function useAppMode({ webglSupported }) {
  const initialUrlSection = parseQuickViewFromUrl();
  const [mode, setMode] = useState(() =>
    !webglSupported || initialUrlSection ? APP_MODES.QUICKVIEW : APP_MODES.BOOT
  );
  const [activeModal, setActiveModal] = useState(null);
  const [quickViewSection, setQuickViewSection] = useState(
    initialUrlSection || (webglSupported ? null : 'about')
  );
  const [errorMessage, setErrorMessage] = useState(null);

  const modeRef = useRef(mode);
  modeRef.current = mode;

  const panelReturnModeRef = useRef(APP_MODES.EXPLORE);

  const markSceneReady = useCallback(() => {
    setMode((prev) => (prev === APP_MODES.BOOT ? APP_MODES.INTRO : prev));
  }, []);

  const startExploring = useCallback(() => {
    if (!webglSupported) return;
    setActiveModal(null);
    setQuickViewSection(null);
    panelReturnModeRef.current = APP_MODES.EXPLORE;
    setMode((prev) => (prev === APP_MODES.ERROR ? prev : APP_MODES.EXPLORE));
  }, [webglSupported]);

  const openPanel = useCallback((modal) => {
    const current = modeRef.current;
    if (
      current !== APP_MODES.EXPLORE &&
      current !== APP_MODES.PANEL &&
      current !== APP_MODES.QUICKVIEW
    ) {
      return;
    }

    if (current === APP_MODES.QUICKVIEW) {
      panelReturnModeRef.current = APP_MODES.QUICKVIEW;
    } else if (current === APP_MODES.EXPLORE) {
      panelReturnModeRef.current = APP_MODES.EXPLORE;
    }

    setActiveModal(modal);
    setMode(APP_MODES.PANEL);
  }, []);

  const closePanel = useCallback(() => {
    if (modeRef.current !== APP_MODES.PANEL) return;
    setActiveModal(null);
    setMode(panelReturnModeRef.current);
  }, []);

  const openQuickView = useCallback((section = 'about') => {
    if (modeRef.current === APP_MODES.BOOT) return;
    setActiveModal(null);
    setQuickViewSection(section);
    setMode(APP_MODES.QUICKVIEW);
  }, []);

  const returnToWorld = useCallback(() => {
    if (!webglSupported) return;
    setActiveModal(null);
    setQuickViewSection(null);
    panelReturnModeRef.current = APP_MODES.EXPLORE;
    setMode(APP_MODES.EXPLORE);
  }, [webglSupported]);

  const togglePause = useCallback(() => {
    setMode((prev) => {
      if (prev === APP_MODES.EXPLORE) return APP_MODES.PAUSED;
      if (prev === APP_MODES.PAUSED) return APP_MODES.EXPLORE;
      return prev;
    });
  }, []);

  const reportError = useCallback((message) => {
    setErrorMessage(message || 'An unexpected rendering error occurred.');
    setActiveModal(null);
    setMode(APP_MODES.ERROR);
  }, []);

  const handleEscape = useCallback(() => {
    const current = modeRef.current;
    if (current === APP_MODES.PANEL) {
      closePanel();
      return;
    }
    if (current === APP_MODES.QUICKVIEW && webglSupported) {
      returnToWorld();
      return;
    }
    if (current === APP_MODES.PAUSED) {
      togglePause();
    }
  }, [closePanel, returnToWorld, togglePause, webglSupported]);

  const isBlockingPanel =
    mode === APP_MODES.PANEL && activeModal?.type === 'map';

  const isWorldActive =
    mode === APP_MODES.EXPLORE ||
    (mode === APP_MODES.PANEL &&
      panelReturnModeRef.current === APP_MODES.EXPLORE);

  const isQuickViewVisible =
    mode === APP_MODES.QUICKVIEW ||
    (mode === APP_MODES.PANEL &&
      panelReturnModeRef.current === APP_MODES.QUICKVIEW);

  return {
    mode,
    activeModal,
    quickViewSection,
    errorMessage,
    sceneReady: mode !== APP_MODES.BOOT,
    isIntro: mode === APP_MODES.INTRO,
    isWorldActive,
    isBlockingPanel,
    isQuickViewVisible,
    markSceneReady,
    startExploring,
    openPanel,
    closePanel,
    openQuickView,
    returnToWorld,
    togglePause,
    reportError,
    handleEscape,
  };
}
