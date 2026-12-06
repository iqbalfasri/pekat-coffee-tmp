import { BottomSheet } from "@astryxdesign/core/BottomSheet";
import { Button } from "@astryxdesign/core/Button";
import { Heading } from "@astryxdesign/core/Heading";
import {
  CaretRightIcon as CaretRight,
  CheckIcon as Check,
  CoffeeIcon as Coffee,
  PlusIcon as Plus,
} from "@phosphor-icons/react";
import * as stylex from "@stylexjs/stylex";
import { useEffect, useRef, useState } from "react";

import { BeanForm } from "#/components/bean/BeanForm";
import { useBeans } from "#/hooks/useBeans";
import { ICON_SIZE } from "#/lib/constant";
import type { BeanRow } from "#/lib/contract/bean";
import type { RoastLevel } from "#/lib/types";
import { useAuth } from "#/providers/AuthProvider";
import { useToast } from "#/providers/ToastProvider";
import { glass } from "#/styles/glass.stylex";
import {
  colors,
  fonts,
  fontSizes,
  fontWeights,
  lineHeights,
  radius,
  shadows,
  space,
} from "#/styles/tokens.stylex";

interface BeanPickerProps {
  selected: BeanRow | null;
  onChange: (bean: BeanRow | null) => void;
  initialBeanId?: string | null;
  initialBeanName?: string | null;
}

const styles = stylex.create({
  card: {
    padding: space.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    borderRadius: radius.xl,
    boxShadow: shadows.xs,
  },
  trigger: {
    display: "flex",
    alignItems: "center",
    gap: space.md,
    width: "100%",
    textAlign: "left",
  },
  icon: {
    display: "grid",
    placeItems: "center",
    width: "42px",
    height: "42px",
    flexShrink: 0,
    borderRadius: radius.md,
    backgroundColor: colors.brandSoft,
    color: colors.brand,
  },
  copy: {
    display: "flex",
    flexDirection: "column",
    gap: "2px",
    flex: 1,
    minWidth: 0,
  },
  name: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    fontFamily: fonts.ui,
    fontSize: fontSizes.body,
    fontWeight: fontWeights.semibold,
    lineHeight: lineHeights.heading,
    color: colors.textPrimary,
  },
  meta: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    fontFamily: fonts.ui,
    fontSize: fontSizes.label,
    lineHeight: lineHeights.body,
    color: colors.textMuted,
  },
  caret: {
    flexShrink: 0,
    color: colors.textMuted,
  },
  sheetCopy: {
    marginTop: space.sm,
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
    lineHeight: lineHeights.body,
    color: colors.textMuted,
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: "2px",
    marginTop: space.lg,
  },
  option: {
    display: "flex",
    alignItems: "center",
    gap: space.md,
    width: "100%",
    minHeight: "52px",
    paddingBlock: space.sm,
    paddingInline: space.md,
    textAlign: "left",
    borderRadius: radius.md,
    transitionProperty: "background-color",
    transitionDuration: "120ms",
    ":hover": {
      backgroundColor: colors.surfaceMuted,
    },
  },
  optionSelected: {
    backgroundColor: colors.brandSoft,
    ":hover": {
      backgroundColor: colors.brandSoft,
    },
  },
  optionCopy: {
    display: "flex",
    flexDirection: "column",
    gap: "1px",
    flex: 1,
    minWidth: 0,
  },
  optionName: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
    fontWeight: fontWeights.semibold,
    lineHeight: lineHeights.body,
    color: colors.textPrimary,
  },
  optionMeta: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.label,
    lineHeight: lineHeights.body,
    color: colors.textMuted,
  },
  optionCheck: {
    flexShrink: 0,
    color: colors.brand,
  },
  divider: {
    height: "1px",
    marginBlock: space.lg,
    backgroundColor: colors.border,
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: space.lg,
    marginTop: space.lg,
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
  sheetActions: {
    display: "flex",
    gap: space.sm,
  },
  sheetAction: {
    flex: 1,
  },
});

export function BeanPicker({
  selected,
  onChange,
  initialBeanId = null,
  initialBeanName = null,
}: BeanPickerProps) {
  const { session, ready, openAuth } = useAuth();
  const { showToast } = useToast();
  const { beans, loading, hasLoaded, loadError, reload, createBean } = useBeans();
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"list" | "create">("list");
  const [beanName, setBeanName] = useState("");
  const [beanOrigin, setBeanOrigin] = useState("");
  const [beanRoast, setBeanRoast] = useState<RoastLevel>("Medium");
  const [saving, setSaving] = useState(false);
  const resolvedInitial = useRef(false);

  useEffect(() => {
    if (resolvedInitial.current || !beans.length) return;

    resolvedInitial.current = true;
    // shortcut: duplicate bean names resolve to the first match; pass beanId when exactness matters.
    const match = initialBeanId
      ? beans.find((bean) => bean.id === initialBeanId)
      : initialBeanName
        ? beans.find((bean) => bean.name.toLowerCase() === initialBeanName.trim().toLowerCase())
        : undefined;

    if (match) onChange(match);
  }, [beans, initialBeanId, initialBeanName, onChange]);

  const resetForm = () => {
    setBeanName("");
    setBeanOrigin("");
    setBeanRoast("Medium");
    setMode("list");
  };

  const closeSheet = () => {
    setOpen(false);
    resetForm();
  };

  const pickBean = (bean: BeanRow | null) => {
    resolvedInitial.current = true;
    onChange(bean);
    closeSheet();
  };

  const saveBean = async () => {
    if (saving) return;

    if (!session) {
      openAuth();
      return;
    }

    const name = beanName.trim();
    if (!name) {
      showToast("Nama bean wajib diisi.", { variant: "warning" });
      return;
    }

    setSaving(true);
    try {
      const created = await createBean({
        name,
        origin: beanOrigin.trim() || null,
        roast: beanRoast,
      });
      resolvedInitial.current = true;
      onChange(created);
      closeSheet();
      showToast("Bean tersimpan dan dipakai untuk sesi ini.");
    } catch (error) {
      console.error("Gagal menyimpan bean:", error);
      showToast("Gagal menyimpan bean.", { variant: "danger" });
    } finally {
      setSaving(false);
    }
  };

  const selectedDetails = selected
    ? [selected.origin, selected.roast].filter(Boolean).join(" · ")
    : "";

  return (
    <>
      <div {...stylex.props(styles.card, glass.panel)}>
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => setOpen(true)}
          {...stylex.props(styles.trigger)}
        >
          <span {...stylex.props(styles.icon)} aria-hidden="true">
            <Coffee size={ICON_SIZE.lg} />
          </span>
          <span {...stylex.props(styles.copy)}>
            <span {...stylex.props(styles.name)}>{selected?.name ?? "Pilih bean"}</span>
            <span {...stylex.props(styles.meta)}>
              {selected ? selectedDetails || "Bean sesi ini" : "Belum dipilih untuk sesi ini"}
            </span>
          </span>
          <CaretRight size={ICON_SIZE.smPlus} {...stylex.props(styles.caret)} aria-hidden="true" />
        </button>
      </div>

      <BottomSheet
        isOpen={open}
        onOpenChange={(next) => {
          if (!next) closeSheet();
        }}
        label={mode === "create" ? "Tambah bean" : "Pilih bean"}
        purpose={mode === "create" ? "form" : undefined}
      >
        {mode === "create" ? (
          <>
            <Heading level={2}>Tambah bean</Heading>
            <p {...stylex.props(styles.sheetCopy)}>
              Bean baru langsung dipakai untuk sesi ini dan tersimpan di profil.
            </p>
            <div {...stylex.props(styles.form)}>
              <BeanForm
                name={beanName}
                onNameChange={setBeanName}
                origin={beanOrigin}
                onOriginChange={setBeanOrigin}
                roast={beanRoast}
                onRoastChange={setBeanRoast}
              />
            </div>
            <div {...stylex.props(styles.divider)} />
            <div {...stylex.props(styles.sheetActions)}>
              <div {...stylex.props(styles.sheetAction)}>
                <Button width="100%" variant="secondary" label="Kembali" onClick={resetForm} />
              </div>
              <div {...stylex.props(styles.sheetAction)}>
                <Button
                  width="100%"
                  variant="primary"
                  isLoading={saving}
                  isDisabled={saving}
                  label="Simpan bean"
                  onClick={() => void saveBean()}
                />
              </div>
            </div>
          </>
        ) : (
          <>
            <Heading level={2}>Pilih bean</Heading>
            <p {...stylex.props(styles.sheetCopy)}>
              Bean hanya dipakai untuk sesi ini. Resep seduhnya tidak berubah.
            </p>

            {!ready ? (
              <p {...stylex.props(styles.sheetCopy)}>Memeriksa sesi...</p>
            ) : !session ? (
              <>
                <p {...stylex.props(styles.sheetCopy)}>
                  Masuk untuk memilih bean tersimpan atau menambah bean baru.
                </p>
                <div {...stylex.props(styles.divider)} />
                <Button width="100%" variant="secondary" label="Masuk" onClick={openAuth} />
              </>
            ) : (
              <>
                {loading || !hasLoaded ? (
                  <p {...stylex.props(styles.sheetCopy)}>Memuat bean...</p>
                ) : loadError ? (
                  <>
                    <p {...stylex.props(styles.sheetCopy)}>Gagal memuat bean.</p>
                    <Button size="sm" variant="secondary" label="Coba lagi" onClick={reload} />
                  </>
                ) : (
                  <div {...stylex.props(styles.list)}>
                    <BeanOption
                      name="Tanpa bean"
                      meta="Langsung mulai tanpa mencatat biji."
                      selected={selected === null}
                      onSelect={() => pickBean(null)}
                    />
                    {beans.map((bean) => (
                      <BeanOption
                        key={bean.id}
                        name={bean.name}
                        meta={
                          [bean.origin, bean.roast].filter(Boolean).join(" · ") || "Tanpa detail"
                        }
                        selected={selected?.id === bean.id}
                        onSelect={() => pickBean(bean)}
                      />
                    ))}
                  </div>
                )}

                <div {...stylex.props(styles.divider)} />
                <Button
                  width="100%"
                  variant="secondary"
                  icon={<Plus size={ICON_SIZE.smPlus} />}
                  label="Tambah bean baru"
                  onClick={() => setMode("create")}
                />
              </>
            )}
          </>
        )}
      </BottomSheet>
    </>
  );
}

function BeanOption({
  name,
  meta,
  selected,
  onSelect,
}: {
  name: string;
  meta: string;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      {...stylex.props(styles.option, selected && styles.optionSelected)}
    >
      <span {...stylex.props(styles.optionCopy)}>
        <span {...stylex.props(styles.optionName)}>{name}</span>
        <span {...stylex.props(styles.optionMeta)}>{meta}</span>
      </span>
      {selected ? (
        <Check
          size={ICON_SIZE.md}
          weight="bold"
          {...stylex.props(styles.optionCheck)}
          aria-hidden="true"
        />
      ) : null}
    </button>
  );
}
