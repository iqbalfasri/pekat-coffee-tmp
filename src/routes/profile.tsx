import {
  CaretRightIcon as CaretRight,
  CompassIcon as Compass,
  MinusIcon as Minus,
  MoonIcon as Moon,
  PlusIcon as Plus,
  ArrowCounterClockwiseIcon as ArrowCounterClockwise,
  DeviceMobileIcon as DeviceMobile,
  SunIcon as Sun,
  TrashIcon as Trash,
} from "@phosphor-icons/react";
import * as stylex from "@stylexjs/stylex";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

import { Avatar } from "#/components/brand/Avatar";
import { MethodIcon } from "#/components/brand/MethodIcon";
import { AppShell } from "#/components/layout/AppShell";
import { Screen } from "#/components/layout/Screen";
import { PageHeader } from "#/components/layout/TopBar";
import { AddMethodSheet } from "#/components/method/AddMethodSheet";
import { BottomSheet } from "#/components/ui/BottomSheet";
import { Button } from "#/components/ui/Button";
import { Chip } from "#/components/ui/Chip";
import { IconButton } from "#/components/ui/IconButton";
import { SectionHeader } from "#/components/ui/SectionHeader";
import { SegmentedControl } from "#/components/ui/SegmentedControl";
import { Switch } from "#/components/ui/Switch";
import { TextField } from "#/components/ui/TextField";
import { createBeanFn, deleteBeanFn, listBeansFn } from "#/functions/bean.functions";
import type { BeanRow } from "#/lib/contract/bean";
import { formatRatio } from "#/lib/format";
import type { MethodMeta, RoastLevel, ThemeMode, UnitPreference } from "#/lib/types";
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
    marginTop: space["3xl"],
    padding: space.xl,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    borderRadius: radius.xl,
    boxShadow: shadows.xs,
  },
  stats: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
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
  accountRow: {
    display: "flex",
    alignItems: "center",
    gap: space.md,
    paddingBlock: space.lg,
  },
  accountCopy: {
    display: "flex",
    flexDirection: "column",
    gap: "1px",
    flex: 1,
    minWidth: 0,
  },
  accountTitle: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.body,
    fontWeight: fontWeights.semibold,
    color: colors.textPrimary,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
  accountDescription: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.label,
    lineHeight: lineHeights.body,
    color: colors.textMuted,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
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
  formStack: {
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
  methodEmpty: {
    display: "flex",
    flexDirection: "column",
    gap: space.xs,
    paddingBlock: space.lg,
  },
  methodEmptyTitle: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
    fontWeight: fontWeights.semibold,
    color: colors.textPrimary,
  },
  methodEmptyCopy: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.label,
    lineHeight: lineHeights.body,
    color: colors.textMuted,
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

const ROAST_LEVELS: RoastLevel[] = ["Light", "Medium-Light", "Medium", "Medium-Dark", "Dark"];

function ProfilePage() {
  const navigate = useNavigate();
  const { brews, recipes, settings, customMethods, updateSettings, deleteMethod, resetAllData } =
    useAppStore();
  const { session, ready, openAuth, signOut } = useAuth();
  const { showToast } = useToast();
  const [resetOpen, setResetOpen] = useState(false);
  const [addMethodOpen, setAddMethodOpen] = useState(false);
  const [methodToDelete, setMethodToDelete] = useState<MethodMeta | null>(null);
  const [signingOut, setSigningOut] = useState(false);
  const [beans, setBeans] = useState<BeanRow[]>([]);
  const [addBeanOpen, setAddBeanOpen] = useState(false);
  const [beanName, setBeanName] = useState("");
  const [beanOrigin, setBeanOrigin] = useState("");
  const [beanRoast, setBeanRoast] = useState<RoastLevel>("Medium");
  const [savingBean, setSavingBean] = useState(false);
  const autoOpened = useRef(false);

  // Buka sheet auth satu kali bila sesi sudah dicek dan belum masuk.
  useEffect(() => {
    if (!ready || autoOpened.current || session) return;
    autoOpened.current = true;
    openAuth();
  }, [ready, session, openAuth]);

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

  const saveBean = async () => {
    if (!beanName.trim()) {
      showToast("Nama bean wajib diisi.", { variant: "warning" });
      return;
    }

    setSavingBean(true);
    try {
      const created = await createBeanFn({
        data: {
          name: beanName.trim(),
          origin: beanOrigin.trim() || null,
          roast: beanRoast,
        },
      });

      setBeans((current) => [created, ...current]);
      setBeanName("");
      setBeanOrigin("");
      setBeanRoast("Medium");
      setAddBeanOpen(false);
      showToast("Bean tersimpan.");
    } catch (error) {
      console.error("Gagal menyimpan bean:", error);
      showToast("Gagal menyimpan bean.", { variant: "danger" });
    } finally {
      setSavingBean(false);
    }
  };

  const removeBean = async (id: string) => {
    try {
      await deleteBeanFn({ data: { id } });
      setBeans((current) => current.filter((item) => item.id !== id));
      showToast("Bean dihapus.");
    } catch (error) {
      console.error("Gagal menghapus bean:", error);
      showToast("Gagal menghapus bean.", { variant: "danger" });
    }
  };

  const handleSignOut = async () => {
    setSigningOut(true);
    try {
      await signOut();
      showToast("Kamu sudah keluar dari akun.");
    } catch {
      showToast("Gagal keluar. Coba lagi.", { variant: "warning" });
    } finally {
      setSigningOut(false);
    }
  };

  const favoriteCount = recipes.filter((recipe) => recipe.favorite).length;
  const reminder = settings.caffeineReminder;

  const requestDeleteMethod = (method: MethodMeta) => {
    const usedBy = recipes.filter((recipe) => recipe.method === method.id).length;
    if (usedBy > 0) {
      showToast(`Metode ini dipakai ${usedBy} resep. Ubah atau hapus resepnya dulu.`, {
        variant: "warning",
      });
      return;
    }
    setMethodToDelete(method);
  };

  const confirmDeleteMethod = () => {
    if (!methodToDelete) return;
    deleteMethod(methodToDelete.id);
    showToast(`Metode ${methodToDelete.label} dihapus.`);
    setMethodToDelete(null);
  };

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
        <section>
          <SectionHeader title="Akun" subtitle="Masuk dengan kode verifikasi email." />
          <div {...stylex.props(styles.card)}>
            {session ? (
              <div {...stylex.props(styles.accountRow)}>
                <Avatar name={session.user.name || session.user.email} />
                <div {...stylex.props(styles.accountCopy)}>
                  <span {...stylex.props(styles.accountTitle)}>
                    {session.user.name || session.user.email}
                  </span>
                  <span {...stylex.props(styles.accountDescription)}>{session.user.email}</span>
                </div>
                <Button
                  size="sm"
                  variant="secondary"
                  loading={signingOut}
                  onClick={() => void handleSignOut()}
                >
                  Keluar
                </Button>
              </div>
            ) : (
              <div {...stylex.props(styles.accountRow)}>
                <div {...stylex.props(styles.accountCopy)}>
                  <span {...stylex.props(styles.accountTitle)}>Belum masuk</span>
                  <span {...stylex.props(styles.accountDescription)}>
                    Masuk dengan kode verifikasi email.
                  </span>
                </div>
                <Button size="sm" onClick={openAuth}>
                  Masuk
                </Button>
              </div>
            )}
          </div>
        </section>

        <section {...stylex.props(styles.profileCard)}>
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
            title="Metode seduh"
            subtitle="Tambahkan alat atau metode yang kamu pakai."
          />
          <div {...stylex.props(styles.card)}>
            {customMethods.length === 0 ? (
              <div {...stylex.props(styles.methodEmpty)}>
                <span {...stylex.props(styles.methodEmptyTitle)}>Belum ada metode kustom</span>
                <span {...stylex.props(styles.methodEmptyCopy)}>
                  Tambahkan Chemex, Kalita, Vietnam Phin, atau alat lain yang kamu pakai.
                </span>
              </div>
            ) : (
              customMethods.map((method, index) => (
                <div key={method.id}>
                  {index > 0 ? <div {...stylex.props(styles.divider)} /> : null}
                  <div {...stylex.props(styles.accountRow)}>
                    <span {...stylex.props(styles.actionIcon)} aria-hidden="true">
                      <MethodIcon method={method.id} size={19} />
                    </span>
                    <div {...stylex.props(styles.accountCopy)}>
                      <span {...stylex.props(styles.accountTitle)}>{method.label}</span>
                      <span {...stylex.props(styles.accountDescription)}>
                        {method.description ||
                          `${method.defaultCoffeeG} g · ${formatRatio(method.defaultRatio)} · ${method.defaultTempC}°C`}
                      </span>
                    </div>
                    <IconButton
                      size="sm"
                      label={`Hapus metode ${method.label}`}
                      variant="ghost"
                      icon={<Trash size={17} />}
                      onClick={() => requestDeleteMethod(method)}
                    />
                  </div>
                </div>
              ))
            )}
            <div {...stylex.props(styles.divider)} />
            <button
              type="button"
              onClick={() => setAddMethodOpen(true)}
              {...stylex.props(styles.actionRow)}
            >
              <span {...stylex.props(styles.actionIcon)}>
                <Plus size={19} />
              </span>
              <span {...stylex.props(styles.actionCopy)}>
                <span {...stylex.props(styles.actionTitle)}>Tambah metode</span>
                <span {...stylex.props(styles.actionDescription)}>
                  Atur dosis, rasio, suhu, dan gilingan default.
                </span>
              </span>
              <CaretRight size={17} {...stylex.props(styles.actionChevron)} aria-hidden="true" />
            </button>
          </div>
        </section>

        <section {...stylex.props(styles.section)}>
          <SectionHeader title="Bean kopi" subtitle="Simpan biji kopi untuk dipakai di resep." />
          <div {...stylex.props(styles.card)}>
            {!session ? (
              <div {...stylex.props(styles.accountRow)}>
                <div {...stylex.props(styles.accountCopy)}>
                  <span {...stylex.props(styles.accountTitle)}>Masuk untuk kelola bean</span>
                  <span {...stylex.props(styles.accountDescription)}>
                    Bean hanya bisa ditambahkan saat kamu sudah masuk.
                  </span>
                </div>
                <Button size="sm" onClick={openAuth}>
                  Masuk
                </Button>
              </div>
            ) : (
              <>
                {beans.length === 0 ? (
                  <div {...stylex.props(styles.methodEmpty)}>
                    <span {...stylex.props(styles.methodEmptyTitle)}>Belum ada bean</span>
                    <span {...stylex.props(styles.methodEmptyCopy)}>
                      Tambahkan bean agar bisa dipilih saat membuat resep.
                    </span>
                  </div>
                ) : (
                  beans.map((item, index) => (
                    <div key={item.id}>
                      {index > 0 ? <div {...stylex.props(styles.divider)} /> : null}
                      <div {...stylex.props(styles.accountRow)}>
                        <div {...stylex.props(styles.accountCopy)}>
                          <span {...stylex.props(styles.accountTitle)}>{item.name}</span>
                          <span {...stylex.props(styles.accountDescription)}>
                            {[item.origin, item.roast].filter(Boolean).join(" · ") ||
                              "Tanpa detail"}
                          </span>
                        </div>
                        <IconButton
                          size="sm"
                          label={`Hapus bean ${item.name}`}
                          variant="ghost"
                          icon={<Trash size={17} />}
                          onClick={() => void removeBean(item.id)}
                        />
                      </div>
                    </div>
                  ))
                )}
                <div {...stylex.props(styles.divider)} />
                <button
                  type="button"
                  onClick={() => setAddBeanOpen(true)}
                  {...stylex.props(styles.actionRow)}
                >
                  <span {...stylex.props(styles.actionIcon)}>
                    <Plus size={19} />
                  </span>
                  <span {...stylex.props(styles.actionCopy)}>
                    <span {...stylex.props(styles.actionTitle)}>Tambah bean</span>
                    <span {...stylex.props(styles.actionDescription)}>
                      Nama, asal, dan tingkat sangrai (opsional).
                    </span>
                  </span>
                  <CaretRight
                    size={17}
                    {...stylex.props(styles.actionChevron)}
                    aria-hidden="true"
                  />
                </button>
              </>
            )}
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
          <SectionHeader title="Data & aplikasi" subtitle="Kelola data akun dan preferensi sesi." />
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

      <AddMethodSheet open={addMethodOpen} onClose={() => setAddMethodOpen(false)} />

      <BottomSheet
        open={addBeanOpen}
        onClose={() => setAddBeanOpen(false)}
        title="Tambah bean"
        description="Simpan bean untuk dipakai di resep."
        footer={
          <div {...stylex.props(styles.sheetActions)}>
            <div {...stylex.props(styles.sheetAction)}>
              <Button fullWidth variant="secondary" onClick={() => setAddBeanOpen(false)}>
                Batal
              </Button>
            </div>
            <div {...stylex.props(styles.sheetAction)}>
              <Button fullWidth loading={savingBean} onClick={() => void saveBean()}>
                Simpan
              </Button>
            </div>
          </div>
        }
      >
        <div {...stylex.props(styles.formStack)}>
          <TextField
            label="Nama bean"
            placeholder="Contoh: Gayo Wine Process"
            value={beanName}
            onChange={(event) => setBeanName(event.target.value)}
          />
          <TextField
            label="Asal (opsional)"
            placeholder="Contoh: Aceh"
            value={beanOrigin}
            onChange={(event) => setBeanOrigin(event.target.value)}
          />
          <div {...stylex.props(styles.fieldGroup)}>
            <span {...stylex.props(styles.fieldLabel)}>Tingkat sangrai</span>
            <div {...stylex.props(styles.chipRow)}>
              {ROAST_LEVELS.map((level) => (
                <Chip
                  key={level}
                  size="sm"
                  selected={beanRoast === level}
                  onClick={() => setBeanRoast(level)}
                >
                  {level}
                </Chip>
              ))}
            </div>
          </div>
        </div>
      </BottomSheet>

      <BottomSheet
        open={Boolean(methodToDelete)}
        onClose={() => setMethodToDelete(null)}
        title="Hapus metode?"
        description="Metode akan hilang dari pilihan."
        footer={
          <div {...stylex.props(styles.sheetActions)}>
            <div {...stylex.props(styles.sheetAction)}>
              <Button fullWidth variant="secondary" onClick={() => setMethodToDelete(null)}>
                Batal
              </Button>
            </div>
            <div {...stylex.props(styles.sheetAction)}>
              <Button fullWidth variant="destructive" onClick={confirmDeleteMethod}>
                Hapus metode
              </Button>
            </div>
          </div>
        }
      >
        <div {...stylex.props(styles.resetSummary)}>
          <span {...stylex.props(styles.resetTitle)}>{methodToDelete?.label}</span>
          <span {...stylex.props(styles.resetBody)}>
            Metode ini tidak dipakai resep mana pun. Kamu bisa menambahkannya lagi kapan saja.
          </span>
        </div>
      </BottomSheet>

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
