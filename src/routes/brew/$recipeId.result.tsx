import {
  ClockIcon as Clock,
  CoffeeIcon as Coffee,
  HeartIcon as Heart,
  FloppyDiskIcon as FloppyDisk,
} from "@phosphor-icons/react";
import * as stylex from "@stylexjs/stylex";
import { createFileRoute, getRouteApi, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";

import { AppShell } from "#/components/layout/AppShell";
import { Screen } from "#/components/layout/Screen";
import { BackHeader } from "#/components/layout/TopBar";
import { BrewSummaryCard } from "#/components/recipe/BrewSummaryCard";
import { Button } from "#/components/ui/Button";
import { Card } from "#/components/ui/Card";
import { Chip } from "#/components/ui/Chip";
import { EmptyState } from "#/components/ui/EmptyState";
import { RatingStars } from "#/components/ui/RatingStars";
import { Slider } from "#/components/ui/Slider";
import { TextField } from "#/components/ui/TextField";
import { TextArea } from "#/components/ui/TextField";
import { createBrewFn } from "#/functions/brew.functions";
import { GRIND_OPTIONS, snapshotRecipe, withQuickBrew } from "#/lib/brew";
import { formatDurationLong, formatTimer, parseTimeInput } from "#/lib/format";
import { toRecipe } from "#/lib/recipe";
import type { Recipe, TastingProfile } from "#/lib/types";
import { useAppStore } from "#/providers/AppStoreProvider";
import { useAuth } from "#/providers/AuthProvider";
import { useToast } from "#/providers/ToastProvider";
import {
  colors,
  fonts,
  fontSizes,
  fontWeights,
  letterSpacings,
  lineHeights,
  space,
  zIndex,
} from "#/styles/tokens.stylex";

export const Route = createFileRoute("/brew/$recipeId/result")({
  validateSearch: (search: Record<string, unknown>) => {
    const dose = Number(search.dose);
    const ratio = Number(search.ratio);
    const elapsed = Number(search.elapsed);
    return {
      dose: Number.isFinite(dose) && dose > 0 ? dose : undefined,
      ratio: Number.isFinite(ratio) && ratio > 0 ? ratio : undefined,
      elapsed: Number.isFinite(elapsed) && elapsed >= 0 ? elapsed : undefined,
    };
  },
  component: BrewResultPage,
});

const brewRoute = getRouteApi("/brew/$recipeId");

const RATING_WORDS: Record<number, string> = {
  1: "Perlu diperbaiki",
  2: "Bisa lebih baik",
  3: "Cukup enak",
  4: "Enak dan seimbang",
  5: "Luar biasa",
};

const NOTE_IDEAS = ["Jeruk", "Melati", "Madu", "Cokelat", "Karamel", "Teh hitam"];

const styles = stylex.create({
  hero: {
    display: "flex",
    flexDirection: "column",
    gap: space.sm,
    paddingBottom: space.xl,
  },
  eyebrow: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.semibold,
    letterSpacing: letterSpacings.overline,
    textTransform: "uppercase",
    color: colors.brand,
  },
  title: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.heading,
    fontWeight: fontWeights.semibold,
    lineHeight: 1.12,
    letterSpacing: "-0.025em",
    color: colors.textPrimary,
  },
  subtitle: {
    maxWidth: "340px",
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
    lineHeight: lineHeights.relaxed,
    color: colors.textSecondary,
  },
  section: {
    marginTop: space.lg,
  },
  ratingCard: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: space.sm,
    textAlign: "center",
  },
  ratingLabel: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.semibold,
    letterSpacing: letterSpacings.overline,
    textTransform: "uppercase",
    color: colors.textMuted,
  },
  ratingWord: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.body,
    fontWeight: fontWeights.semibold,
    color: colors.textPrimary,
  },
  ratingHint: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.label,
    color: colors.textMuted,
  },
  cardTitle: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.body,
    fontWeight: fontWeights.semibold,
    color: colors.textPrimary,
  },
  cardSubtitle: {
    marginTop: "2px",
    fontFamily: fonts.ui,
    fontSize: fontSizes.label,
    lineHeight: lineHeights.body,
    color: colors.textMuted,
  },
  cardHeader: {
    display: "flex",
    alignItems: "baseline",
    justifyContent: "space-between",
    gap: space.md,
    marginBottom: space.lg,
  },
  tastingList: {
    display: "flex",
    flexDirection: "column",
    gap: space.lg,
  },
  actualBlock: {
    display: "flex",
    flexDirection: "column",
    gap: space.md,
  },
  grindLabel: {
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
  noteIdeas: {
    display: "flex",
    flexWrap: "wrap",
    gap: space.sm,
    marginTop: space.md,
  },
  compareHint: {
    display: "flex",
    alignItems: "center",
    gap: "5px",
    marginTop: "6px",
    fontFamily: fonts.ui,
    fontSize: fontSizes.label,
    color: colors.textMuted,
  },
  bottomSpace: {
    height: "176px",
  },
  actionBar: {
    position: "fixed",
    bottom: 0,
    left: "50%",
    transform: "translateX(-50%)",
    zIndex: zIndex.nav,
    display: "flex",
    flexDirection: "column",
    gap: space.sm,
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
  saveHint: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "6px",
    fontFamily: fonts.ui,
    fontSize: fontSizes.caption,
    color: colors.textMuted,
  },
});

function BrewResultPage() {
  const { recipeId } = Route.useParams();
  const { getRecipe } = useAppStore();
  const row = brewRoute.useLoaderData();
  const recipe = row ? toRecipe(row) : (getRecipe(recipeId) ?? null);
  const navigate = useNavigate();

  if (!recipe) {
    return (
      <AppShell nav={false}>
        <BackHeader backTo="/recipes" title="Catat hasil" />
        <EmptyState
          icon={<Coffee size={28} />}
          title="Resep tidak ditemukan"
          description="Hasil seduhan membutuhkan resep yang valid untuk dibandingkan."
          action={
            <Button variant="secondary" onClick={() => void navigate({ to: "/recipes" })}>
              Kembali ke resep
            </Button>
          }
        />
      </AppShell>
    );
  }

  return <ResultForm recipe={recipe} />;
}

function ResultForm({ recipe }: { recipe: Recipe }) {
  const search = Route.useSearch();
  const navigate = useNavigate();
  const { settings, toggleFavorite } = useAppStore();
  const { session, ready, openAuth } = useAuth();
  const { showToast } = useToast();
  const activeRecipe = useMemo(() => {
    if (search.dose && search.ratio) {
      return withQuickBrew(recipe, search.dose, search.ratio);
    }
    return recipe;
  }, [recipe, search.dose, search.ratio]);

  const initialTime = search.elapsed ?? activeRecipe.totalSec;
  const [rating, setRating] = useState(0);
  const [tasting, setTasting] = useState<TastingProfile>({
    acidity: 3,
    body: 3,
    sweetness: 3,
    bitterness: 3,
  });
  const [grind, setGrind] = useState(activeRecipe.grind);
  const [timeText, setTimeText] = useState(formatTimer(initialTime));
  const [actualTimeSec, setActualTimeSec] = useState(initialTime);
  const [timeError, setTimeError] = useState("");
  const [quickNotes, setQuickNotes] = useState<string[]>([]);
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);

  const toggleQuickNote = (note: string) => {
    setQuickNotes((current) =>
      current.includes(note) ? current.filter((item) => item !== note) : [...current, note],
    );
  };

  const commitTime = (): number | null => {
    const parsed = parseTimeInput(timeText);
    if (parsed === null) {
      setTimeError("Gunakan format m:ss atau h:mm:ss.");
      return null;
    }
    setTimeError("");
    setActualTimeSec(parsed);
    setTimeText(formatTimer(parsed));
    return parsed;
  };

  const save = async () => {
    if (saving) return;
    if (!ready) return;
    if (!session) {
      showToast("Masuk dulu untuk menyimpan hasil seduhan.", { variant: "warning" });
      openAuth();
      return;
    }
    if (rating === 0) {
      showToast("Beri rating bintang dulu sebelum menyimpan.", {
        variant: "warning",
      });
      return;
    }

    const parsedTime = commitTime();
    if (parsedTime === null) return;

    const combinedNotes = [...quickNotes];
    if (notes.trim()) combinedNotes.push(notes.trim());

    const payload = {
      recipeId: activeRecipe.id,
      recipeName: activeRecipe.name,
      method: activeRecipe.method,
      bean: activeRecipe.bean,
      coffeeG: activeRecipe.coffeeG,
      waterMl: activeRecipe.waterMl,
      ratio: activeRecipe.ratio,
      tempC: activeRecipe.tempC,
      grindRecipe: activeRecipe.grind,
      grindActual: grind,
      timeRecipeSec: activeRecipe.totalSec,
      timeActualSec: parsedTime,
      brewedAt: new Date().toISOString(),
      rating,
      tasting,
      notes: combinedNotes.join(" · "),
      recipeSnapshot: snapshotRecipe(activeRecipe),
    };

    setSaving(true);
    try {
      await createBrewFn({ data: payload });
      showToast("Seduhan tersimpan di riwayat.");
      void navigate({ to: "/history" });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Gagal menyimpan seduhan";
      showToast(message, { variant: "danger" });
    } finally {
      setSaving(false);
    }
  };

  return (
    <AppShell nav={false}>
      <BackHeader
        title="Catat hasil"
        onBack={() =>
          void navigate({
            to: "/recipes/$recipeId",
            params: { recipeId: recipe.id },
          })
        }
      />
      <Screen noTop>
        <section {...stylex.props(styles.hero)}>
          <span {...stylex.props(styles.eyebrow)}>Seduhan selesai</span>
          <h1 {...stylex.props(styles.title)}>Bagaimana rasanya?</h1>
          <p {...stylex.props(styles.subtitle)}>
            Catat detailnya sekarang, agar cangkir terbaik bisa kamu ulang kapan saja.
          </p>
        </section>

        <BrewSummaryCard
          recipe={activeRecipe}
          coffeeG={activeRecipe.coffeeG}
          waterMl={activeRecipe.waterMl}
          ratio={activeRecipe.ratio}
          timeSec={actualTimeSec}
          unit={settings.unit}
          label="Hasil seduhan"
        />

        <section {...stylex.props(styles.section)}>
          <Card padding="lg">
            <div {...stylex.props(styles.ratingCard)}>
              <span {...stylex.props(styles.ratingLabel)}>Rating keseluruhan</span>
              <RatingStars value={rating} onChange={setRating} size="lg" showValue={false} />
              <span {...stylex.props(styles.ratingWord)}>
                {rating === 0 ? "Belum dinilai" : RATING_WORDS[rating]}
              </span>
              <span {...stylex.props(styles.ratingHint)}>
                Ketuk bintang untuk menilai seduhan ini.
              </span>
            </div>
          </Card>
        </section>

        <section {...stylex.props(styles.section)}>
          <Card padding="lg">
            <div {...stylex.props(styles.cardHeader)}>
              <div>
                <div {...stylex.props(styles.cardTitle)}>Profil rasa</div>
                <div {...stylex.props(styles.cardSubtitle)}>1 rendah · 5 tinggi</div>
              </div>
            </div>
            <div {...stylex.props(styles.tastingList)}>
              <Slider
                label="Keasaman"
                value={tasting.acidity}
                onChange={(value) => setTasting((current) => ({ ...current, acidity: value }))}
              />
              <Slider
                label="Body"
                value={tasting.body}
                onChange={(value) => setTasting((current) => ({ ...current, body: value }))}
              />
              <Slider
                label="Rasa manis"
                value={tasting.sweetness}
                onChange={(value) => setTasting((current) => ({ ...current, sweetness: value }))}
              />
              <Slider
                label="Kepahitan"
                value={tasting.bitterness}
                onChange={(value) => setTasting((current) => ({ ...current, bitterness: value }))}
              />
            </div>
          </Card>
        </section>

        <section {...stylex.props(styles.section)}>
          <Card padding="lg">
            <div {...stylex.props(styles.cardHeader)}>
              <div>
                <div {...stylex.props(styles.cardTitle)}>Detail aktual</div>
                <div {...stylex.props(styles.cardSubtitle)}>Bandingkan dengan resep aslinya.</div>
              </div>
            </div>
            <div {...stylex.props(styles.actualBlock)}>
              <div>
                <div {...stylex.props(styles.grindLabel)}>Gilingan aktual</div>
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

              <div>
                <TextField
                  label="Waktu seduh aktual"
                  value={timeText}
                  inputMode="numeric"
                  leadingIcon={<Clock size={17} />}
                  onChange={(event) => {
                    setTimeText(event.target.value);
                    if (timeError) setTimeError("");
                  }}
                  onBlur={commitTime}
                  error={timeError}
                />
                <span {...stylex.props(styles.compareHint)}>
                  <Clock size={13} aria-hidden="true" />
                  Resep: {formatDurationLong(activeRecipe.totalSec)}
                </span>
              </div>
            </div>
          </Card>
        </section>

        <section {...stylex.props(styles.section)}>
          <Card padding="lg">
            <div {...stylex.props(styles.cardHeader)}>
              <div>
                <div {...stylex.props(styles.cardTitle)}>Catatan rasa</div>
                <div {...stylex.props(styles.cardSubtitle)}>
                  Apa yang paling kamu ingat dari cangkir ini?
                </div>
              </div>
            </div>
            <TextArea
              aria-label="Catatan rasa"
              placeholder="Contoh: manis madu, aftertaste panjang, sedikit drying di akhir..."
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
            />
            <div {...stylex.props(styles.noteIdeas)}>
              {NOTE_IDEAS.map((note) => (
                <Chip
                  key={note}
                  size="sm"
                  selected={quickNotes.includes(note)}
                  onClick={() => toggleQuickNote(note)}
                >
                  {note}
                </Chip>
              ))}
            </div>
          </Card>
        </section>

        <div {...stylex.props(styles.bottomSpace)} />
      </Screen>

      <div {...stylex.props(styles.actionBar)}>
        <Button
          fullWidth
          size="lg"
          leadingIcon={<FloppyDisk size={18} />}
          onClick={() => void save()}
          disabled={saving}
        >
          {saving ? "Menyimpan..." : "Simpan ke Riwayat"}
        </Button>
        <Button
          fullWidth
          variant="ghost"
          size="sm"
          leadingIcon={<Heart size={16} weight={activeRecipe.favorite ? "fill" : "regular"} />}
          onClick={() => {
            toggleFavorite(activeRecipe.id);
            showToast(activeRecipe.favorite ? "Dihapus dari favorit" : "Resep disimpan ke favorit");
          }}
        >
          {activeRecipe.favorite ? "Hapus dari favorit" : "Simpan sebagai favorit"}
        </Button>
        <span {...stylex.props(styles.saveHint)}>
          <FloppyDisk size={12} aria-hidden="true" />
          Tersimpan ke akunmu
        </span>
      </div>
    </AppShell>
  );
}
