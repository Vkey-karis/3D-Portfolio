import React from 'react';
import { Lighting } from './Lighting';
import { Environment } from './Environment';
import { Terrain } from './Terrain';
import { Character } from './Character';
import { CameraController } from './CameraController';
import { InteractionManager } from './InteractionManager';
import { LandingPlatform } from './districts/LandingPlatform';
import { CentralHub } from './districts/CentralHub';
import { OriginHouse } from './districts/OriginHouse';
import { TechWorkshop } from './districts/TechWorkshop';
import { ProjectDistrict } from './districts/ProjectDistrict';
import { CareerRidge } from './districts/CareerRidge';
import { SignalStation } from './districts/SignalStation';
import { SocialsCentre } from './districts/SocialsCentre';

export function WorldScene({
  characterRef,
  cameraYawRef,
  keysRef,
  joystickRef,
  isExploring,
  isWaving,
  panelOpen,
  reducedMotion,
  isMobile,
  lowQuality = false,
  activeInteractableId,
  onActiveInteractableChange,
  onDistrictChange,
}) {
  const isDraggingRef = React.useRef(false);

  return (
    <>
      <Lighting isMobile={isMobile} lowQuality={lowQuality} />
      <Environment reducedMotion={reducedMotion} isMobile={isMobile} lowQuality={lowQuality} />
      <Terrain reducedMotion={reducedMotion} isMobile={isMobile} lowQuality={lowQuality} />

      <LandingPlatform activeInteractableId={activeInteractableId} lowQuality={lowQuality} />
      <CentralHub activeInteractableId={activeInteractableId} reducedMotion={reducedMotion} lowQuality={lowQuality} />
      <OriginHouse activeInteractableId={activeInteractableId} lowQuality={lowQuality} />
      <TechWorkshop activeInteractableId={activeInteractableId} reducedMotion={reducedMotion} lowQuality={lowQuality} />
      <ProjectDistrict activeInteractableId={activeInteractableId} reducedMotion={reducedMotion} />
      <CareerRidge activeInteractableId={activeInteractableId} reducedMotion={reducedMotion} lowQuality={lowQuality} />
      <SignalStation activeInteractableId={activeInteractableId} reducedMotion={reducedMotion} lowQuality={lowQuality} />
      <SocialsCentre activeInteractableId={activeInteractableId} reducedMotion={reducedMotion} lowQuality={lowQuality} />

      <Character
        characterRef={characterRef}
        keysRef={keysRef}
        joystickRef={joystickRef}
        cameraYawRef={cameraYawRef}
        isDraggingRef={isDraggingRef}
        disabled={!isExploring || panelOpen}
        reducedMotion={reducedMotion}
        isWaving={isWaving}
      />

      <CameraController
        characterRef={characterRef}
        cameraYawRef={cameraYawRef}
        isDraggingRef={isDraggingRef}
        isExploring={isExploring}
        disabled={panelOpen}
        reducedMotion={reducedMotion}
      />

      <InteractionManager
        characterRef={characterRef}
        activeInteractableId={activeInteractableId}
        onActiveInteractableChange={onActiveInteractableChange}
        onDistrictChange={onDistrictChange}
        isExploring={isExploring}
      />
    </>
  );
}
