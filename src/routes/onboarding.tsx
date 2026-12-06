import { Button } from "@astryxdesign/core/Button";
import {
  ArrowRightIcon as ArrowRight,
  CaretLeftIcon as CaretLeft,
  ScalesIcon as Scales,
  SparkleIcon as Sparkle,
} from "@phosphor-icons/react";
import * as stylex from "@stylexjs/stylex";
import { useNavigate } from "@tanstack/react-router";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { BrandLockup } from "#/components/brand/BrandMark";
import { MethodIcon } from "#/components/brand/MethodIcon";
import { TimerRing } from "#/components/brew/TimerRing";
import { AppShell } from "#/components/layout/AppShell";
import { Screen } from "#/components/layout/Screen";
import { Chip } from "#/components/ui/Chip";
import { RatingStars } from "#/components/ui/RatingStars";
import { ICON_SIZE } from "#/lib/constant";
import { useAppStore } from "#/providers/AppStoreProvider";
import { useToast } from "#/providers/ToastProvider";
import { glass } from "#/styles/glass.stylex";
import {
  colors,
  duration,
  fonts,
  fontSizes,
  fontWeights,
  letterSpacings,
  lineHeights,
  radius,
  shadows,
  space,
} from "#/styles/tokens.stylex";

export const Route = createFileRoute("/onboarding")({
  component: OnboardingPage,
});

const SLIDES = [
  {
    title: "Rasio yang tepat, tanpa hitung manual.",
    body: "Pilih metode, atur dosis, dan Pekat Coffee menghitung total air serta target tiap tuangan.",
  },
  {
    title: "Timer yang tahu langkah berikutnya.",
    body: "Ikuti panduan bertahap dengan target air, notifikasi suara, dan getaran halus.",
  },
  {
    title: "Setiap seduhan jadi lebih baik.",
    body: "Catat rating, profil rasa, dan detail aktual. Bandingkan dengan resep aslinya kapan saja.",
  },
] as const;

const slideIn = stylex.keyframes({
  from: { opacity: 0, transform: "translateY(12px)" },
  to: { opacity: 1, transform: "translateY(0)" },
});

const styles = stylex.create({
  page: {
    display: "flex",
    flexDirection: "column",
    minHeight: "100dvh",
    paddingInline: space.xl,
    paddingTop: "max(20px, env(safe-area-inset-top))",
    paddingBottom: "calc(20px + env(safe-area-inset-bottom))",
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: space.md,
  },
  skip: {
    minHeight: "44px",
    paddingInline: space.sm,
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
    fontWeight: fontWeights.medium,
    color: colors.textMuted,
  },
  body: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    paddingBlock: space["3xl"],
  },
  slide: {
    display: "flex",
    flexDirection: "column",
    gap: space["3xl"],
    animationName: slideIn,
    animationDuration: duration.slow,
    animationTimingFunction: "cubic-bezier(0.2, 0, 0, 1)",
    animationFillMode: "both",
  },
  illustration: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "286px",
  },
  ratioCircle: {
    position: "relative",
    display: "grid",
    placeItems: "center",
    width: "248px",
    height: "248px",
    borderRadius: radius.full,
    backgroundColor: colors.brandSoft,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
  },
  dashedOrbit: {
    position: "absolute",
    inset: "24px",
    borderRadius: radius.full,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: colors.borderStrong,
  },
  ratioCenter: {
    display: "grid",
    placeItems: "center",
    width: "96px",
    height: "96px",
    borderRadius: radius.full,
    backgroundColor: colors.brand,
    color: colors.onBrand,
    boxShadow: shadows.md,
  },
  floatPill: {
    position: "absolute",
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    paddingBlock: "9px",
    paddingInline: space.md,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    boxShadow: shadows.sm,
    fontFamily: fonts.display,
    fontSize: fontSizes.body,
    fontWeight: fontWeights.semibold,
    color: colors.textPrimary,
    fontVariantNumeric: "tabular-nums",
  },
  pillDose: {
    top: "18px",
    left: "10px",
  },
  pillRatio: {
    top: "84px",
    right: "-4px",
  },
  pillWater: {
    bottom: "20px",
    right: "14px",
  },
  pillSmall: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.label,
    fontWeight: fontWeights.medium,
    color: colors.textMuted,
  },
  timerCard: {
    display: "grid",
    placeItems: "center",
    padding: space.lg,
    borderRadius: radius.xl,
    backgroundColor: colors.focusCanvas,
    boxShadow: shadows.lg,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.focusBorder,
  },
  journalWrap: {
    position: "relative",
    width: "300px",
    maxWidth: "100%",
  },
  journalCard: {
    display: "flex",
    flexDirection: "column",
    gap: space.md,
    padding: space.xl,
    borderRadius: radius.xl,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    boxShadow: shadows.md,
  },
  journalTop: {
    display: "flex",
    alignItems: "center",
    gap: space.md,
  },
  journalIcon: {
    display: "grid",
    placeItems: "center",
    width: "44px",
    height: "44px",
    flexShrink: 0,
    borderRadius: radius.md,
    backgroundColor: colors.brandSoft,
    color: colors.brand,
  },
  journalCopy: {
    display: "flex",
    flexDirection: "column",
    gap: "2px",
    minWidth: 0,
  },
  journalName: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.body,
    fontWeight: fontWeights.semibold,
    color: colors.textPrimary,
  },
  journalMeta: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.label,
    color: colors.textMuted,
  },
  journalDivider: {
    height: "1px",
    backgroundColor: colors.border,
  },
  journalNotes: {
    display: "flex",
    flexWrap: "wrap",
    gap: space.sm,
  },
  copy: {
    display: "flex",
    flexDirection: "column",
    gap: space.md,
  },
  title: {
    maxWidth: "340px",
    fontFamily: fonts.ui,
    fontSize: fontSizes.heading,
    fontWeight: fontWeights.semibold,
    lineHeight: 1.16,
    letterSpacing: letterSpacings.heading,
    color: colors.textPrimary,
  },
  description: {
    maxWidth: "340px",
    fontFamily: fonts.ui,
    fontSize: fontSizes.body,
    lineHeight: lineHeights.relaxed,
    color: colors.textSecondary,
  },
  dots: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    marginTop: space.xl,
  },
  dot: {
    width: "6px",
    height: "6px",
    borderRadius: radius.full,
    backgroundColor: colors.borderStrong,
    transitionProperty: "width, background-color",
    transitionDuration: duration.base,
  },
  dotActive: {
    width: "22px",
    backgroundColor: colors.accent,
  },
  footer: {
    display: "flex",
    alignItems: "center",
    gap: space.sm,
  },
  footerMain: {
    flex: 1,
  },
  safety: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "6px",
    marginTop: space.md,
    fontFamily: fonts.ui,
    fontSize: fontSizes.caption,
    color: colors.textMuted,
  },
});

function OnboardingPage() {
  const navigate = useNavigate();
  const { completeOnboarding, onboarded } = useAppStore();
  const { showToast } = useToast();
  const [index, setIndex] = useState(0);
  const slide = SLIDES[index];
  const isLast = index === SLIDES.length - 1;

  const finish = () => {
    const wasOnboarded = onboarded;
    completeOnboarding();
    if (!wasOnboarded) {
      showToast("Selamat datang di Pekat Coffee. Selamat menyeduh!");
    }
    void navigate({ to: "/", replace: true });
  };

  return (
    <AppShell nav={false}>
      <Screen padded={false}>
        <div {...stylex.props(styles.page)}>
          <header {...stylex.props(styles.header)}>
            <BrandLockup />
            <button type="button" onClick={finish} {...stylex.props(styles.skip)}>
              Lewati
            </button>
          </header>

          <div {...stylex.props(styles.body)}>
            <div key={index} {...stylex.props(styles.slide)}>
              <div {...stylex.props(styles.illustration)} aria-hidden="true">
                {index === 0 ? (
                  <div {...stylex.props(styles.ratioCircle)}>
                    <span {...stylex.props(styles.dashedOrbit)} />
                    <span {...stylex.props(styles.ratioCenter)}>
                      <Scales size={ICON_SIZE["5xl"]} />
                    </span>
                    <span {...stylex.props(styles.floatPill, glass.control, styles.pillDose)}>
                      18 g<span {...stylex.props(styles.pillSmall)}>kopi</span>
                    </span>
                    <span {...stylex.props(styles.floatPill, glass.control, styles.pillRatio)}>
                      1:15
                    </span>
                    <span {...stylex.props(styles.floatPill, glass.control, styles.pillWater)}>
                      270 ml
                      <span {...stylex.props(styles.pillSmall)}>air</span>
                    </span>
                  </div>
                ) : null}

                {index === 1 ? (
                  <div {...stylex.props(styles.timerCard, glass.panel)}>
                    <TimerRing progress={0.62} timeLabel="2:45" stepLabel="Langkah 3 dari 5" />
                  </div>
                ) : null}

                {index === 2 ? (
                  <div {...stylex.props(styles.journalWrap)}>
                    <div {...stylex.props(styles.journalCard, glass.panel)}>
                      <div {...stylex.props(styles.journalTop)}>
                        <span {...stylex.props(styles.journalIcon)}>
                          <MethodIcon method="v60" size={ICON_SIZE.xl} />
                        </span>
                        <span {...stylex.props(styles.journalCopy)}>
                          <span {...stylex.props(styles.journalName)}>V60 Gayo Cerah</span>
                          <span {...stylex.props(styles.journalMeta)}>Hari ini · 07.12</span>
                        </span>
                        <RatingStars value={5} readOnly size="sm" />
                      </div>
                      <span {...stylex.props(styles.journalDivider)} />
                      <div {...stylex.props(styles.journalNotes)}>
                        <Chip tone="brand" size="sm">
                          Jeruk
                        </Chip>
                        <Chip tone="brand" size="sm">
                          Melati
                        </Chip>
                        <Chip tone="brand" size="sm">
                          Madu
                        </Chip>
                      </div>
                    </div>
                  </div>
                ) : null}
              </div>

              <div {...stylex.props(styles.copy)}>
                <h1 {...stylex.props(styles.title)}>{slide.title}</h1>
                <p {...stylex.props(styles.description)}>{slide.body}</p>
              </div>
            </div>

            <div
              role="group"
              aria-label={`Langkah ${index + 1} dari ${SLIDES.length}`}
              {...stylex.props(styles.dots)}
            >
              {SLIDES.map((item, dotIndex) => (
                <span
                  key={item.title}
                  aria-hidden="true"
                  {...stylex.props(styles.dot, dotIndex === index && styles.dotActive)}
                />
              ))}
            </div>
          </div>

          <div {...stylex.props(styles.footer)}>
            {index > 0 ? (
              <Button
                variant="ghost"
                label="Kembali"
                onClick={() => setIndex((current) => Math.max(0, current - 1))}
                icon={<CaretLeft size={ICON_SIZE.md} />}
              />
            ) : null}
            <div {...stylex.props(styles.footerMain)}>
              <Button
                variant="primary"
                width="100%"
                size="lg"
                label={isLast ? "Mulai Sekarang" : "Lanjut"}
                endContent={<ArrowRight size={ICON_SIZE.md} />}
                onClick={() => {
                  if (isLast) {
                    finish();
                  } else {
                    setIndex((current) => current + 1);
                  }
                }}
              />
            </div>
          </div>

          <div {...stylex.props(styles.safety)}>
            <Sparkle size={ICON_SIZE.micro} weight="bold" aria-hidden="true" />
            Siap seduh kapan saja.
          </div>
        </div>
      </Screen>
    </AppShell>
  );
}
