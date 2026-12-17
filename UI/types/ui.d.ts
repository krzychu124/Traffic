declare module "cs2/ui" {
  import { CSSProperties, HTMLAttributes, PropsWithChildren, ReactElement, ReactNode, Ref, RefObject } from 'react';
  
  export interface RefReactElement<T = any, P = any> extends ReactElement<P> {
  	ref?: Ref<T>;
  }
  export interface TransitionStyles {
  	base?: string;
  	enter?: string;
  	enterActive?: string;
  	exit?: string;
  	exitActive?: string;
  }
  export interface ClassProps {
  	className?: string;
  }
  export type BalloonDirection = "up" | "down" | "left" | "right";
  export type BalloonAlignment = "start" | "center" | "end";
  export type CornerAlignment = "none" | "topLeft" | "topRight" | "bottomLeft" | "bottomRight";
  export interface BalloonTheme extends TransitionStyles {
  	balloon: string;
  	bounds: string;
  	container: string;
  	arrow: string;
  	content: string;
  	hidden: string;
  	up: string;
  	down: string;
  	left: string;
  	right: string;
  	start: string;
  	center: string;
  	end: string;
  }
  export interface BalloonUITarget {
  	uiTag: string;
  	direction: BalloonDirection;
  	alignment: BalloonAlignment;
  	cornerAlignment: CornerAlignment;
  	hideArrow: boolean;
  	highlightUiElement: boolean;
  }
  export interface TooltipProps extends ClassProps {
  	tooltip: ReactNode;
  	disabled?: boolean;
  	delayTime?: number;
  	forceVisible?: boolean;
  	hideOnInteraction?: boolean;
  	theme?: Partial<BalloonTheme>;
  	direction?: BalloonDirection;
  	alignment?: BalloonAlignment;
  	children: RefReactElement;
  	balloonUiTarget?: BalloonUITarget;
  	anchorElRef?: RefObject<HTMLElement>;
  }
  export export const Tooltip: import("react").MemoExoticComponent<(props: TooltipProps & {
  	children?: ReactNode;
  } & import("react").RefAttributes<HTMLElement>) => import("react").ReactElement<any, string | import("react").JSXElementConstructor<any>> | null>;
  export class FocusSymbol {
  	readonly debugName: string;
  	readonly r: number;
  	constructor(debugName: string);
  	toString(): string;
  }
  export const FOCUS_DISABLED: FocusSymbol;
  export const FOCUS_AUTO: FocusSymbol;
  export type FocusKey = typeof FOCUS_DISABLED | typeof FOCUS_AUTO | UniqueFocusKey;
  export type UniqueFocusKey = FocusSymbol | string | number;
  export interface PanelTheme extends PanelTitleBarTheme {
  	panel: string;
  	header: string;
  	content: string;
  	footer: string;
  	floatingHint?: string;
  	tooltipHint?: string;
  }
  export interface PanelTitleBarTheme {
  	titleBar: string;
  	title: string;
  	icon: string;
  	iconSpace: string;
  	closeButton: string;
  	closeIcon: string;
  	toggle: string;
  	toggleIcon: string;
  	toggleIconExpanded: string;
  }
  export interface DialogStackProps {
  	showDialog: (dialog: ReactNode) => void;
  	closeAll: () => void;
  }
  export export const DialogStack: import("react").Context<DialogStackProps>;
  export interface DialogContextProps {
  	onClose: () => void;
  }
  export export const DialogContext: import("react").Context<DialogContextProps>;
  export export const DialogRenderer: ({ children }: PropsWithChildren) => JSX.Element;
  export interface Typed<T extends string> {
  	__Type: T;
  }
  export type TypeFromMap<T extends Record<string, any>> = {
  	[K in keyof T]: K extends string ? T[K] & Typed<K> : never;
  }[keyof T];
  export enum Unit {
  	Integer = "integer",
  	IntegerRounded = "integerRounded",
  	IntegerPerMonth = "integerPerMonth",
  	IntegerPerHour = "integerPerHour",
  	FloatSingleFraction = "floatSingleFraction",
  	FloatTwoFractions = "floatTwoFractions",
  	FloatThreeFractions = "floatThreeFractions",
  	Percentage = "percentage",
  	PercentageSingleFraction = "percentageSingleFraction",
  	PercentagePrecise = "percentagePrecise",
  	Angle = "angle",
  	Length = "length",
  	Area = "area",
  	Volume = "volume",
  	VolumePerMonth = "volumePerMonth",
  	Weight = "weight",
  	WeightPerCell = "weightPerCell",
  	WeightPerMonth = "weightPerMonth",
  	Power = "power",
  	Energy = "energy",
  	DataRate = "dataRate",
  	DataBytes = "dataBytes",
  	DataMegabytes = "dataMegabytes",
  	Money = "money",
  	MoneyPerCell = "moneyPerCell",
  	MoneyPerMonth = "moneyPerMonth",
  	MoneyPerHour = "moneyPerHour",
  	MoneyPerDistance = "moneyPerDistance",
  	MoneyPerDistancePerMonth = "moneyPerDistancePerMonth",
  	BodiesPerMonth = "bodiesPerMonth",
  	XP = "xp",
  	Temperature = "temperature",
  	TemperaturePrecise = "temperaturePrecise",
  	NetElevation = "netElevation",
  	ScreenFrequency = "screenFrequency",
  	Height = "height",
  	Custom = "custom",
  	DurationSeconds = "durationSeconds"
  }
  export enum LocElementType {
  	Bounds = "Game.UI.Localization.LocalizedBounds",
  	Fraction = "Game.UI.Localization.LocalizedFraction",
  	Number = "Game.UI.Localization.LocalizedNumber",
  	String = "Game.UI.Localization.LocalizedString"
  }
  export interface LocElements {
  	[LocElementType.Bounds]: LocalizedBounds;
  	[LocElementType.Fraction]: LocalizedFraction;
  	[LocElementType.Number]: LocalizedNumber;
  	[LocElementType.String]: LocalizedString;
  }
  export type LocElement = TypeFromMap<LocElements>;
  export interface LocalizedBounds {
  	min: number;
  	max: number;
  	unit?: Unit;
  }
  export interface LocalizedFraction {
  	value: number;
  	total: number;
  	unit?: Unit;
  }
  export interface LocalizedNumber {
  	value: number;
  	unit?: Unit;
  	signed: boolean;
  }
  export interface LocalizedString {
  	id: string | null;
  	value: string | null;
  	args: Record<string, LocElement> | null;
  }
  export interface Number2 {
  	readonly x: number;
  	readonly y: number;
  }
  export interface ConfirmationDialogProps extends PropsWithChildren {
  	title?: ReactNode;
  	message?: ReactNode;
  	details?: string;
  	confirm?: ReactNode;
  	cancel?: ReactNode;
  	disabled?: boolean;
  	disableContinue?: boolean;
  	onConfirm: (dismiss: boolean) => void;
  	onCancel?: () => void;
  	dismissible?: boolean;
  	cancellable?: boolean;
  	zIndex?: number;
  	multiline?: boolean;
  }
  export const UITriggeredConfirmationDialog: React.FC<ConfirmationDialogProps>;
  export enum UISound {
  	selectItem = "select-item",
  	dragSlider = "drag-slider",
  	hoverItem = "hover-item",
  	expandPanel = "expand-panel",
  	grabSlider = "grabSlider",
  	selectDropdown = "select-dropdown",
  	selectToggle = "select-toggle",
  	focusInputField = "focus-input-field",
  	signatureBuildingEvent = "signature-building-event",
  	bulldoze = "bulldoze",
  	bulldozeEnd = "bulldoze-end",
  	relocateBuilding = "relocate-building",
  	mapTilePurchaseMode = "map-tile-purchase-mode",
  	mapTilePurchaseModeEnd = "map-tile-purchase-mode-end",
  	xpEvent = "xp-event",
  	milestoneEvent = "milestone-event",
  	economy = "economy",
  	chirpEvent = "chirp-event",
  	likeChirp = "like-chirp",
  	chirper = "chirper",
  	purchase = "purchase",
  	enableBuilding = "enable-building",
  	disableBuilding = "disable-building",
  	pauseSimulation = "pause-simulation",
  	resumeSimulation = "resume-simulation",
  	simulationSpeed1 = "simulation-speed-1",
  	simulationSpeed2 = "simulation-speed-2",
  	simulationSpeed3 = "simulation-speed-3",
  	togglePolicy = "toggle-policy",
  	takeLoan = "take-loan",
  	removeItem = "remove-item",
  	toggleInfoMode = "toggle-info-mode",
  	takePhoto = "take-photo",
  	tutorialTriggerCompleteEvent = "tutorial-trigger-complete-event",
  	selectRadioNetwork = "select-radio-network",
  	selectRadioStation = "select-radio-station",
  	generateRandomName = "generate-random-name",
  	decreaseElevation = "decrease-elevation",
  	increaseElevation = "increase-elevation",
  	selectPreviousItem = "select-previous-item",
  	selectNextItem = "select-next-item",
  	openPanel = "open-panel",
  	closePanel = "close-panel",
  	openMenu = "open-menu",
  	closeMenu = "close-menu",
  	clickDisableButton = "click-disable-button"
  }
  export type Action = () => void | boolean;
  export type Action1D = (value: number) => void | boolean;
  export type Action2D = (value: Number2) => void | boolean;
  export interface InputActionsDefinition {
  	"Step Value": Action1D;
  	"Radial focus": Action2D;
  	"Move Horizontal": Action1D;
  	"Change Slider Value": Action1D;
  	"Change Tool Option": Action1D;
  	"Change Value": Action1D;
  	"Change Line Schedule": Action1D;
  	"Select Popup Button": Action1D;
  	"Move Vertical": Action1D;
  	"Switch Radio Station": Action1D;
  	"Scroll Vertical": Action1D;
  	"Scroll Assets": Action1D;
  	"Select": Action;
  	"Purchase Dev Tree Node": Action;
  	"Select Chirp Sender": Action;
  	"Save Game": Action;
  	"Overwrite Save": Action;
  	"Confirm": Action;
  	"Expand Group": Action;
  	"Collapse Group": Action;
  	"Select Route": Action;
  	"Remove Operating District": Action;
  	"Upgrades Menu": Action;
  	"Upgrades Menu Secondary": Action;
  	"Purchase Map Tile": Action;
  	"Unfollow Citizen": Action;
  	"Like Chirp": Action;
  	"Unlike Chirp": Action;
  	"Enable Info Mode": Action;
  	"Disable Info Mode": Action;
  	"Toggle Tool Color Picker": Action;
  	"Cinematic Mode": Action;
  	"Photo Mode": Action;
  	"Focus Citizen": Action;
  	"Unfocus Citizen": Action;
  	"Focus Line Panel": Action;
  	"Focus Occupants Panel": Action;
  	"Focus Info Panel": Action;
  	"Quaternary Action": Action;
  	"Close": Action;
  	"Back": Action;
  	"Leave Underground Mode": Action;
  	"Leave Info View": Action;
  	"Leave Map Tile View": Action;
  	"Jump Section": Action1D;
  	"Switch Tab": Action1D;
  	"Switch Option Section": Action1D;
  	"Switch DLC": Action1D;
  	"Switch Ordering": Action1D;
  	"Switch Radio Network": Action1D;
  	"Change Time Scale": Action1D;
  	"Switch Page": Action1D;
  	"Default Tool": Action;
  	"Default Tool UI": Action;
  	"Tool Options": Action;
  	"Switch Toolmode": Action;
  	"Toggle Snapping": Action;
  	"Toggle Contour Lines": Action;
  	"Switch Parallel Side": Action;
  	"Mirror Placement": Action;
  	"Capture Keyframe": Action;
  	"Reset Property": Action;
  	"Toggle Property": Action;
  	"Previous Tutorial Phase": Action;
  	"Continue Tutorial": Action;
  	"Finish Tutorial": Action;
  	"Close Tutorial": Action;
  	"Focus Tutorial List": Action;
  	"Start Next Tutorial": Action;
  	"Pause Simulation": Action;
  	"Resume Simulation": Action;
  	"Switch Speed": Action;
  	"Speed 1": Action;
  	"Speed 2": Action;
  	"Speed 3": Action;
  	"Speed mode on": Action;
  	"Speed mode off": Action;
  	"Speed up": Action;
  	"Speed down": Action;
  	"Bulldozer": Action;
  	"Exit Underground Mode": Action;
  	"Enter Underground Mode": Action;
  	"Increase Elevation": Action;
  	"Decrease Elevation": Action;
  	"Change Elevation": Action1D;
  	"Advisor": Action;
  	"Quicksave": Action;
  	"Quickload": Action;
  	"Focus Selected Object": Action;
  	"Hide UI": Action;
  	"Map Tile Purchase Panel": Action;
  	"Info View": Action;
  	"Progression Panel": Action;
  	"Economy Panel": Action;
  	"City Information Panel": Action;
  	"Statistic Panel": Action;
  	"Toggle Global Contour Lines": Action;
  	"Transportation Overview Panel": Action;
  	"Notification Panel": Action;
  	"Chirper Panel": Action;
  	"Lifepath Panel": Action;
  	"Universal Mod Panel": Action;
  	"Event Journal Panel": Action;
  	"Radio Panel": Action;
  	"Photo Mode Panel": Action;
  	"Take Photo": Action;
  	"Relocate Selected Object": Action;
  	"Toggle Selected Object Active": Action;
  	"Delete Selected Object": Action;
  	"Toggle Selected Object Emptying": Action;
  	"Toggle Selected Lot Edit": Action;
  	"Toggle Follow Selected Citizen": Action;
  	"Toggle Traffic Routes": Action;
  	"Pause Menu": Action;
  	"Load Game": Action;
  	"Start Game": Action;
  	"Save Options": Action;
  	"Switch User": Action;
  	"Unset Binding": Action;
  	"Reset Binding": Action;
  	"Switch Savegame Location": Action1D;
  	"Show Advanced": Action;
  	"Hide Advanced": Action;
  	"Select Directory": Action;
  	"Search Options": Action;
  	"Clear Search": Action;
  	"Credit Speed": Action1D;
  	"Debug UI": Action;
  	"Debug Prefab Tool": Action;
  	"Debug Change Field": Action1D;
  	"Debug Multiplier": Action1D;
  }
  export type InputAction = keyof InputActionsDefinition;
  export type InputActionRequest = {
  	action: InputAction;
  	actionContext?: string;
  };
  export interface ButtonTheme {
  	button: string;
  	hint: string;
  }
  export interface ButtonSounds {
  	select?: UISound | string | null;
  	hover?: UISound | string | null;
  	focus?: UISound | string | null;
  }
  export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement | HTMLDivElement> {
  	focusKey?: FocusKey;
  	debugName?: string;
  	selected?: boolean;
  	theme?: Partial<ButtonTheme>;
  	sounds?: ButtonSounds | null;
  	selectAction?: InputAction;
  	selectSound?: UISound | string | null;
  	tooltipLabel?: ReactNode;
  	disableHint?: boolean;
  	/** When the button is clicked or the SELECT button on a gamepad is pressed */
  	onSelect?: () => void;
  	as?: "button" | "div";
  	hintAction?: InputAction;
  	actionContext?: string;
  	forceHint?: boolean;
  	shortcut?: InputAction | InputActionRequest;
  	allowFocusableChildren?: boolean;
  }
  export interface IconButtonTheme extends ButtonTheme {
  	icon: string;
  }
  export interface IconButtonProps extends ButtonProps {
  	src: string;
  	tinted?: boolean;
  	theme?: Partial<IconButtonTheme>;
  }
  export interface LabeledIconButtonTheme extends IconButtonTheme {
  	label: string;
  }
  export interface LabeledIconButtonProps extends IconButtonProps {
  	theme: Partial<LabeledIconButtonTheme>;
  }
  type ButtonTheme$1 = Partial<LabeledIconButtonTheme>;
  type ButtonProps$1 = ButtonProps & Partial<LabeledIconButtonProps> & {
  	variant?: "flat" | "primary" | "round" | "menu" | "icon" | "floating" | "text" | "default";
  	theme?: ButtonTheme$1;
  };
  export export const Button: (props: ButtonProps$1) => JSX.Element;
  export export const MenuButton: (props: Partial<LabeledIconButtonProps>) => JSX.Element;
  export export const FloatingButton: (props: Partial<IconButtonProps>) => JSX.Element;
  export type AnchoredPopupAlignment = "left" | "right";
  export interface DropdownTheme extends DropdownToggleTheme, DropdownMenuTheme, DropdownItemTheme {
  }
  export interface DropdownToggleTheme {
  	dropdownToggle: string;
  	label: string;
  	indicator?: string;
  	hiddenIcon?: string;
  	visibleIcon?: string;
  }
  export interface DropdownMenuTheme {
  	dropdownPopup: string;
  	dropdownMenu: string;
  	scrollable: string;
  }
  export interface DropdownItemTheme {
  	dropdownItem: string;
  	icon?: string;
  }
  export interface DropdownProps {
  	focusKey?: FocusKey;
  	initialFocused?: UniqueFocusKey | null;
  	theme?: Partial<DropdownTheme>;
  	content: ReactNode;
  	alignment?: AnchoredPopupAlignment;
  	onToggle?: (visible: boolean) => void;
  }
  export export const Dropdown: ({ focusKey, initialFocused, theme: partialTheme, content, alignment, children, onToggle }: PropsWithChildren<DropdownProps>) => JSX.Element;
  export interface DropdownToggleProps extends DropdownToggleBaseProps, ClassProps {
  	theme?: DropdownToggleTheme;
  	openIconComponent?: ReactNode;
  	closeIconComponent?: ReactNode;
  }
  export export const DropdownToggle: ({ theme, openIconComponent, closeIconComponent, children, ...props }: PropsWithChildren<DropdownToggleProps>) => JSX.Element;
  export interface DropdownToggleBaseProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  	tooltip?: ReactNode;
  	showHint?: boolean;
  	theme?: Partial<DropdownToggleTheme>;
  	buttonTheme?: ButtonProps$1["theme"];
  	sounds?: ButtonSounds | null;
  	selectSound?: UISound | string | null;
  	tooltipLabel?: ReactNode;
  }
  export interface DropdownItem<T> {
  	value: T;
  	displayName: LocElement;
  	tooltip?: LocElement;
  	icon?: string;
  	iconTint?: string;
  	disabled?: boolean;
  }
  export interface DropdownItemProps<T> extends ClassProps, Partial<Omit<DropdownItem<T>, "displayName">> {
  	value: T;
  	focusKey?: FocusKey;
  	selected?: boolean;
  	hasIcons?: boolean;
  	theme?: DropdownItemTheme;
  	sounds?: ButtonSounds | null;
  	closeOnSelect?: boolean;
  	/**
  	 * Called when the user selects this item.
  	 * The provided callback will not be invoked if this item is already selected.
  	 */
  	onChange?: (value: T) => void;
  	/** Called when the user clicks this item while it was already selected. */
  	onToggleSelected?: (value: T) => void;
  }
  /**
   * Used to select between a number of mutually exclusive values.
   * When one item is selected, the other items in the menu cease to be selected.
   *
   * Values can be integers, enums, strings or any other object that can be compared with `===`.
   *
   * When the item is clicked, the dropdown menu is automatically hidden.
   */
  export function DropdownItem$1<T>({ focusKey, value, disabled, icon, iconTint, selected, hasIcons, theme, sounds, className, onChange, onToggleSelected, closeOnSelect, tooltip, children }: PropsWithChildren<DropdownItemProps<T>>): JSX.Element;
  export interface TransitionSounds {
  	enter?: UISound | string | null;
  	exit?: UISound | string | null;
  }
  export type LocReactNode = JSX.Element | string;
  export interface PanelProps extends HTMLAttributes<HTMLDivElement> {
  	focusKey?: FocusKey;
  	header?: ReactNode;
  	footer?: ReactNode;
  	theme?: Partial<PanelTheme>;
  	transition?: TransitionStyles | null;
  	transitionSounds?: TransitionSounds | null;
  	contentClassName?: string;
  	onClose?: () => void;
  	allowFocusExit?: boolean;
  	hintClassName?: string;
  	showCloseHint?: boolean | InputAction;
  	unfocusedHintAction?: InputAction;
  	footerHintAsTooltip?: boolean;
  	backActionOverride?: InputAction;
  	actionContext?: string;
  	allowLooping?: boolean;
  }
  export interface DraggablePanelProps extends PanelProps {
  	initialPosition?: Number2;
  }
  export interface InfoSectionProps extends ClassProps {
  	focusKey?: FocusKey;
  	tooltip?: ReactNode;
  	disableFocus?: boolean;
  }
  export const InfoSection: ({ focusKey, tooltip, disableFocus, className, children }: PropsWithChildren<InfoSectionProps>) => JSX.Element;
  export interface InfoSectionFoldoutProps extends InfoSectionProps {
  	header?: ReactNode;
  	initialExpanded?: boolean;
  	expandFromContent?: boolean;
  	onToggleExpanded?: (expanded: boolean) => void;
  }
  export const InfoSectionFoldout: ({ header, initialExpanded, expandFromContent, focusKey, tooltip, disableFocus, className, onToggleExpanded, children }: PropsWithChildren<InfoSectionFoldoutProps>) => JSX.Element;
  export interface InfoRowProps extends ClassProps {
  	icon?: string;
  	left?: ReactNode;
  	center?: ReactNode;
  	right?: ReactNode;
  	tooltip?: ReactNode;
  	link?: ReactNode;
  	uppercase?: boolean;
  	subRow?: boolean;
  	subRowDimmed?: boolean;
  	disableFocus?: boolean;
  	noShrinkRight?: boolean;
  	justifyLeft?: boolean;
  }
  export const InfoRow: ({ icon, left, center, right, tooltip, link, uppercase, subRow, subRowDimmed, disableFocus, className, noShrinkRight, justifyLeft }: InfoRowProps) => JSX.Element;
  export interface SimplePanelProps extends PanelProps {
  	draggable?: false | undefined;
  }
  interface DraggablePanelProps$1 extends DraggablePanelProps {
  	draggable: true;
  }
  type PanelProps$1 = SimplePanelProps | DraggablePanelProps$1;
  export export const Panel: (props: PropsWithChildren<PanelProps$1>) => JSX.Element;
  export interface IconProps {
  	src: string;
  	tinted?: boolean | string;
  	className?: string;
  	children?: ReactNode;
  }
  export export const Icon: ({ tinted, className, src, children }: IconProps) => JSX.Element;
  export const PortalContainerProvider: ({ children }: {
  	children: RefReactElement<HTMLElement>;
  }) => JSX.Element;
  export function usePortalContainer(): HTMLElement;
  export interface IPortal {
  	({ children }: PropsWithChildren): React.ReactPortal;
  	usePortalContainer: typeof usePortalContainer;
  	ContainerProvider: typeof PortalContainerProvider;
  }
  export export const Portal: IPortal;
  export interface AutoScrollSettings {
  	speed: number;
  	delay: number;
  	repeat: boolean;
  	minOverflow: number;
  }
  export interface ScrollControllerCallback {
  	container: null | HTMLDivElement;
  	scrollTo(x: number, y: number): void;
  	scrollBy(x: number, y: number): void;
  	smoothScrollTo(x: number, y: number): void;
  	scrollIntoView(element: Element): void;
  }
  export class ScrollController {
  	private _callback;
  	scrollTo(x: number, y: number): void;
  	scrollBy(x: number, y: number): void;
  	smoothScrollTo(x: number, y: number): void;
  	scrollIntoView(element: Element): void;
  	get container(): HTMLDivElement | null | undefined;
  	_attachCallback(callback: ScrollControllerCallback): void;
  	_detachCallback(callback: ScrollControllerCallback): void;
  }
  export interface ScrollableProps {
  	horizontal?: boolean;
  	vertical?: boolean;
  	trackVisibility?: "always" | "scrollable" | "reserve";
  	overshootX?: number;
  	overshootY?: number;
  	smooth?: boolean;
  	controller?: ScrollController;
  	className?: string;
  	style?: CSSProperties;
  	onScroll?: () => void;
  	onOverflowX?: (overflow: boolean) => void;
  	onOverflowY?: (overflow: boolean) => void;
  	autoScroll?: boolean;
  	autoScrollSettings?: AutoScrollSettings;
  	useNewStyle?: boolean;
  }
  export export const Scrollable: (props: ScrollableProps & {
  	children?: import("react").ReactNode;
  } & import("react").RefAttributes<HTMLDivElement>) => import("react").ReactElement<any, string | import("react").JSXElementConstructor<any>> | null;
  export enum ParagraphStyle {
  	None = 0,
  	Heading1 = 1,
  	Heading2 = 2,
  	Heading3 = 3,
  	Heading4 = 4,
  	Heading5 = 5,
  	Heading6 = 6,
  	ListItem = 7
  }
  export type FormattedTextRenderResult = {
  	node: ReactNode;
  	style: ParagraphStyle;
  	images: string[];
  };
  export interface FormattedTextRenderer {
  	render(str: string): FormattedTextRenderResult;
  }
  export interface FormattedTextTheme {
  	p: string;
  	h1: string;
  	h2: string;
  	h3: string;
  	h4: string;
  	h5: string;
  	h6: string;
  	link: string;
  	listItem: string;
  }
  export interface FormattedTextProps extends HTMLAttributes<HTMLParagraphElement> {
  	focusKey?: FocusKey;
  	text?: LocReactNode;
  	theme?: Partial<FormattedTextTheme>;
  	renderer?: FormattedTextRenderer;
  	onLinkSelect?: (data: string) => void;
  	selectAction?: InputAction;
  	nonInline?: boolean;
  }
  export export const FormattedText: ({ focusKey, text, theme: partialTheme, renderer, className, onLinkSelect, selectAction, nonInline, ...props }: FormattedTextProps) => JSX.Element;
  export interface FormattedParagraphsTheme extends FormattedTextTheme {
  	paragraphs: string;
  }
  export interface FormattedParagraphsProps extends HTMLAttributes<HTMLDivElement> {
  	focusKey?: FocusKey;
  	/** @deprecated */
  	text?: string | string[];
  	theme?: Partial<FormattedParagraphsTheme>;
  	renderer?: FormattedTextRenderer;
  	onLinkSelect?: (data: string) => void;
  	selectAction?: InputAction;
  	maxLineLength?: number;
  	splitLineLength?: number;
  	nonInline?: boolean;
  }
  export export const FormattedParagraphs: ({ focusKey, text, theme: partialTheme, renderer, className, children, onLinkSelect, selectAction, nonInline, maxLineLength, splitLineLength, ...props }: PropsWithChildren<FormattedParagraphsProps>) => JSX.Element;
  export export class MarkdownRenderer implements FormattedTextRenderer {
  	render(str: string): FormattedTextRenderResult;
  }
  export type LinkRenderer = (data: string, text: ReactNode[], key?: string | number | null | undefined) => ReactNode | undefined;
  export export class MarkupRenderer implements FormattedTextRenderer {
  	private linkRenderer?;
  	constructor(linkRenderer?: LinkRenderer | undefined);
  	render(str: string): FormattedTextRenderResult;
  }
  // https://coherent-labs.com/Documentation/cpp-gameface/d1/dea/shape_morphing.html
  // https://coherent-labs.com/Documentation/cpp-gameface/d4/d08/interface_morph_animation.html
  export export interface HTMLImageElement {
  	getSrcSVGAnimation(): MorphAnimation | null;
  }
  export export interface Element {
  	getMaskSVGAnimation(): MorphAnimation | null;
  }
  export export interface MorphAnimation {
  	currentTime: number;
  	playbackRate: number;
  	play(): void;
  	pause(): void;
  	reverse(): void;
  	playFromTo(playTime: number, pauseTime: number, callback?: () => void): void;
  }
  
  export {
  	ButtonProps$1 as ButtonProps,
  	DropdownItem$1 as DropdownItem,
  	InfoRow as PanelSectionRow,
  	InfoSection as PanelSection,
  	InfoSectionFoldout as PanelFoldout,
  	PanelProps$1 as PanelProps,
  	UITriggeredConfirmationDialog as ConfirmationDialog,
  };
  
  export {};
  
}