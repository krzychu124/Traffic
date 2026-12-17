import { useMemo, useEffect, useState } from "react";
import { useRem } from "cs2/utils";
import { useValue } from "cs2/api";
import { vanillaToolbarScale$, vanillaTextScale$ } from "bindings";

export interface ElementPos {
  top: string;
  left: string;
}

export const useElementPosition = (elementHeight: number, bottom: number, left: number, applyScale: boolean): ElementPos => {
  const [screenHeight, setScreenHeight] = useState(window.innerHeight);
  const rem = useRem();
  const textScale = useValue(vanillaTextScale$);
  const toolbarScale = useValue(vanillaToolbarScale$);

  useEffect(() => {
    const onResize = () => setScreenHeight(window.innerHeight);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return useMemo(() => {
    const height = screenHeight / rem - elementHeight * textScale - bottom * (applyScale ? toolbarScale : 1);
    return {
      top: `${height}rem`,
      left: `${left}rem`
    }
  }, [screenHeight, elementHeight, bottom, left, rem, applyScale, toolbarScale, textScale]);
}