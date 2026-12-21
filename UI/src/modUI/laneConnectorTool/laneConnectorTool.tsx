import { useRef, useCallback, useMemo, CSSProperties } from "react";
import classNames from "classnames";
import { Button } from "cs2/ui";
import { useValue, trigger } from "cs2/api";
import { useLocalization } from "cs2/l10n";
import { DescriptionTooltipWithKeyBind } from "modUI/descriptionTooltipWithKeyBind/descriptionTooltipWithKeyBind";
import { laneClipboard$, selectedIntersection$, modKeyBindings$ } from "bindings";
import { ClipboardControls } from "./clipboardControls";
import { UIBindingConstants, ActionOverlayPreview, UIKeys, ModKeyBinds } from "types/traffic";
import { SimplePanel } from "components/simplePanel";
import { useToolActions } from "modUI/laneConnectorTool/helpers/useToolActions";
import { useElementPosition } from "helpers/useElementPosition";
import mod from "mod.json";
import styles from 'modUI/laneConnectorTool/laneConnectorTool.module.scss';

interface Props {
  isEditor?: boolean;
  onOpenLoadingResults?: () => void;
  showLoadingErrorsButton?: boolean;
}

export const LaneConnectorTool = ({ isEditor, showLoadingErrorsButton, onOpenLoadingResults }: Props) => {
  const selected = useValue(selectedIntersection$);
  const isSelected = useMemo(() => (selected?.entity.index || 0) > 0, [selected])
  const panel = useRef<HTMLDivElement | null>(null);

  const { translate } = useLocalization();
  const clipboard = useValue(laneClipboard$);
  const previewing = (clipboard?.rotations ?? 0) > 0;
  const height = isSelected ? 320 : 250;
  const positionStyle: Partial<CSSProperties> = useElementPosition(height, isEditor ? 75 : 100, isEditor ? 80 : 55, !isEditor);
  const keyBindings = useValue<ModKeyBinds>(modKeyBindings$);

  const {
    handleEnterButton,
    handleLeaveButton,
  } = useToolActions();

  const confirmActivePreview = useCallback(() => {
    trigger(mod.id, UIBindingConstants.APPLY_TOOL_ACTION_PREVIEW)
  }, []);

  return (
    <SimplePanel
      className={classNames(styles.panel, { [styles.withIssues]: showLoadingErrorsButton })}
      style={positionStyle}
      header={(<>
        <span className={styles.title}>{translate(UIKeys.LANE_CONNECTOR_TOOL)}</span>
      </>)}
    >
      <div ref={panel}>
          {!isSelected && (
            <>
              <span className={styles.selectIntersectionMessage}>{translate(UIKeys.SELECT_INTERSECTION)}</span>
            </>
          )}
          {isSelected && clipboard && <ClipboardControls state={clipboard} bindings={keyBindings} />}
          {isSelected && !previewing && (
            <>
              <DescriptionTooltipWithKeyBind
                title={translate(UIKeys.REMOVE_ALL_CONNECTIONS_TOOLTIP_TITLE, 'Remove Intersection Connections')}
                description={translate(UIKeys.REMOVE_ALL_CONNECTIONS_TOOLTIP_MESSAGE)}
                direction="right"
                keyBind={keyBindings?.removeAllConnections}
                className={styles.actionButtonContainer}
              >
                <Button variant="flat"
                        className={styles.actionButton}
                        onMouseEnter={() => handleEnterButton(ActionOverlayPreview.RemoveAllConnections)}
                        onMouseLeave={handleLeaveButton}
                        onClick={confirmActivePreview}
                        type="button"
                >
                  {translate(UIKeys.REMOVE_ALL_CONNECTIONS)}
                </Button>
              </DescriptionTooltipWithKeyBind>
              <DescriptionTooltipWithKeyBind
                title={translate(UIKeys.REMOVE_U_TURNS_TOOLTIP_TITLE, 'Remove U-Turns')}
                description={translate(UIKeys.REMOVE_U_TURNS_TOOLTIP_MESSAGE)}
                direction="right"
                keyBind={keyBindings?.removeUTurns}
                className={styles.actionButtonContainer}
              >
                <Button variant="flat"
                        className={styles.actionButton}
                        onMouseEnter={() => handleEnterButton(ActionOverlayPreview.RemoveUTurns)}
                        onMouseLeave={handleLeaveButton}
                        onClick={confirmActivePreview}
                        type="button"
                >
                  {translate(UIKeys.REMOVE_U_TURNS)}
                </Button>
              </DescriptionTooltipWithKeyBind>
              <DescriptionTooltipWithKeyBind
                title={translate(UIKeys.REMOVE_UNSAFE_TOOLTIP_TITLE, 'Unsafe Lane')}
                description={translate(UIKeys.REMOVE_UNSAFE_TOOLTIP_MESSAGE)}
                direction="right"
                keyBind={keyBindings?.removeUnsafe}
                className={styles.actionButtonContainer}
              >
                <Button variant="flat"
                        className={styles.actionButton}
                        onMouseEnter={() => handleEnterButton(ActionOverlayPreview.RemoveUnsafe)}
                        onMouseLeave={handleLeaveButton}
                        onClick={confirmActivePreview}
                        type="button"
                >
                    {translate(UIKeys.REMOVE_UNSAFE)}
                </Button>
              </DescriptionTooltipWithKeyBind>
              <DescriptionTooltipWithKeyBind
                title={translate(UIKeys.RESET_TO_VANILLA_TOOLTIP_TITLE, 'Reset to Vanilla')}
                description={translate(UIKeys.RESET_TO_VANILLA_TOOLTIP_MESSAGE)}
                direction="right"
                keyBind={keyBindings?.resetDefaults}
                className={styles.actionButtonContainer}
              >
                <Button variant="flat"
                        className={styles.actionButton}
                        onMouseEnter={() => handleEnterButton(ActionOverlayPreview.ResetToVanilla)}
                        onMouseLeave={handleLeaveButton}
                        onClick={confirmActivePreview}
                        type="button"
                >
                  {translate(UIKeys.RESET_TO_VANILLA)}
                </Button>
              </DescriptionTooltipWithKeyBind>
            </>
          )}
          {!isSelected &&
           showLoadingErrorsButton &&
           onOpenLoadingResults && (
             <div className={styles.loadingErrors}>
               <p className={styles.loadingErrorsMessage}>The mod data has been loaded with errors</p>
               <Button variant="flat"
                       className={styles.actionLoadingResultsButton}
                       onClick={onOpenLoadingResults}
                       type="button"
               >
                 {translate("Show data loading results", "Show data loading results")}
               </Button>
             </div>
           )
          }
      </div>
    </SimplePanel>
  );
}
