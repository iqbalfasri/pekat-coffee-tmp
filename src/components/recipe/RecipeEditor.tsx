import {
  ArrowDownIcon as ArrowDown,
  ArrowUpIcon as ArrowUp,
  PlusIcon as Plus,
  FloppyDiskIcon as FloppyDisk,
  TrashIcon as Trash,
  CoffeeIcon as Coffee,
} from "@phosphor-icons/react";
import * as stylex from "@stylexjs/stylex";
import { useNavigate, useRouter } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";

import { MethodIcon } from "#/components/brand/MethodIcon";
import { AppShell } from "#/components/layout/AppShell";
import { Screen } from "#/components/layout/Screen";
import { BackHeader } from "#/components/layout/TopBar";
import { AddMethodSheet } from "#/components/method/AddMethodSheet";
import { Button } from "#/components/ui/Button";
import { Chip } from "#/components/ui/Chip";
import { EmptyState } from "#/components/ui/EmptyState";
import { IconButton } from "#/components/ui/IconButton";
import { NumberField } from "#/components/ui/NumberField";
import { SectionHeader } from "#/components/ui/SectionHeader";
import { Switch } from "#/components/ui/Switch";
import { TextArea, TextField } from "#/components/ui/TextField";
import { METHODS } from "#/data/methods";
import { listBeansFn } from "#/functions/bean.functions";
import { getMethodBySlugFn } from "#/functions/method.functions";
import { createRecipeFn, updateRecipeFn } from "#/functions/recipe.functions";
import { GRIND_OPTIONS } from "#/lib/brew";
import type { BeanRow } from "#/lib/contract/bean";
import { formatDurationLong, formatRatio, formatVolume, waterFor } from "#/lib/format";
import { toRecipeInput } from "#/lib/recipe";
import type { BrewMethodId, BrewStep, MethodMeta, Recipe } from "#/lib/types";
import { useAppStore } from "#/providers/AppStoreProvider";
import { useAuth } from "#/providers/AuthProvider";
import { useToast } from "#/providers/ToastProvider";
import {
  colors,
  fonts,
  fontSizes,
  fontWeights,
  lineHeights,
  radius,
  shadows,
  space,
  zIndex,
} from "#/styles/tokens.stylex";

const NOTE_SUGGESTIONS = [
  "Jeruk",
  "Melati",
  "Madu",
  "Cokelat",
  "Karamel",
  "Teh hitam",
  "Rempah",
  "Apel",
];

let stepSequence = 0;

function createStepId(): string {
  stepSequence += 1;
  return `editor-step-${Date.now().toString(36)}-${stepSequence}`;
}

function makeStep(
  label: string,
  durationSec: number,
  instruction: string,
  targetWaterMl?: number,
): BrewStep {
  return {
    id: createStepId(),
    label,
    durationSec,
    instruction,
    targetWaterMl,
  };
}

function defaultSteps(waterMl: number): BrewStep[] {
  return [
    makeStep(
      "Bilas & siapkan",
      20,
      "Bilas filter dan hangatkan alat. Siapkan kopi serta timbangan.",
    ),
    makeStep(
      "Bloom",
      45,
      "Tuang air secukupnya hingga kopi terbasahi merata, lalu tunggu mengembang.",
      Math.round(waterMl * 0.2),
    ),
    makeStep(
      "Tuang utama",
      60,
      "Tuang perlahan melingkar hingga mendekati target akhir.",
      Math.round(waterMl * 0.8),
    ),
    makeStep(
      "Selesaikan",
      40,
      "Lanjutkan hingga target air tercapai, lalu biarkan drawdown selesai.",
      waterMl,
    ),
  ];
}

function blankRecipe(): Recipe {
  const meta = METHODS.v60;
  const waterMl = waterFor(meta.defaultCoffeeG, meta.defaultRatio);
  return {
    id: "",
    name: "",
    method: "v60",
    description: "",
    bean: "",
    beanId: null,
    origin: "",
    roast: "Medium",
    coffeeG: meta.defaultCoffeeG,
    waterMl,
    ratio: meta.defaultRatio,
    tempC: meta.defaultTempC,
    grind: meta.defaultGrind,
    totalSec: 165,
    steps: defaultSteps(waterMl),
    notes: [],
    favorite: false,
    isCustom: true,
  };
}

const styles = stylex.create({
  intro: {
    display: "flex",
    flexDirection: "column",
    gap: space.xs,
    marginBottom: space.xl,
  },
  eyebrow: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.semibold,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: colors.brand,
  },
  title: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.title,
    fontWeight: fontWeights.semibold,
    lineHeight: lineHeights.heading,
    letterSpacing: "-0.025em",
    color: colors.textPrimary,
  },
  subtitle: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
    lineHeight: lineHeights.body,
    color: colors.textMuted,
  },
  card: {
    display: "flex",
    flexDirection: "column",
    gap: space.lg,
    padding: space.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    borderRadius: radius.xl,
    boxShadow: shadows.xs,
  },
  section: {
    marginTop: space["3xl"],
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
  output: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: space.md,
    padding: space.md,
    borderRadius: radius.md,
    backgroundColor: colors.brandSoft,
  },
  outputCopy: {
    display: "flex",
    flexDirection: "column",
    gap: "2px",
  },
  outputLabel: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.semibold,
    letterSpacing: "0.06em",
    textTransform: "uppercase",
    color: colors.brand,
  },
  outputValue: {
    fontFamily: fonts.display,
    fontSize: fontSizes.titleSm,
    fontWeight: fontWeights.bold,
    color: colors.brand,
    fontVariantNumeric: "tabular-nums",
  },
  outputHint: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.label,
    color: colors.textSecondary,
  },
  addNoteRow: {
    display: "flex",
    alignItems: "center",
    gap: space.sm,
  },
  addNoteField: {
    flex: 1,
    minWidth: 0,
  },
  notesEmpty: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.label,
    color: colors.textMuted,
  },
  stepCard: {
    display: "flex",
    flexDirection: "column",
    gap: space.md,
    padding: space.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    borderRadius: radius.xl,
    boxShadow: shadows.xs,
  },
  stepHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: space.sm,
  },
  stepTitle: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.semibold,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: colors.textMuted,
  },
  stepTools: {
    display: "flex",
    alignItems: "center",
    gap: "2px",
  },
  stepGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: space.md,
  },
  stepsList: {
    display: "flex",
    flexDirection: "column",
    gap: space.md,
  },
  addStep: {
    marginTop: space.md,
  },
  bottomSpace: {
    height: "112px",
  },
  actionBar: {
    position: "fixed",
    bottom: 0,
    left: "50%",
    transform: "translateX(-50%)",
    zIndex: zIndex.nav,
    width: "100%",
    maxWidth: "430px",
    paddingInline: space.xl,
    paddingTop: space.md,
    paddingBottom: "calc(12px + env(safe-area-inset-bottom))",
    backgroundColor: colors.surfaceRaised,
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: colors.border,
    boxShadow: "0 -12px 36px rgba(43, 42, 32, 0.09)",
  },
});

interface RecipeEditorProps {
  recipe?: Recipe;
}

export function RecipeEditor({ recipe }: RecipeEditorProps) {
  const navigate = useNavigate();
  const router = useRouter();
  const { methods, methodMap } = useAppStore();
  const { session, ready, openAuth } = useAuth();
  const { showToast } = useToast();
  const [addMethodOpen, setAddMethodOpen] = useState(false);
  const [beans, setBeans] = useState<BeanRow[]>([]);
  const isNew = !recipe;
  const seed = useMemo(() => recipe ?? blankRecipe(), [recipe]);

  const [name, setName] = useState(seed.name);
  const [method, setMethod] = useState<BrewMethodId>(seed.method);
  const [description, setDescription] = useState(seed.description);
  const [beanId, setBeanId] = useState<string | null>(seed.beanId ?? null);
  const [coffeeG, setCoffeeG] = useState(seed.coffeeG);
  const [ratio, setRatio] = useState(seed.ratio);
  const [tempC, setTempC] = useState(seed.tempC);
  const [grind, setGrind] = useState(seed.grind);
  const [notes, setNotes] = useState<string[]>(seed.notes);
  const [customNote, setCustomNote] = useState("");
  const [steps, setSteps] = useState<BrewStep[]>(seed.steps);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!session) return;

    let cancelled = false;
    listBeansFn()
      .then((rows) => {
        if (!cancelled) setBeans(rows);
        return;
      })
      .catch((error: unknown) => {
        console.error("Gagal memuat bean:", error);
      });

    return () => {
      cancelled = true;
    };
  }, [session]);

  const availableBeans = session ? beans : [];

  const waterMl = waterFor(coffeeG, ratio);
  const totalSec = useMemo(
    () => steps.reduce((total, step) => total + step.durationSec, 0),
    [steps],
  );

  const goBack = () => {
    if (recipe) {
      void navigate({
        to: "/recipes/$recipeId",
        params: { recipeId: recipe.id },
      });
    } else {
      void navigate({ to: "/recipes" });
    }
  };

  const selectMethod = (nextMethod: BrewMethodId, metaOverride?: MethodMeta) => {
    const meta = metaOverride ?? methodMap[nextMethod];
    if (!meta) return;
    const previousWater = waterFor(coffeeG, ratio);
    const nextWater = waterFor(meta.defaultCoffeeG, meta.defaultRatio);
    setMethod(nextMethod);
    setCoffeeG(meta.defaultCoffeeG);
    setRatio(meta.defaultRatio);
    setTempC(meta.defaultTempC);
    setGrind(meta.defaultGrind);
    setSteps((current) =>
      current.map((step) =>
        step.targetWaterMl === undefined
          ? step
          : {
              ...step,
              targetWaterMl: Math.round(
                step.targetWaterMl * (nextWater / Math.max(1, previousWater)),
              ),
            },
      ),
    );
  };

  const updateCoffee = (next: number) => {
    const previousWater = waterFor(coffeeG, ratio);
    const nextWater = waterFor(next, ratio);
    setCoffeeG(next);
    setSteps((current) =>
      current.map((step) =>
        step.targetWaterMl === undefined
          ? step
          : {
              ...step,
              targetWaterMl: Math.round(
                step.targetWaterMl * (nextWater / Math.max(1, previousWater)),
              ),
            },
      ),
    );
  };

  const updateRatio = (next: number) => {
    const previousWater = waterFor(coffeeG, ratio);
    const nextWater = waterFor(coffeeG, next);
    setRatio(next);
    setSteps((current) =>
      current.map((step) =>
        step.targetWaterMl === undefined
          ? step
          : {
              ...step,
              targetWaterMl: Math.round(
                step.targetWaterMl * (nextWater / Math.max(1, previousWater)),
              ),
            },
      ),
    );
  };

  const patchStep = (id: string, patch: Partial<BrewStep>) => {
    setSteps((current) => current.map((step) => (step.id === id ? { ...step, ...patch } : step)));
  };

  const moveStep = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= steps.length) return;
    setSteps((current) => {
      const copy = [...current];
      const [item] = copy.splice(index, 1);
      copy.splice(target, 0, item);
      return copy;
    });
  };

  const deleteStep = (id: string) => {
    setSteps((current) =>
      current.length <= 1 ? current : current.filter((step) => step.id !== id),
    );
  };

  const addStep = () => {
    setSteps((current) => [
      ...current,
      makeStep(`Langkah ${current.length + 1}`, 30, "Tulis instruksi singkat untuk langkah ini."),
    ]);
  };

  const toggleNote = (note: string) => {
    setNotes((current) =>
      current.includes(note) ? current.filter((item) => item !== note) : [...current, note],
    );
  };

  const addCustomNote = () => {
    const value = customNote.trim();
    if (!value) return;
    setNotes((current) => (current.includes(value) ? current : [...current, value]));
    setCustomNote("");
  };

  const save = async () => {
    if (saving) return;

    if (!ready) {
      showToast("Sesi masih dimuat. Coba lagi sebentar.", {
        variant: "warning",
      });
      return;
    }

    if (!session) {
      showToast("Masuk dulu untuk menyimpan resep.", { variant: "warning" });
      openAuth();
      return;
    }

    if (name.trim().length < 3) {
      showToast("Nama resep minimal 3 karakter.", { variant: "warning" });
      return;
    }
    if (steps.length === 0) {
      showToast("Tambahkan minimal satu langkah seduh.", {
        variant: "warning",
      });
      return;
    }
    const invalid = steps.findIndex((step) => !step.label.trim() || step.durationSec <= 0);
    if (invalid >= 0) {
      showToast(`Lengkapi nama dan durasi langkah ${invalid + 1}.`, {
        variant: "warning",
      });
      return;
    }

    const normalizedSteps = steps.map((step) => ({
      ...step,
      label: step.label.trim(),
      instruction: step.instruction.trim(),
      targetWaterMl:
        step.targetWaterMl === undefined
          ? undefined
          : Math.min(Math.round(step.targetWaterMl), waterMl),
    }));

    const saved: Recipe = {
      id: recipe?.id ?? "",
      name: name.trim(),
      method,
      description: description.trim(),
      bean: "",
      beanId,
      origin: "",
      roast: "Medium",
      coffeeG,
      waterMl,
      ratio,
      tempC,
      grind,
      totalSec: normalizedSteps.reduce((total, step) => total + step.durationSec, 0),
      steps: normalizedSteps,
      notes,
      favorite: recipe?.favorite ?? false,
      isCustom: true,
    };

    setSaving(true);

    try {
      const methodRecord = await getMethodBySlugFn({ data: { slug: method } });
      if (!methodRecord) {
        showToast("Metode tidak ditemukan.", { variant: "warning" });
        return;
      }

      const input = toRecipeInput(saved, methodRecord.id);
      const savedId = recipe
        ? (await updateRecipeFn({ data: { id: recipe.id, data: input } })).id
        : (await createRecipeFn({ data: input })).id;

      showToast(isNew ? "Resep baru tersimpan." : "Perubahan resep tersimpan.");
      await router.invalidate();
      void navigate({
        to: "/recipes/$recipeId",
        params: { recipeId: savedId },
      });
    } catch (error) {
      console.error("Gagal menyimpan resep:", error);
      showToast("Gagal menyimpan resep.", { variant: "danger" });
    } finally {
      setSaving(false);
    }
  };

  const unselectedSuggestions = NOTE_SUGGESTIONS.filter((note) => !notes.includes(note));

  return (
    <AppShell nav={false}>
      <BackHeader onBack={goBack} title={isNew ? "Resep baru" : "Edit resep"} />
      <Screen noTop>
        <section {...stylex.props(styles.intro)}>
          <span {...stylex.props(styles.eyebrow)}>
            {isNew ? "Susun dari awal" : "Perbarui resep"}
          </span>
          <h1 {...stylex.props(styles.title)}>
            {isNew ? "Cangkir versimu." : "Sempurnakan resepmu."}
          </h1>
          <p {...stylex.props(styles.subtitle)}>
            Isi detail dasar, rasio, dan langkah. Semua perubahan langsung masuk ke koleksi.
          </p>
        </section>

        <div {...stylex.props(styles.card)}>
          <TextField
            label="Nama resep"
            placeholder="Contoh: V60 Gayo Cerah"
            value={name}
            onChange={(event) => setName(event.target.value)}
            maxLength={60}
          />

          <div {...stylex.props(styles.fieldGroup)}>
            <span {...stylex.props(styles.fieldLabel)}>Metode</span>
            <div {...stylex.props(styles.chipRow)}>
              {methods.map((item) => (
                <Chip
                  key={item.id}
                  selected={method === item.id}
                  icon={<MethodIcon method={item.id} size={15} />}
                  onClick={() => selectMethod(item.id)}
                >
                  {item.label}
                </Chip>
              ))}
              <Chip tone="brand" icon={<Plus size={15} />} onClick={() => setAddMethodOpen(true)}>
                Metode baru
              </Chip>
            </div>
          </div>

          <TextArea
            label="Deskripsi"
            placeholder="Apa yang membuat resep ini menarik?"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />

          <div {...stylex.props(styles.fieldGroup)}>
            <span {...stylex.props(styles.fieldLabel)}>Bean (opsional)</span>
            {ready && !session ? (
              <div {...stylex.props(styles.addNoteRow)}>
                <span {...stylex.props(styles.notesEmpty)}>Masuk untuk memakai bean.</span>
                <Button size="sm" variant="secondary" onClick={openAuth}>
                  Masuk
                </Button>
              </div>
            ) : (
              <div {...stylex.props(styles.chipRow)}>
                <Chip size="sm" selected={beanId === null} onClick={() => setBeanId(null)}>
                  Tanpa bean
                </Chip>
                {availableBeans.map((item) => (
                  <Chip
                    key={item.id}
                    size="sm"
                    selected={beanId === item.id}
                    onClick={() => setBeanId(item.id)}
                  >
                    {item.name}
                  </Chip>
                ))}
              </div>
            )}
            {session && availableBeans.length === 0 ? (
              <span {...stylex.props(styles.notesEmpty)}>
                Belum ada bean. Tambahkan dari halaman Profil.
              </span>
            ) : null}
          </div>
        </div>

        <section {...stylex.props(styles.section)}>
          <SectionHeader title="Rasio & alat" subtitle="Angka ini menjadi dasar hitungan timer." />
          <div {...stylex.props(styles.card)}>
            <NumberField
              label="Dosis kopi"
              value={coffeeG}
              onChange={updateCoffee}
              min={5}
              max={100}
              step={1}
              suffix="g"
              hint="5–100 g"
            />
            <NumberField
              label="Rasio (1:x)"
              value={ratio}
              onChange={updateRatio}
              min={5}
              max={25}
              step={1}
              suffix="x"
              hint={formatRatio(ratio)}
            />
            <div {...stylex.props(styles.output)}>
              <div {...stylex.props(styles.outputCopy)}>
                <span {...stylex.props(styles.outputLabel)}>Total air</span>
                <span {...stylex.props(styles.outputValue)}>{formatVolume(waterMl, "metric")}</span>
              </div>
              <span {...stylex.props(styles.outputHint)}>
                {coffeeG} g × {formatRatio(ratio)}
              </span>
            </div>

            <NumberField
              label="Suhu air"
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
          </div>
        </section>

        <section {...stylex.props(styles.section)}>
          <SectionHeader title="Profil rasa" subtitle="Catatan yang ingin kamu ingat." />
          <div {...stylex.props(styles.card)}>
            {notes.length > 0 ? (
              <div {...stylex.props(styles.chipRow)}>
                {notes.map((note) => (
                  <Chip key={note} size="sm" selected onClick={() => toggleNote(note)}>
                    {note}
                  </Chip>
                ))}
              </div>
            ) : (
              <span {...stylex.props(styles.notesEmpty)}>Belum ada catatan rasa.</span>
            )}

            {unselectedSuggestions.length > 0 ? (
              <div {...stylex.props(styles.chipRow)}>
                {unselectedSuggestions.map((note) => (
                  <Chip key={note} size="sm" onClick={() => toggleNote(note)}>
                    {note}
                  </Chip>
                ))}
              </div>
            ) : null}

            <div {...stylex.props(styles.addNoteRow)}>
              <div {...stylex.props(styles.addNoteField)}>
                <TextField
                  aria-label="Tambah catatan rasa"
                  placeholder="Tambah catatan rasa"
                  value={customNote}
                  onChange={(event) => setCustomNote(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      event.preventDefault();
                      addCustomNote();
                    }
                  }}
                />
              </div>
              <IconButton
                label="Tambah catatan"
                variant="surface"
                icon={<Plus size={18} />}
                onClick={addCustomNote}
              />
            </div>
          </div>
        </section>

        <section {...stylex.props(styles.section)}>
          <SectionHeader
            title="Langkah seduh"
            subtitle={`${steps.length} langkah · ${formatDurationLong(totalSec)}`}
          />
          <div {...stylex.props(styles.stepsList)}>
            {steps.map((step, index) => (
              <div key={step.id} {...stylex.props(styles.stepCard)}>
                <div {...stylex.props(styles.stepHeader)}>
                  <span {...stylex.props(styles.stepTitle)}>Langkah {index + 1}</span>
                  <div {...stylex.props(styles.stepTools)}>
                    <IconButton
                      size="sm"
                      label="Naikkan langkah"
                      variant="ghost"
                      disabled={index === 0}
                      icon={<ArrowUp size={16} />}
                      onClick={() => moveStep(index, -1)}
                    />
                    <IconButton
                      size="sm"
                      label="Turunkan langkah"
                      variant="ghost"
                      disabled={index === steps.length - 1}
                      icon={<ArrowDown size={16} />}
                      onClick={() => moveStep(index, 1)}
                    />
                    <IconButton
                      size="sm"
                      label={`Hapus langkah ${index + 1}`}
                      variant="danger"
                      disabled={steps.length <= 1}
                      icon={<Trash size={16} />}
                      onClick={() => deleteStep(step.id)}
                    />
                  </div>
                </div>

                <TextField
                  label="Nama langkah"
                  value={step.label}
                  onChange={(event) => patchStep(step.id, { label: event.target.value })}
                />

                <TextArea
                  label="Instruksi"
                  value={step.instruction}
                  onChange={(event) => patchStep(step.id, { instruction: event.target.value })}
                  placeholder="Jelaskan gerakan, target, atau hal yang perlu diperhatikan."
                />

                <div {...stylex.props(styles.stepGrid)}>
                  <NumberField
                    label="Durasi"
                    value={step.durationSec}
                    onChange={(value) => patchStep(step.id, { durationSec: value })}
                    min={1}
                    max={86400}
                    step={5}
                    suffix="dtk"
                  />
                  {step.targetWaterMl !== undefined ? (
                    <NumberField
                      label="Target air"
                      value={step.targetWaterMl}
                      onChange={(value) => patchStep(step.id, { targetWaterMl: value })}
                      min={0}
                      max={waterMl}
                      step={5}
                      suffix="ml"
                    />
                  ) : (
                    <div />
                  )}
                </div>

                <Switch
                  label="Target air"
                  description="Tampilkan angka target di timer."
                  checked={step.targetWaterMl !== undefined}
                  onChange={(checked) =>
                    patchStep(step.id, {
                      targetWaterMl: checked
                        ? Math.round(waterMl * ((index + 1) / steps.length))
                        : undefined,
                    })
                  }
                />
              </div>
            ))}
          </div>

          <div {...stylex.props(styles.addStep)}>
            <Button
              fullWidth
              variant="secondary"
              leadingIcon={<Plus size={17} />}
              onClick={addStep}
            >
              Tambah langkah
            </Button>
          </div>
        </section>

        <div {...stylex.props(styles.bottomSpace)} />
      </Screen>

      <div {...stylex.props(styles.actionBar)}>
        <Button
          fullWidth
          size="lg"
          leadingIcon={<FloppyDisk size={18} />}
          loading={saving}
          disabled={saving}
          onClick={save}
        >
          {isNew ? "Simpan resep" : "Simpan perubahan"}
        </Button>
      </div>

      <AddMethodSheet
        open={addMethodOpen}
        onClose={() => setAddMethodOpen(false)}
        onCreated={(created) => selectMethod(created.id, created)}
      />
    </AppShell>
  );
}

export function MissingRecipeEditor() {
  const navigate = useNavigate();
  return (
    <AppShell nav={false}>
      <BackHeader backTo="/recipes" title="Edit resep" />
      <EmptyState
        icon={<Coffee size={28} />}
        title="Resep tidak ditemukan"
        description="Resep yang ingin diedit sudah dihapus atau tautannya tidak valid."
        action={
          <Button variant="secondary" onClick={() => void navigate({ to: "/recipes" })}>
            Kembali ke koleksi
          </Button>
        }
      />
    </AppShell>
  );
}
