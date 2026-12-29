import type { CSSProperties } from "react";

export interface SilkBackgroundProps {
  speed?: number;
  scale?: number;
  color?: string;
  sheenColor?: string;
  noiseIntensity?: number;
  rotation?: number;
  sheen?: number;
  depth?: number;
  glow?: number;
  ripple?: number;
  wave?: number;
  variation?: number;
  mouseInteraction?: boolean;
  interactionStrength?: number;
  clickRipple?: boolean;
  intro?: boolean;
  fade?: number;
  lightMode?: boolean;
  paused?: boolean;
  dpr?: number;
  className?: string;
  style?: CSSProperties;
}

export function SilkBackground(props: SilkBackgroundProps): JSX.Element;
export default SilkBackground;
