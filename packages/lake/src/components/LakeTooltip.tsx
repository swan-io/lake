import { memo, ReactNode, Ref, useEffect, useImperativeHandle, useRef, useState } from "react";
import { StyleSheet, View, ViewProps } from "react-native";
import { match, P } from "ts-pattern";
import { colors, shadows, spacings } from "../constants/design";
import { useContextualLayer } from "../hooks/useContextualLayer";
import { useHover } from "../hooks/useHover";
import { isNotNullish, isNullishOrEmpty } from "../utils/nullish";
import { getRootElement } from "../utils/popper";
import { Box } from "./Box";
import { Icon, IconName } from "./Icon";
import { LakeText } from "./LakeText";
import { Portal } from "./Portal";
import { Polygon, Svg } from "./Svg";

const { matches: canHover } = window.matchMedia("(hover: hover)");

const styles = StyleSheet.create({
  root: {
    zIndex: 1000,
  },
  base: {
    position: "absolute",
    pointerEvents: "none",
  },
  content: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    backgroundColor: colors.gray[900],
    color: colors.gray.contrast,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: colors.gray[900],
    boxShadow: shadows.modal,
  },
  arrowBar: {
    paddingHorizontal: spacings[12],
  },
  arrowBarTop: {
    top: 1,
  },
  arrowBarBottom: {
    bottom: 1,
  },
  info: {
    flexGrow: 0,
  },
});

export type TooltipRef = {
  show: () => void;
  hide: () => void;
};

type Props = {
  ref?: Ref<TooltipRef>;
  children: ReactNode;
  content: ReactNode;
  describedBy?: string;
  matchReferenceWidth?: boolean;
  hideArrow?: boolean;
  onHide?: () => void;
  onShow?: () => void;
  placement?: "left" | "right" | "center";
  width?: number;
  maxWidth?: number;
  togglableOnFocus?: boolean;
  containerStyle?: ViewProps["style"];
  disabled?: boolean;
};

export const LakeTooltip = ({ ref, content, children, ...rest }: Props) => {
  if (isNullishOrEmpty(content)) {
    return children;
  }

  return (
    <Tooltip ref={ref} content={content} {...rest}>
      {children}
    </Tooltip>
  );
};

const Tooltip = memo(
  ({
    ref,
    children,
    content,
    describedBy,
    matchReferenceWidth = false,
    hideArrow = false,
    onHide,
    onShow,
    placement,
    width,
    maxWidth,
    togglableOnFocus = false,
    containerStyle,
    disabled = false,
  }: Props) => {
    const timeoutRef = useRef(0);
    const [visible, setVisible] = useState(false);

    const { referenceRef, contentRef, position } = useContextualLayer({
      placement,
      visible,
      matchReferenceWidth,
      withArrow: !hideArrow,
    });
    const rootElement = getRootElement(referenceRef.current as Element | null);

    useImperativeHandle(ref, () => ({
      show: () => setVisible(true),
      hide: () => setVisible(false),
    }));

    useHover(referenceRef, {
      disabled: !canHover,
      onHoverChange: nextVisible => {
        nextVisible ? onShow?.() : onHide?.();
        setVisible(nextVisible);
      },
    });

    useEffect(() => {
      const node = referenceRef.current;

      if (!(node instanceof Element)) {
        return;
      }

      const onFocus = (event: Event) => {
        event.preventDefault();
        setVisible(true);
      };

      const onBlur = (event: Event) => {
        event.preventDefault();
        const { target } = event;

        if (target instanceof Element && (node === target || node.contains(target))) {
          onHide?.();
          setVisible(false);
        }
      };

      const onPress = (event: Event) => {
        event.preventDefault();

        if (!canHover) {
          clearTimeout(timeoutRef.current);
          setVisible(true);

          timeoutRef.current = setTimeout(() => {
            setVisible(false);
          }, 1500) as unknown as number;
        }
      };

      const onActivate = (event: Event) => {
        const activated =
          event.type === "click" || (event instanceof KeyboardEvent && event.key === "Enter");

        if (activated && node.contains(document.activeElement)) {
          setVisible(true);
        }
      };

      if (togglableOnFocus) {
        node.addEventListener("focusin", onFocus);
        node.addEventListener("focusout", onBlur);
        node.addEventListener("click", onActivate);
        node.addEventListener("keydown", onActivate);
      }

      node.addEventListener("mousedown", onPress);

      return () => {
        if (togglableOnFocus) {
          node.removeEventListener("focusin", onFocus);
          node.removeEventListener("focusout", onBlur);
          node.removeEventListener("click", onActivate);
          node.removeEventListener("keydown", onActivate);
        }

        node.removeEventListener("mousedown", onPress);
      };
    }, [referenceRef, togglableOnFocus, onHide]);

    useEffect(() => {
      const node = referenceRef.current;

      if (!togglableOnFocus || !visible || disabled || !(node instanceof Element)) {
        return;
      }

      const onKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape" && node.contains(document.activeElement)) {
          event.stopPropagation();
          onHide?.();
          setVisible(false);
        }
      };

      document.addEventListener("keydown", onKeyDown, true);

      return () => {
        document.removeEventListener("keydown", onKeyDown, true);
      };
    }, [referenceRef, togglableOnFocus, visible, disabled, onHide]);

    useEffect(() => {
      return () => clearTimeout(timeoutRef.current);
    }, []);

    return (
      <>
        <View ref={referenceRef} style={containerStyle}>
          {children}
        </View>

        {isNotNullish(rootElement) && position.isSome() && !disabled && (
          <Portal container={rootElement}>
            <View style={[position.get().rootStyle, styles.root]}>
              <View
                ref={contentRef}
                role="tooltip"
                aria-describedby={describedBy}
                style={[styles.base, position.get().style]}
              >
                {position.get().verticalPosition === "bottom" ? (
                  <TooltipArrow
                    verticalPosition="bottom"
                    position={position.get().arrowPosition}
                    hideArrow={hideArrow}
                  />
                ) : null}

                <View style={[styles.content, { width, maxWidth }]}>
                  {typeof content === "string" || typeof content === "number" ? (
                    <LakeText align="center" color={colors.gray.contrast}>
                      {content}
                    </LakeText>
                  ) : (
                    content
                  )}
                </View>

                {position.get().verticalPosition === "top" ? (
                  <TooltipArrow
                    verticalPosition="top"
                    position={position.get().arrowPosition}
                    hideArrow={hideArrow}
                  />
                ) : null}
              </View>
            </View>
          </Portal>
        )}
      </>
    );
  },
);

type TooltipArrowProps = {
  verticalPosition: "top" | "bottom";
  position: "left" | "right" | number;
  hideArrow: boolean;
};

const TooltipArrow = ({ verticalPosition, position, hideArrow }: TooltipArrowProps) => {
  const { polygonPoints, top, bottom } =
    verticalPosition === "top"
      ? { polygonPoints: "8 8 16 0 0 0", top: undefined, bottom: 1 }
      : { polygonPoints: "8 0 16 8 0 8", top: 1, bottom: undefined };

  const { justifyContent, left } = match(position)
    .with("left", () => ({ justifyContent: "start" as const, left: undefined }))
    .with("right", () => ({ justifyContent: "end" as const, left: undefined }))
    .with(P.number, value => ({ justifyContent: "center" as const, left: value }))
    .exhaustive();

  return (
    <Box
      direction="row"
      justifyContent={justifyContent}
      style={[styles.arrowBar, styles.arrowBarBottom, { top, bottom, left }]}
    >
      <Svg width={16} height={8} viewBox="0 0 16 8">
        <Polygon points={polygonPoints} fill={hideArrow ? "transparent" : colors.gray[900]} />
      </Svg>
    </Box>
  );
};

export const InformationTooltip = ({
  ref,
  text,
  placement = "center",
  icon = "info-regular",
  iconSize = 24,
  focusable = false,
  width = 300,
}: {
  ref?: Ref<TooltipRef>;
  text: string;
  placement?: Props["placement"];
  icon?: IconName;
  iconSize?: number;
  focusable?: boolean;
  width?: number;
}) => (
  <LakeTooltip
    ref={ref}
    describedBy="copy"
    placement={placement}
    togglableOnFocus={true}
    width={width}
    content={text}
  >
    <View
      style={styles.info}
      role={focusable ? "img" : undefined}
      tabIndex={focusable ? 0 : undefined}
      aria-label={focusable ? text : undefined}
    >
      <Icon name={icon} size={iconSize} color={colors.gray[900]} />
    </View>
  </LakeTooltip>
);
