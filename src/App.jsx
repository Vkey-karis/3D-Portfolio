import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { Compass, LayoutGrid, X } from 'lucide-react';
import { PORTFOLIO_CONFIG, DISTRICTS } from './data/portfolio';
import { getDeviceCapability, isMobileDevice } from './utils/assetUtils';
import { getTerrainHeight } from './utils/movementUtils';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useCharacterControls } from './hooks/useCharacterControls';
import { APP_MODES, useAppMode } from './hooks/useAppMode';
import { WorldCanvas } from './components/world/WorldCanvas';
import { LoadingScreen } from './components/ui/LoadingScreen';
import { ShaderBackdrop } from './components/ui/ShaderBackdrop';
import { GlassPanel } from './components/ui/GlassPanel';
import { Button } from './components/ui/Button';
import { NavigationMenu } from './components/ui/NavigationMenu';
import { SocialsProximityBar } from './components/ui/SocialsProximityBar';
import { SkillProximityBar } from './components/ui/SkillProximityBar';
import { ProximityActionBar } from './components/ui/ProximityActionBar';
import { MobileControls } from './components/ui/MobileControls';
import { ProjectPanel } from './components/ui/ProjectPanel';
import { ExperiencePanel } from './components/ui/ExperiencePanel';
import { AboutPanel } from './components/ui/AboutPanel';
import { EducationPanel } from './components/ui/EducationPanel';
import { ContactPanel } from './components/ui/ContactPanel';
import { WorldMapPanel } from './components/ui/WorldMapPanel';

const QuickView = lazy(() => import('./components/ui/QuickView'));

export function App() {
  const { reducedMotion, toggleReducedMotion } = useReducedMotion();
  const [{ webglSupported, lowEnd }] = useState(() => getDeviceCapability());
  const [isMobile, setIsMobile] = useState(() => isMobileDevice());
  const [lowQuality, setLowQuality] = useState(() => lowEnd);
  const [contextLostNotice, setContextLostNotice] = useState(false);
  const [slowDeviceBanner, setSlowDeviceBanner] = useState(false);

  const {
    mode,
    activeModal,
    quickViewSection,
    sceneReady,
    isIntro,
    isWorldActive,
    isBlockingPanel,
    isQuickViewVisible,
    markSceneReady,
    startExploring,
    openPanel,
    closePanel,
    openQuickView,
    returnToWorld,
    reportError,
    handleEscape,
  } = useAppMode({ webglSupported });

  const [showControlsGuide, setShowControlsGuide] = useState(true);
  const [currentDistrict, setCurrentDistrict] = useState(DISTRICTS[0]);
  const [activeInteractable, setActiveInteractable] = useState(null);
  const [isWaving, setIsWaving] = useState(false);
  const [showWelcomeDialogue, setShowWelcomeDialogue] = useState(false);

  const characterRef = useRef(null);
  const cameraYawRef = useRef(0);
  const lastAutoOpenedIdRef = useRef('interact-central-hub');
  const hasGreetedRef = useRef(false);

  useEffect(() => {
    const onResize = () => setIsMobile(isMobileDevice());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleActiveInteractableChange = useCallback(
    (next) => {
      if (!isWorldActive) return;
      setActiveInteractable(next);
    },
    [isWorldActive]
  );

  const { keysRef, joystickRef, setJoystickVector } = useCharacterControls({
    disabled: !isWorldActive || isBlockingPanel,
    onEscape: handleEscape,
  });

  const handleStartExploring = () => {
    startExploring();
    lastAutoOpenedIdRef.current = 'interact-central-hub';
    if (characterRef.current) {
      const hub = DISTRICTS[1]; // Central Hub
      const [sx, , sz] = hub.spawnPosition;
      characterRef.current.position.set(sx, getTerrainHeight(sx, sz), sz);
      setCurrentDistrict(hub);
    }

    if (!hasGreetedRef.current) {
      hasGreetedRef.current = true;
      setIsWaving(true);
      setShowWelcomeDialogue(true);
      setTimeout(() => setIsWaving(false), 3200);
      setTimeout(() => setShowWelcomeDialogue(false), 7000);
    }
  };

  const handleTeleport = (district) => {
    if (!characterRef.current || !district) return;
    const [sx, , sz] = district.spawnPosition;
    characterRef.current.position.set(sx, getTerrainHeight(sx, sz), sz);
    setCurrentDistrict(district);
    startExploring();
  };

  const handleRotateCamera = (deltaYaw) => {
    cameraYawRef.current += deltaYaw;
  };

  useEffect(() => {
    if (isQuickViewVisible && quickViewSection) {
      window.history.replaceState(null, '', `#quickview/${quickViewSection}`);
    } else if (
      typeof window !== 'undefined' &&
      window.location.hash.startsWith('#quickview')
    ) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }, [isQuickViewVisible, quickViewSection]);

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#101315]">
      <a
        href="#quickview/about"
        onClick={(e) => {
          e.preventDefault();
          openQuickView('about');
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[4px] focus:bg-[#C8F169] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-[#101315]"
      >
        Skip 3D experience to Quick View
      </a>

      <div role="status" aria-live="polite" className="sr-only">
        {isWorldActive && currentDistrict
          ? `District: ${currentDistrict.name}.${
              activeInteractable ? ` Near ${activeInteractable.label}.` : ''
            }`
          : ''}
      </div>

      <LoadingScreen isReady={sceneReady} reducedMotion={reducedMotion} />

      {/* 3D World Canvas */}
      {webglSupported && !contextLostNotice && (
        <WorldCanvas
          onReady={markSceneReady}
          onContextLost={() => {
            setContextLostNotice(true);
            reportError('WebGL graphics context lost');
            openQuickView('about');
          }}
          onContextRestored={() => setContextLostNotice(false)}
          onSlowDevice={() => {
            setLowQuality(true);
            setSlowDeviceBanner(true);
          }}
          isMobile={isMobile}
          lowQuality={lowQuality}
          characterRef={characterRef}
          cameraYawRef={cameraYawRef}
          keysRef={keysRef}
          joystickRef={joystickRef}
          isExploring={isWorldActive}
          isWaving={isWaving}
          panelOpen={isBlockingPanel || isQuickViewVisible}
          reducedMotion={reducedMotion}
          activeInteractableId={activeInteractable?.id || null}
          onActiveInteractableChange={handleActiveInteractableChange}
          onDistrictChange={setCurrentDistrict}
        />
      )}

      {/* Landing Intro Overlay (unmounts completely once user leaves INTRO) */}
      {isIntro && webglSupported && (
        <div className="fixed inset-0 z-20 flex items-center justify-center bg-black/40 p-4 md:justify-start md:p-14">
          <ShaderBackdrop active reducedMotion={reducedMotion} />
          <GlassPanel
            enableRefraction
            reducedMotion={reducedMotion}
            className="relative z-10 w-full max-w-xl p-6 md:p-9"
          >
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C8F169]">
              {PORTFOLIO_CONFIG.ownerName} · {PORTFOLIO_CONFIG.location}
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold leading-tight text-[#E9E6DF] md:text-5xl">
              {PORTFOLIO_CONFIG.introGreeting}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#E9E6DF]/90 md:text-base">
              {PORTFOLIO_CONFIG.headline}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#A5B0B5] md:text-sm">
              {PORTFOLIO_CONFIG.introSubtext}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button size="lg" onClick={handleStartExploring}>
                <Compass className="h-4 w-4" />
                <span>Start Exploring</span>
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={() => openQuickView('about')}
              >
                <LayoutGrid className="h-4 w-4" />
                <span>Quick View</span>
              </Button>
            </div>
          </GlassPanel>
        </div>
      )}

      {/* Active Exploration HUD */}
      {isWorldActive && (
        <>
          <NavigationMenu
            currentDistrict={currentDistrict}
            onOpenMap={() => openPanel({ type: 'map' })}
            onOpenQuickView={(section) => openQuickView(section)}
            onToggleControlsGuide={() => setShowControlsGuide((v) => !v)}
            reducedMotion={reducedMotion}
            onToggleReducedMotion={toggleReducedMotion}
            lowQuality={lowQuality}
            onToggleLowQuality={() => setLowQuality((v) => !v)}
          />

          {/* First-visit Desktop Controls Guide */}
          {showControlsGuide && !isMobile && !activeModal && (
            <div className="fixed bottom-5 left-5 z-20 hidden md:block">
              <GlassPanel reducedMotion={reducedMotion} className="px-4 py-3 text-xs">
                <div className="flex items-center justify-between gap-4 border-b border-[#E9E6DF]/10 pb-1.5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#C8F169]">
                    Controls
                  </span>
                  <button
                    onClick={() => setShowControlsGuide(false)}
                    aria-label="Hide controls guide"
                    className="text-[#A5B0B5] hover:text-[#E9E6DF]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div className="mt-2 space-y-1 font-mono text-[11px] text-[#A5B0B5]">
                  <div>
                    <span className="text-[#E9E6DF]">WASD / Arrows</span> — Move
                  </div>
                  <div>
                    <span className="text-[#E9E6DF]">Drag Mouse</span> — Rotate Camera
                  </div>
                  <div>
                    <span className="text-[#E9E6DF]">Walk close</span> — View info &nbsp;|&nbsp;{' '}
                    <span className="text-[#E9E6DF]">Esc</span> — Close
                  </div>
                </div>
              </GlassPanel>
            </div>
          )}

          {/* First-time Welcome Dialogue from Victor */}
          {showWelcomeDialogue && !activeModal && (
            <div
              role="status"
              aria-live="polite"
              className="pointer-events-none fixed bottom-32 left-1/2 z-30 w-full max-w-lg -translate-x-1/2 px-4 md:bottom-10"
            >
              <GlassPanel reducedMotion={reducedMotion} className="pointer-events-auto p-4 md:p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C8F169]">
                      Victor · Explorer Guide
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#E9E6DF] md:text-base">
                      &ldquo;Hi, my name is Victor. Feel free to explore my world with me.&rdquo;
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setShowWelcomeDialogue(false);
                      setIsWaving(false);
                    }}
                    aria-label="Dismiss welcome dialogue"
                    className="rounded p-1 text-[#A5B0B5] transition-colors hover:text-[#E9E6DF]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </GlassPanel>
            </div>
          )}

          {/* Auto-appearing Clickable Links when near Socials Centre */}
          {!activeModal && (
            <SocialsProximityBar
              visible={activeInteractable?.type === 'socials'}
              reducedMotion={reducedMotion}
            />
          )}

          {/* Auto-appearing Technology Readout when near Tech Workshop Stations */}
          {!activeModal && (
            <SkillProximityBar
              station={activeInteractable?.type === 'skill' ? activeInteractable.payload : null}
              reducedMotion={reducedMotion}
            />
          )}

          {/* Subtle Action Bar for Stations Displaying In-World Screens */}
          {!activeModal && (
            <ProximityActionBar
              activeInteractable={activeInteractable}
              onOpenPanel={openPanel}
              reducedMotion={reducedMotion}
            />
          )}

          {/* Mobile Touch Controls */}
          <MobileControls
            onJoystickMove={setJoystickVector}
            onRotateCamera={handleRotateCamera}
            disabled={isBlockingPanel}
          />

          {/* Low Frame-Rate Watchdog Banner */}
          {slowDeviceBanner && (
            <div className="fixed left-1/2 top-16 z-30 w-[92%] max-w-md -translate-x-1/2">
              <GlassPanel reducedMotion={reducedMotion} className="flex items-center justify-between gap-3 px-4 py-2.5 text-xs">
                <span className="text-[#E9E6DF]">
                  Low frame rate detected on this device.
                </span>
                <div className="flex items-center gap-2 shrink-0">
                  <Button
                    size="sm"
                    onClick={() => {
                      setSlowDeviceBanner(false);
                      openQuickView('about');
                    }}
                  >
                    Quick View
                  </Button>
                  <button
                    type="button"
                    onClick={() => setSlowDeviceBanner(false)}
                    aria-label="Dismiss performance notice"
                    className="p-1 text-[#A5B0B5] hover:text-[#E9E6DF]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              </GlassPanel>
            </div>
          )}
        </>
      )}

      {/* Contextual Modals */}
      {mode === APP_MODES.PANEL && activeModal?.type === 'project' && (
        <ProjectPanel
          project={activeModal.payload}
          onClose={closePanel}
          reducedMotion={reducedMotion}
        />
      )}

      {mode === APP_MODES.PANEL && activeModal?.type === 'experience' && (
        <ExperiencePanel
          experience={activeModal.payload}
          onClose={closePanel}
          onOpenProject={(proj) => openPanel({ type: 'project', payload: proj })}
          onSelectExperience={(exp) => openPanel({ type: 'experience', payload: exp })}
          reducedMotion={reducedMotion}
        />
      )}

      {mode === APP_MODES.PANEL && activeModal?.type === 'about' && (
        <AboutPanel onClose={closePanel} reducedMotion={reducedMotion} />
      )}

      {mode === APP_MODES.PANEL && activeModal?.type === 'education' && (
        <EducationPanel onClose={closePanel} reducedMotion={reducedMotion} />
      )}

      {mode === APP_MODES.PANEL && activeModal?.type === 'contact' && (
        <ContactPanel onClose={closePanel} reducedMotion={reducedMotion} />
      )}

      {mode === APP_MODES.PANEL && activeModal?.type === 'map' && (
        <WorldMapPanel
          currentDistrictId={currentDistrict?.id}
          onTeleport={handleTeleport}
          onOpenQuickView={(sec) => openQuickView(sec)}
          onClose={closePanel}
          reducedMotion={reducedMotion}
        />
      )}

      {/* Conventional Quick View Portfolio (lazy-loaded) */}
      {isQuickViewVisible && (
        <Suspense
          fallback={
            <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#101315] font-mono text-xs uppercase tracking-[0.2em] text-[#C8F169]">
              Loading Quick View...
            </div>
          }
        >
          <QuickView
            initialSection={quickViewSection || 'about'}
            onReturnToWorld={returnToWorld}
            onSelectProject={(proj) => openPanel({ type: 'project', payload: proj })}
            webglSupported={webglSupported && !contextLostNotice}
            contextLost={contextLostNotice}
            reducedMotion={reducedMotion}
          />
        </Suspense>
      )}
    </div>
  );
}

export default App;
