import { TextInput } from "@astryxdesign/core/TextInput";
import * as stylex from "@stylexjs/stylex";

import { Chip } from "#/components/ui/Chip";
import type { RoastLevel } from "#/lib/types";
import { colors, fonts, fontSizes, fontWeights, space } from "#/styles/tokens.stylex";

const ROAST_LEVELS: RoastLevel[] = ["Light", "Medium-Light", "Medium", "Medium-Dark", "Dark"];

const styles = stylex.create({
  stack: {
    display: "flex",
    flexDirection: "column",
    gap: space.lg,
  },
  fieldGroup: {
    display: "flex",
    flexDirection: "column",
    gap: space.sm,
  },
  fieldLabel: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.label,
    fontWeight: fontWeights.medium,
    color: colors.textSecondary,
  },
  chipRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: space.sm,
  },
});

interface BeanFormProps {
  name: string;
  onNameChange: (value: string) => void;
  origin: string;
  onOriginChange: (value: string) => void;
  roast: RoastLevel;
  onRoastChange: (value: RoastLevel) => void;
}

export function BeanForm({
  name,
  onNameChange,
  origin,
  onOriginChange,
  roast,
  onRoastChange,
}: BeanFormProps) {
  return (
    <div {...stylex.props(styles.stack)}>
      <TextInput
        label="Nama bean"
        placeholder="Contoh: Gayo Wine Process"
        value={name}
        onChange={onNameChange}
      />
      <TextInput
        label="Asal (opsional)"
        placeholder="Contoh: Aceh"
        value={origin}
        onChange={onOriginChange}
      />
      <div {...stylex.props(styles.fieldGroup)}>
        <span {...stylex.props(styles.fieldLabel)}>Tingkat sangrai</span>
        <div {...stylex.props(styles.chipRow)}>
          {ROAST_LEVELS.map((level) => (
            <Chip
              key={level}
              size="sm"
              selected={roast === level}
              onClick={() => onRoastChange(level)}
            >
              {level}
            </Chip>
          ))}
        </div>
      </div>
    </div>
  );
}
