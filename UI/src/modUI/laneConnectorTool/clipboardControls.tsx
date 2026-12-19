import { trigger } from "cs2/api";
import { useLocalization } from "cs2/l10n";
import { Button } from "cs2/ui";
import { WidgetIdentifier } from "cs2/bindings";
import { DescriptionTooltipWithKeyBind } from "modUI/descriptionTooltipWithKeyBind/descriptionTooltipWithKeyBind";
import { ClipboardAction, LaneClipboardState, ModKeyBinds, UIBindingConstants, UIKeys } from "types/traffic";
import mod from "mod.json";
import styles from "./laneConnectorTool.module.scss";

interface Props {
  state: LaneClipboardState;
  bindings: ModKeyBinds;
}

export const ClipboardControls = ({ state, bindings }: Props) => {
  const { translate } = useLocalization();
  const { connections, message, rotations, orientation, enabled } = state;

  const action = (command: ClipboardAction, label: string, hint: string, key?: WidgetIdentifier, disabled = false) => (
    <DescriptionTooltipWithKeyBind
      title={translate(label)}
      description={translate(hint)}
      direction="right"
      keyBind={key}
      className={styles.clipboardCell}
    >
      <Button
        variant="flat"
        className={!enabled || disabled ? styles.disabledAction : styles.actionButton}
        type="button"
        disabled={!enabled || disabled}
        onClick={() => trigger(mod.id, UIBindingConstants.CLIPBOARD_ACTION, command)}
      >
        {translate(label)}
      </Button>
    </DescriptionTooltipWithKeyBind>
  );

  const showCount = !message || message === UIKeys.CLIPBOARD_COPIED ||
    message === UIKeys.CLIPBOARD_PREVIEW || message === UIKeys.CLIPBOARD_APPLIED;
  const count = connections === 0
    ? translate(UIKeys.CLIPBOARD_CLOSED)
    : translate(UIKeys.CLIPBOARD_COUNT) + " " + connections;
  const status = [message && translate(message), showCount && connections >= 0 && count]
    .filter(Boolean).join(" · ");

  return (
    <>
      {rotations > 0 ? (
        <>
          <div className={styles.clipboardRow}>
            {action(ClipboardAction.RotateLeft, UIKeys.CLIPBOARD_LEFT, UIKeys.CLIPBOARD_ROTATE_HINT, bindings?.rotateConnectionsLeft, rotations < 2)}
            <span className={styles.rotation}>{`${orientation}/${rotations}`}</span>
            {action(ClipboardAction.RotateRight, UIKeys.CLIPBOARD_RIGHT, UIKeys.CLIPBOARD_ROTATE_HINT, bindings?.rotateConnectionsRight, rotations < 2)}
          </div>
          <div className={styles.clipboardRow}>
            {action(ClipboardAction.Cancel, UIKeys.CLIPBOARD_CANCEL, UIKeys.CLIPBOARD_CANCEL_HINT)}
            {action(ClipboardAction.Apply, UIKeys.CLIPBOARD_APPLY, UIKeys.CLIPBOARD_APPLY_HINT, bindings?.applyConnections)}
          </div>
        </>
      ) : (
        <div className={styles.clipboardRow}>
          {action(ClipboardAction.Copy, UIKeys.CLIPBOARD_COPY, UIKeys.CLIPBOARD_COPY_HINT, bindings?.copyConnections)}
          {action(ClipboardAction.Paste, UIKeys.CLIPBOARD_PASTE, UIKeys.CLIPBOARD_PASTE_HINT, bindings?.pasteConnections, connections < 0)}
        </div>
      )}
      {status && <span className={rotations ? styles.preview : styles.status}>{status}</span>}
    </>
  );
}
