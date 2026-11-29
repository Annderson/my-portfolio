import type { Texture } from "three";

export interface Scene3DAvatarGridProps {
  imageUrl: string;
  position?: [number, number, number];
  introDuration?: number;
  introSpread?: number;
}

export interface TileData {
  id: string;
  position: [number, number, number];
  startPosition: [number, number, number];
  texture: Texture;
  baseX: number;
  baseY: number;
  delay: number;
}