import { useState, useCallback, useMemo } from "react";
import {
  hexToHsl,
  hslToHex,
  hexToOklch,
  oklchToHex,
  type HslCoords,
  type OklchCoords,
} from "../utils/colors";

export interface ColorCoordinates {
  hex: string;
  hsl: HslCoords;
  oklch: OklchCoords;
}

export const useColorSync = (initialColor: string) => {
  const [draftHex, setDraftHex] = useState(initialColor);
  const [draftSourceHex, setDraftSourceHex] = useState(initialColor);
  const normalizedInitialColor = initialColor.toLowerCase();
  const normalizedDraftHex = draftHex.toLowerCase();
  const normalizedDraftSourceHex = draftSourceHex.toLowerCase();
  const hasExternalColorChange =
    normalizedInitialColor !== normalizedDraftSourceHex &&
    normalizedInitialColor !== normalizedDraftHex;
  const activeHex = hasExternalColorChange ? initialColor : draftHex;

  const coords = useMemo<ColorCoordinates>(
    () => ({
      hex: activeHex,
      hsl: hexToHsl(activeHex),
      oklch: hexToOklch(activeHex),
    }),
    [activeHex],
  );

  const updateFromHex = useCallback((hex: string) => {
    setDraftSourceHex(initialColor);
    setDraftHex(hex);
    return hex;
  }, [initialColor]);

  const updateFromHSL = useCallback((h: number, s: number, l: number) => {
    const hex = hslToHex(h, s, l);
    setDraftSourceHex(initialColor);
    setDraftHex(hex);
    return hex;
  }, [initialColor]);

  const updateFromOklch = useCallback((l: number, c: number, h: number) => {
    const hex = oklchToHex(l, c, h);
    setDraftSourceHex(initialColor);
    setDraftHex(hex);
    return hex;
  }, [initialColor]);

  return {
    coords,
    updateFromHex,
    updateFromHSL,
    updateFromOklch
  };
};
