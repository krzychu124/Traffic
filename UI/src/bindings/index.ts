import { bindValue } from "cs2/api";
import mod from "../../mod.json";
import { DebugData, UIBindingConstants, LaneClipboardState, SelectedIntersectionData, ModKeyBinds, OverlayMode, PriorityToolSetMode } from "types/traffic";
import { Entity } from "cs2/bindings";

export const modLoaded$ = bindValue<boolean>(mod.id, UIBindingConstants.MOD_LOADED, false);
export const debugTexts$ = bindValue<DebugData[]>(mod.id, UIBindingConstants.DEBUG_TEXTS, []);
export const isDebugVisible$ = bindValue<boolean>(mod.id, UIBindingConstants.IS_DEBUG, false);
export const selectedIntersection$ = bindValue<SelectedIntersectionData | null>(mod.id, UIBindingConstants.SELECTED_INTERSECTION, null);
export const loadingErrorsPresent$ = bindValue<boolean>(mod.id, UIBindingConstants.LOADING_ERRORS_PRESENT, false);
export const resetIntersectionsData$ = bindValue<Entity[]>(mod.id, UIBindingConstants.ERROR_AFFECTED_INTERSECTIONS, []);
export const currentToolMode$ = bindValue<PriorityToolSetMode>(mod.id, UIBindingConstants.CURRENT_TOOL_MODE, PriorityToolSetMode.None);
export const currentToolOverlayMode$ = bindValue<OverlayMode>(mod.id, UIBindingConstants.OVERLAY_MODE, OverlayMode.LaneGroup);
export const modKeyBindings$ = bindValue<ModKeyBinds>(mod.id, UIBindingConstants.KEY_BINDINGS, {} as ModKeyBinds);
export const laneClipboard$ = bindValue<LaneClipboardState | null>(mod.id, UIBindingConstants.CLIPBOARD, null);

export const vanillaToolbarScale$ = bindValue<number>("options", "toolbarScale", 1);
export const vanillaTextScale$ = bindValue<number>("options", "textScale", 1);
