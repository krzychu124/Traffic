import { Button } from "cs2/ui";
import { DescriptionTooltipWithKeyBind } from "modUI/descriptionTooltipWithKeyBind/descriptionTooltipWithKeyBind";
import trafficIcon from "images/traffic_icon.svg";
import styles from "./unavailableToggle.module.scss";

export const UnavailableToggle = () => (
  <DescriptionTooltipWithKeyBind
    title="Traffic"
    description="The mod failed to load. Check the game notification panel, make sure you're using the latest version of the mod, and if you just enabled it or installed a new version, restart the game."
  >
    <Button src={trafficIcon} variant="floating" className={styles.toggle} />
  </DescriptionTooltipWithKeyBind>
);
