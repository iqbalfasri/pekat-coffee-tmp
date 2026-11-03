import {
  CaretRightIcon as CaretRight,
  CompassIcon as Compass,
  MinusIcon as Minus,
  MoonIcon as Moon,
  PlusIcon as Plus,
  ArrowCounterClockwiseIcon as ArrowCounterClockwise,
  DeviceMobileIcon as DeviceMobile,
  SunIcon as Sun,
} from "@phosphor-icons/react";
import * as stylex from "@stylexjs/stylex";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";

import { Avatar } from "#/components/brand/Avatar";
import { AppShell } from "#/components/layout/AppShell";
import { Screen } from "#/components/layout/Screen";
import { PageHeader } from "#/components/layout/TopBar";
import { BottomSheet } from "#/components/ui/BottomSheet";
import { Button } from "#/components/ui/Button";
import { IconButton } from "#/components/ui/IconButton";
import { SectionHeader } from "#/components/ui/SectionHeader";
import { SegmentedControl } from "#/components/ui/SegmentedControl";
import { Switch } from "#/components/ui/Switch";
import { formatRatio } from "#/lib/format";
import type { ThemeMode, UnitPreference } from "#/lib/types";
import { useAppStore } from "#/providers/AppStoreProvider";
import { useToast } from "#/providers/ToastProvider";
import {
  colors,
  fonts,
  fontSizes,
  fontWeights,
  letterSpacings,
  lineHeights,
  radius,
  shadows,
  space,
} from "#/styles/tokens.stylex";

export const Route = createFileRoute("/profile")({
  component: ProfilePage,
});

const styles = stylex.create({
  profileCard: {
    display: "flex",
    flexDirection: "column",
    gap: space.lg,
    padding: space.xl,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    borderRadius: radius.xl,
    boxShadow: shadows.xs,
  },
  profileTop: {
    display: "flex",
    alignItems: "center",
    gap: space.md,
  },
  profileCopy: {
    display: "flex",
    flexDirection: "column",
    gap: "2px",
    minWidth: 0,
  },
  name: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.titleSm,
    fontWeight: fontWeights.semibold,
    lineHeight: lineHeights.heading,
    color: colors.textPrimary,
  },
  role: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
    color: colors.textMuted,
  },
  badge: {
    display: "inline-flex",
    alignSelf: "flex-start",
    marginTop: "3px",
    paddingBlock: "3px",
    paddingInline: space.sm,
    borderRadius: radius.full,
    backgroundColor: colors.brandSoft,
    color: colors.brand,
    fontFamily: fonts.ui,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.semibold,
    letterSpacing: letterSpacings.label,
  },
  stats: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: colors.border,
    paddingTop: space.lg,
  },
  stat: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "1px",
  },
  statValue: {
    fontFamily: fonts.display,
    fontSize: fontSizes.titleSm,
    fontWeight: fontWeights.bold,
    lineHeight: lineHeights.tight,
    color: colors.textPrimary,
    fontVariantNumeric: "tabular-nums",
  },
  statLabel: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.medium,
    letterSpacing: letterSpacings.label,
    textTransform: "uppercase",
    color: colors.textMuted,
  },
  section: {
    marginTop: space["3xl"],
  },
  card: {
    paddingInline: space.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    borderRadius: radius.xl,
    boxShadow: shadows.xs,
  },
  group: {
    display: "flex",
    flexDirection: "column",
    gap: space.md,
    paddingBlock: space.lg,
  },
  divider: {
    height: "1px",
    backgroundColor: colors.border,
  },
  groupLabel: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
    fontWeight: fontWeights.semibold,
    color: colors.textPrimary,
  },
  groupHint: {
    marginTop: "-6px",
    fontFamily: fonts.ui,
    fontSize: fontSizes.label,
    lineHeight: lineHeights.body,
    color: colors.textMuted,
  },
  ratioRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: space.lg,
  },
  ratioCopy: {
    display: "flex",
    flexDirection: "column",
    gap: "2px",
    minWidth: 0,
  },
  ratioControl: {
    display: "flex",
    alignItems: "center",
    gap: space.sm,
    flexShrink: 0,
  },
  ratioValue: {
    minWidth: "58px",
    textAlign: "center",
    fontFamily: fonts.display,
    fontSize: fontSizes.bodyLg,
    fontWeight: fontWeights.bold,
    color: colors.textPrimary,
    fontVariantNumeric: "tabular-nums",
  },
  switchRow: {
    display: "flex",
    flexDirection: "column",
  },
  timeRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: space.md,
    paddingBottom: space.lg,
  },
  timeLabel: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
    color: colors.textSecondary,
  },
  timeInput: {
    height: "40px",
    paddingInline: space.md,
    backgroundColor: colors.surfaceMuted,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    borderRadius: radius.sm,
    color: colors.textPrimary,
    fontFamily: fonts.display,
    fontSize: fontSizes.body,
    fontWeight: fontWeights.medium,
    fontVariantNumeric: "tabular-nums",
    outline: "none",
    ":focus": {
      borderColor: colors.brand,
      boxShadow: `0 0 0 3px ${colors.brandSoft}`,
    },
  },
  actionRow: {
    display: "flex",
    alignItems: "center",
    gap: space.md,
    width: "100%",
    paddingBlock: space.lg,
    textAlign: "left",
    borderRadius: radius.md,
    ":hover": {
      backgroundColor: colors.surfaceMuted,
    },
  },
  actionIcon: {
    display: "grid",
    placeItems: "center",
    width: "38px",
    height: "38px",
    flexShrink: 0,
    borderRadius: radius.sm,
    backgroundColor: colors.surfaceMuted,
    color: colors.textSecondary,
  },
  actionDangerIcon: {
    backgroundColor: colors.dangerSoft,
    color: colors.danger,
  },
  actionCopy: {
    flex: 1,
    minWidth: 0,
  },
  actionTitle: {
    display: "block",
    fontFamily: fonts.ui,
    fontSize: fontSizes.body,
    fontWeight: fontWeights.medium,
    color: colors.textPrimary,
  },
  actionDangerTitle: {
    color: colors.danger,
  },
  actionDescription: {
    display: "block",
    marginTop: "1px",
    fontFamily: fonts.ui,
    fontSize: fontSizes.label,
    lineHeight: lineHeights.body,
    color: colors.textMuted,
  },
  actionChevron: {
    flexShrink: 0,
    color: colors.textMuted,
  },
  footer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: space.xs,
    paddingTop: space["3xl"],
    paddingBottom: space.md,
  },
  footerBrand: {
    fontFamily: fonts.display,
    fontSize: fontSizes.bodySm,
    fontWeight: fontWeights.semibold,
    color: colors.textSecondary,
  },
  footerText: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.caption,
    color: colors.textMuted,
  },
  resetSummary: {
    display: "flex",
    flexDirection: "column",
    gap: space.sm,
    padding: space.lg,
    borderRadius: radius.md,
    backgroundColor: colors.dangerSoft,
  },
  resetTitle: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.body,
    fontWeight: fontWeights.semibold,
    color: colors.textPrimary,
  },
  resetBody: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
    lineHeight: lineHeights.relaxed,
    color: colors.textSecondary,
  },
  sheetActions: {
    display: "flex",
    gap: space.sm,
  },
  sheetAction: {
    flex: 1,
  },
});

const THEME_OPTIONS = [
  {
    value: "system" as const,
    label: "Sistem",
    icon: <DeviceMobile size={15} />,
  },
  {
    value: "light" as const,
    label: "Terang",
    icon: <Sun size={15} />,
  },
  {
    value: "dark" as const,
    label: "Gelap",
    icon: <Moon size={15} />,
  },
];

const UNIT_OPTIONS = [
  { value: "metric" as const, label: "Metrik (g/ml)" },
  { value: "imperial" as const, label: "Imperial (oz)" },
];

function ProfilePage() {
  const navigate = useNavigate();
  const { brews, recipes, settings, updateSettings, resetAllData } = useAppStore();
  const { showToast } = useToast();
  const [resetOpen, setResetOpen] = useState(false);

  const favoriteCount = recipes.filter((recipe) => recipe.favorite).length;
  const reminder = settings.caffeineReminder;

  const setTheme = (theme: ThemeMode) => {
    updateSettings({ theme });
  };

  const setUnit = (unit: UnitPreference) => {
    updateSettings({ unit });
  };

  const setRatio = (next: number) => {
    updateSettings({ defaultRatio: Math.min(20, Math.max(8, next)) });
  };

  const setReminder = (enabled: boolean) => {
    updateSettings({
      caffeineReminder: { ...reminder, enabled },
    });
  };

  return (
    <AppShell nav>
      <PageHeader
        title="Profil"
        subtitle="Preferensi seduh dan data lokalmu."
        eyebrow="Pengaturan Pekat Coffee"
      />
      <Screen noTop>
        <section {...stylex.props(styles.profileCard)}>
          <div {...stylex.props(styles.profileTop)}>
            <Avatar name="Raka Pratama" size="lg" />
            <div {...stylex.props(styles.profileCopy)}>
              <span {...stylex.props(styles.name)}>Raka Pratama</span>
              <span {...stylex.props(styles.role)}>Barista rumahan · Jakarta</span>
              <span {...stylex.props(styles.badge)}>Data lokal</span>
            </div>
          </div>
          <div {...stylex.props(styles.stats)}>
            <div {...stylex.props(styles.stat)}>
              <span {...stylex.props(styles.statValue)}>{brews.length}</span>
              <span {...stylex.props(styles.statLabel)}>Seduhan</span>
            </div>
            <div {...stylex.props(styles.stat)}>
              <span {...stylex.props(styles.statValue)}>{recipes.length}</span>
              <span {...stylex.props(styles.statLabel)}>Resep</span>
            </div>
            <div {...stylex.props(styles.stat)}>
              <span {...stylex.props(styles.statValue)}>{favoriteCount}</span>
              <span {...stylex.props(styles.statLabel)}>Favorit</span>
            </div>
          </div>
        </section>

        <section {...stylex.props(styles.section)}>
          <SectionHeader
            title="Preferensi"
            subtitle="Pekat Coffee menyesuaikan tampilan dan hitungan."
          />
          <div {...stylex.props(styles.card)}>
            <div {...stylex.props(styles.group)}>
              <span {...stylex.props(styles.groupLabel)}>Satuan</span>
              <SegmentedControl<UnitPreference>
                options={UNIT_OPTIONS}
                value={settings.unit}
                onChange={setUnit}
                ariaLabel="Satuan pengukuran"
              />
            </div>
            <div {...stylex.props(styles.divider)} />
            <div {...stylex.props(styles.group)}>
              <span {...stylex.props(styles.groupLabel)}>Tema tampilan</span>
              <SegmentedControl<ThemeMode>
                options={THEME_OPTIONS}
                value={settings.theme}
                onChange={setTheme}
                ariaLabel="Tema tampilan"
              />
            </div>
            <div {...stylex.props(styles.divider)} />
            <div {...stylex.props(styles.group)}>
              <div {...stylex.props(styles.ratioRow)}>
                <div {...stylex.props(styles.ratioCopy)}>
                  <span {...stylex.props(styles.groupLabel)}>Rasio default</span>
                  <span {...stylex.props(styles.groupHint)}>Nilai awal kalkulator di Home.</span>
                </div>
                <div {...stylex.props(styles.ratioControl)}>
                  <IconButton
                    label="Kurangi rasio default"
                    size="sm"
                    variant="surface"
                    icon={<Minus size={16} weight="bold" />}
                    onClick={() => setRatio(settings.defaultRatio - 1)}
                  />
                  <span {...stylex.props(styles.ratioValue)}>
                    {formatRatio(settings.defaultRatio)}
                  </span>
                  <IconButton
                    label="Tambah rasio default"
                    size="sm"
                    variant="surface"
                    icon={<Plus size={16} weight="bold" />}
                    onClick={() => setRatio(settings.defaultRatio + 1)}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section {...stylex.props(styles.section)}>
          <SectionHeader title="Timer & pengingat" subtitle="Atur isyarat saat menyeduh." />
          <div {...stylex.props(styles.card)}>
            <div {...stylex.props(styles.switchRow)}>
              <Switch
                label="Suara timer"
                description="Bunyi saat langkah berganti dan seduhan selesai."
                checked={settings.timerSound}
                onChange={(checked) => updateSettings({ timerSound: checked })}
              />
              <div {...stylex.props(styles.divider)} />
              <Switch
                label="Getaran"
                description="Getaran halus saat perpindahan langkah."
                checked={settings.vibration}
                onChange={(checked) => updateSettings({ vibration: checked })}
              />
              <div {...stylex.props(styles.divider)} />
              <Switch
                label="Pengingat kafein"
                description="Pengingat muncul saat Pekat Coffee terbuka."
                checked={reminder.enabled}
                onChange={setReminder}
              />
              {reminder.enabled ? (
                <label {...stylex.props(styles.timeRow)}>
                  <span {...stylex.props(styles.timeLabel)}>Waktu pengingat</span>
                  <input
                    type="time"
                    value={reminder.time}
                    onChange={(event) =>
                      updateSettings({
                        caffeineReminder: {
                          ...reminder,
                          time: event.target.value,
                        },
                      })
                    }
                    {...stylex.props(styles.timeInput)}
                  />
                </label>
              ) : null}
            </div>
          </div>
        </section>

        <section {...stylex.props(styles.section)}>
          <SectionHeader title="Data & aplikasi" subtitle="Semua data disimpan di perangkat ini." />
          <div {...stylex.props(styles.card)}>
            <button
              type="button"
              onClick={() => void navigate({ to: "/onboarding" })}
              {...stylex.props(styles.actionRow)}
            >
              <span {...stylex.props(styles.actionIcon)}>
                <Compass size={19} />
              </span>
              <span {...stylex.props(styles.actionCopy)}>
                <span {...stylex.props(styles.actionTitle)}>Lihat pengenalan lagi</span>
                <span {...stylex.props(styles.actionDescription)}>
                  Ulangi tur singkat Pekat Coffee.
                </span>
              </span>
              <CaretRight size={17} {...stylex.props(styles.actionChevron)} aria-hidden="true" />
            </button>
            <div {...stylex.props(styles.divider)} />
            <button
              type="button"
              onClick={() => setResetOpen(true)}
              {...stylex.props(styles.actionRow)}
            >
              <span {...stylex.props(styles.actionIcon, styles.actionDangerIcon)}>
                <ArrowCounterClockwise size={19} />
              </span>
              <span {...stylex.props(styles.actionCopy)}>
                <span {...stylex.props(styles.actionTitle, styles.actionDangerTitle)}>
                  Reset semua data
                </span>
                <span {...stylex.props(styles.actionDescription)}>
                  Kembalikan resep, riwayat, dan pengaturan awal.
                </span>
              </span>
              <CaretRight size={17} {...stylex.props(styles.actionChevron)} aria-hidden="true" />
            </button>
          </div>
        </section>

        <footer {...stylex.props(styles.footer)}>
          <span {...stylex.props(styles.footerBrand)}>Pekat Coffee</span>
          <span {...stylex.props(styles.footerText)}>
            Versi 1.0 · Dibuat untuk seduhan yang lebih baik
          </span>
        </footer>
      </Screen>

      <BottomSheet
        open={resetOpen}
        onClose={() => setResetOpen(false)}
        title="Reset semua data?"
        description="Tindakan ini tidak bisa dibatalkan."
        footer={
          <div {...stylex.props(styles.sheetActions)}>
            <div {...stylex.props(styles.sheetAction)}>
              <Button fullWidth variant="secondary" onClick={() => setResetOpen(false)}>
                Batal
              </Button>
            </div>
            <div {...stylex.props(styles.sheetAction)}>
              <Button
                fullWidth
                variant="destructive"
                onClick={() => {
                  setResetOpen(false);
                  resetAllData();
                  showToast("Semua data dikembalikan ke awal.", {
                    variant: "warning",
                  });
                  void navigate({ to: "/onboarding", replace: true });
                }}
              >
                Reset data
              </Button>
            </div>
          </div>
        }
      >
        <div {...stylex.props(styles.resetSummary)}>
          <span {...stylex.props(styles.resetTitle)}>
            {brews.length} seduhan dan {recipes.length} resep akan diganti.
          </span>
          <span {...stylex.props(styles.resetBody)}>
            Resep bawaan, riwayat contoh, dan pengaturan pabrik akan dikembalikan. Data buatanmu
            akan hilang dari perangkat ini.
          </span>
        </div>
      </BottomSheet>
    </AppShell>
  );
}
