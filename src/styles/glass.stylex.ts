import * as stylex from "@stylexjs/stylex";

import { colors } from "./tokens.stylex";

const panelBlur = "blur(18px) saturate(1.04)";
const controlBlur = "blur(12px) saturate(1.04)";

export const glass = stylex.create({
  panel: {
    backgroundColor: colors.glass,
    backdropFilter: panelBlur,
  },
  strong: {
    backgroundColor: colors.glassStrong,
    backdropFilter: panelBlur,
  },
  control: {
    backgroundColor: colors.glass,
    backdropFilter: controlBlur,
  },
});
