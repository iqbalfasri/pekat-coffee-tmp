import { BottomSheet } from "@astryxdesign/core/BottomSheet";
import { Button } from "@astryxdesign/core/Button";
import { Heading } from "@astryxdesign/core/Heading";
import {
  CheckIcon as Check,
  PauseIcon as Pause,
  PlayIcon as Play,
  SkipForwardIcon as SkipForward,
  VibrateIcon as Vibrate,
  DeviceMobileSlashIcon as DeviceMobileSlash,
  SpeakerHighIcon as SpeakerHigh,
  SpeakerSlashIcon as SpeakerSlash,
  XIcon as X,
} from "@phosphor-icons/react";
import * as stylex from "@stylexjs/stylex";
import { getRouteApi, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";

import { MethodIcon } from "#/components/brand/MethodIcon";
import { TimerRing } from "#/components/brew/TimerRing";
import { AppShell } from "#/components/layout/AppShell";
import { resolveMethod } from "#/data/methods";
import { useBrewTimer } from "#/hooks/useBrewTimer";
import { useWakeLock } from "#/hooks/useWakeLock";
import { withQuickBrew } from "#/lib/brew";
import { ICON_SIZE } from "#/lib/constant";
import { primeAudio, playTestTone, vibrate } from "#/lib/feedback";
import {
  formatDurationLong,
  formatRatio,
  formatTimer,
  formatVolumeParts,
  formatWeight,
} from "#/lib/format";
import type { Recipe } from "#/lib/types";
import { useAppStore } from "#/providers/AppStoreProvider";
import { useToast } from "#/providers/ToastProvider";
import { glass } from "#/styles/glass.stylex";
import {
  colors,
  duration,
  fontSizes,
  fontWeights,
  fonts,
  letterSpacings,
  lineHeights,
  radius,
  shadows,
  space,
} from "#/styles/tokens.stylex";

const brewRoute = getRouteApi("/brew/$recipeId");

const styles = stylex.create({
  page: {
    display: "flex",
    flexDirection: "column",
    minHeight: "100dvh",
    paddingInline: space.xl,
    paddingTop: "max(12px, env(safe-area-inset-top))",
    paddingBottom: "calc(20px + env(safe-area-inset-bottom))",
  },
  header: {
    display: "flex",
    alignItems: "center",
    gap: space.md,
  },
  close: {
    display: "grid",
    placeItems: "center",
    width: "44px",
    height: "44px",
    flexShrink: 0,
    borderRadius: radius.full,
    backgroundColor: colors.focusSurface,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.focusBorder,
    color: colors.focusText,
    transitionProperty: "background-color, transform",
    transitionDuration: duration.fast,
    ":hover": {
      backgroundColor: colors.focusSurfaceRaised,
    },
    ":active": {
      transform: "scale(0.94)",
    },
  },
  headerCopy: {
    flex: 1,
    minWidth: 0,
    textAlign: "center",
  },
  recipeName: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    fontFamily: fonts.ui,
    fontSize: fontSizes.body,
    fontWeight: fontWeights.semibold,
    lineHeight: lineHeights.heading,
    color: colors.focusText,
  },
  recipeMeta: {
    marginTop: "2px",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    fontFamily: fonts.ui,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.medium,
    letterSpacing: letterSpacings.overline,
    textTransform: "uppercase",
    color: colors.focusTextMuted,
  },
  headerSpacer: {
    width: "44px",
    height: "44px",
    flexShrink: 0,
  },
  toggles: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: space.sm,
    marginTop: space.md,
  },
  toggle: {
    display: "inline-flex",
    alignItems: "center",
    gap: "7px",
    height: "36px",
    paddingInline: space.md,
    borderRadius: radius.full,
    backgroundColor: colors.focusSurface,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.focusBorder,
    color: colors.focusTextMuted,
    fontFamily: fonts.ui,
    fontSize: fontSizes.label,
    fontWeight: fontWeights.medium,
    transitionProperty: "color, border-color, background-color",
    transitionDuration: duration.fast,
    ":hover": {
      color: colors.focusText,
      borderColor: colors.focusTextMuted,
    },
  },
  toggleOn: {
    color: colors.focusText,
    borderColor: colors.focusBorder,
  },
  toggleIconOn: {
    color: colors.focusAccent,
  },
  statusDot: {
    width: "5px",
    height: "5px",
    borderRadius: radius.full,
    backgroundColor: colors.focusTrack,
  },
  statusDotOn: {
    backgroundColor: colors.focusAccent,
  },
  ringWrap: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    paddingBlock: space.xl,
  },
  pausedBadge: {
    display: "inline-flex",
    alignSelf: "center",
    marginBottom: space.sm,
    paddingBlock: "4px",
    paddingInline: space.sm,
    borderRadius: radius.full,
    backgroundColor: colors.warningSoft,
    color: colors.warning,
    fontFamily: fonts.ui,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.semibold,
    letterSpacing: letterSpacings.label,
    textTransform: "uppercase",
  },
  finishedCenter: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "6px",
  },
  finishedIcon: {
    display: "grid",
    placeItems: "center",
    width: "64px",
    height: "64px",
    marginBottom: "2px",
    borderRadius: radius.full,
    backgroundColor: colors.focusAccent,
    color: colors.focusOnAccent,
    boxShadow: "0 0 32px rgba(253, 238, 140, 0.28)",
  },
  finishedLabel: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.semibold,
    letterSpacing: letterSpacings.overline,
    textTransform: "uppercase",
    color: colors.focusAccent,
  },
  finishedTime: {
    fontFamily: fonts.display,
    fontSize: fontSizes.heading,
    fontWeight: fontWeights.bold,
    letterSpacing: "-0.03em",
    color: colors.focusText,
  },
  stepCard: {
    display: "flex",
    flexDirection: "column",
    gap: space.md,
    padding: space.lg,
    borderRadius: radius.xl,
    backgroundColor: colors.focusSurface,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.focusBorder,
  },
  stepTop: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: space.sm,
  },
  stepEyebrow: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.semibold,
    letterSpacing: letterSpacings.overline,
    textTransform: "uppercase",
    color: colors.focusAccent,
  },
  stepCount: {
    fontFamily: fonts.display,
    fontSize: fontSizes.label,
    fontWeight: fontWeights.medium,
    color: colors.focusTextMuted,
    fontVariantNumeric: "tabular-nums",
  },
  stepInstruction: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodyLg,
    fontWeight: fontWeights.semibold,
    lineHeight: 1.35,
    color: colors.focusText,
  },
  stepBody: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
    lineHeight: lineHeights.relaxed,
    color: colors.focusTextMuted,
  },
  targetRow: {
    display: "grid",
    gridTemplateColumns: "1.35fr 1fr",
    gap: space.md,
    paddingTop: space.md,
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: colors.focusBorder,
  },
  metric: {
    display: "flex",
    flexDirection: "column",
    gap: "2px",
    minWidth: 0,
  },
  metricLabel: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.medium,
    color: colors.focusTextMuted,
  },
  metricValueRow: {
    display: "flex",
    alignItems: "baseline",
    gap: "4px",
  },
  targetValue: {
    fontFamily: fonts.display,
    fontSize: "34px",
    fontWeight: fontWeights.bold,
    lineHeight: lineHeights.none,
    letterSpacing: "-0.04em",
    color: colors.focusAccent,
    fontVariantNumeric: "tabular-nums",
  },
  targetUnit: {
    fontFamily: fonts.display,
    fontSize: fontSizes.bodySm,
    fontWeight: fontWeights.medium,
    color: colors.focusAccent,
  },
  timeValue: {
    fontFamily: fonts.display,
    fontSize: "26px",
    fontWeight: fontWeights.semibold,
    lineHeight: lineHeights.none,
    letterSpacing: "-0.03em",
    color: colors.focusText,
    fontVariantNumeric: "tabular-nums",
  },
  nextRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: space.sm,
    paddingTop: space.md,
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: colors.focusBorder,
  },
  nextLabel: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.medium,
    color: colors.focusTextMuted,
  },
  nextCopy: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
    fontWeight: fontWeights.medium,
    color: colors.focusText,
  },
  controls: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "center",
    gap: space["2xl"],
    marginTop: "auto",
    paddingTop: space.xl,
  },
  control: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "6px",
    minWidth: "52px",
    color: colors.focusTextMuted,
  },
  controlCircle: {
    display: "grid",
    placeItems: "center",
    width: "52px",
    height: "52px",
    borderRadius: radius.full,
    backgroundColor: colors.focusSurface,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.focusBorder,
    color: colors.focusText,
    transitionProperty: "background-color, transform, opacity",
    transitionDuration: duration.fast,
    ":hover": {
      backgroundColor: colors.focusSurfaceRaised,
    },
    ":active": {
      transform: "scale(0.93)",
    },
    ":disabled": {
      opacity: 0.35,
      cursor: "not-allowed",
    },
  },
  primaryCircle: {
    width: "72px",
    height: "72px",
    backgroundColor: colors.focusAccent,
    borderColor: colors.focusAccent,
    color: colors.focusOnAccent,
    boxShadow: shadows.accent,
    ":hover": {
      backgroundColor: colors.focusAccentHover,
    },
  },
  primaryControl: {
    marginTop: "-10px",
  },
  primaryLabel: {
    color: colors.focusText,
    fontWeight: fontWeights.semibold,
  },
  controlLabel: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.medium,
  },
  completionCard: {
    display: "flex",
    flexDirection: "column",
    gap: space.md,
    marginTop: space.lg,
    padding: space.xl,
    borderRadius: radius.xl,
    backgroundColor: colors.focusSurface,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.focusBorder,
    textAlign: "center",
  },
  completionTitle: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.titleSm,
    fontWeight: fontWeights.semibold,
    lineHeight: lineHeights.heading,
    color: colors.focusText,
  },
  completionBody: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
    lineHeight: lineHeights.body,
    color: colors.focusTextMuted,
  },
  completionMeta: {
    display: "flex",
    justifyContent: "center",
    gap: space.lg,
    fontFamily: fonts.display,
    fontSize: fontSizes.bodySm,
    fontWeight: fontWeights.medium,
    color: colors.focusTextMuted,
  },
  completionActions: {
    display: "flex",
    flexDirection: "column",
    gap: space.sm,
    marginTop: space.xs,
  },
  helper: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "6px",
    marginTop: space.lg,
    fontFamily: fonts.ui,
    fontSize: fontSizes.caption,
    color: colors.focusTextMuted,
  },
  sheetActions: {
    display: "flex",
    gap: space.sm,
  },
  sheetAction: {
    flex: 1,
  },
  sheetSummary: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: space.xs,
    paddingBlock: space.lg,
  },
  sheetSummaryValue: {
    fontFamily: fonts.display,
    fontSize: fontSizes.displaySm,
    fontWeight: fontWeights.bold,
    lineHeight: lineHeights.none,
    letterSpacing: "-0.03em",
    color: colors.textPrimary,
    fontVariantNumeric: "tabular-nums",
  },
  sheetSummaryLabel: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
    color: colors.textMuted,
  },
});

export function TimerSession({ recipe }: { recipe: Recipe }) {
  const search = brewRoute.useSearch();
  const navigate = useNavigate();
  const { settings, methodMap, updateSettings } = useAppStore();
  const { showToast } = useToast();
  const [stopOpen, setStopOpen] = useState(false);
  const finishToastShown = useRef(false);

  const activeRecipe = useMemo(() => {
    if (search.dose && search.ratio) {
      return withQuickBrew(recipe, search.dose, search.ratio);
    }
    return recipe;
  }, [recipe, search.dose, search.ratio]);

  const timer = useBrewTimer({
    recipe: activeRecipe,
    soundEnabled: settings.timerSound,
    vibrationEnabled: settings.vibration,
  });

  useEffect(() => {
    if (search.autostart === 1 && timer.status === "ready") {
      timer.start();
    }
  }, [search.autostart, timer]);

  useEffect(() => {
    if (timer.status !== "finished") {
      finishToastShown.current = false;
      return;
    }
    if (finishToastShown.current) return;
    finishToastShown.current = true;
    showToast("Seduhan selesai. Saatnya catat rasanya.", { duration: 4200 });
  }, [timer.status, showToast]);

  useWakeLock(timer.status === "running");

  const method = resolveMethod(methodMap, activeRecipe.method);
  const timeLabel = formatTimer(timer.status === "finished" ? timer.totalSec : timer.remainingSec);
  const target =
    timer.targetWaterMl !== null ? formatVolumeParts(timer.targetWaterMl, settings.unit) : null;
  const progress = timer.status === "finished" ? 1 : timer.progress;
  const isLong = timeLabel.length > 5;

  const closeTimer = () => {
    if (timer.status === "running" || timer.status === "paused") {
      setStopOpen(true);
      return;
    }
    void navigate({
      to: "/recipes/$recipeId",
      params: { recipeId: recipe.id },
    });
  };

  const recordResult = () => {
    void navigate({
      to: "/brew/$recipeId/result",
      params: { recipeId: recipe.id },
      search: {
        dose: activeRecipe.coffeeG,
        ratio: activeRecipe.ratio,
        elapsed: Math.round(timer.elapsedSec || timer.totalSec),
        autostart: undefined,
        beanId: search.beanId,
        bean: search.bean,
      },
    });
  };

  const toggleSound = () => {
    primeAudio();
    if (!settings.timerSound) playTestTone();
    updateSettings({ timerSound: !settings.timerSound });
  };

  const toggleVibration = () => {
    if (!settings.vibration) vibrate(45);
    updateSettings({ vibration: !settings.vibration });
  };

  return (
    <AppShell nav={false} tone="focus">
      <div {...stylex.props(styles.page)}>
        <header {...stylex.props(styles.header)}>
          <button
            type="button"
            aria-label="Tutup timer"
            onClick={closeTimer}
            {...stylex.props(styles.close, glass.control)}
          >
            <X size={ICON_SIZE.lg} weight="bold" />
          </button>
          <div {...stylex.props(styles.headerCopy)}>
            <div {...stylex.props(styles.recipeName)}>{activeRecipe.name}</div>
            <div {...stylex.props(styles.recipeMeta)}>
              {[
                method.label,
                search.bean,
                formatWeight(activeRecipe.coffeeG, settings.unit),
                formatRatio(activeRecipe.ratio),
              ]
                .filter(Boolean)
                .join(" · ")}
            </div>
          </div>
          <span {...stylex.props(styles.headerSpacer)} />
        </header>

        <div {...stylex.props(styles.toggles)}>
          <button
            type="button"
            aria-pressed={settings.timerSound}
            aria-label={
              settings.timerSound
                ? "Suara aktif, ketuk untuk mematikan"
                : "Suara mati, ketuk untuk mengaktifkan"
            }
            onClick={toggleSound}
            {...stylex.props(styles.toggle, glass.control, settings.timerSound && styles.toggleOn)}
          >
            {settings.timerSound ? (
              <SpeakerHigh size={ICON_SIZE.xsPlus} {...stylex.props(styles.toggleIconOn)} />
            ) : (
              <SpeakerSlash size={ICON_SIZE.xsPlus} />
            )}
            Suara
            <span
              {...stylex.props(styles.statusDot, settings.timerSound && styles.statusDotOn)}
              aria-hidden="true"
            />
          </button>
          <button
            type="button"
            aria-pressed={settings.vibration}
            aria-label={
              settings.vibration
                ? "Getaran aktif, ketuk untuk mematikan"
                : "Getaran mati, ketuk untuk mengaktifkan"
            }
            onClick={toggleVibration}
            {...stylex.props(styles.toggle, glass.control, settings.vibration && styles.toggleOn)}
          >
            {settings.vibration ? (
              <Vibrate size={ICON_SIZE.xsPlus} {...stylex.props(styles.toggleIconOn)} />
            ) : (
              <DeviceMobileSlash size={ICON_SIZE.xsPlus} />
            )}
            Getar
            <span
              {...stylex.props(styles.statusDot, settings.vibration && styles.statusDotOn)}
              aria-hidden="true"
            />
          </button>
        </div>

        <div {...stylex.props(styles.ringWrap)}>
          {timer.status === "paused" ? (
            <span {...stylex.props(styles.pausedBadge)}>Dijeda</span>
          ) : null}
          <TimerRing
            progress={progress}
            timeLabel={timeLabel}
            isLong={isLong}
            stepLabel={
              timer.status === "finished"
                ? undefined
                : `Langkah ${timer.currentStepIndex + 1} dari ${activeRecipe.steps.length}`
            }
          >
            {timer.status === "finished" ? (
              <div {...stylex.props(styles.finishedCenter)}>
                <span {...stylex.props(styles.finishedIcon)}>
                  <Check size={ICON_SIZE["4xl"]} weight="bold" />
                </span>
                <span {...stylex.props(styles.finishedLabel)}>Selesai</span>
                <span {...stylex.props(styles.finishedTime)}>{formatTimer(timer.totalSec)}</span>
              </div>
            ) : undefined}
          </TimerRing>
        </div>

        {timer.status !== "finished" ? (
          <section {...stylex.props(styles.stepCard, glass.panel)}>
            <div {...stylex.props(styles.stepTop)}>
              <span {...stylex.props(styles.stepEyebrow)}>
                {timer.status === "paused" ? "Dijeda" : "Sekarang"}
              </span>
              <span {...stylex.props(styles.stepCount)}>
                {timer.currentStepIndex + 1}/{activeRecipe.steps.length}
              </span>
            </div>
            <div {...stylex.props(styles.stepInstruction)}>{timer.activeStep.label}</div>
            {timer.activeStep.instruction ? (
              <p {...stylex.props(styles.stepBody)}>{timer.activeStep.instruction}</p>
            ) : null}
            <div {...stylex.props(styles.targetRow)}>
              <div {...stylex.props(styles.metric)}>
                <span {...stylex.props(styles.metricLabel)}>
                  {target ? "Target timbangan" : "Durasi langkah"}
                </span>
                <span {...stylex.props(styles.metricValueRow)}>
                  {target ? (
                    <>
                      <span {...stylex.props(styles.targetValue)}>{target.value}</span>
                      <span {...stylex.props(styles.targetUnit)}>{target.unit}</span>
                    </>
                  ) : (
                    <span {...stylex.props(styles.timeValue)}>
                      {formatTimer(timer.activeStep.durationSec)}
                    </span>
                  )}
                </span>
              </div>
              <div {...stylex.props(styles.metric)}>
                <span {...stylex.props(styles.metricLabel)}>Sisa waktu</span>
                <span {...stylex.props(styles.metricValueRow)}>
                  <span {...stylex.props(styles.timeValue)}>
                    {formatTimer(timer.stepRemainingSec)}
                  </span>
                </span>
              </div>
            </div>
            <div {...stylex.props(styles.nextRow)}>
              <span {...stylex.props(styles.nextLabel)}>Berikutnya</span>
              <span {...stylex.props(styles.nextCopy)}>
                {timer.nextStep
                  ? `${timer.nextStep.label} · ${formatDurationLong(timer.nextStep.durationSec)}`
                  : "Langkah terakhir"}
              </span>
            </div>
          </section>
        ) : (
          <section {...stylex.props(styles.completionCard, glass.panel)}>
            <h2 {...stylex.props(styles.completionTitle)}>Seduhan selesai.</h2>
            <p {...stylex.props(styles.completionBody)}>
              Waktunya menilai rasa dan menyimpan catatan agar seduhan berikutnya lebih konsisten.
            </p>
            <div {...stylex.props(styles.completionMeta)}>
              <span>{formatTimer(timer.totalSec)}</span>
              <span>{activeRecipe.steps.length} langkah</span>
              <span>{activeRecipe.coffeeG} g</span>
            </div>
            <div {...stylex.props(styles.completionActions)}>
              <Button
                variant="primary"
                width="100%"
                size="lg"
                endContent={<Check size={ICON_SIZE.md} weight="bold" />}
                label="Catat hasil"
                onClick={recordResult}
              />
              <Button
                width="100%"
                variant="ghost"
                label="Ulangi timer"
                onClick={() => {
                  primeAudio();
                  timer.reset();
                  timer.start();
                }}
              />
            </div>
          </section>
        )}

        {timer.status !== "finished" ? (
          <div {...stylex.props(styles.controls)}>
            <button
              type="button"
              aria-label="Lewati langkah"
              disabled={timer.status === "ready"}
              onClick={timer.skip}
              {...stylex.props(styles.control)}
            >
              <span {...stylex.props(styles.controlCircle, glass.control)}>
                <SkipForward size={ICON_SIZE.lg} />
              </span>
              <span {...stylex.props(styles.controlLabel)}>Lewati</span>
            </button>

            <button
              type="button"
              aria-label={
                timer.status === "running"
                  ? "Jeda timer"
                  : timer.status === "paused"
                    ? "Lanjutkan timer"
                    : "Mulai timer"
              }
              onClick={() => {
                primeAudio();
                timer.toggle();
              }}
              {...stylex.props(styles.control, styles.primaryControl)}
            >
              <span {...stylex.props(styles.controlCircle, styles.primaryCircle)}>
                {timer.status === "running" ? (
                  <Pause size={ICON_SIZE["2xl"]} weight="bold" />
                ) : (
                  <Play size={ICON_SIZE["2xl"]} weight="fill" style={{ marginLeft: 3 }} />
                )}
              </span>
              <span {...stylex.props(styles.controlLabel, styles.primaryLabel)}>
                {timer.status === "running"
                  ? "Jeda"
                  : timer.status === "paused"
                    ? "Lanjut"
                    : "Mulai"}
              </span>
            </button>

            <span {...stylex.props(styles.control)} aria-hidden="true" />
          </div>
        ) : null}

        <div {...stylex.props(styles.helper)}>
          <MethodIcon method={activeRecipe.method} size={ICON_SIZE.tiny} />
          {timer.status === "running"
            ? "Layar dijaga tetap menyala saat timer berjalan"
            : "Ikuti target air di timbangan untuk hasil konsisten"}
        </div>
      </div>

      <BottomSheet
        isOpen={stopOpen}
        onOpenChange={(next) => {
          if (!next) setStopOpen(false);
        }}
        label="Hentikan seduhan?"
      >
        <Heading level={2}>Hentikan seduhan?</Heading>
        <p {...stylex.props(styles.sheetSummaryLabel)}>
          Progres timer akan hilang dan belum masuk ke riwayat.
        </p>
        <div {...stylex.props(styles.sheetSummary)}>
          <span {...stylex.props(styles.sheetSummaryValue)}>{formatTimer(timer.remainingSec)}</span>
          <span {...stylex.props(styles.sheetSummaryLabel)}>
            sisa waktu · {timer.activeStep.label}
          </span>
        </div>
        <div {...stylex.props(styles.sheetActions)}>
          <div {...stylex.props(styles.sheetAction)}>
            <Button
              width="100%"
              variant="secondary"
              label="Lanjutkan"
              onClick={() => setStopOpen(false)}
            />
          </div>
          <div {...stylex.props(styles.sheetAction)}>
            <Button
              width="100%"
              variant="destructive"
              label="Hentikan"
              onClick={() => {
                setStopOpen(false);
                void navigate({
                  to: "/recipes/$recipeId",
                  params: { recipeId: recipe.id },
                });
              }}
            />
          </div>
        </div>
      </BottomSheet>
    </AppShell>
  );
}
