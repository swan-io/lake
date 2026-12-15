import { Box } from "@swan-io/lake/src/components/Box";
import { FocusTrap } from "@swan-io/lake/src/components/FocusTrap";
import { Icon, IconName } from "@swan-io/lake/src/components/Icon";
import { LakeButton } from "@swan-io/lake/src/components/LakeButton";
import { LakeHeading } from "@swan-io/lake/src/components/LakeHeading";
import { LoadingView } from "@swan-io/lake/src/components/LoadingView";
import { Portal } from "@swan-io/lake/src/components/Portal";
import { Pressable } from "@swan-io/lake/src/components/Pressable";
import { Context, ResponsiveContainer } from "@swan-io/lake/src/components/ResponsiveContainer";
import { ScrollView } from "@swan-io/lake/src/components/ScrollView";
import { Space } from "@swan-io/lake/src/components/Space";
import { Suspendable } from "@swan-io/lake/src/components/Suspendable";
import { TransitionView } from "@swan-io/lake/src/components/TransitionView";
import { commonStyles } from "@swan-io/lake/src/constants/commonStyles";
import {
  backgroundColor,
  breakpoints,
  ColorVariants,
  colors,
  negativeSpacings,
  shadows,
  spacings,
} from "@swan-io/lake/src/constants/design";
import { useBodyClassName } from "@swan-io/lake/src/hooks/useBodyClassName";
import { ReactNode, useEffect, useId, useState } from "react";
import { StyleSheet, View } from "react-native";
import { t } from "../utils/i18n";

export type LakeModalProps = {
  visible: boolean;
  title?: string;
  titleEnd?: ReactNode;
  icon?: IconName;
  color?: ColorVariants;
  children: ReactNode | ((context: Context) => ReactNode);
  maxWidth?: number;
  onPressClose?: () => void;
};

const BACKGROUND_COLOR = "rgba(0, 0, 0, 0.6)";

const styles = StyleSheet.create({
  root: {
    ...StyleSheet.absoluteFillObject,
  },
  container: {
    ...StyleSheet.absoluteFillObject,
    position: "fixed",
  },
  inert: {
    pointerEvents: "none",
  },
  fill: {
    ...StyleSheet.absoluteFillObject,
    animationFillMode: "forwards",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    position: "fixed",
    backgroundColor: BACKGROUND_COLOR,
  },
  overlayEnter: {
    animationKeyframes: {
      "0%": { opacity: 0 },
    },
    animationDuration: "200ms",
    animationTimingFunction: "ease-in-out",
  },
  overlayLeave: {
    animationKeyframes: {
      "100%": { opacity: 0 },
    },
    animationDuration: "200ms",
    animationTimingFunction: "ease-in-out",
  },
  modalEnter: {
    animationKeyframes: {
      "0%": {
        opacity: 0,
        transform: "translateY(-20px)",
      },
    },
    animationDuration: "300ms",
    animationTimingFunction: "ease-in-out",
  },
  modalLeave: {
    animationKeyframes: {
      "100%": {
        opacity: 0,
        transform: "translateY(-20px)",
      },
    },
    animationDuration: "300ms",
    animationTimingFunction: "ease-in-out",
  },
  modalContainer: {
    ...StyleSheet.absoluteFillObject,
  },
  modalContentContainer: {
    padding: spacings[24],
    justifyContent: "center",
    flexGrow: 1,
  },
  modalContentContainerSmall: {
    padding: spacings[8],
    flexGrow: 1,
    justifyContent: "center",
  },
  modal: {
    backgroundColor: backgroundColor.default,
    borderRadius: 24,
    padding: spacings[48],
    boxShadow: shadows.modal,
    alignSelf: "stretch",
    width: "100%",
    marginHorizontal: "auto",
  },
  modalSmall: {
    borderRadius: 16,
    backgroundColor: backgroundColor.default,
    width: "100%",
    padding: spacings[24],
    alignSelf: "stretch",
    marginHorizontal: "auto",
  },
  modalHeader: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  modalIconTitle: {
    ...commonStyles.fill,
  },
  title: {
    minWidth: 0,
  },
  trap: {
    ...commonStyles.fill,
  },
  pressableOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  closeButton: {
    top: negativeSpacings[16],
    right: negativeSpacings[16],
  },
});

export const LakeModal = ({
  visible,
  icon,
  title,
  titleEnd,
  color = "current",
  children,
  maxWidth = 570,

  onPressClose,
}: LakeModalProps) => {
  const titleId = useId();
  const [rootElement, setRootElement] = useState<Element | undefined>(() => undefined);

  useEffect(() => {
    const rootElement = document.createElement("div");
    document.body.append(rootElement);
    setRootElement(rootElement);
    return () => {
      rootElement.remove();
      setRootElement(undefined);
    };
  }, []);

  useBodyClassName("ModalOpen", { enabled: visible });

  if (rootElement == null) {
    return null;
  }

  return (
    <Portal container={rootElement}>
      <View
        role="dialog"
        aria-modal={true}
        aria-hidden={!visible}
        // Use aria-labelledby only when content is rendered to associate the modal with its title for screen readers.
        aria-labelledby={visible && title != null ? titleId : undefined}
        style={[styles.container, !visible && styles.inert]}
      >
        <TransitionView style={styles.fill} enter={styles.overlayEnter} leave={styles.overlayLeave}>
          {visible ? <View style={styles.overlay} /> : null}
        </TransitionView>

        <Suspendable fallback={<LoadingView color={backgroundColor.accented} delay={0} />}>
          <TransitionView style={styles.fill} enter={styles.modalEnter} leave={styles.modalLeave}>
            {visible ? (
              <ResponsiveContainer style={styles.root} breakpoint={breakpoints.tiny}>
                {({ large, small }) => (
                  <FocusTrap
                    autoFocus={true}
                    focusLock={true}
                    returnFocus={true}
                    onEscapeKey={onPressClose}
                    style={styles.trap}
                  >
                    <ScrollView
                      style={styles.modalContainer}
                      contentContainerStyle={
                        large ? styles.modalContentContainer : styles.modalContentContainerSmall
                      }
                    >
                      {onPressClose != null ? (
                        <Pressable onPress={onPressClose} style={styles.pressableOverlay} />
                      ) : null}

                      <View style={[large ? styles.modal : styles.modalSmall, { maxWidth }]}>
                        <View style={styles.modalHeader}>
                          <View style={styles.modalIconTitle}>
                            {icon != null ? (
                              <Icon name={icon} size={large ? 40 : 32} color={colors[color][500]} />
                            ) : null}

                            {icon != null && title != null ? <Space height={12} /> : null}

                            {title != null ? (
                              <>
                                <Box direction="row" alignItems="center">
                                  <LakeHeading
                                    id={titleId}
                                    level={2}
                                    variant="h3"
                                    style={styles.title}
                                  >
                                    {title}
                                  </LakeHeading>

                                  {titleEnd != null ? (
                                    <>
                                      <Space width={12} />
                                      {titleEnd}
                                    </>
                                  ) : null}
                                </Box>

                                <Space height={12} />
                              </>
                            ) : null}
                          </View>

                          {onPressClose != null ? (
                            <LakeButton
                              style={styles.closeButton}
                              mode="tertiary"
                              onPress={onPressClose}
                              icon="lake-close"
                              ariaLabel={t("common.close")}
                            />
                          ) : null}
                        </View>

                        {typeof children === "function" ? children({ large, small }) : children}
                      </View>
                    </ScrollView>
                  </FocusTrap>
                )}
              </ResponsiveContainer>
            ) : null}
          </TransitionView>
        </Suspendable>
      </View>
    </Portal>
  );
};
