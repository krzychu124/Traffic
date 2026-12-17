import { PropsWithChildren, useMemo } from "react";
import { useLocalization } from "cs2/l10n";
import { BalloonDirection, BalloonUITarget } from "cs2/ui";
import { VanillaComponentsResolver } from "types/internal";
import { UIKeys } from "types/traffic";

interface Props {
  title: string | null;
  description: string | null;
  direction?: BalloonDirection;
  keyBind?: any;
  className?: string;
}

export const DescriptionTooltipWithKeyBind = ({
  title,
  description,
  direction = "right",
  keyBind,
  className,
  children
}: PropsWithChildren<Props>) => {
  const { DescriptionTooltip, LocalizedInputPath } = VanillaComponentsResolver.instance;
  const { translate } = useLocalization();
  const balloonTarget = useMemo<BalloonUITarget>(() => ({
    alignment: "center",
    cornerAlignment: "none",
    hideArrow: false,
    highlightUiElement: false,
    uiTag: '',
    direction
  }), [direction]);

  return (
    <DescriptionTooltip title={title}
                        description={description}
                        content={(keyBind?.binding && (
                            <p>
                              {translate(UIKeys.SHORTCUT)}
                              <strong>
                                <LocalizedInputPath
                                  group={keyBind.group}
                                  binding={keyBind.binding}
                                  gamepadType={0}
                                  keyboardLayout={0}
                                  short={""}
                                  modifiers={keyBind.modifiers}
                                  layoutMap={""}
                                />
                              </strong>
                            </p>)
                        )}
                        direction={direction}
                        balloonUiTarget={balloonTarget}
                        alignment="end"
    >
      <div className={className}>{children}</div>
    </DescriptionTooltip>
  )
}