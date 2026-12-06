import { BottomSheet } from "@astryxdesign/core/BottomSheet";
import { Button } from "@astryxdesign/core/Button";
import { Heading } from "@astryxdesign/core/Heading";
import { TextArea } from "@astryxdesign/core/TextArea";
import { TextInput } from "@astryxdesign/core/TextInput";
import { PlusIcon as Plus } from "@phosphor-icons/react";
import * as stylex from "@stylexjs/stylex";
import { useState } from "react";

import { Chip } from "#/components/ui/Chip";
import { NumberField } from "#/components/ui/NumberField";
import { GRIND_OPTIONS } from "#/lib/brew";
import { ICON_SIZE } from "#/lib/constant";
import { formatRatio, formatVolume, waterFor } from "#/lib/format";
import type { MethodMeta } from "#/lib/types";
import { useAppStore } from "#/providers/AppStoreProvider";
import { useToast } from "#/providers/ToastProvider";
import {
  colors,
  fonts,
  fontSizes,
  fontWeights,
  letterSpacings,
  radius,
  space,
} from "#/styles/tokens.stylex";

interface AddMethodSheetProps {
  open: boolean;
  onClose: () => void;
  onCreated?: (method: MethodMeta) => void;
}

const styles = stylex.create({
  form: {
    display: "flex",
    flexDirection: "column",
    gap: space.lg,
    paddingTop: space.md,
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
  preview: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: space.md,
    padding: space.md,
    borderRadius: radius.md,
    backgroundColor: colors.brandSoft,
  },
  previewLabel: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.semibold,
    letterSpacing: letterSpacings.label,
    textTransform: "uppercase",
    color: colors.brand,
  },
  previewValue: {
    fontFamily: fonts.display,
    fontSize: fontSizes.titleSm,
    fontWeight: fontWeights.bold,
    color: colors.brand,
    fontVariantNumeric: "tabular-nums",
  },
});

export function AddMethodSheet({ open, onClose, onCreated }: AddMethodSheetProps) {
  if (!open) return null;
  return <AddMethodSheetContent onClose={onClose} onCreated={onCreated} />;
}

function AddMethodSheetContent({ onClose, onCreated }: Omit<AddMethodSheetProps, "open">) {
  const { addMethod, methods, settings } = useAppStore();
  const { showToast } = useToast();
  const [label, setLabel] = useState("");
  const [description, setDescription] = useState("");
  const [coffeeG, setCoffeeG] = useState(18);
  const [ratio, setRatio] = useState(15);
  const [tempC, setTempC] = useState(92);
  const [grind, setGrind] = useState("Medium");
  const [labelError, setLabelError] = useState<string | null>(null);

  const submit = () => {
    const name = label.trim();
    if (name.length < 2) {
      setLabelError("Nama metode minimal 2 karakter.");
      return;
    }
    const normalizedName = name.toLowerCase();
    const nameTaken = methods.some(
      (method) =>
        method.label.toLowerCase() === normalizedName ||
        method.shortLabel.toLowerCase() === normalizedName,
    );
    if (nameTaken) {
      setLabelError("Nama metode sudah dipakai.");
      return;
    }

    const created = addMethod({
      label: name,
      description,
      defaultCoffeeG: coffeeG,
      defaultRatio: ratio,
      defaultTempC: tempC,
      defaultGrind: grind,
    });
    showToast(`Metode ${created.label} ditambahkan.`);
    onCreated?.(created);
    onClose();
  };

  return (
    <BottomSheet
      isOpen
      onOpenChange={(next) => {
        if (!next) onClose();
      }}
      label="Tambah metode"
      purpose="form"
    >
      <div {...stylex.props(styles.form)}>
        <Heading level={2}>Tambah metode</Heading>
        <p {...stylex.props(styles.fieldLabel)}>
          Metode baru langsung muncul di kalkulator dan editor resep.
        </p>
        <TextInput
          label="Nama metode"
          placeholder="Contoh: Chemex, Kalita, Vietnam Phin"
          value={label}
          onChange={(value) => {
            setLabel(value.slice(0, 40));
            if (labelError) setLabelError(null);
          }}
          status={labelError ? { type: "error", message: labelError } : undefined}
        />

        <TextArea
          label="Deskripsi"
          placeholder="Ciri khas seduhan atau catatan alat."
          value={description}
          onChange={(value) => setDescription(value)}
        />

        <NumberField
          label="Dosis default"
          value={coffeeG}
          onChange={setCoffeeG}
          min={5}
          max={100}
          step={1}
          suffix="g"
          hint="5–100 g"
        />
        <NumberField
          label="Rasio default"
          value={ratio}
          onChange={setRatio}
          min={5}
          max={25}
          step={1}
          suffix="x"
          hint={formatRatio(ratio)}
        />
        <NumberField
          label="Suhu default"
          value={tempC}
          onChange={setTempC}
          min={4}
          max={100}
          step={1}
          suffix="°C"
        />

        <div {...stylex.props(styles.fieldGroup)}>
          <span {...stylex.props(styles.fieldLabel)}>Ukuran gilingan</span>
          <div {...stylex.props(styles.chipRow)}>
            {GRIND_OPTIONS.map((option) => (
              <Chip
                key={option}
                size="sm"
                selected={grind === option}
                onClick={() => setGrind(option)}
              >
                {option}
              </Chip>
            ))}
          </div>
        </div>

        <div {...stylex.props(styles.preview)}>
          <span {...stylex.props(styles.previewLabel)}>Air per seduhan</span>
          <span {...stylex.props(styles.previewValue)}>
            {formatVolume(waterFor(coffeeG, ratio), settings.unit)}
          </span>
        </div>

        <Button
          variant="primary"
          width="100%"
          size="lg"
          icon={<Plus size={ICON_SIZE.md} weight="bold" />}
          label="Simpan metode"
          onClick={submit}
        />
      </div>
    </BottomSheet>
  );
}
