declare module "cs2/bindings" {
  import { ChartDataset } from 'chart.js';
  
  export interface ServiceBudget {
  	id: string;
  	value: number;
  }
  export interface ServiceFee {
  	incomeInternal: number;
  	incomeExports: number;
  	expenseImport: number;
  }
  export interface ServiceBuildingBudgetInfo {
  	id: string;
  	serviceBuildings: string[];
  }
  export interface ServiceBuildingBudgetData {
  	id: string;
  	count: number;
  	employees: number;
  	maxEmployees: number;
  }
  export interface Entity {
  	index: number;
  	version: number;
  }
  export interface ValueBinding<T> {
  	readonly value: T;
  	subscribe(listener?: BindingListener<T>): ValueSubscription<T>;
  	dispose(): void;
  }
  export interface MapBinding<K, V> {
  	getValue(key: K): V;
  	subscribe(key: K, listener?: BindingListener<V>): ValueSubscription<V>;
  	dispose(): void;
  }
  export interface EventBinding<T> {
  	subscribe(listener: BindingListener<T>): Subscription;
  	dispose(): void;
  }
  export interface BindingListener<T> {
  	(value: T): void;
  }
  export interface Subscription {
  	dispose(): void;
  }
  export interface ValueSubscription<T> extends Subscription {
  	readonly value: T;
  	setChangeListener(listener: BindingListener<T>): void;
  }
  const focusedEntity$: ValueBinding<Entity>;
  function focusEntity(entity: Entity): void;
  export interface Typed<T extends string> {
  	__Type: T;
  }
  export type TypeFromMap<T extends Record<string, any>> = {
  	[K in keyof T]: K extends string ? T[K] & Typed<K> : never;
  }[keyof T];
  export enum NameType {
  	Custom = "names.CustomName",
  	Localized = "names.LocalizedName",
  	Formatted = "names.FormattedName"
  }
  export type Name = CustomName | LocalizedName | FormattedName;
  export interface CustomName extends Typed<NameType.Custom> {
  	name: string;
  }
  export interface LocalizedName extends Typed<NameType.Localized> {
  	nameId: string;
  }
  export interface FormattedName extends Typed<NameType.Formatted> {
  	nameId: string;
  	nameArgs: {
  		[key: string]: string;
  	};
  }
  export interface Chirp {
  	entity: Entity;
  	sender: ChirpSender;
  	date: number;
  	messageId: string;
  	links: ChirpLink[];
  	likes: number;
  	liked: boolean;
  }
  export interface ChirpSender {
  	entity: Entity;
  	link: ChirpLink;
  }
  export interface ChirpLink {
  	name: Name;
  	target: string;
  }
  const chirps$: ValueBinding<Chirp[]>;
  const chirpAdded$: EventBinding<Chirp>;
  function addLike(entity: Entity): void;
  function removeLike(entity: Entity): void;
  function selectLink(target: string): void;
  export interface Number2 {
  	readonly x: number;
  	readonly y: number;
  }
  export interface Bounds1 {
  	readonly min: number;
  	readonly max: number;
  }
  export type LongNumber = [
  	number,
  	number
  ];
  export enum WeightedMode {
  	None = 0,
  	In = 1,
  	Out = 2,
  	Both = 3
  }
  export enum WrapMode {
  	Default = 0,
  	Clamp = 1,
  	Once = 1,
  	Loop = 2,
  	PingPong = 4,
  	ClampForever = 8
  }
  export interface IKeyframeMetadata {
  	deviationBase?: number;
  }
  export interface IKeyframe extends IKeyframeMetadata {
  	time: number;
  	value: number;
  	inTangent: number;
  	outTangent: number;
  	inWeight: number;
  	outWeight: number;
  	weightedMode: WeightedMode;
  	readonly?: boolean;
  }
  export interface AnimationCurveMetadata<T = string> {
  	id?: string;
  	color?: string;
  	handleColor?: string;
  	hidePath?: boolean;
  	deviationFrom?: T;
  	min?: T;
  	max?: T;
  	hidden?: boolean;
  	readonly?: boolean;
  	legend?: string;
  	hideTooltip?: boolean;
  	showCursor?: boolean;
  	lockAxis?: "x" | "y";
  }
  export interface AnimationCurve extends AnimationCurveMetadata {
  	keys: IKeyframe[];
  	preWrapMode: WrapMode;
  	postWrapMode: WrapMode;
  }
  const group = "cinematicCamera";
  export interface CinematicCameraCurveModifier {
  	id: string;
  	index: number;
  	curve: AnimationCurve | null;
  	min: number;
  	max: number;
  	groupIndex?: number;
  	curveIndex?: number;
  	children?: Omit<CinematicCameraCurveModifier, "children">[];
  }
  const playbackDuration$: ValueBinding<number>;
  const timelinePosition$: ValueBinding<number>;
  const timelineLength$: ValueBinding<number>;
  const loop$: ValueBinding<boolean>;
  const toggleLoop: (loop: boolean) => void;
  const playing$: ValueBinding<boolean>;
  const setPlaybackDuration: (t: number) => void;
  const onAfterPlaybackDurationChange: () => void;
  const setTimelinePosition: (t: number) => void;
  const stopPlayback: () => void;
  const togglePlayback: () => void;
  const captureKey: (id: string, property: string) => void;
  const removeCameraTransformKey: (curveIndex: number, index: number) => void;
  const moveKeyFrame: (id: string, curveIndex: number, index: number, keyFrame: IKeyframe) => Promise<number>;
  const removeKeyFrame: (id: string, index: number, curveIndex?: number) => void;
  const addKeyFrame: (id: string, time: number, value: number, curveIndex?: number) => Promise<number>;
  const resetCinematicCameraSequence: () => void;
  const getControllerDelta: () => Promise<number[]>;
  const getControllerZoomDelta: () => Promise<number>;
  const getControllerPanDelta: () => Promise<number[]>;
  const toggleCurveEditorFocus: (focus: boolean) => void;
  export interface CinematicCameraAsset {
  	name: string;
  	guid: string;
  	identifier: string;
  	cloudTarget: string;
  	isReadOnly: boolean;
  }
  const saveCinematicCameraSequence: (name: string, hash: string | null) => void;
  const loadCinematicCameraSequence: (hash: string, storage: string) => void;
  const deleteCinematicCameraSequence: (hash: string, storage: string) => void;
  const lastLoadedCinematicCameraSequence$: ValueBinding<CinematicCameraAsset | null>;
  const cinematicCameraSequenceAssets$: ValueBinding<CinematicCameraAsset[]>;
  const availableCloudTargets$: ValueBinding<string[]>;
  const selectedCloudTarget$: ValueBinding<string>;
  const selectCloudTarget: (cloudTarget: string) => void;
  const transformAnimationCurveData$: ValueBinding<CinematicCameraCurveModifier[]>;
  const modifierAnimationCurveData$: ValueBinding<CinematicCameraCurveModifier[]>;
  const useCinematicCameraBindings: (label: string, activeIndex: number) => {
  	onAddKeyframe: (time: number, value: number, curveIndex?: number | undefined) => Promise<number>;
  	onMoveKeyframe: (index: number, keyframe: IKeyframe, meta: {
  		smooth?: boolean;
  		curveIndex?: number;
  		prevKeyframe: IKeyframe;
  	}) => Promise<number>;
  	onRemoveKeyframe: (_index: number, _curveIndex?: number | undefined) => void;
  	onSetKeyframes: (_keyframes: IKeyframe[], _curveIndex?: number | undefined) => never;
  };
  const residentialLowDemand$: ValueBinding<number>;
  const residentialMediumDemand$: ValueBinding<number>;
  const residentialHighDemand$: ValueBinding<number>;
  const commercialDemand$: ValueBinding<number>;
  const industrialDemand$: ValueBinding<number>;
  const officeDemand$: ValueBinding<number>;
  const residentialLowFactors$: ValueBinding<Factor[]>;
  const residentialMediumFactors$: ValueBinding<Factor[]>;
  const residentialHighFactors$: ValueBinding<Factor[]>;
  const commercialFactors$: ValueBinding<Factor[]>;
  const industrialFactors$: ValueBinding<Factor[]>;
  const officeFactors$: ValueBinding<Factor[]>;
  const happiness$: ValueBinding<number>;
  const happinessFactors$: ValueBinding<Factor[]>;
  export interface Factor {
  	factor: string;
  	weight: number;
  }
  const seasonName$: ValueBinding<string | null>;
  const weather$: ValueBinding<WeatherType>;
  const temperature$: ValueBinding<number>;
  export interface Season {
  	name: Name;
  	baseTemperature: number;
  }
  export enum WeatherType {
  	Clear = 0,
  	Few = 1,
  	Scattered = 2,
  	Broken = 3,
  	Overcast = 4,
  	Rain = 5,
  	Snow = 6,
  	Hail = 7,
  	Storm = 8
  }
  /** RGBA color, all values between 0 and 1 */
  export interface Color {
  	readonly r: number;
  	readonly g: number;
  	readonly b: number;
  	readonly a: number;
  }
  export interface Gradient {
  	stops: GradientStop[];
  }
  export interface GradientStop {
  	offset: number;
  	color: string | Color;
  }
  const totalIncome$: ValueBinding<number>;
  const totalExpenses$: ValueBinding<number>;
  const incomeItems$: ValueBinding<BudgetItem[]>;
  const incomeValues$: ValueBinding<number[]>;
  const expenseItems$: ValueBinding<BudgetItem[]>;
  const expenseValues$: ValueBinding<number[]>;
  export interface BudgetItem {
  	id: string;
  	icon: string;
  	color: Color;
  	sources: BudgetSource[];
  	active: boolean;
  }
  export interface BudgetSource {
  	id: string;
  	index: number;
  	hideWhenZero: boolean;
  }
  function getItemValue(item: BudgetItem, values: number[]): number;
  const loanLimit$: ValueBinding<number>;
  const currentLoan$: ValueBinding<Loan>;
  const loanOffer$: ValueBinding<Loan>;
  function requestLoanOffer(amount: number): void;
  function acceptLoanOffer(): void;
  function resetLoanOffer(): void;
  export interface Loan {
  	amount: number;
  	dailyInterestRate: number;
  	dailyPayment: number;
  }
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
  export class FocusSymbol {
  	readonly debugName: string;
  	readonly r: number;
  	constructor(debugName: string);
  	toString(): string;
  }
  const FOCUS_DISABLED: FocusSymbol;
  const FOCUS_AUTO: FocusSymbol;
  export type FocusKey = typeof FOCUS_DISABLED | typeof FOCUS_AUTO | UniqueFocusKey;
  export type UniqueFocusKey = FocusSymbol | string | number;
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
  export type InputActionName = InputAction | string;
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
  export enum PrefabEffectType {
  	CityModifier = "prefabs.CityModifierEffect",
  	DistrictModifier = "prefabs.DistrictModifierEffect",
  	LocalModifier = "prefabs.LocalModifierEffect",
  	LeisureProvider = "prefabs.LeisureProviderEffect",
  	AdjustHappinessEffect = "prefabs.AdjustHappinessEffect",
  	ParkTier = "prefabs.ParkTierEffect",
  	MinimumParkVisitors = "prefabs.MinimumParkVisitorsEffect"
  }
  export interface PrefabEffects {
  	[PrefabEffectType.CityModifier]: CityModifierEffect;
  	[PrefabEffectType.DistrictModifier]: DistrictModifierEffect;
  	[PrefabEffectType.LocalModifier]: LocalModifierEffect;
  	[PrefabEffectType.LeisureProvider]: LeisureProviderEffect;
  	[PrefabEffectType.AdjustHappinessEffect]: AdjustHappinessEffect;
  	[PrefabEffectType.ParkTier]: ParkTierEffect;
  	[PrefabEffectType.MinimumParkVisitors]: MinimumParkVisitorsEffect;
  }
  export type PrefabEffect = TypeFromMap<PrefabEffects>;
  export interface MinimumParkVisitorsEffect {
  	minVisitors: number;
  }
  export interface ParkTierEffect {
  	experienceDelta: number;
  	appeal: number;
  	spaciousness: number;
  	convenience: number;
  	amenities: number;
  	maintenance: number;
  	valueForMoney: number;
  	minEntryFee: number;
  	maxEntryFee: number;
  }
  export interface CityModifierEffect {
  	modifiers: CityModifier[];
  }
  export interface CityModifier {
  	type: CityModifierType;
  	delta: number;
  	unit: Unit;
  }
  export enum CityModifierType {
  	Attractiveness = "Attractiveness",
  	CrimeAccumulation = "CrimeAccumulation",
  	PoliceStationUpkeep = "PoliceStationUpkeep",
  	DisasterWarningTime = "DisasterWarningTime",
  	DisasterDamageRate = "DisasterDamageRate",
  	DiseaseProbability = "DiseaseProbability",
  	ParkEntertainment = "ParkEntertainment",
  	CriminalMonitorProbability = "CriminalMonitorProbability",
  	IndustrialAirPollution = "IndustrialAirPollution",
  	IndustrialGroundPollution = "IndustrialGroundPollution",
  	IndustrialGarbage = "IndustrialGarbage",
  	RecoveryFailChange = "RecoveryFailChange",
  	OreResourceAmount = "OreResourceAmount",
  	OilResourceAmount = "OilResourceAmount",
  	UniversityInterest = "UniversityInterest",
  	OfficeSoftwareDemand = "OfficeSoftwareDemand",
  	IndustrialElectronicsDemand = "IndustrialElectronicsDemand",
  	OfficeSoftwareEfficiency = "OfficeSoftwareEfficiency",
  	IndustrialElectronicsEfficiency = "IndustrialElectronicsEfficiency",
  	TelecomCapacity = "TelecomCapacity",
  	Entertainment = "Entertainment",
  	HighwayTrafficSafety = "HighwayTrafficSafety",
  	PrisonTime = "PrisonTime",
  	CrimeProbability = "CrimeProbability",
  	CollegeGraduation = "CollegeGraduation",
  	UniversityGraduation = "UniversityGraduation",
  	ImportCost = "ImportCost",
  	LoanInterest = "LoanInterest",
  	BuildingLevelingCost = "BuildingLevelingCost",
  	ExportCost = "ExportCost",
  	TaxiStartingFee = "TaxiStartingFee",
  	IndustrialEfficiency = "IndustrialEfficiency",
  	OfficeEfficiency = "OfficeEfficiency",
  	PollutionHealthAffect = "PollutionHealthAffect",
  	HospitalEfficiency = "HospitalEfficiency",
  	IndustrialFishInputEfficiency = "IndustrialFishInputEfficiency",
  	IndustrialFishHubEfficiency = "IndustrialFishHubEfficiency",
  	CityServiceImportCost = "CityServiceImportCost",
  	CityServiceBuildingBaseUpkeepCost = "CityServiceBuildingBaseUpkeepCost",
  	CrimeResponseTime = "CrimeResponseTime",
  	TaxHappiness = "TaxHappiness"
  }
  export interface DistrictModifierEffect {
  	modifiers: DistrictModifier[];
  }
  export interface DistrictModifier {
  	type: DistrictModifierType;
  	delta: number;
  	unit: Unit;
  }
  export enum DistrictModifierType {
  	GarbageProduction = "GarbageProduction",
  	ProductConsumption = "ProductConsumption",
  	ParkingFee = "ParkingFee",
  	BuildingFireHazard = "BuildingFireHazard",
  	BuildingFireResponseTime = "BuildingFireResponseTime",
  	BuildingUpkeep = "BuildingUpkeep",
  	LowCommercialTax = "LowCommercialTax",
  	Wellbeing = "Wellbeing",
  	CrimeAccumulation = "CrimeAccumulation",
  	StreetSpeedLimit = "StreetSpeedLimit",
  	StreetTrafficSafety = "StreetTrafficSafety",
  	EnergyConsumptionAwareness = "EnergyConsumptionAwareness",
  	CarReserveProbability = "CarReserveProbability",
  	BikeProbability = "BikeProbability",
  	StaffCost = "StaffCost",
  	LeisureDistrictUpkeep = "LeisureDistrictUpkeep",
  	CityParkAppeal = "CityParkAppeal",
  	AmusementParkAppeal = "AmusementParkAppeal",
  	ZooAppeal = "ZooAppeal",
  	NatureReserveAppeal = "NatureReserveAppeal",
  	AmenitiesAppeal = "AmenitiesAppeal",
  	TouristAttractiveness = "TouristAttractiveness",
  	MealsAppeal = "MealsAppeal",
  	EntertainmentAppeal = "EntertainmentAppeal",
  	CommercialAppeal = "CommercialAppeal",
  	IndoorAppeal = "IndoorAppeal",
  	OutdoorAppeal = "OutdoorAppeal",
  	BeachAppeal = "BeachAppeal",
  	NoiseSensitivity = "NoiseSensitivity",
  	AmenityNeed = "AmenityNeed",
  	ParkExperience = "ParkExperience",
  	PerceivedTicketValue = "PerceivedTicketValue",
  	TicketIncome = "TicketIncome",
  	EmployeeHappinessEfficiency = "EmployeeHappinessEfficiency",
  	ParkGarbageProduction = "ParkGarbageProduction",
  	ParkAppeal = "ParkAppeal",
  	ParkMaintenanceDrain = "ParkMaintenanceDrain",
  	MaintenanceRatingWeight = "MaintenanceRatingWeight",
  	AttractivenessToAppeal = "AttractivenessToAppeal",
  	AppealToAttractiveness = "AppealToAttractiveness",
  	ParkNoisePollution = "ParkNoisePollution",
  	ParkElectricityConsumption = "ParkElectricityConsumption",
  	SilentAttractionAppeal = "SilentAttractionAppeal",
  	LeisureTravelDistance = "LeisureTravelDistance",
  	CollegeGraduationPerZoo = "CollegeGraduationPerZoo",
  	UniversityGraduationPerZoo = "UniversityGraduationPerZoo",
  	RideBoardingTime = "RideBoardingTime",
  	AreaAppeal = "AreaAppeal",
  	ParkTravelDistance = "ParkTravelDistance",
  	AirSensitivity = "AirSensitivity",
  	GroundSensitivity = "GroundSensitivity",
  	ParkPride = "ParkPride",
  	MaintenanceEfficiencyPerAmusementBuilding = "MaintenanceEfficiencyPerAmusementBuilding",
  	SicknessChancePerNatureBuilding = "SicknessChancePerNatureBuilding",
  	TaxTolerancePerCityParkBuilding = "TaxTolerancePerCityParkBuilding"
  }
  export interface LocalModifierEffect {
  	modifiers: LocalModifier[];
  }
  export interface LocalModifier {
  	type: LocalModifierType;
  	delta: number;
  	unit: Unit;
  	radius: number;
  }
  export enum LocalModifierType {
  	CrimeAccumulation = "CrimeAccumulation",
  	ForestFireResponseTime = "ForestFireResponseTime",
  	ForestFireHazard = "ForestFireHazard",
  	Wellbeing = "Wellbeing",
  	Health = "Health"
  }
  export interface LeisureProviderEffect {
  	options: boolean;
  	providers: LeisureProvider[];
  	breakdown: AppealBreakdown | null;
  }
  export interface AppealBreakdown {
  	basePoints: number;
  	transferDelta: number;
  	transferPoints: number;
  	efficiencyDelta: number;
  	policyDelta: number;
  	ratedInParkReviews: boolean;
  	policies: string[];
  }
  export interface LeisureProvider {
  	type: LeisureType;
  	leisurePoints: number;
  }
  export enum LeisureType {
  	Meals = "Meals",
  	Entertainment = "Entertainment",
  	Commercial = "Commercial",
  	CityIndoors = "CityIndoors",
  	Travel = "Travel",
  	CityPark = "CityPark",
  	CityBeach = "CityBeach",
  	Attractions = "Attractions",
  	Relaxation = "Relaxation",
  	Sightseeing = "Sightseeing",
  	CityPark2 = "CityPark2",
  	Zoo = "Zoo",
  	NatureReserve = "NatureReserve",
  	AmusementPark = "AmusementPark",
  	Amenities = "Amenities"
  }
  export interface AdjustHappinessEffect {
  	targets: string[];
  	wellbeingEffect: number;
  	healthEffect: number;
  }
  export interface NotificationData {
  	key: string;
  	count: number;
  	iconPath: string;
  }
  export type NumericProperty = NumberProperty | Number2Property | NumberRangeProperty;
  const NUMBER_PROPERTY = "Game.UI.Common.NumberProperty";
  export interface NumberProperty {
  	labelId: string;
  	unit: Unit;
  	value: number;
  	signed: boolean;
  	icon?: string;
  	valueIcon?: string;
  }
  const NUMBER2_PROPERTY = "Game.UI.Common.Number2Property";
  export interface Number2Property {
  	labelId: string;
  	unit: Unit;
  	value: Number2;
  	signed: boolean;
  	icon?: string;
  	valueIcon?: string;
  }
  export interface NumberRangeProperty {
  	labelId: string;
  	unit: Unit;
  	minValue: number;
  	maxValue: number;
  	signed: boolean;
  	icon?: string;
  	valueIcon?: string;
  }
  const STRING_PROPERTY = "Game.UI.Common.StringProperty";
  export interface StringProperty {
  	labelId: string;
  	valueId: string;
  	icon?: string;
  	valueIcon?: string;
  }
  export type Properties = {
  	[NUMBER_PROPERTY]: NumberProperty;
  	[NUMBER2_PROPERTY]: Number2Property;
  	[STRING_PROPERTY]: StringProperty;
  };
  const CONSUMPTION_PROPERTY = "prefabs.ConsumptionProperty";
  export interface ConsumptionProperty {
  	electricityConsumption: number;
  	waterConsumption: number;
  	garbageAccumulation: number;
  }
  const POLLUTION_PROPERTY = "prefabs.PollutionProperty";
  export interface PollutionProperty {
  	groundPollution: Pollution;
  	airPollution: Pollution;
  	noisePollution: Pollution;
  }
  export enum Pollution {
  	none = 0,
  	low = 1,
  	medium = 2,
  	high = 3
  }
  const ELECTRICITY_PROPERTY = "prefabs.ElectricityProperty";
  export interface ElectricityProperty {
  	labelId: string;
  	minCapacity: number;
  	maxCapacity: number;
  	voltage: Voltage;
  }
  export enum Voltage {
  	low = 0,
  	high = 1,
  	both = 2
  }
  const TRANSPORT_STOP_PROPERTY = "prefabs.TransportStopProperty";
  export interface TransportStopProperty {
  	stops: {
  		[key: string]: number;
  	};
  }
  const UPKEEPNUMBER_PROPERTY = "prefabs.UpkeepIntProperty";
  export interface UpkeepNumberProperty {
  	labelId: string;
  	unit: Unit;
  	value: number;
  	signed: boolean;
  }
  const UPKEEPNUMBER2_PROPERTY = "prefabs.UpkeepInt2Property";
  export interface UpkeepNumber2Property {
  	labelId: string;
  	unit: Unit;
  	value: Number2;
  	signed: boolean;
  }
  export interface PrefabProperties extends Properties {
  	[UPKEEPNUMBER_PROPERTY]: UpkeepNumberProperty;
  	[UPKEEPNUMBER2_PROPERTY]: UpkeepNumber2Property;
  	[CONSUMPTION_PROPERTY]: ConsumptionProperty;
  	[POLLUTION_PROPERTY]: PollutionProperty;
  	[ELECTRICITY_PROPERTY]: ElectricityProperty;
  	[TRANSPORT_STOP_PROPERTY]: TransportStopProperty;
  }
  export type PrefabProperty = TypeFromMap<PrefabProperties>;
  export interface PrefabRequirementBase {
  	entity: Entity;
  	locked: boolean;
  }
  export interface MilestoneRequirement extends PrefabRequirementBase {
  	index: number;
  }
  export interface DevTreeNodeRequirement extends PrefabRequirementBase {
  	name: string;
  	service: Entity;
  }
  export interface StrictObjectBuiltRequirement extends PrefabRequirementBase {
  	labelId: string | null;
  	progress: number;
  	icon: string;
  	requirement: string;
  	minimumCount: number;
  	isUpgrade: boolean;
  }
  export interface ZoneBuiltRequirement extends PrefabRequirementBase {
  	labelId: string | null;
  	progress: number;
  	icon: string;
  	requiredTheme: string | null;
  	requiredZone: string | null;
  	requiredType: AreaType;
  	minimumSquares: number;
  	minimumCount: number;
  	minimumLevel: number;
  }
  export enum AreaType {
  	none = 0,
  	residential = 1,
  	commercial = 2,
  	industrial = 3
  }
  export interface CitizenRequirement extends PrefabRequirementBase {
  	labelId: string | null;
  	progress: number;
  	minimumPopulation: number;
  	minimumHappiness: number;
  }
  export interface ProcessingRequirement extends PrefabRequirementBase {
  	labelId: string | null;
  	progress: number;
  	icon: string;
  	resourceType: string;
  	minimumProducedAmount: number;
  }
  export interface TransportRequirement extends PrefabRequirementBase {
  	labelId: string | null;
  	progress: number;
  	icon: string;
  	name: string;
  	transportType: string;
  	filterID: string;
  	minimumTransportedCargo: number;
  	minimumTransportedPassenger: number;
  }
  export interface ObjectBuiltRequirement extends UnlockRequirement {
  	name: string;
  	minimumCount: number;
  }
  export interface UnlockRequirement extends PrefabRequirementBase {
  	labelId: string | null;
  	progress: number;
  }
  export interface TutorialRequirement extends PrefabRequirementBase {
  }
  export interface LeisureTypeRequirement extends PrefabRequirementBase {
  	parkType: number;
  	level: number;
  	progress: number;
  	expRequired: number;
  }
  export enum PrefabRequirementType {
  	Milestone = "prefabs.MilestoneRequirement",
  	DevTreeNode = "prefabs.DevTreeNodeRequirement",
  	StrictObjectBuilt = "prefabs.StrictObjectBuiltRequirement",
  	ZoneBuilt = "prefabs.ZoneBuiltRequirement",
  	Citizen = "prefabs.CitizenRequirement",
  	Processing = "prefabs.ProcessingRequirement",
  	Transport = "prefabs.TransportRequirement",
  	ObjectBuilt = "prefabs.ObjectBuiltRequirement",
  	Unlock = "prefabs.UnlockRequirement",
  	Tutorial = "prefabs.TutorialRequirement",
  	PrefabUnlocked = "prefabs.PrefabUnlockedRequirement",
  	LeisureType = "prefabs.LeisureTypeRequirement"
  }
  export interface PrefabRequirements {
  	[PrefabRequirementType.Milestone]: MilestoneRequirement;
  	[PrefabRequirementType.DevTreeNode]: DevTreeNodeRequirement;
  	[PrefabRequirementType.StrictObjectBuilt]: StrictObjectBuiltRequirement;
  	[PrefabRequirementType.ZoneBuilt]: ZoneBuiltRequirement;
  	[PrefabRequirementType.Citizen]: CitizenRequirement;
  	[PrefabRequirementType.Processing]: ProcessingRequirement;
  	[PrefabRequirementType.Transport]: TransportRequirement;
  	[PrefabRequirementType.ObjectBuilt]: ObjectBuiltRequirement;
  	[PrefabRequirementType.Unlock]: UnlockRequirement;
  	[PrefabRequirementType.Tutorial]: TutorialRequirement;
  	[PrefabRequirementType.PrefabUnlocked]: UnlockRequirement;
  	[PrefabRequirementType.LeisureType]: LeisureTypeRequirement;
  }
  export type PrefabRequirement = TypeFromMap<PrefabRequirements>;
  export interface Theme {
  	entity: Entity;
  	name: string;
  	icon: string;
  }
  export interface UnlockingRequirements {
  	requireAny: PrefabRequirement[];
  	requireAll: PrefabRequirement[];
  }
  export interface PrefabDetails {
  	entity: Entity;
  	name: string;
  	uiTag: string;
  	icon: string;
  	dlc: string | null;
  	preview: string | null;
  	titleId: string;
  	descriptionId: string | null;
  	locked: boolean;
  	unique: boolean;
  	placed: boolean;
  	constructionCost: NumericProperty | null;
  	effects: PrefabEffect[];
  	properties: PrefabProperty[];
  	requirements: UnlockingRequirements;
  }
  const themes$: ValueBinding<Theme[]>;
  const prefabDetails$: MapBinding<Entity, PrefabDetails | null>;
  const manualUITags$: ValueBinding<ManualUITagsConfiguration | null>;
  const emptyPrefabDetails: PrefabDetails;
  export interface ManualUITagsConfiguration {
  	chirperPanel: string;
  	chirperPanelButton: string;
  	chirperPanelChirps: string;
  	cityInfoPanel: string;
  	cityInfoPanelButton: string;
  	cityInfoPanelDemandPage: string;
  	cityInfoPanelDemandTab: string;
  	cityInfoPanelPoliciesPage: string;
  	cityInfoPanelPoliciesTab: string;
  	economyPanelBudgetBalance: string;
  	economyPanelBudgetExpenses: string;
  	economyPanelBudgetPage: string;
  	economyPanelBudgetRevenue: string;
  	economyPanelBudgetTab: string;
  	economyPanelButton: string;
  	economyPanelLoansAccept: string;
  	economyPanelLoansPage: string;
  	economyPanelLoansSlider: string;
  	economyPanelLoansTab: string;
  	economyPanelProductionPage: string;
  	economyPanelProductionResources: string;
  	economyPanelProductionDiagram: string;
  	economyPanelProductionData: string;
  	economyPanelProductionTab: string;
  	economyPanelServicesBudget: string;
  	economyPanelServicesList: string;
  	economyPanelServicesPage: string;
  	economyPanelServicesTab: string;
  	economyPanelTaxationEstimate: string;
  	economyPanelTaxationPage: string;
  	economyPanelTaxationRate: string;
  	economyPanelTaxationTab: string;
  	economyPanelTaxationType: string;
  	economyPanelRecreationPage: string;
  	economyPanelRecreationTab: string;
  	economyPanelRecreationManageParkButton: string;
  	eventJournalPanel: string;
  	eventJournalPanelButton: string;
  	infoviewsButton: string;
  	infoviewsMenu: string;
  	infoviewsPanel: string;
  	infoviewsFireHazard: string;
  	lifePathPanel: string;
  	lifePathPanelBackButton: string;
  	lifePathPanelButton: string;
  	lifePathPanelChirps: string;
  	lifePathPanelDetail: string;
  	mapTilePanel: string;
  	mapTilePanelButton: string;
  	mapTilePanelResources: string;
  	mapTilePanelPurchase: string;
  	photoModePanel: string;
  	photoModePanelButton: string;
  	photoModePanelHideUI: string;
  	photoModePanelTakePicture: string;
  	photoModeTab: string;
  	photoModePanelTitle: string;
  	photoModeCinematicCameraToggle: string;
  	cinematicCameraPanel: string;
  	cinematicCameraPanelCaptureKey: string;
  	cinematicCameraPanelPlay: string;
  	cinematicCameraPanelStop: string;
  	cinematicCameraPanelHideUI: string;
  	cinematicCameraPanelSaveLoad: string;
  	cinematicCameraPanelReset: string;
  	cinematicCameraPanelTimelineSlider: string;
  	cinematicCameraPanelTransformCurves: string;
  	cinematicCameraPanelPropertyCurves: string;
  	cinematicCameraPanelPlaybackDurationSlider: string;
  	progressionPanel: string;
  	progressionPanelButton: string;
  	progressionPanelDevelopmentNode: string;
  	progressionPanelDevelopmentPage: string;
  	progressionPanelDevelopmentService: string;
  	progressionPanelDevelopmentTab: string;
  	progressionPanelDevelopmentUnlockableNode: string;
  	progressionPanelDevelopmentUnlockNode: string;
  	progressionPanelMilestoneRewards: string;
  	progressionPanelMilestoneRewardsMoney: string;
  	progressionPanelMilestoneRewardsDevPoints: string;
  	progressionPanelMilestoneRewardsMapTiles: string;
  	progressionPanelMilestonesList: string;
  	progressionPanelMilestonesPage: string;
  	progressionPanelMilestonesTab: string;
  	progressionPanelMilestoneXP: string;
  	radioPanel: string;
  	radioPanelAdsToggle: string;
  	radioPanelButton: string;
  	radioPanelNetworks: string;
  	radioPanelStations: string;
  	radioPanelVolumeSlider: string;
  	statisticsPanel: string;
  	statisticsPanelButton: string;
  	statisticsPanelMenu: string;
  	statisticsPanelTimeScale: string;
  	toolbarBulldozerBar: string;
  	toolbarDemand: string;
  	toolbarSimulationDateTime: string;
  	toolbarSimulationSpeed: string;
  	toolbarSimulationToggle: string;
  	toolbarUnderground: string;
  	toolOptions: string;
  	toolOptionsBrushSize: string;
  	toolOptionsBrushStrength: string;
  	toolOptionsElevation: string;
  	toolOptionsElevationDecrease: string;
  	toolOptionsElevationIncrease: string;
  	toolOptionsElevationStep: string;
  	toolOptionsModes: string;
  	toolOptionsVegatationAge: string;
  	toolOptionsModesComplexCurve: string;
  	toolOptionsModesContinuous: string;
  	toolOptionsModesGrid: string;
  	toolOptionsModesReplace: string;
  	toolOptionsModesSimpleCurve: string;
  	toolOptionsModesStraight: string;
  	toolOptionsParallelMode: string;
  	toolOptionsParallelModeOffset: string;
  	toolOptionsParallelModeOffsetDecrease: string;
  	toolOptionsParallelModeOffsetIncrease: string;
  	toolOptionsSnapping: string;
  	toolOptionsThemes: string;
  	toolOptionsAssetPacks: string;
  	toolOptionsUnderground: string;
  	toolOptionsWaterShowSourceNames: string;
  	toolOptionsWaterSimulateBackdrop: string;
  	toolOptionsWaterSimSpeed: string;
  	transportationOverviewPanel: string;
  	transportationOverviewPanelButton: string;
  	transportationOverviewPanelLegend: string;
  	transportationOverviewPanelLines: string;
  	transportationOverviewPanelTabCargo: string;
  	transportationOverviewPanelTabPublicTransport: string;
  	transportationOverviewPanelTransportTypes: string;
  	selectedInfoPanel: string;
  	selectedInfoPanelTitle: string;
  	selectedInfoPanelPolicies: string;
  	selectedInfoPanelDelete: string;
  	parkSIPButton: string;
  	parkAreasOverviewButton: string;
  	parkEconomyPage: string;
  	parkEconomySection: string;
  	parkBalanceSection: string;
  	parkUnlocksPage: string;
  	parkUnlockProgressSection: string;
  	parkUnlockablesSection: string;
  	parkStatisticsPage: string;
  	parkStatisticsSection: string;
  	parkTypesSection: string;
  	parkAttractionPopularitySection: string;
  	parkBuildingsSection: string;
  	parkAppealSection: string;
  	parkRatingPage: string;
  	parkRatingSection: string;
  	parkRatingBreakdownSection: string;
  	parkGuestFeedbackSection: string;
  	pauseMenuButton: string;
  	upgradeGrid: string;
  	assetGrid: string;
  	actionHints: string;
  	assetImportButton: string;
  	editorInfoViewsPanel: string;
  	editorCameraControls: string;
  	resetTODButton: string;
  	simulationPlayButton: string;
  	tutorialsToggle: string;
  	editorPauseMenuButton: string;
  	workspaceTitleBar: string;
  	bulldozerButton: string;
  	waterSettingsTitle: string;
  	selectProjectRoot: string;
  	selectAssets: string;
  	selectTemplate: string;
  	importButton: string;
  	addObjectButton: string;
  	filterMenu: string;
  	favoriteStar: string;
  	tutorialListPanel: string;
  	glossaryPanelAllTab: string;
  	glossaryPanelZonesTab: string;
  	glossaryPanelUtilitiesTab: string;
  	glossaryPanelRoadsTabs: string;
  	glossaryPanelTransportTab: string;
  	glossaryPanelEventsTab: string;
  	glossaryPanelProgressionTab: string;
  	glossaryPanelToolsTab: string;
  	glossaryPanelEconomyTab: string;
  	glossaryPanelInterfaceTab: string;
  	glossaryPanelServicesTab: string;
  	universalModPanel: string;
  	universalModPanelButton: string;
  	parkManagementPanelEconomyTab: string;
  	parkManagementPanelRatingTab: string;
  	parkManagementPanelUnlocksTab: string;
  	parkManagementPanelStatisticsTab: string;
  	parkManagementPanelPoliciesTab: string;
  	parkManagementPanelEconomyPage: string;
  	parkManagementPanelRatingPage: string;
  	parkManagementPanelUnlocksPage: string;
  	parkManagementPanelStatisticsPage: string;
  	parkManagementPanelPoliciesPage: string;
  }
  export interface Infoview {
  	entity: Entity;
  	id: string;
  	icon: string | null;
  	locked: boolean;
  	uiTag: string;
  	group: number;
  	editor: boolean;
  	requirements: UnlockingRequirements;
  }
  export interface ActiveInfoview {
  	entity: Entity;
  	id: string;
  	icon: string;
  	uiTag: string;
  	infomodes: Infomode[];
  	editor: boolean;
  }
  export interface Infomode {
  	entity: Entity;
  	id: string;
  	editor: boolean;
  	uiTag: string;
  	active: boolean;
  	priority: number;
  	color: Color | null;
  	gradientLegend: InfomodeGradientLegend | null;
  	colorLegends: InfomodeColorLegend[];
  	type: string;
  }
  export interface InfomodeGradientLegend {
  	lowLabel: LocElement | null;
  	highLabel: LocElement | null;
  	gradient: Gradient;
  }
  export interface InfomodeColorLegend {
  	color: Color;
  	label: LocElement;
  }
  export interface ZoneInfo {
  	category: string;
  	color: Color;
  	edge: Color;
  	fillAlpha: number;
  	edgeAlpha: number;
  }
  const infoviews$: ValueBinding<Infoview[]>;
  const activeInfoview$: ValueBinding<ActiveInfoview | null>;
  const zoneInfos$: ValueBinding<ZoneInfo[]>;
  function closeInfoviewMenu(): void;
  function setActiveInfoview(entity: Entity): void;
  function clearActiveInfoview(): void;
  function setInfomodeActive(entity: Entity, active: boolean, priority: number): void;
  function setZoneAlpha(category: string, fillAlpha: number, edgeAlpha: number): void;
  const electricityConsumption$: ValueBinding<number>;
  const electricityProduction$: ValueBinding<number>;
  const electricityTransmitted$: ValueBinding<number>;
  const electricityExport$: ValueBinding<number>;
  const electricityImport$: ValueBinding<number>;
  const electricityAvailability$: ValueBinding<IndicatorValue>;
  const electricityTransmission$: ValueBinding<IndicatorValue>;
  const electricityTrade$: ValueBinding<IndicatorValue>;
  const batteryCharge$: ValueBinding<IndicatorValue>;
  const waterCapacity$: ValueBinding<number>;
  const waterConsumption$: ValueBinding<number>;
  const sewageCapacity$: ValueBinding<number>;
  const sewageConsumption$: ValueBinding<number>;
  const waterExport$: ValueBinding<number>;
  const waterImport$: ValueBinding<number>;
  const sewageExport$: ValueBinding<number>;
  const sewageAvailability$: ValueBinding<IndicatorValue>;
  const waterAvailability$: ValueBinding<IndicatorValue>;
  const waterTrade$: ValueBinding<IndicatorValue>;
  const averageWealth$: ValueBinding<string>;
  const averageIncome$: ValueBinding<number>;
  const averageRent$: ValueBinding<number>;
  const averageUpkeep$: ValueBinding<number>;
  const averageResourceCost$: ValueBinding<number>;
  const averageFees$: ValueBinding<number>;
  const elementaryEligible$: ValueBinding<number>;
  const highSchoolEligible$: ValueBinding<number>;
  const collegeEligible$: ValueBinding<number>;
  const universityEligible$: ValueBinding<number>;
  const elementaryCapacity$: ValueBinding<number>;
  const highSchoolCapacity$: ValueBinding<number>;
  const collegeCapacity$: ValueBinding<number>;
  const universityCapacity$: ValueBinding<number>;
  const educationData$: ValueBinding<ChartData>;
  const elementaryStudents$: ValueBinding<number>;
  const highSchoolStudents$: ValueBinding<number>;
  const collegeStudents$: ValueBinding<number>;
  const universityStudents$: ValueBinding<number>;
  const elementaryAvailability$: ValueBinding<IndicatorValue>;
  const highSchoolAvailability$: ValueBinding<IndicatorValue>;
  const collegeAvailability$: ValueBinding<IndicatorValue>;
  const universityAvailability$: ValueBinding<IndicatorValue>;
  const transportSummaries$: ValueBinding<TransportSummaries>;
  const averageHealth$: ValueBinding<number>;
  const cemeteryUse$: ValueBinding<number>;
  const cemeteryCapacity$: ValueBinding<number>;
  const deathRate$: ValueBinding<number>;
  const processingRate$: ValueBinding<number>;
  const sickCount$: ValueBinding<number>;
  const patientCount$: ValueBinding<number>;
  const patientCapacity$: ValueBinding<number>;
  const healthcareAvailability$: ValueBinding<IndicatorValue>;
  const deathcareAvailability$: ValueBinding<IndicatorValue>;
  const cemeteryAvailability$: ValueBinding<IndicatorValue>;
  const garbageProcessingRate$: ValueBinding<number>;
  const landfillCapacity$: ValueBinding<number>;
  const processingAvailability$: ValueBinding<IndicatorValue>;
  const landfillAvailability$: ValueBinding<IndicatorValue>;
  const garbageProductionRate$: ValueBinding<number>;
  const storedGarbage$: ValueBinding<number>;
  const parkingCapacity$: ValueBinding<number>;
  const parkingIncome$: ValueBinding<number>;
  const parkedCars$: ValueBinding<number>;
  const parkingAvailability$: ValueBinding<IndicatorValue>;
  const bikeParkingAvailability$: ValueBinding<IndicatorValue>;
  const bikeParking$: ValueBinding<Number2>;
  export interface LeisureSourceHappiness {
  	district: number;
  	playerBuilt: number;
  	commercial: number;
  }
  const hiddenParkAreas$: ValueBinding<Entity[]>;
  const leisureSourceHappiness$: ValueBinding<LeisureSourceHappiness>;
  function setParkAreaVisible(area: Entity, visible: boolean): void;
  const trafficFlow$: ValueBinding<number[]>;
  const averageGroundPollution$: ValueBinding<IndicatorValue>;
  const averageAirPollution$: ValueBinding<IndicatorValue>;
  const averageWaterPollution$: ValueBinding<IndicatorValue>;
  const averageNoisePollution$: ValueBinding<IndicatorValue>;
  const averageFireHazard$: ValueBinding<IndicatorValue>;
  const averageCrimeProbability$: ValueBinding<IndicatorValue>;
  const jailAvailability$: ValueBinding<IndicatorValue>;
  const prisonAvailability$: ValueBinding<IndicatorValue>;
  const crimeProducers$: ValueBinding<number>;
  const crimeProbability$: ValueBinding<number>;
  const jailCapacity$: ValueBinding<number>;
  const arrestedCriminals$: ValueBinding<number>;
  const inJail$: ValueBinding<number>;
  const prisonCapacity$: ValueBinding<number>;
  const prisoners$: ValueBinding<number>;
  const inPrison$: ValueBinding<number>;
  const criminals$: ValueBinding<number>;
  const crimePerMonth$: ValueBinding<number>;
  const escapedRate$: ValueBinding<number>;
  const averageLandValue$: ValueBinding<number>;
  const residentialLevels$: ValueBinding<ChartData>;
  const commercialLevels$: ValueBinding<ChartData>;
  const industrialLevels$: ValueBinding<ChartData>;
  const officeLevels$: ValueBinding<ChartData>;
  const shelteredCount$: ValueBinding<number>;
  const shelterCapacity$: ValueBinding<number>;
  const shelterAvailability$: ValueBinding<IndicatorValue>;
  const attractiveness$: ValueBinding<IndicatorValue>;
  const averageHotelPrice$: ValueBinding<number>;
  const tourismRate$: ValueBinding<number>;
  const weatherEffect$: ValueBinding<number>;
  const mailProductionRate$: ValueBinding<number>;
  const collectedMail$: ValueBinding<number>;
  const deliveredMail$: ValueBinding<number>;
  const postServiceAvailability$: ValueBinding<IndicatorValue>;
  const population$: ValueBinding<number>;
  const employed$: ValueBinding<number>;
  const jobs$: ValueBinding<number>;
  const unemployment$: ValueBinding<number>;
  const birthRate$: ValueBinding<number>;
  const homeless$: ValueBinding<number>;
  const homelessness$: ValueBinding<number>;
  const movedIn$: ValueBinding<number>;
  const movedAway$: ValueBinding<number>;
  const ageData$: ValueBinding<ChartData>;
  const commercialProfitability$: ValueBinding<IndicatorValue>;
  const industrialProfitability$: ValueBinding<IndicatorValue>;
  const officeProfitability$: ValueBinding<IndicatorValue>;
  const topImportNames$: ValueBinding<string[]>;
  const topImportColors$: ValueBinding<string[]>;
  const topImportData$: ValueBinding<ChartData>;
  const topExportNames$: ValueBinding<string[]>;
  const topExportColors$: ValueBinding<string[]>;
  const topExportData$: ValueBinding<ChartData>;
  const availableOil$: ValueBinding<number>;
  const availableOre$: ValueBinding<number>;
  const availableForest$: ValueBinding<number>;
  const availableFertility$: ValueBinding<number>;
  const oilExtractionRate$: ValueBinding<number>;
  const oreExtractionRate$: ValueBinding<number>;
  const forestExtractionRate$: ValueBinding<number>;
  const fertilityExtractionRate$: ValueBinding<number>;
  const forestRenewalRate$: ValueBinding<number>;
  const fertilityRenewalRate$: ValueBinding<number>;
  const availableFish$: ValueBinding<number>;
  const fishExtractionRate$: ValueBinding<number>;
  const fishRenewalRate$: ValueBinding<number>;
  const workplacesData$: ValueBinding<ChartData>;
  const employeesData$: ValueBinding<ChartData>;
  const worksplaces$: ValueBinding<number>;
  const workers$: ValueBinding<number>;
  export interface IndicatorValue {
  	min: number;
  	max: number;
  	current: number;
  }
  export interface ChartData {
  	values: number[];
  	total: number;
  }
  export interface TransportSummaries {
  	passengerSummaries: PassengerSummary[];
  	cargoSummaries: CargoSummary[];
  }
  export interface PassengerSummary {
  	id: string;
  	icon: string;
  	locked: boolean;
  	lineCount: number;
  	touristCount: number;
  	citizenCount: number;
  	requirements: UnlockingRequirements;
  }
  export interface CargoSummary {
  	id: string;
  	icon: string;
  	locked: boolean;
  	lineCount: number;
  	cargoCount: number;
  	requirements: UnlockingRequirements;
  }
  function useInfoviewToggle(infoviewId: string): (() => void) | undefined;
  const cityPolicies$: ValueBinding<PolicyData[]>;
  function setCityPolicy(entity: Entity, active: boolean, value?: number): void;
  function setPolicy(entity: Entity, active: boolean, value?: number): void;
  export interface PolicyData {
  	id: string;
  	icon: string;
  	entity: Entity;
  	active: boolean;
  	locked: boolean;
  	uiTag: string;
  	requirements: UnlockingRequirements;
  	effects: PrefabEffect[];
  	data: PolicySliderData | null;
  	exclusiveGroup: Entity | null;
  	exclusiveRequired: boolean;
  }
  export interface PolicySliderData {
  	value: number;
  	range: Bounds1;
  	default: number;
  	step: number;
  	unit: Unit;
  }
  export interface PolicySliderProp {
  	sliderData: PolicySliderData;
  }
  const selectedEntity$: ValueBinding<Entity>;
  const selectedParkEntity$: ValueBinding<Entity>;
  const selectedTrailerController$: ValueBinding<Entity>;
  const selectedUITag$: ValueBinding<string>;
  const activeSelection$: ValueBinding<boolean>;
  const selectedInfoPosition$: ValueBinding<Number2>;
  const topSections$: ValueBinding<((ResourceSection & Typed<SectionType.Resource>) | (LocalServicesSection & Typed<SectionType.LocalServices>) | (ActionsSection & Typed<SectionType.Actions>) | (DescriptionSection & Typed<SectionType.Description>) | (BuildingTraitsSection & Typed<SectionType.BuildingTraits>) | (ContentPrerequisiteSection & Typed<SectionType.ContentPrerequisite>) | (PdxModsSection & Typed<SectionType.PdxMods>) | (DeveloperSection & Typed<SectionType.Developer>) | (ResidentsSection & Typed<SectionType.Residents>) | (HouseholdSidebarSection & Typed<SectionType.HouseholdSidebar>) | (DistrictsSection & Typed<SectionType.Districts>) | (TitleSection & Typed<SectionType.Title>) | (NotificationsSection & Typed<SectionType.Notifications>) | (PoliciesSection & Typed<SectionType.Policies>) | (ProfitabilitySection & Typed<SectionType.Profitability>) | (AverageHappinessSection & Typed<SectionType.AverageHappiness>) | (ScheduleSection & Typed<SectionType.Schedule>) | (LineSection & Typed<SectionType.Line>) | (LinesSection & Typed<SectionType.Lines>) | (ColorSection & Typed<SectionType.Color>) | (LineVisualizerSection & Typed<SectionType.LineVisualizer>) | (TicketPriceSection & Typed<SectionType.TicketPrice>) | (VehicleCountSection & Typed<SectionType.VehicleCount>) | (AttractivenessSection & Typed<SectionType.Attractiveness>) | (EfficiencySection & Typed<SectionType.Efficiency>) | (EmployeesSection & Typed<SectionType.Employees>) | (UpkeepSection & Typed<SectionType.Upkeep>) | (DistrictUpkeepSection & Typed<SectionType.DistrictUpkeep>) | (LeisureDistrictStatusSection & Typed<SectionType.LeisureDistrictStatus>) | (LeisureDistrictInfoSection & Typed<SectionType.LeisureDistrictInfo>) | (LeisureDistrictAppealSection & Typed<SectionType.LeisureDistrictAppeal>) | (LevelSection & Typed<SectionType.Level>) | (EducationSection & Typed<SectionType.Education>) | (PollutionSection & Typed<SectionType.Pollution>) | (PollutionSensitivitySection & Typed<SectionType.PollutionSensitivity>) | (DistrictPollutionSection & Typed<SectionType.DistrictPollution>) | (HealthcareSection & Typed<SectionType.Healthcare>) | (DeathcareSection & Typed<SectionType.Deathcare>) | (GarbageSection & Typed<SectionType.Garbage>) | (PoliceSection & Typed<SectionType.Police>) | (VehiclesSection & Typed<SectionType.Vehicles>) | (DispatchedVehiclesSection & Typed<SectionType.DispatchedVehicles>) | (ElectricitySection & Typed<SectionType.Electricity>) | (TransformerSection & Typed<SectionType.Transformer>) | (BatterySection & Typed<SectionType.Battery>) | (WaterSection & Typed<SectionType.Water>) | (SewageSection & Typed<SectionType.Sewage>) | (FireSection & Typed<SectionType.Fire>) | (PrisonSection & Typed<SectionType.Prison>) | (ShelterSection & Typed<SectionType.Shelter>) | (ParkingSection & Typed<SectionType.Parking>) | (ParkSection & Typed<SectionType.Park>) | (ParkVisitorsSection & Typed<SectionType.ParkVisitors>) | (ParkVisitorDebugSection & Typed<SectionType.ParkVisitorDebug>) | (BuildingUtilitiesDebugSection & Typed<SectionType.BuildingUtilitiesDebug>) | (MailSection & Typed<SectionType.Mail>) | (RoadSection & Typed<SectionType.Road>) | (CompanySection & Typed<SectionType.Company>) | (StorageSection & Typed<SectionType.Storage>) | (TradedResourcesSection & Typed<SectionType.TradedResourcesSection>) | (PrivateVehicleSection & Typed<SectionType.PrivateVehicle>) | (PublicTransportVehicleSection & Typed<SectionType.PublicTransportVehicle>) | (CargoTransportVehicleSection & Typed<SectionType.CargoTransportVehicle>) | (DeliveryVehicleSection & Typed<SectionType.DeliveryVehicle>) | (HealthcareVehicleSection & Typed<SectionType.HealthcareVehicle>) | (FireVehicleSection & Typed<SectionType.FireVehicle>) | (PoliceVehicleSection & Typed<SectionType.PoliceVehicle>) | (MaintenanceVehicleSection & Typed<SectionType.MaintenanceVehicle>) | (MaintenanceVehicleDebugSection & Typed<SectionType.MaintenanceVehicleDebug>) | (DeathcareVehicleSection & Typed<SectionType.DeathcareVehicle>) | (PostVehicleSection & Typed<SectionType.PostVehicle>) | (GarbageVehicleSection & Typed<SectionType.GarbageVehicle>) | (ExtractorVehicleSection & Typed<SectionType.ExtractorVehicle>) | (PassengersSection & Typed<SectionType.Passengers>) | (CargoSection & Typed<SectionType.Cargo>) | (StatusSection & Typed<SectionType.Status>) | (CitizenSection & Typed<SectionType.Citizen>) | (CitizenLeisureDistrictDebugSection & Typed<SectionType.CitizenLeisureDistrictDebug>) | (CitizenLeisureDebugSection & Typed<SectionType.CitizenLeisureDebug>) | (CitizenLeisureSearchDebugSection & Typed<SectionType.CitizenLeisureSearchDebug>) | (SelectVehiclesSection & Typed<SectionType.SelectVehicles>) | (DestroyedBuildingSection & Typed<SectionType.DestroyedBuilding>) | (DestroyedTreeSection & Typed<SectionType.DestroyedTree>) | (ComfortSection & Typed<SectionType.Comfort>) | (UpgradesSection & Typed<SectionType.Upgrades>) | (UpgradePropertiesSection & Typed<SectionType.UpgradeProperties>) | (VisualCustomizeSection & Typed<SectionType.VisualCustomize>) | (ParkManagementSection & Typed<SectionType.ParkManagement>) | (ParkManagementDebugSection & Typed<SectionType.ParkManagementDebug>) | (DistrictVisibilitySection & Typed<SectionType.DistrictVisibility>) | null)[]>;
  const middleSections$: ValueBinding<((ResourceSection & Typed<SectionType.Resource>) | (LocalServicesSection & Typed<SectionType.LocalServices>) | (ActionsSection & Typed<SectionType.Actions>) | (DescriptionSection & Typed<SectionType.Description>) | (BuildingTraitsSection & Typed<SectionType.BuildingTraits>) | (ContentPrerequisiteSection & Typed<SectionType.ContentPrerequisite>) | (PdxModsSection & Typed<SectionType.PdxMods>) | (DeveloperSection & Typed<SectionType.Developer>) | (ResidentsSection & Typed<SectionType.Residents>) | (HouseholdSidebarSection & Typed<SectionType.HouseholdSidebar>) | (DistrictsSection & Typed<SectionType.Districts>) | (TitleSection & Typed<SectionType.Title>) | (NotificationsSection & Typed<SectionType.Notifications>) | (PoliciesSection & Typed<SectionType.Policies>) | (ProfitabilitySection & Typed<SectionType.Profitability>) | (AverageHappinessSection & Typed<SectionType.AverageHappiness>) | (ScheduleSection & Typed<SectionType.Schedule>) | (LineSection & Typed<SectionType.Line>) | (LinesSection & Typed<SectionType.Lines>) | (ColorSection & Typed<SectionType.Color>) | (LineVisualizerSection & Typed<SectionType.LineVisualizer>) | (TicketPriceSection & Typed<SectionType.TicketPrice>) | (VehicleCountSection & Typed<SectionType.VehicleCount>) | (AttractivenessSection & Typed<SectionType.Attractiveness>) | (EfficiencySection & Typed<SectionType.Efficiency>) | (EmployeesSection & Typed<SectionType.Employees>) | (UpkeepSection & Typed<SectionType.Upkeep>) | (DistrictUpkeepSection & Typed<SectionType.DistrictUpkeep>) | (LeisureDistrictStatusSection & Typed<SectionType.LeisureDistrictStatus>) | (LeisureDistrictInfoSection & Typed<SectionType.LeisureDistrictInfo>) | (LeisureDistrictAppealSection & Typed<SectionType.LeisureDistrictAppeal>) | (LevelSection & Typed<SectionType.Level>) | (EducationSection & Typed<SectionType.Education>) | (PollutionSection & Typed<SectionType.Pollution>) | (PollutionSensitivitySection & Typed<SectionType.PollutionSensitivity>) | (DistrictPollutionSection & Typed<SectionType.DistrictPollution>) | (HealthcareSection & Typed<SectionType.Healthcare>) | (DeathcareSection & Typed<SectionType.Deathcare>) | (GarbageSection & Typed<SectionType.Garbage>) | (PoliceSection & Typed<SectionType.Police>) | (VehiclesSection & Typed<SectionType.Vehicles>) | (DispatchedVehiclesSection & Typed<SectionType.DispatchedVehicles>) | (ElectricitySection & Typed<SectionType.Electricity>) | (TransformerSection & Typed<SectionType.Transformer>) | (BatterySection & Typed<SectionType.Battery>) | (WaterSection & Typed<SectionType.Water>) | (SewageSection & Typed<SectionType.Sewage>) | (FireSection & Typed<SectionType.Fire>) | (PrisonSection & Typed<SectionType.Prison>) | (ShelterSection & Typed<SectionType.Shelter>) | (ParkingSection & Typed<SectionType.Parking>) | (ParkSection & Typed<SectionType.Park>) | (ParkVisitorsSection & Typed<SectionType.ParkVisitors>) | (ParkVisitorDebugSection & Typed<SectionType.ParkVisitorDebug>) | (BuildingUtilitiesDebugSection & Typed<SectionType.BuildingUtilitiesDebug>) | (MailSection & Typed<SectionType.Mail>) | (RoadSection & Typed<SectionType.Road>) | (CompanySection & Typed<SectionType.Company>) | (StorageSection & Typed<SectionType.Storage>) | (TradedResourcesSection & Typed<SectionType.TradedResourcesSection>) | (PrivateVehicleSection & Typed<SectionType.PrivateVehicle>) | (PublicTransportVehicleSection & Typed<SectionType.PublicTransportVehicle>) | (CargoTransportVehicleSection & Typed<SectionType.CargoTransportVehicle>) | (DeliveryVehicleSection & Typed<SectionType.DeliveryVehicle>) | (HealthcareVehicleSection & Typed<SectionType.HealthcareVehicle>) | (FireVehicleSection & Typed<SectionType.FireVehicle>) | (PoliceVehicleSection & Typed<SectionType.PoliceVehicle>) | (MaintenanceVehicleSection & Typed<SectionType.MaintenanceVehicle>) | (MaintenanceVehicleDebugSection & Typed<SectionType.MaintenanceVehicleDebug>) | (DeathcareVehicleSection & Typed<SectionType.DeathcareVehicle>) | (PostVehicleSection & Typed<SectionType.PostVehicle>) | (GarbageVehicleSection & Typed<SectionType.GarbageVehicle>) | (ExtractorVehicleSection & Typed<SectionType.ExtractorVehicle>) | (PassengersSection & Typed<SectionType.Passengers>) | (CargoSection & Typed<SectionType.Cargo>) | (StatusSection & Typed<SectionType.Status>) | (CitizenSection & Typed<SectionType.Citizen>) | (CitizenLeisureDistrictDebugSection & Typed<SectionType.CitizenLeisureDistrictDebug>) | (CitizenLeisureDebugSection & Typed<SectionType.CitizenLeisureDebug>) | (CitizenLeisureSearchDebugSection & Typed<SectionType.CitizenLeisureSearchDebug>) | (SelectVehiclesSection & Typed<SectionType.SelectVehicles>) | (DestroyedBuildingSection & Typed<SectionType.DestroyedBuilding>) | (DestroyedTreeSection & Typed<SectionType.DestroyedTree>) | (ComfortSection & Typed<SectionType.Comfort>) | (UpgradesSection & Typed<SectionType.Upgrades>) | (UpgradePropertiesSection & Typed<SectionType.UpgradeProperties>) | (VisualCustomizeSection & Typed<SectionType.VisualCustomize>) | (ParkManagementSection & Typed<SectionType.ParkManagement>) | (ParkManagementDebugSection & Typed<SectionType.ParkManagementDebug>) | (DistrictVisibilitySection & Typed<SectionType.DistrictVisibility>) | null)[]>;
  const bottomSections$: ValueBinding<((ResourceSection & Typed<SectionType.Resource>) | (LocalServicesSection & Typed<SectionType.LocalServices>) | (ActionsSection & Typed<SectionType.Actions>) | (DescriptionSection & Typed<SectionType.Description>) | (BuildingTraitsSection & Typed<SectionType.BuildingTraits>) | (ContentPrerequisiteSection & Typed<SectionType.ContentPrerequisite>) | (PdxModsSection & Typed<SectionType.PdxMods>) | (DeveloperSection & Typed<SectionType.Developer>) | (ResidentsSection & Typed<SectionType.Residents>) | (HouseholdSidebarSection & Typed<SectionType.HouseholdSidebar>) | (DistrictsSection & Typed<SectionType.Districts>) | (TitleSection & Typed<SectionType.Title>) | (NotificationsSection & Typed<SectionType.Notifications>) | (PoliciesSection & Typed<SectionType.Policies>) | (ProfitabilitySection & Typed<SectionType.Profitability>) | (AverageHappinessSection & Typed<SectionType.AverageHappiness>) | (ScheduleSection & Typed<SectionType.Schedule>) | (LineSection & Typed<SectionType.Line>) | (LinesSection & Typed<SectionType.Lines>) | (ColorSection & Typed<SectionType.Color>) | (LineVisualizerSection & Typed<SectionType.LineVisualizer>) | (TicketPriceSection & Typed<SectionType.TicketPrice>) | (VehicleCountSection & Typed<SectionType.VehicleCount>) | (AttractivenessSection & Typed<SectionType.Attractiveness>) | (EfficiencySection & Typed<SectionType.Efficiency>) | (EmployeesSection & Typed<SectionType.Employees>) | (UpkeepSection & Typed<SectionType.Upkeep>) | (DistrictUpkeepSection & Typed<SectionType.DistrictUpkeep>) | (LeisureDistrictStatusSection & Typed<SectionType.LeisureDistrictStatus>) | (LeisureDistrictInfoSection & Typed<SectionType.LeisureDistrictInfo>) | (LeisureDistrictAppealSection & Typed<SectionType.LeisureDistrictAppeal>) | (LevelSection & Typed<SectionType.Level>) | (EducationSection & Typed<SectionType.Education>) | (PollutionSection & Typed<SectionType.Pollution>) | (PollutionSensitivitySection & Typed<SectionType.PollutionSensitivity>) | (DistrictPollutionSection & Typed<SectionType.DistrictPollution>) | (HealthcareSection & Typed<SectionType.Healthcare>) | (DeathcareSection & Typed<SectionType.Deathcare>) | (GarbageSection & Typed<SectionType.Garbage>) | (PoliceSection & Typed<SectionType.Police>) | (VehiclesSection & Typed<SectionType.Vehicles>) | (DispatchedVehiclesSection & Typed<SectionType.DispatchedVehicles>) | (ElectricitySection & Typed<SectionType.Electricity>) | (TransformerSection & Typed<SectionType.Transformer>) | (BatterySection & Typed<SectionType.Battery>) | (WaterSection & Typed<SectionType.Water>) | (SewageSection & Typed<SectionType.Sewage>) | (FireSection & Typed<SectionType.Fire>) | (PrisonSection & Typed<SectionType.Prison>) | (ShelterSection & Typed<SectionType.Shelter>) | (ParkingSection & Typed<SectionType.Parking>) | (ParkSection & Typed<SectionType.Park>) | (ParkVisitorsSection & Typed<SectionType.ParkVisitors>) | (ParkVisitorDebugSection & Typed<SectionType.ParkVisitorDebug>) | (BuildingUtilitiesDebugSection & Typed<SectionType.BuildingUtilitiesDebug>) | (MailSection & Typed<SectionType.Mail>) | (RoadSection & Typed<SectionType.Road>) | (CompanySection & Typed<SectionType.Company>) | (StorageSection & Typed<SectionType.Storage>) | (TradedResourcesSection & Typed<SectionType.TradedResourcesSection>) | (PrivateVehicleSection & Typed<SectionType.PrivateVehicle>) | (PublicTransportVehicleSection & Typed<SectionType.PublicTransportVehicle>) | (CargoTransportVehicleSection & Typed<SectionType.CargoTransportVehicle>) | (DeliveryVehicleSection & Typed<SectionType.DeliveryVehicle>) | (HealthcareVehicleSection & Typed<SectionType.HealthcareVehicle>) | (FireVehicleSection & Typed<SectionType.FireVehicle>) | (PoliceVehicleSection & Typed<SectionType.PoliceVehicle>) | (MaintenanceVehicleSection & Typed<SectionType.MaintenanceVehicle>) | (MaintenanceVehicleDebugSection & Typed<SectionType.MaintenanceVehicleDebug>) | (DeathcareVehicleSection & Typed<SectionType.DeathcareVehicle>) | (PostVehicleSection & Typed<SectionType.PostVehicle>) | (GarbageVehicleSection & Typed<SectionType.GarbageVehicle>) | (ExtractorVehicleSection & Typed<SectionType.ExtractorVehicle>) | (PassengersSection & Typed<SectionType.Passengers>) | (CargoSection & Typed<SectionType.Cargo>) | (StatusSection & Typed<SectionType.Status>) | (CitizenSection & Typed<SectionType.Citizen>) | (CitizenLeisureDistrictDebugSection & Typed<SectionType.CitizenLeisureDistrictDebug>) | (CitizenLeisureDebugSection & Typed<SectionType.CitizenLeisureDebug>) | (CitizenLeisureSearchDebugSection & Typed<SectionType.CitizenLeisureSearchDebug>) | (SelectVehiclesSection & Typed<SectionType.SelectVehicles>) | (DestroyedBuildingSection & Typed<SectionType.DestroyedBuilding>) | (DestroyedTreeSection & Typed<SectionType.DestroyedTree>) | (ComfortSection & Typed<SectionType.Comfort>) | (UpgradesSection & Typed<SectionType.Upgrades>) | (UpgradePropertiesSection & Typed<SectionType.UpgradeProperties>) | (VisualCustomizeSection & Typed<SectionType.VisualCustomize>) | (ParkManagementSection & Typed<SectionType.ParkManagement>) | (ParkManagementDebugSection & Typed<SectionType.ParkManagementDebug>) | (DistrictVisibilitySection & Typed<SectionType.DistrictVisibility>) | null)[]>;
  const titleSection$: ValueBinding<TitleSection | null>;
  const developerSection$: ValueBinding<DeveloperSection | null>;
  const lineVisualizerSection$: ValueBinding<LineVisualizerSection | null>;
  const householdSidebarSection$: ValueBinding<HouseholdSidebarSection | null>;
  const tooltipTags$: ValueBinding<string[]>;
  const selectedRoute$: ValueBinding<Entity>;
  const selectEntity: (entity: Entity) => void;
  const setSelectedRoute: (entity: Entity) => void;
  const clearSelection: () => void;
  export enum SectionType {
  	Resource = "Game.UI.InGame.ResourceSection",
  	LocalServices = "Game.UI.InGame.LocalServicesSection",
  	Actions = "Game.UI.InGame.ActionsSection",
  	Description = "Game.UI.InGame.DescriptionSection",
  	BuildingTraits = "Game.UI.InGame.BuildingTraitsSection",
  	ContentPrerequisite = "Game.UI.InGame.ContentPrerequisiteSection",
  	PdxMods = "Game.UI.InGame.PdxModsSection",
  	Developer = "Game.UI.InGame.DeveloperSection",
  	Residents = "Game.UI.InGame.ResidentsSection",
  	HouseholdSidebar = "Game.UI.InGame.HouseholdSidebarSection",
  	Districts = "Game.UI.InGame.DistrictsSection",
  	Title = "Game.UI.InGame.TitleSection",
  	Notifications = "Game.UI.InGame.NotificationsSection",
  	Policies = "Game.UI.InGame.PoliciesSection",
  	Profitability = "Game.UI.InGame.ProfitabilitySection",
  	AverageHappiness = "Game.UI.InGame.AverageHappinessSection",
  	Schedule = "Game.UI.InGame.ScheduleSection",
  	Line = "Game.UI.InGame.LineSection",
  	Lines = "Game.UI.InGame.LinesSection",
  	Color = "Game.UI.InGame.ColorSection",
  	LineVisualizer = "Game.UI.InGame.LineVisualizerSection",
  	TicketPrice = "Game.UI.InGame.TicketPriceSection",
  	VehicleCount = "Game.UI.InGame.VehicleCountSection",
  	Attractiveness = "Game.UI.InGame.AttractivenessSection",
  	Efficiency = "Game.UI.InGame.EfficiencySection",
  	Employees = "Game.UI.InGame.EmployeesSection",
  	Upkeep = "Game.UI.InGame.UpkeepSection",
  	DistrictUpkeep = "Game.UI.InGame.DistrictUpkeepSection",
  	LeisureDistrictStatus = "Game.UI.InGame.LeisureDistrictStatusSection",
  	LeisureDistrictInfo = "Game.UI.InGame.LeisureDistrictInfoSection",
  	LeisureDistrictAppeal = "Game.UI.InGame.LeisureDistrictAppealSection",
  	Level = "Game.UI.InGame.LevelSection",
  	Education = "Game.UI.InGame.EducationSection",
  	Pollution = "Game.UI.InGame.PollutionSection",
  	PollutionSensitivity = "Game.UI.InGame.PollutionSensitivitySection",
  	DistrictPollution = "Game.UI.InGame.DistrictPollutionSection",
  	Healthcare = "Game.UI.InGame.HealthcareSection",
  	Deathcare = "Game.UI.InGame.DeathcareSection",
  	Garbage = "Game.UI.InGame.GarbageSection",
  	Police = "Game.UI.InGame.PoliceSection",
  	Vehicles = "Game.UI.InGame.VehiclesSection",
  	DispatchedVehicles = "Game.UI.InGame.DispatchedVehiclesSection",
  	Electricity = "Game.UI.InGame.ElectricitySection",
  	Transformer = "Game.UI.InGame.TransformerSection",
  	Battery = "Game.UI.InGame.BatterySection",
  	Water = "Game.UI.InGame.WaterSection",
  	Sewage = "Game.UI.InGame.SewageSection",
  	Fire = "Game.UI.InGame.FireSection",
  	Prison = "Game.UI.InGame.PrisonSection",
  	Shelter = "Game.UI.InGame.ShelterSection",
  	Parking = "Game.UI.InGame.ParkingSection",
  	Park = "Game.UI.InGame.ParkSection",
  	ParkVisitors = "Game.UI.InGame.ParkVisitorsSection",
  	ParkVisitorDebug = "Game.UI.InGame.ParkVisitorDebugSection",
  	BuildingUtilitiesDebug = "Game.UI.InGame.BuildingUtilitiesDebugSection",
  	Mail = "Game.UI.InGame.MailSection",
  	Road = "Game.UI.InGame.RoadSection",
  	Company = "Game.UI.InGame.CompanySection",
  	Storage = "Game.UI.InGame.StorageSection",
  	TradedResourcesSection = "Game.UI.InGame.TradedResourcesSection",
  	PrivateVehicle = "Game.UI.InGame.PrivateVehicleSection",
  	PublicTransportVehicle = "Game.UI.InGame.PublicTransportVehicleSection",
  	CargoTransportVehicle = "Game.UI.InGame.CargoTransportVehicleSection",
  	DeliveryVehicle = "Game.UI.InGame.DeliveryVehicleSection",
  	HealthcareVehicle = "Game.UI.InGame.HealthcareVehicleSection",
  	FireVehicle = "Game.UI.InGame.FireVehicleSection",
  	PoliceVehicle = "Game.UI.InGame.PoliceVehicleSection",
  	MaintenanceVehicle = "Game.UI.InGame.MaintenanceVehicleSection",
  	MaintenanceVehicleDebug = "Game.UI.InGame.MaintenanceVehicleDebugSection",
  	DeathcareVehicle = "Game.UI.InGame.DeathcareVehicleSection",
  	PostVehicle = "Game.UI.InGame.PostVehicleSection",
  	GarbageVehicle = "Game.UI.InGame.GarbageVehicleSection",
  	ExtractorVehicle = "Game.UI.InGame.ExtractorVehicleSection",
  	Passengers = "Game.UI.InGame.PassengersSection",
  	Cargo = "Game.UI.InGame.CargoSection",
  	Load = "Game.UI.InGame.LoadSection",
  	Status = "Game.UI.InGame.StatusSection",
  	Citizen = "Game.UI.InGame.CitizenSection",
  	CitizenLeisureDistrictDebug = "Game.UI.InGame.CitizenLeisureDistrictDebugSection",
  	CitizenLeisureDebug = "Game.UI.InGame.CitizenLeisureDebugSection",
  	CitizenLeisureSearchDebug = "Game.UI.InGame.CitizenLeisureSearchDebugSection",
  	DummyHuman = "Game.UI.InGame.DummyHumanSection",
  	Animal = "Game.UI.InGame.AnimalSection",
  	SelectVehicles = "Game.UI.InGame.SelectVehiclesSection",
  	DestroyedBuilding = "Game.UI.InGame.DestroyedBuildingSection",
  	DestroyedTree = "Game.UI.InGame.DestroyedTreeSection",
  	Comfort = "Game.UI.InGame.ComfortSection",
  	Upgrades = "Game.UI.InGame.UpgradesSection",
  	UpgradeProperties = "Game.UI.InGame.UpgradePropertiesSection",
  	VisualCustomize = "Game.UI.InGame.VisualCustomizeSection",
  	ParkManagement = "Game.UI.InGame.ParkManagementSection",
  	ParkManagementDebug = "Game.UI.InGame.ParkManagementDebugSection",
  	DistrictVisibility = "Game.UI.InGame.DistrictVisibilitySection"
  }
  export interface SelectedInfoSections {
  	[SectionType.Resource]: ResourceSection;
  	[SectionType.LocalServices]: LocalServicesSection;
  	[SectionType.Actions]: ActionsSection;
  	[SectionType.Description]: DescriptionSection;
  	[SectionType.BuildingTraits]: BuildingTraitsSection;
  	[SectionType.ContentPrerequisite]: ContentPrerequisiteSection;
  	[SectionType.PdxMods]: PdxModsSection;
  	[SectionType.Developer]: DeveloperSection;
  	[SectionType.Residents]: ResidentsSection;
  	[SectionType.HouseholdSidebar]: HouseholdSidebarSection;
  	[SectionType.Districts]: DistrictsSection;
  	[SectionType.Title]: TitleSection;
  	[SectionType.Notifications]: NotificationsSection;
  	[SectionType.Policies]: PoliciesSection;
  	[SectionType.Profitability]: ProfitabilitySection;
  	[SectionType.AverageHappiness]: AverageHappinessSection;
  	[SectionType.Schedule]: ScheduleSection;
  	[SectionType.Line]: LineSection;
  	[SectionType.Lines]: LinesSection;
  	[SectionType.Color]: ColorSection;
  	[SectionType.LineVisualizer]: LineVisualizerSection;
  	[SectionType.TicketPrice]: TicketPriceSection;
  	[SectionType.VehicleCount]: VehicleCountSection;
  	[SectionType.Attractiveness]: AttractivenessSection;
  	[SectionType.Efficiency]: EfficiencySection;
  	[SectionType.Employees]: EmployeesSection;
  	[SectionType.Upkeep]: UpkeepSection;
  	[SectionType.DistrictUpkeep]: DistrictUpkeepSection;
  	[SectionType.LeisureDistrictStatus]: LeisureDistrictStatusSection;
  	[SectionType.LeisureDistrictInfo]: LeisureDistrictInfoSection;
  	[SectionType.LeisureDistrictAppeal]: LeisureDistrictAppealSection;
  	[SectionType.Level]: LevelSection;
  	[SectionType.Education]: EducationSection;
  	[SectionType.Pollution]: PollutionSection;
  	[SectionType.PollutionSensitivity]: PollutionSensitivitySection;
  	[SectionType.DistrictPollution]: DistrictPollutionSection;
  	[SectionType.Healthcare]: HealthcareSection;
  	[SectionType.Deathcare]: DeathcareSection;
  	[SectionType.Garbage]: GarbageSection;
  	[SectionType.Police]: PoliceSection;
  	[SectionType.Vehicles]: VehiclesSection;
  	[SectionType.DispatchedVehicles]: DispatchedVehiclesSection;
  	[SectionType.Electricity]: ElectricitySection;
  	[SectionType.Transformer]: TransformerSection;
  	[SectionType.Battery]: BatterySection;
  	[SectionType.Water]: WaterSection;
  	[SectionType.Sewage]: SewageSection;
  	[SectionType.Fire]: FireSection;
  	[SectionType.Prison]: PrisonSection;
  	[SectionType.Shelter]: ShelterSection;
  	[SectionType.Parking]: ParkingSection;
  	[SectionType.Park]: ParkSection;
  	[SectionType.ParkVisitors]: ParkVisitorsSection;
  	[SectionType.ParkVisitorDebug]: ParkVisitorDebugSection;
  	[SectionType.BuildingUtilitiesDebug]: BuildingUtilitiesDebugSection;
  	[SectionType.Mail]: MailSection;
  	[SectionType.Road]: RoadSection;
  	[SectionType.Company]: CompanySection;
  	[SectionType.Storage]: StorageSection;
  	[SectionType.TradedResourcesSection]: TradedResourcesSection;
  	[SectionType.PrivateVehicle]: PrivateVehicleSection;
  	[SectionType.PublicTransportVehicle]: PublicTransportVehicleSection;
  	[SectionType.CargoTransportVehicle]: CargoTransportVehicleSection;
  	[SectionType.DeliveryVehicle]: DeliveryVehicleSection;
  	[SectionType.HealthcareVehicle]: HealthcareVehicleSection;
  	[SectionType.FireVehicle]: FireVehicleSection;
  	[SectionType.PoliceVehicle]: PoliceVehicleSection;
  	[SectionType.MaintenanceVehicle]: MaintenanceVehicleSection;
  	[SectionType.MaintenanceVehicleDebug]: MaintenanceVehicleDebugSection;
  	[SectionType.DeathcareVehicle]: DeathcareVehicleSection;
  	[SectionType.PostVehicle]: PostVehicleSection;
  	[SectionType.GarbageVehicle]: GarbageVehicleSection;
  	[SectionType.ExtractorVehicle]: ExtractorVehicleSection;
  	[SectionType.Passengers]: PassengersSection;
  	[SectionType.Cargo]: CargoSection;
  	[SectionType.Load]: LoadSection;
  	[SectionType.Status]: StatusSection;
  	[SectionType.Citizen]: CitizenSection;
  	[SectionType.CitizenLeisureDistrictDebug]: CitizenLeisureDistrictDebugSection;
  	[SectionType.CitizenLeisureDebug]: CitizenLeisureDebugSection;
  	[SectionType.CitizenLeisureSearchDebug]: CitizenLeisureSearchDebugSection;
  	[SectionType.DummyHuman]: DummyHumanSection;
  	[SectionType.Animal]: AnimalSection;
  	[SectionType.SelectVehicles]: SelectVehiclesSection;
  	[SectionType.DestroyedBuilding]: DestroyedBuildingSection;
  	[SectionType.DestroyedTree]: DestroyedTreeSection;
  	[SectionType.Comfort]: ComfortSection;
  	[SectionType.Upgrades]: UpgradesSection;
  	[SectionType.UpgradeProperties]: UpgradePropertiesSection;
  	[SectionType.VisualCustomize]: VisualCustomizeSection;
  	[SectionType.ParkManagement]: ParkManagementSection;
  	[SectionType.ParkManagementDebug]: ParkManagementDebugSection;
  	[SectionType.DistrictVisibility]: DistrictVisibilitySection;
  }
  export enum SelectedInfoPanelTab {
  	Default = 0,
  	Customize = 1,
  	Visibility = 2,
  	Policies = 3,
  	Leisure = 4,
  	Pathfind = 5,
  	Utilities = 6,
  	Maintenance = 7,
  	Developer = 8
  }
  export type SelectedInfoSection = TypeFromMap<SelectedInfoSections>;
  export interface SelectedInfoSectionBase {
  	group: string;
  	tooltipKeys: string[];
  	tooltipTags: string[];
  }
  export interface ResourceSection extends SelectedInfoSectionBase {
  	resourceAmount: number;
  	resourceKey: string;
  }
  export interface LocalServicesSection extends SelectedInfoSectionBase {
  	localServiceBuildings: LocalServiceBuilding[];
  }
  export interface ActionsSection extends SelectedInfoSectionBase {
  	focusable: boolean;
  	focusing: boolean;
  	following: boolean;
  	followable: boolean;
  	moveable: boolean;
  	deletable: boolean;
  	isLeisureDistrict: boolean;
  	disabled: boolean;
  	disableable: boolean;
  	emptying: boolean;
  	emptiable: boolean;
  	hasLotTool: boolean;
  	hasDistrictTool: boolean;
  	overlayDistrict: boolean;
  	hasTrafficRoutes: boolean;
  	hasRandomizableDistrictName: boolean;
  }
  export interface DescriptionSection extends SelectedInfoSectionBase {
  	localeId: string | null;
  	effects: PrefabEffect[];
  	hasOverlayDistrictRequirement: boolean;
  	ignoringOverlayDistrictRequirement: boolean;
  }
  export interface ContentPrerequisiteSection extends SelectedInfoSectionBase {
  	contentPrefab: string;
  	modContentPrefab: string;
  }
  export interface PdxModsSection extends SelectedInfoSectionBase {
  	modId: string | null;
  }
  export interface DeveloperSection extends SelectedInfoSectionBase {
  	subsections: DeveloperSubsection[];
  }
  export interface ResidentsSection extends SelectedInfoSectionBase {
  	isHousehold: boolean;
  	isDistrict: boolean;
  	householdCount: number;
  	maxHouseholds: number;
  	residentCount: number;
  	petCount: number;
  	wealthKey: string;
  	wealthData: HouseholdWealthData;
  	residence: Name;
  	residenceEntity: Entity;
  	residenceKey: string;
  	educationData: ChartData;
  	ageData: ChartData;
  }
  export interface HouseholdWealthData {
  	income: number;
  	rent: number;
  	upkeep: number;
  	resourceCost: number;
  	fees: number;
  }
  export interface HouseholdSidebarSection extends SelectedInfoSectionBase {
  	variant: HouseholdSidebarVariant;
  	residence: HouseholdSidebarItem;
  	household: HouseholdSidebarItem;
  	households: number;
  	residents: number;
  	pets: number;
  }
  export interface DistrictsSection extends SelectedInfoSectionBase {
  	districtMissing: boolean;
  	districts: District[];
  }
  export interface TitleSection extends SelectedInfoSectionBase {
  	name: Name | null;
  	vkName: Name | null;
  	vkLocaleKey: string;
  	icon: string | null;
  }
  export interface NotificationsSection extends SelectedInfoSectionBase {
  	notifications: NotificationData[];
  }
  export interface PoliciesSection extends SelectedInfoSectionBase {
  	policies: PolicyData[];
  }
  export interface ProfitabilitySection extends SelectedInfoSectionBase {
  	profitability: NotificationData;
  	profitabilityFactors: Factor[];
  }
  export interface AverageHappinessSection extends SelectedInfoSectionBase {
  	averageHappiness: NotificationData;
  	happinessFactors: Factor[];
  }
  export interface VisualCustomizeSection extends SelectedInfoSectionBase {
  	meshColor: ColorSet;
  	colorSets: ColorSet[];
  	hasMeshColors: boolean;
  	canBeHistorical: boolean;
  	isHistorical: boolean;
  }
  export interface ParkManagementSection extends SelectedInfoSectionBase {
  	park: Entity;
  	isParkSelected: boolean;
  }
  export interface LeisureHappinessDebugInfo {
  	hasVisits: boolean;
  	happiness: number;
  	happinessPerResident: number;
  	residents: number;
  	residentShare: number;
  	visitQuality: number;
  	reviewVisitors: number;
  	afterVisit: number;
  	gainedPerVisit: number;
  	cityHappiness: number;
  }
  export interface ParkManagementDebugSection extends SelectedInfoSectionBase {
  	starRating: number;
  	lowEfficiencyWarning: boolean;
  	factorAttributionVisits: number;
  	factorBaselineRating: number;
  	factors: ReviewFactor[];
  	meanInputs: ReviewFactor[];
  	ratings: ReviewRating[];
  	leisureHappiness: LeisureHappinessDebugInfo;
  	meanEfficiency: number;
  	cityParkExperience: number;
  	zooExperience: number;
  	natureReserveExperience: number;
  	amusementParkExperience: number;
  	otherExperience: number;
  	ratingExperienceMultiplier: number;
  	profitabilityExperienceMultiplier: number;
  	profitRatio: number;
  	ticketRevenue: number;
  	staffExpense: number;
  	maintenanceExpense: number;
  	leisureTypePoints: LeisureTypePointsItem[];
  	targetCount: number;
  	enterCount: number;
  	leaveCount: number;
  	leaveBeforeEnterCount: number;
  	arrivalsWalk: number;
  	arrivalsPublicTransport: number;
  	arrivalsCar: number;
  	arrivalsBicycle: number;
  	averageRawPoints: number;
  	averageEffectivePoints: number;
  	attractiveness: number;
  	leaveReason_Default: number;
  	leaveReason_VisitComplete: number;
  	leaveReason_VisitRevert: number;
  	leaveReason_Death: number;
  	leaveReason_HealthProblems: number;
  	leaveReason_LeaveCity: number;
  	leaveReason_GoSleep: number;
  	leaveReason_GoWork: number;
  	leaveReason_GoSchool: number;
  	leaveReason_GoShopping: number;
  	leaveReason_InvalidDestination: number;
  	leaveReason_LeisureTimeUp: number;
  	leaveReason_ProviderFailed: number;
  	leaveReason_NothingLeftToVisit: number;
  	leaveReason_AmenitiesNotFound: number;
  	leaveReason_RoundTripTooLong: number;
  	leaveReason_BuildingsFull: number;
  	leaveBeforeEnterReason_Default: number;
  	leaveBeforeEnterReason_Death: number;
  	leaveBeforeEnterReason_HealthProblems: number;
  	leaveBeforeEnterReason_LeaveCity: number;
  	leaveBeforeEnterReason_GoSleep: number;
  	leaveBeforeEnterReason_GoWork: number;
  	leaveBeforeEnterReason_GoSchool: number;
  	leaveBeforeEnterReason_GoShopping: number;
  	leaveBeforeEnterReason_VisitRevert: number;
  	leaveBeforeEnterReason_InvalidDestination: number;
  	leaveBeforeEnterReason_LeisureTimeUp: number;
  	leaveBeforeEnterReason_ProviderFailed: number;
  	totalEntryFees: number;
  	entryFeesPerMonth: number;
  	landValueUpkeep: number;
  	landValueUpkeepAverage: number;
  	landValueUpkeepRate: number;
  	landValueUpkeepReferenceArea: number;
  	surfaceArea: number;
  	leisurePoints: number;
  	optimalEntryFee: number;
  	currentEntryFee: number;
  	currentPricePenalty: number;
  	leaveBeforeEnterReason_NothingLeftToVisit: number;
  	leaveBeforeEnterReason_RoundTripTooLong: number;
  }
  export interface DistrictVisibilitySection extends SelectedInfoSectionBase {
  	districtType: DistrictVisibilityType;
  	visibilityMode: DistrictVisibilityMode;
  	areaVisible: boolean;
  	nameScale: number;
  	markerScale: number;
  }
  export enum DistrictVisibilityType {
  	cityDistrict = 0,
  	leisureDistrict = 1
  }
  export enum DistrictVisibilityMode {
  	nameAndMarker = 0,
  	nameOnly = 1,
  	markerOnly = 2
  }
  export interface ScheduleSection extends SelectedInfoSectionBase {
  	schedule: number;
  }
  export interface LineSection extends SelectedInfoSectionBase {
  	length: number;
  	stops: number;
  	usage: number;
  	cargo: number;
  }
  export interface LinesSection extends SelectedInfoSectionBase {
  	hasLines: boolean;
  	lines: Line[];
  	hasPassengers: boolean;
  	passengers: number;
  }
  export interface ColorSection extends SelectedInfoSectionBase {
  	color: Color;
  }
  export interface LineVisualizerSection extends SelectedInfoSectionBase {
  	color: Color;
  	stops: LineStop[];
  	vehicles: LineVehicle[];
  	segments: LineSegment[];
  	stopCapacity: number;
  }
  export interface TicketPriceSection extends SelectedInfoSectionBase {
  	sliderData: PolicySliderData;
  }
  export interface VehicleCountSection extends SelectedInfoSectionBase {
  	vehicleCount: number;
  	activeVehicles: number;
  	vehicleCountMin: number;
  	vehicleCountMax: number;
  }
  export interface SelectVehiclesSection extends SelectedInfoSectionBase {
  	routePrefab: string;
  	selectedPrimaryVehicles: VehiclePrefab[];
  	selectedSecondaryVehicles: VehiclePrefab[];
  	availablePrimaryVehicles: VehiclePrefab[];
  	availableSecondaryVehicles: VehiclePrefab[];
  }
  export interface AttractivenessSection extends SelectedInfoSectionBase {
  	attractiveness: number;
  	baseAttractiveness: number;
  	factors: AttractivenessFactor[];
  }
  export interface EfficiencySection extends SelectedInfoSectionBase {
  	efficiency: number;
  	factors: EfficiencyFactor[];
  }
  export interface EmployeesSection extends SelectedInfoSectionBase {
  	employeeCount: number;
  	maxEmployees: number;
  	educationDataEmployees: ChartData;
  	educationDataWorkplaces: ChartData;
  }
  export interface UpkeepSection extends SelectedInfoSectionBase {
  	upkeeps: UpkeepItem[];
  	wages: number;
  	total: number;
  	inactive: boolean;
  }
  export interface DistrictUpkeepSection extends SelectedInfoSectionBase {
  	wages: number;
  	maintenance: number;
  	districtUpkeep: number;
  }
  export interface LeisureDistrictStatusSection extends SelectedInfoSectionBase {
  	parkType: number;
  	employees: number;
  	maxEmployees: number;
  	attractiveness: number;
  	monthlyVisitors: number;
  	rating: number;
  	freeEntry: boolean;
  }
  export interface LeisureDistrictInfoSection extends SelectedInfoSectionBase {
  	parkType: number;
  }
  export interface LeisureDistrictAppealSection extends SelectedInfoSectionBase {
  	leisurePoints: number[];
  }
  export interface LevelSection extends SelectedInfoSectionBase {
  	level: number;
  	maxLevel: number;
  	isUnderConstruction: boolean;
  	progress: number;
  	zone: string;
  }
  export interface EducationSection extends SelectedInfoSectionBase {
  	studentCount: number;
  	studentCapacity: number;
  	graduationTime: number;
  	failProbability: number;
  }
  export interface PollutionSection extends SelectedInfoSectionBase {
  	groundPollutionKey: Pollution$1;
  	airPollutionKey: Pollution$1;
  	noisePollutionKey: Pollution$1;
  }
  export interface PollutionSensitivitySection extends SelectedInfoSectionBase {
  	noisePollutionSensitivity: Pollution$1;
  	airPollutionSensitivity: Pollution$1;
  	groundPollutionSensitivity: Pollution$1;
  	noisePollutionEffect: number;
  	airPollutionEffect: number;
  	groundPollutionEffect: number;
  	noisePollutionStatus: PollutionSensitivityStatus;
  	airPollutionStatus: PollutionSensitivityStatus;
  	groundPollutionStatus: PollutionSensitivityStatus;
  	noisePollutionLevels: PollutionLevels;
  	airPollutionLevels: PollutionLevels;
  	groundPollutionLevels: PollutionLevels;
  }
  export interface PollutionLevels {
  	current: number;
  	penaltyStart: number;
  	fullPenalty: number;
  }
  export enum PollutionSensitivityStatus {
  	unaffected = 0,
  	slightlyAffected = 1,
  	heavilyAffected = 2,
  	nearLimit = 3
  }
  export interface DistrictPollutionSection extends SelectedInfoSectionBase {
  	groundPollutionKey: Pollution$1;
  	airPollutionKey: Pollution$1;
  	noisePollutionKey: Pollution$1;
  }
  export enum Pollution$1 {
  	none = 0,
  	low = 1,
  	medium = 2,
  	high = 3
  }
  export interface HealthcareSection extends SelectedInfoSectionBase {
  	patientCount: number;
  	patientCapacity: number;
  }
  export interface DeathcareSection extends SelectedInfoSectionBase {
  	bodyCount: number;
  	bodyCapacity: number;
  	processingSpeed: number;
  	processingCapacity: number;
  }
  export interface GarbageSection extends SelectedInfoSectionBase {
  	garbage: number;
  	garbageCapacity: number;
  	processingSpeed: number;
  	processingCapacity: number;
  	loadKey: string;
  }
  export interface PoliceSection extends SelectedInfoSectionBase {
  	prisonerCount: number;
  	prisonerCapacity: number;
  }
  export interface VehiclesSection extends SelectedInfoSectionBase {
  	vehicleKey: string;
  	vehicleCount: number;
  	availableVehicleCount: number;
  	vehicleCapacity: number;
  	vehicleList: Vehicle[];
  }
  export interface DispatchedVehiclesSection extends SelectedInfoSectionBase {
  	vehicleList: Vehicle[];
  }
  export interface ElectricitySection extends SelectedInfoSectionBase {
  	capacity: number;
  	production: number;
  }
  export interface TransformerSection extends SelectedInfoSectionBase {
  	capacity: number;
  	flow: number;
  }
  export interface BatterySection extends SelectedInfoSectionBase {
  	batteryCharge: number;
  	batteryCapacity: number;
  	flow: number;
  	remainingTime: number;
  }
  export interface WaterSection extends SelectedInfoSectionBase {
  	pollution: number;
  	capacity: number;
  	lastProduction: number;
  }
  export interface SewageSection extends SelectedInfoSectionBase {
  	capacity: number;
  	lastProcessed: number;
  	lastPurified: number;
  	purification: number;
  }
  export interface FireSection extends SelectedInfoSectionBase {
  	vehicleEfficiency: number;
  	disasterResponder: boolean;
  }
  export interface PrisonSection extends SelectedInfoSectionBase {
  	prisonerCount: number;
  	prisonerCapacity: number;
  }
  export interface ShelterSection extends SelectedInfoSectionBase {
  	sheltered: number;
  	shelterCapacity: number;
  }
  export interface ParkingSection extends SelectedInfoSectionBase {
  	parkedCars: number;
  	parkingCapacity: number;
  }
  export interface ParkSection extends SelectedInfoSectionBase {
  	maintenance: number;
  }
  export interface ParkVisitorsSection extends SelectedInfoSectionBase {
  	currentVisitors: number;
  	visitorCapacity: number;
  }
  export interface BuildingTraitsSection extends SelectedInfoSectionBase {
  	traits: BuildingTrait[];
  }
  export interface BuildingTrait {
  	key: string;
  	polarity: BuildingTraitPolarity;
  	value: number;
  	tags: string[];
  }
  export enum BuildingTraitPolarity {
  	Positive = 0,
  	Negative = 1,
  	Neutral = 2
  }
  export interface ParkVisitorDebugSection extends SelectedInfoSectionBase {
  	occupancyPresent: number;
  	occupancyCapacity: number;
  	visitorCapacity: number;
  	isRide: boolean;
  	queueVisitors: number;
  	queueCapacity: number;
  	seatedPassengers: number;
  	maxPassengers: number;
  	boardingTime: number;
  	boardingSteps: UtilityCalculationStep[];
  	stationSeconds: number;
  	hasRideCycle: boolean;
  	rideDuration: number;
  	runningSeconds: number;
  	rideState: string;
  	hasDeparture: boolean;
  	departureSeconds: number;
  	walkInTime: number;
  	walkingRiders: number;
  	inboundVisitors: number;
  	distanceToleranceMultiplier: number | null;
  	hasParkMaintenance: boolean;
  	maintenance: number;
  	maintenancePool: number;
  	baseWearPerMonth: number;
  	wearPerMonth: number;
  	wearSteps: UtilityCalculationStep[];
  	locationVisitors: number[];
  	locationVisitorHistory: number[];
  	leisureHappiness: LeisureHappinessDebugInfo;
  }
  export interface BuildingUtilitiesDebugSection extends SelectedInfoSectionBase {
  	hasElectricity: boolean;
  	electricityBase: number;
  	electricityWanted: number;
  	electricityFulfilled: number;
  	electricitySteps: UtilityCalculationStep[];
  	hasWater: boolean;
  	waterBase: number;
  	waterWanted: number;
  	waterFresh: number;
  	waterSewage: number;
  	waterPollution: number;
  	waterSteps: UtilityCalculationStep[];
  	hasGarbage: boolean;
  	garbageBase: number;
  	garbagePerDay: number;
  	garbageStored: number;
  	garbageSteps: UtilityCalculationStep[];
  }
  export interface UtilityCalculationStep {
  	label: string;
  	value: number;
  	policies: UtilityCalculationPolicy[];
  }
  export interface UtilityCalculationPolicy {
  	name: string;
  	absolute: number;
  	relative: number;
  }
  export interface MailSection extends SelectedInfoSectionBase {
  	sortingRate: number;
  	sortingCapacity: number;
  	localAmount: number;
  	unsortedAmount: number;
  	outgoingAmount: number;
  	storedAmount: number;
  	storageCapacity: number;
  	localKey: string;
  	unsortedKey: string;
  	type: MailSectionType;
  }
  export enum MailSectionType {
  	PostFacility = 0,
  	MailBox = 1
  }
  export interface RoadSection extends SelectedInfoSectionBase {
  	volumeData?: number[];
  	flowData?: number[];
  	length: number;
  	bestCondition?: number;
  	worstCondition?: number;
  	condition?: number;
  	upkeep: number;
  }
  export interface CompanySection extends SelectedInfoSectionBase {
  	companyName: Name | null;
  	isRentable: boolean;
  	input1: string | null;
  	input2: string | null;
  	output: string | null;
  	outputUnit: Unit | null;
  	sells: string | null;
  	stores: string | null;
  	hotelGuests: Number2 | null;
  	isCommercial?: boolean;
  	isStorage?: boolean;
  	BankBalance: number;
  	DailyCustomers: number;
  	ElectricityPaid: number;
  	GarbageFeePaid: number;
  	Income: number;
  	MaxNumberOfCustomers: number;
  	Profit: number;
  	RentPaid: number;
  	ResourcesBoughtPaid: number;
  	SewageFeePaid: number;
  	TaxesPaid: number;
  	WagesPaid: number;
  	WaterFeePaid: number;
  	ProductionRate: number;
  	industrialType: string | null;
  }
  export interface StorageSection extends SelectedInfoSectionBase {
  	stored: number;
  	capacity: number;
  	status: string;
  	storageType: string;
  	rawMaterials: Resource[];
  	processedGoods: Resource[];
  	mail: Resource[];
  }
  export interface TradedResourcesSection extends SelectedInfoSectionBase {
  	rawMaterials: Resource[];
  	processedGoods: Resource[];
  	mail: Resource[];
  }
  export interface DestroyedBuildingSection extends SelectedInfoSectionBase {
  	destroyer: string | null;
  	cleared: boolean;
  	progress: number;
  	status: string;
  }
  export interface DestroyedTreeSection extends SelectedInfoSectionBase {
  	destroyer: string | null;
  }
  export interface ComfortSection extends SelectedInfoSectionBase {
  	comfort: number;
  }
  export interface UpgradesSection extends SelectedInfoSectionBase {
  	extensions: Upgrade[];
  	subBuildings: Upgrade[];
  }
  export interface UpgradePropertiesSection extends SelectedInfoSectionBase {
  	mainBuilding: Entity;
  	mainBuildingName: Name;
  	upgrade: Entity;
  	type: UpgradeType;
  }
  export interface VehicleSection extends SelectedInfoSectionBase {
  	stateKey: string;
  	owner: Location$1;
  	fromOutside: boolean;
  	nextStop: Location$1;
  }
  export interface VehicleSectionProps extends SelectedInfoSectionProps {
  	stateKey: string;
  	owner: Location$1;
  	fromOutside: boolean;
  	nextStop: Location$1;
  }
  export interface VehicleWithLineSection extends VehicleSection {
  	line: Name | null;
  	lineEntity: Entity;
  }
  export interface VehicleWithLineSectionProps extends VehicleSectionProps {
  	line: Name | null;
  	lineEntity: Entity;
  }
  export interface PrivateVehicleSection extends VehicleSection {
  	keeper: Name | null;
  	keeperEntity: Entity | null;
  	vehicleKey: string;
  }
  export interface PublicTransportVehicleSection extends VehicleWithLineSection {
  	vehicleKey: string;
  	showDestination: boolean;
  }
  export interface CargoTransportVehicleSection extends VehicleWithLineSection {
  }
  export interface DeliveryVehicleSection extends VehicleSection {
  	resourceKey: string;
  	vehicleKey: string;
  }
  export interface HealthcareVehicleSection extends VehicleSection {
  	patient: Name | null;
  	patientEntity: Entity | null;
  	vehicleKey: string;
  }
  export interface FireVehicleSection extends VehicleSection {
  	vehicleKey: string;
  }
  export interface PoliceVehicleSection extends VehicleSection {
  	criminal: Name | null;
  	criminalEntity: Entity | null;
  	vehicleKey: string;
  }
  export interface MaintenanceVehicleSection extends VehicleSection {
  	workShift: number;
  }
  export interface MaintenanceVehicleDebugSection extends SelectedInfoSectionBase {
  	maintained: number;
  	capacity: number;
  	maintenanceRate: number;
  	capacitySteps: UtilityCalculationStep[];
  	vehicleEfficiency: number;
  	hasDepot: boolean;
  	dispatchEfficiency: number;
  	efficiencySteps: UtilityCalculationStep[];
  }
  export interface DeathcareVehicleSection extends VehicleSection {
  	dead: Name | null;
  	deadEntity: Entity | null;
  }
  export interface PostVehicleSection extends VehicleSection {
  }
  export interface GarbageVehicleSection extends VehicleSection {
  	vehicleKey: string;
  }
  export interface ExtractorVehicleSection extends VehicleSection {
  	vehicleKey: string;
  }
  export interface PassengersSection extends SelectedInfoSectionBase {
  	expanded: boolean;
  	passengers: number;
  	maxPassengers: number;
  	pets: number;
  	vehiclePassengerKey: string;
  }
  export interface CargoSection extends SelectedInfoSectionBase {
  	expanded: boolean;
  	cargo: number;
  	capacity: number;
  	rawMaterials: Resource[];
  	processedGoods: Resource[];
  	mail: Resource[];
  	cargoKey: string;
  }
  export interface LoadSection extends SelectedInfoSectionBase {
  	__Type: "Game.UI.InGame.LoadSection";
  	expanded: boolean;
  	load: number;
  	capacity: number;
  	loadKey: string;
  }
  export interface StatusSection extends SelectedInfoSectionBase {
  	conditions: NotificationData[];
  	notifications: NotificationData[];
  	happiness: NotificationData | null;
  }
  export interface CitizenSection extends SelectedInfoSectionBase {
  	citizenKey: string;
  	stateKey: string;
  	household: Name | null;
  	householdEntity: Entity | null;
  	residence: Name | null;
  	residenceEntity: Entity | null;
  	residenceKey: string;
  	workplace: Name | null;
  	workplaceEntity: Entity | null;
  	workplaceKey: string;
  	occupationKey: string;
  	jobLevelKey: string;
  	school: Name | null;
  	schoolEntity: Entity | null;
  	schoolLevel: number;
  	educationKey: string;
  	ageKey: string;
  	wealthKey: string;
  	destination: Name | null;
  	destinationEntity: Entity | null;
  	destinationKey: string;
  }
  export interface CitizenLeisureDistrictDebugSection extends SelectedInfoSectionBase {
  	hasLeisureState: boolean;
  	inLeisureDistrict: boolean;
  	leisureDistrict: number;
  	leisureChangeFrame: number;
  	currentFrame: number;
  	firstUpdateAtTarget: boolean;
  	targetVisitCount: number;
  	visitAmenities: boolean;
  	isLastVisit: boolean;
  	leaveReason: string;
  	framesSinceLeave: number;
  	visitedLeisures: number[];
  	visitedLeisuresAmenity: boolean[];
  	visitedLeisuresBasePoints: number[];
  	visitedLeisuresAppeal: number[];
  }
  export interface CitizenLeisureDebugSection extends SelectedInfoSectionBase {
  	leisureCounter: number;
  	leisureQuality: number;
  	wellbeingEffect: number;
  	isTourist: boolean;
  	isDoingLeisure: boolean;
  	engagedInActivity: boolean;
  	leisureFramesLeft: number;
  	leaveReason: string;
  	framesLeftAtLeave: number;
  	isOnDistrictRound: boolean;
  	isWorker: boolean;
  	workShift: string;
  	isOffDay: boolean;
  	isTimeToWork: boolean;
  	stayType: string;
  	gainPerRound: number;
  	adjustedLeisurePoints: number;
  	adjustedLeisurePointsRatio: number;
  	leaveChancePerRound: number;
  	leaveChancePerRoll: number;
  	stayRolls: LeisureStayRoll[];
  }
  export interface LeisureStayRoll {
  	gain: number;
  	counter: number;
  	quality: number;
  	visitGrade: number;
  	venueValueRatio: number;
  	baseChancePerRound: number;
  	shortfall: number;
  	chancePerRound: number;
  	roundsPerUpdate: number;
  	chancePerRoll: number;
  	roll: number;
  	outcome: string;
  }
  export interface CitizenLeisureSearchDebugSection extends SelectedInfoSectionBase {
  	isTourist: boolean;
  	leisureState: string;
  	gameMinutesPerSecond: number;
  	search: LeisureSearch | null;
  	searchResult: LeisureSearchResult | null;
  	candidateCount: number;
  	candidateOutcomes: LeisureCandidateOutcome[];
  	candidates: LeisureCandidate[];
  }
  export interface LeisureTypeWeight {
  	type: string;
  	weight: number;
  }
  export interface LeisureSearch {
  	type: string;
  	typeSource: string;
  	chanceRoll: number;
  	districtChance: number;
  	touristAttractionChance: number;
  	weightRoll: number;
  	incomeRatio: number;
  	typeWeights: LeisureTypeWeight[];
  	pathfind: boolean;
  	insideLeisureDistrict: boolean;
  	methods: string;
  	pathfindWeights: number[];
  	priorityMaxCost: number;
  	timeMaxCost: number;
  	maxCost: number;
  }
  export interface LeisureSearchResult {
  	ofLastSearch: boolean;
  	outcome: string;
  	targetAvailability: string;
  	destination: Name | null;
  	destinationEntity: Entity | null;
  	methods: string;
  	freeForLeisure: boolean;
  	partOfLeisureDistrict: boolean;
  	insideLeisureDistrict: boolean;
  	travelSeconds: number;
  	distance: number;
  	totalCost: number;
  	leisureSecondsLeft: number;
  	roundTripTolerance: number;
  	toleratedSeconds: number;
  	requiredStaySeconds: number;
  }
  export interface LeisureCandidateOutcome {
  	outcome: string;
  	count: number;
  }
  export interface LeisureCandidate {
  	name: Name | null;
  	entity: Entity | null;
  	chosen: boolean;
  	outcome: string;
  	leisureType: string;
  	partOfLeisureDistrict: boolean;
  	wrongTypePenalty: number;
  	districtBonus: number;
  	districtScorePenalty: number;
  	leisurePointsBonus: number;
  	randomPenalty: number;
  	urgencyFactor: number;
  	storeFillPenalty: number;
  	capacityPenalty: number;
  	reservedPenalty: number;
  	occupancy: number;
  	claimedOccupancy: number;
  	stored: number;
  	penalty: number;
  }
  export interface DummyHumanSection extends SelectedInfoSectionBase {
  	__Type: "Game.UI.InGame.DummyHumanSection";
  	origin: Name | null;
  	originEntity: Entity | null;
  	destination: Name | null;
  	destinationEntity: Entity | null;
  }
  export interface AnimalSection extends SelectedInfoSectionBase {
  	__Type: "Game.UI.InGame.AnimalSection";
  	typeKey: string;
  	owner: Name | null;
  	ownerEntity: Entity | null;
  	destination: Name | null;
  	destinationEntity: Entity | null;
  }
  export enum DeveloperSubsectionType {
  	GenericInfo = "Game.UI.InGame.GenericInfo",
  	CapacityInfo = "Game.UI.InGame.CapacityInfo",
  	InfoList = "Game.UI.InGame.InfoList"
  }
  export interface DeveloperSubsections {
  	[DeveloperSubsectionType.GenericInfo]: GenericInfo;
  	[DeveloperSubsectionType.CapacityInfo]: CapacityInfo;
  	[DeveloperSubsectionType.InfoList]: InfoList;
  }
  export type DeveloperSubsection = TypeFromMap<DeveloperSubsections>;
  export interface GenericInfo {
  	label: string;
  	value: string;
  	target: Entity | null;
  }
  export interface CapacityInfo {
  	label: string;
  	value: number;
  	max: number;
  }
  export interface InfoList {
  	label: string;
  	list: Item[];
  }
  export enum OverlayDistrictType {
  	None = -1,
  	LeisureDistrict = 0
  }
  export interface District {
  	name: Name;
  	entity: Entity;
  	overlayType: OverlayDistrictType;
  }
  export interface UpgradeInfo {
  	id: string;
  	typeIdKey: string;
  	icon: string;
  	cost: number;
  	locked: boolean;
  	forbidden: boolean;
  	entity: Entity;
  }
  export interface Upgrade {
  	name: Name;
  	entity: Entity;
  	disabled: boolean;
  	focused: boolean;
  }
  export enum UpgradeType {
  	Extension = "Extension",
  	SubBuilding = "SubBuilding"
  }
  export interface Item {
  	text: string;
  	entity: Entity | null;
  }
  export interface Resource {
  	key: string;
  	amount: number;
  	status: string;
  }
  export interface SelectedInfoSectionProps {
  	group: string;
  	tooltipKeys: string[];
  	tooltipTags: string[];
  	focusKey?: FocusKey;
  }
  export interface Line {
  	name: Name;
  	color: Color;
  	entity: Entity;
  	active: boolean;
  }
  export enum LineType {
  	Passenger = 0,
  	Cargo = 1,
  	Work = 2
  }
  export type LineItem = LineStop | LineVehicle;
  const LINE_STOP = "Game.UI.InGame.LineVisualizerSection+LineStop";
  export interface LineStop extends Typed<typeof LINE_STOP> {
  	entity: Entity;
  	name: Name;
  	position: number;
  	cargo: number;
  	capacity: number;
  	type: LineType;
  	isOutsideConnection: boolean;
  }
  const LINE_VEHICLE = "Game.UI.InGame.LineVisualizerSection+LineVehicle";
  export interface LineVehicle extends Typed<typeof LINE_VEHICLE> {
  	entity: Entity;
  	name: Name;
  	position: number;
  	cargo: number;
  	capacity: number;
  	type: LineType;
  }
  export interface LineSegment {
  	start: number;
  	end: number;
  	broken: boolean;
  }
  export interface Vehicle {
  	entity: Entity;
  	name: Name;
  	stateKey: string;
  	vehicleKey: string;
  }
  export interface VehiclePrefab {
  	entity: Entity;
  	id: string;
  	locked: boolean;
  	multiunit: boolean;
  	requirements: PrefabRequirement[];
  	thumbnail: string;
  	objectRequirementIcons: string[] | null;
  }
  export interface LocalServiceBuilding {
  	name: Name;
  	serviceIcon: string | null;
  	entity: Entity;
  }
  export interface EfficiencyFactor {
  	factor: string;
  	value: number;
  	result: number;
  }
  export interface ReviewFactor {
  	factor: string;
  	value: number;
  }
  export interface ReviewRating {
  	reviewer: Entity;
  	frame: number;
  	score: number;
  	baseline: number;
  	intendedVisits: number;
  	countedVisits: number;
  	factors: ReviewFactor[];
  	buildings: number[];
  	travelValue: number;
  	collectedPoints: number;
  	expectedPoints: number;
  	valueForMoney: number;
  	entryFee: number;
  	fairPrice: number;
  	rawStars: number;
  }
  export interface LeisureTypePointsItem {
  	leisureType: string;
  	points: number;
  }
  export interface AttractivenessFactor {
  	localeKey: string;
  	delta: number;
  }
  export interface UpkeepItem {
  	count: number;
  	amount: number;
  	price: number;
  	titleId: string;
  	localeKey: string;
  }
  interface Location$1 {
  	entity: Entity;
  	name: Name;
  }
  export interface HouseholdSidebarItem {
  	entity: Entity;
  	name: Name;
  	familyName: Name;
  	icon: string | null;
  	selected: boolean;
  	count: number | null;
  }
  export enum HouseholdSidebarVariant {
  	Citizen = "Citizen",
  	Household = "Household",
  	Building = "Building"
  }
  export interface ColorSet {
  	channel0: Color;
  	channel1: Color;
  	channel2: Color;
  }
  function useTooltipParagraph(tooltipIdHashKey: string): string | null;
  function useTooltipParagraphs(tooltipIdHashKeys: (string | null)[]): string[] | null;
  function useGeneratedTooltipParagraphs(group: string, tooltipKeys: string[], tooltipTags: string[], hideGroupParagraph?: boolean): string[] | null;
  const activeTool$: ValueBinding<Tool>;
  const bulldozeConfirmationRequested$: EventBinding<unknown>;
  const availableSnapMask$: ValueBinding<number>;
  const selectedSnapMask$: ValueBinding<number>;
  const allSnapMask$: ValueBinding<number>;
  const snapOptionNames$: ValueBinding<string[]>;
  const OVERLAY_SNAP_OPTIONS: readonly [
  	"ShowZones",
  	"ContourLines",
  	"ShowDistricts",
  	"ShowOverlayDistricts"
  ];
  export type OverlaySnapOption = typeof OVERLAY_SNAP_OPTIONS[number];
  const isOverlaySnapOption: (name: string) => name is "ShowZones" | "ContourLines" | "ShowDistricts" | "ShowOverlayDistricts";
  const getOverlaySnapIndices: (indices: number[], snapOptionNames: string[]) => number[];
  const OVERLAY_SNAP_OPTION_ICONS: Record<OverlaySnapOption, string>;
  const elevationRange$: ValueBinding<Bounds1>;
  const elevation$: ValueBinding<number>;
  const elevationStep$: ValueBinding<number>;
  const parallelModeSupported$: ValueBinding<boolean>;
  const parallelMode$: ValueBinding<boolean>;
  const parallelOffset$: ValueBinding<number>;
  const parallelSwitchSide$: ValueBinding<boolean>;
  const contourMode$: ValueBinding<boolean>;
  const activityGuidelinesAvailable$: ValueBinding<boolean>;
  const activityGuidelines$: ValueBinding<boolean>;
  const placementColorSupported$: ValueBinding<boolean>;
  const placementColor0$: ValueBinding<Color>;
  const placementColor1$: ValueBinding<Color>;
  const placementColor2$: ValueBinding<Color>;
  const hasCopiedColorSet$: ValueBinding<boolean>;
  const placementColorEdited$: ValueBinding<boolean>;
  const mirrorPlacementSupported$: ValueBinding<boolean>;
  const mirrorPlacement$: ValueBinding<boolean>;
  export enum MirrorPlacementType {
  	Reverse = 0,
  	Flip = 1
  }
  const mirrorPlacementType$: ValueBinding<MirrorPlacementType>;
  const MIRROR_PLACEMENT_ICONS: Record<MirrorPlacementType, string>;
  const placementPalettes$: ValueBinding<ColorSet[]>;
  const canAddPlacementPalette$: ValueBinding<boolean>;
  const sideSnapOffsetSupported$: ValueBinding<boolean>;
  const sideSnapOffsetEnabled$: ValueBinding<boolean>;
  const sideSnapOffset$: ValueBinding<number>;
  const sideSnapOffsetStep$: ValueBinding<number>;
  const sideSnapOffsetRange$: ValueBinding<Bounds1>;
  const undergroundModeSupported$: ValueBinding<boolean>;
  const undergroundMode$: ValueBinding<boolean>;
  const elevationDownDisabled$: ValueBinding<boolean>;
  const elevationUpDisabled$: ValueBinding<boolean>;
  const colorSupported$: ValueBinding<boolean>;
  const color$: ValueBinding<Color>;
  const surfaceLayerSupported$: ValueBinding<boolean>;
  const surfaceLayer$: ValueBinding<number>;
  const surfaceLayerNames$: ValueBinding<string[]>;
  const isEditor$: ValueBinding<boolean>;
  const replacingTrees$: ValueBinding<boolean>;
  const distance$: ValueBinding<number>;
  const distanceScale$: ValueBinding<number>;
  export enum AgeMask {
  	Disabled = 0,
  	Child = 1,
  	Teen = 2,
  	Adult = 4,
  	Elderly = 8,
  	Dead = 16
  }
  const ageMask$: ValueBinding<number>;
  const randomizeAge$: ValueBinding<boolean>;
  const age$: ValueBinding<number>;
  const decorationMode$: ValueBinding<boolean>;
  function setAgeMask(ageMask: number): void;
  function setRandomizeAge(randomizeAge: boolean): void;
  function setAge(age: number): void;
  function setDecorationMode(decorationMode: boolean): void;
  function setColor(color: Color): void;
  function selectTool(toolID: string): void;
  function selectToolMode(modeIndex: number): void;
  function confirmBulldoze(confirm: boolean): void;
  function changeElevation(dir: number): void;
  function elevationUp(): void;
  function elevationDown(): void;
  function elevationScroll(): void;
  function setElevationStep(step: number): void;
  function setSelectedSnapMask(mask: number): void;
  function setSurfaceLayer(index: number): void;
  function toggleParallelMode(): void;
  function setParallelOffset(offset: number): void;
  function setParallelSwitchSide(enabled: boolean): void;
  function setContourMode(enabled: boolean): void;
  function setActivityGuidelines(enabled: boolean): void;
  function setPlacementColor(color: Color, channel: number): void;
  function copyPlacementColor(): void;
  function pastePlacementColor(): void;
  function resetPlacementColor(): void;
  function savePlacementPalette(): void;
  function removePlacementPalette(index: number): void;
  function applyPlacementPalette(index: number): void;
  function setMirrorPlacement(enabled: boolean): void;
  function sideSnapOffsetUp(): void;
  function sideSnapOffsetDown(): void;
  function setSideSnapOffsetStep(step: number): void;
  function setUndergroundMode(enabled: boolean): void;
  function setDistance(distance: number): void;
  function setDefaultToolInteraction(value: boolean): void;
  const parentMeshOverrideSupported$: ValueBinding<boolean>;
  const objectOverrideSupported$: ValueBinding<boolean>;
  const parentMeshOverrideEnabled$: ValueBinding<boolean>;
  const parentMeshStagedValue$: ValueBinding<number>;
  const groupIndexOverrideEnabled$: ValueBinding<boolean>;
  const groupIndexStagedValue$: ValueBinding<number>;
  const probabilityOverrideEnabled$: ValueBinding<boolean>;
  const probabilityStagedValue$: ValueBinding<number>;
  function setParentMeshOverrideEnabled(enabled: boolean): void;
  function setParentMeshStagedValue(value: number): void;
  function setGroupIndexOverrideEnabled(enabled: boolean): void;
  function setGroupIndexStagedValue(value: number): void;
  function setProbabilityOverrideEnabled(enabled: boolean): void;
  function setProbabilityStagedValue(value: number): void;
  export interface ColorVariationOption {
  	number: number;
  	colors: ColorSet;
  }
  const colorVariations$: ValueBinding<ColorVariationOption[]>;
  const colorVariationNumber$: ValueBinding<number>;
  function setColorVariationNumber(value: number): void;
  const BULLDOZE_TOOL = "Bulldoze Tool";
  const DEFAULT_TOOL = "Default Tool";
  const ZONE_TOOL = "Zone Tool";
  const AREA_TOOL = "Area Tool";
  const NET_TOOL = "Net Tool";
  const OBJECT_TOOL = "Object Tool";
  const UPGRADE_TOOL = "Upgrade Tool";
  const TERRAIN_TOOL = "Terrain Tool";
  const SELECTION_TOOL = "Selection Tool";
  const ROUTE_TOOL = "Route Tool";
  const WATER_TOOL = "Water Tool";
  export interface Tool {
  	id: string;
  	modeIndex: number;
  	modes: ToolMode[];
  }
  export interface ToolMode {
  	id: string;
  	index: number;
  	icon: string;
  }
  const allowBrush$: ValueBinding<boolean>;
  const selectedBrush$: ValueBinding<Entity>;
  const brushes$: ValueBinding<Brush[]>;
  const brushSize$: ValueBinding<number>;
  const brushStrength$: ValueBinding<number>;
  const brushHeight$: ValueBinding<number>;
  const brushHeightMin$: ValueBinding<number>;
  const brushHeightMax$: ValueBinding<number>;
  const brushAngle$: ValueBinding<number>;
  const brushSizeMin$: ValueBinding<number>;
  const brushSizeMax$: ValueBinding<number>;
  export interface Brush {
  	entity: Entity;
  	name: string;
  	icon: string;
  	priority: number;
  }
  const selectBrush: (brush: Entity) => void;
  const setBrushSize: (size: number) => void;
  const setBrushStrength: (strength: number) => void;
  const setBrushAngle: (angle: number) => void;
  const setBrushHeight: (height: number) => void;
  const waterSimSpeed$: ValueBinding<number>;
  const simulateBackdropWater$: ValueBinding<boolean>;
  const showWaterSourceNames$: ValueBinding<boolean>;
  const setWaterSimSpeed: (value: number) => void;
  const setSimulateBackdropWater: (state: boolean) => void;
  const setShowWaterSourceNames: (state: boolean) => void;
  export enum WidgetType {
  	Column = "Game.UI.Widgets.Column",
  	Row = "Game.UI.Widgets.Row",
  	Scrollable = "Game.UI.Widgets.Scrollable",
  	PageView = "Game.UI.Widgets.PageView",
  	PageLayout = "Game.UI.Widgets.PageLayout",
  	Divider = "Game.UI.Widgets.Divider",
  	Label = "Game.UI.Widgets.Label",
  	MultilineText = "Game.UI.Widgets.MultilineText",
  	Breadcrumbs = "Game.UI.Widgets.Breadcrumbs",
  	Button = "Game.UI.Widgets.Button",
  	ButtonRow = "Game.UI.Widgets.ButtonRow",
  	IconButton = "Game.UI.Widgets.IconButton",
  	IconButtonGroup = "Game.UI.Widgets.IconButtonGroup",
  	Group = "Game.UI.Widgets.Group",
  	ExpandableGroup = "Game.UI.Widgets.ExpandableGroup",
  	PagedList = "Game.UI.Widgets.PagedList",
  	ValueField = "Game.UI.Widgets.ValueField",
  	LocalizedValueField = "Game.UI.Widgets.LocalizedValueField",
  	ToggleField = "Game.UI.Widgets.ToggleField",
  	IntInputField = "Game.UI.Widgets.IntInputField",
  	IntSliderField = "Game.UI.Widgets.IntSliderField",
  	Int2InputField = "Game.UI.Widgets.Int2InputField",
  	Int3InputField = "Game.UI.Widgets.Int3InputField",
  	Int4InputField = "Game.UI.Widgets.Int4InputField",
  	UIntInputField = "Game.UI.Widgets.UIntInputField",
  	UIntSliderField = "Game.UI.Widgets.UIntSliderField",
  	TimeSliderField = "Game.UI.Widgets.TimeSliderField",
  	TimeBoundsSliderField = "Game.UI.Widgets.TimeBoundsSliderField",
  	FloatInputField = "Game.UI.Widgets.FloatInputField",
  	FloatSliderField = "Game.UI.Widgets.FloatSliderField",
  	Float2InputField = "Game.UI.Widgets.Float2InputField",
  	Float2SliderField = "Game.UI.Widgets.Float2SliderField",
  	Float3InputField = "Game.UI.Widgets.Float3InputField",
  	Float3SliderField = "Game.UI.Widgets.Float3SliderField",
  	EulerAnglesField = "Game.UI.Widgets.EulerAnglesField",
  	Float4InputField = "Game.UI.Widgets.Float4InputField",
  	Float4SliderField = "Game.UI.Widgets.Float4SliderField",
  	Bounds1SliderField = "Game.UI.Widgets.Bounds1SliderField",
  	Bounds1InputField = "Game.UI.Widgets.Bounds1InputField",
  	Bounds2InputField = "Game.UI.Widgets.Bounds2InputField",
  	Bounds3InputField = "Game.UI.Widgets.Bounds3InputField",
  	Bezier4x3Field = "Game.UI.Widgets.Bezier4x3Field",
  	RangedSliderField = "Game.UI.Widgets.RangedSliderField",
  	StringInputField = "Game.UI.Widgets.StringInputField",
  	ColorField = "Game.UI.Widgets.ColorField",
  	GradientSliderField = "Game.UI.Widgets.GradientSliderField",
  	AnimationCurveField = "Game.UI.Widgets.AnimationCurveField",
  	EnumField = "Game.UI.Widgets.EnumField",
  	FlagsField = "Game.UI.Widgets.FlagsField",
  	PopupValueField = "Game.UI.Widgets.PopupValueField",
  	DropdownField = "Game.UI.Widgets.DropdownField",
  	DirectoryPickerButton = "Game.UI.Widgets.DirectoryPickerButton",
  	ImageField = "Game.UI.Widgets.ImageField"
  }
  export type PathSegment = string | number;
  export type Path = PathSegment[];
  export interface BaseWidget {
  	disabled?: boolean;
  	hidden?: boolean;
  }
  export interface WidgetIdentifier {
  	group: string;
  	path: Path;
  }
  export interface Named {
  	displayName: LocElement;
  	description?: LocElement;
  }
  export interface TooltipTarget {
  	tooltip?: LocElement | null;
  }
  export interface UITag {
  	uiTag?: string | null;
  }
  export interface WidgetTutorialTarget {
  	tutorialTag: string | null;
  }
  export interface IconButton extends TooltipTarget, WidgetTutorialTarget {
  	icon: string;
  	selected: boolean;
  	disabled: boolean;
  }
  export interface WarningSign {
  	warning?: boolean;
  }
  export enum TooltipPos {
  	Title = 0,
  	Container = 1
  }
  export interface Group extends Named, TooltipTarget, UITag {
  	tooltipPos?: TooltipPos;
  }
  export interface Field<T> extends BaseWidget, Named, TooltipTarget, WidgetTutorialTarget {
  	value: T;
  }
  export interface MinMaxField<T> extends Field<T> {
  	min?: T;
  	max?: T;
  }
  export interface ToggleField extends Field<boolean>, WarningSign {
  }
  export interface IntInputFieldBase<T> extends Field<T> {
  	min?: number;
  	max?: number;
  	step?: number;
  	stepMultiplier?: number;
  }
  export interface IntSliderFieldBase<T> extends Field<T> {
  	min: number;
  	max: number;
  	step?: number;
  	stepMultiplier?: number;
  	unit?: string | null;
  	scaleDragVolume?: boolean;
  	updateOnDragEnd: boolean;
  }
  export type IntInputField = IntInputFieldBase<number>;
  export interface IntSliderField extends IntSliderFieldBase<number>, WarningSign {
  	separateThousands?: boolean;
  	signed?: boolean;
  }
  export interface FloatInputFieldBase<T> extends MinMaxField<T> {
  	fractionDigits?: number;
  	step?: number;
  	stepMultiplier?: number;
  }
  export interface FloatInputField extends FloatInputFieldBase<number> {
  }
  export interface FloatSliderFieldBase<T> extends Field<T> {
  	min: number;
  	max: number;
  	fractionDigits?: number;
  	step?: number;
  	unit?: string | null;
  	scaleDragVolume?: boolean;
  	updateOnDragEnd: boolean;
  }
  export interface FloatSliderField extends FloatSliderFieldBase<number>, WarningSign {
  	separateThousands?: boolean;
  	maxValueWithFraction?: number;
  	signed?: boolean;
  }
  export interface ColorField extends Field<Color> {
  	hdr?: boolean;
  	showAlpha: boolean;
  	locked?: boolean;
  }
  export interface DropdownField<T> extends Field<T>, WarningSign {
  	items: DropdownItem<T>[];
  }
  export interface DropdownItem<T> {
  	value: T;
  	displayName: LocElement;
  	tooltip?: LocElement;
  	icon?: string;
  	iconTint?: string;
  	disabled?: boolean;
  }
  export interface EnumField extends Field<LongNumber>, WarningSign {
  	enumMembers: EnumMember<LongNumber>[];
  }
  export interface EnumMember<T> extends DropdownItem<T> {
  	value: T;
  }
  export interface Widget<P> {
  	path: string | number;
  	props: P;
  	children: Widget<any>[];
  }
  export type WidgetFromMap<T extends Record<string, any>> = Widget<TypeFromMap<T>>;
  export interface TimeSettings {
  	ticksPerDay: number;
  	daysPerYear: number;
  	epochTicks: number;
  	epochYear: number;
  }
  const timeSettings$: ValueBinding<TimeSettings>;
  const ticks$: ValueBinding<number>;
  const day$: ValueBinding<number>;
  const lightingState$: ValueBinding<LightingState>;
  const speedModeStateActive$: ValueBinding<boolean>;
  const simulationPaused$: ValueBinding<boolean>;
  const simulationSpeed$: ValueBinding<number>;
  const simulationPausedBarrier$: EventBinding<boolean>;
  const simulationSpeedModeBarrier$: EventBinding<boolean>;
  function setSimulationPaused(paused: boolean): void;
  function setSimulationSpeed(speedIndex: number): void;
  export enum LightingState {
  	Dawn = 0,
  	Sunrise = 1,
  	Day = 2,
  	Sunset = 3,
  	Dusk = 4,
  	Night = 5
  }
  export interface SimulationDate {
  	year: number;
  	month: number;
  }
  export interface SimulationTime {
  	hour: number;
  	minute: number;
  }
  export interface SimulationDateTime {
  	year: number;
  	month: number;
  	hour: number;
  	minute: number;
  }
  function dateEquals(a: SimulationDate, b: SimulationDate): boolean;
  function calculateTimeFromMinutesSinceMidnight(minutes: number): SimulationTime;
  function calculateDateFromDays(settings: TimeSettings, days: number): SimulationDate;
  function calculateDateFromTicks(settings: TimeSettings, ticks: number): SimulationDate;
  function calculateDateTimeFromTicks(settings: TimeSettings, ticks: number): SimulationDateTime;
  function calculateMinutesSinceMidnightFromTicks(settings: TimeSettings, ticks: number): number;
  const selectedResource$: {
  	readonly listeners: {
  		listener: BindingListener<Entity> | undefined;
  		set: (listener: BindingListener<Entity>) => void;
  		call: (newValue: Entity) => void;
  	}[];
  	disposed: boolean;
  	_value: Entity;
  	readonly registered: boolean;
  	readonly value: Entity;
  	subscribe: (listener?: BindingListener<Entity> | undefined) => {
  		readonly value: Entity;
  		setChangeListener: (listener: BindingListener<Entity>) => void;
  		dispose(): void;
  	};
  	dispose: () => void;
  	update: (newValue: Entity) => void;
  };
  const selectedResourceCategory$: {
  	readonly listeners: {
  		listener: BindingListener<Entity> | undefined;
  		set: (listener: BindingListener<Entity>) => void;
  		call: (newValue: Entity) => void;
  	}[];
  	disposed: boolean;
  	_value: Entity;
  	readonly registered: boolean;
  	readonly value: Entity;
  	subscribe: (listener?: BindingListener<Entity> | undefined) => {
  		readonly value: Entity;
  		setChangeListener: (listener: BindingListener<Entity>) => void;
  		dispose(): void;
  	};
  	dispose: () => void;
  	update: (newValue: Entity) => void;
  };
  const maxProgress$: ValueBinding<number>;
  const resourceCategories$: ValueBinding<ResourceCategory[]>;
  const resourceDetails$: MapBinding<Entity, ResourceDetails>;
  const resources$: MapBinding<Entity, Resource$1>;
  const services$: MapBinding<Entity, Service>;
  const serviceUpkeepConsumption$: MapBinding<Entity, number>;
  const consumptionProduction$: MapBinding<Entity, Number2>;
  const importExport$: MapBinding<Entity, number>;
  const storedResource$: MapBinding<Entity, number>;
  const maxProduction$: MapBinding<Entity, number>;
  const productionChainData$: ValueBinding<ProductionChainData[]>;
  const finalConsumption$: MapBinding<FinalConsumptionQuery, FinalConsumption>;
  export enum FinalConsumer {
  	Citizens = 1,
  	Retail = 3,
  	Commercial = 4,
  	Industrial = 5,
  	Office = 6,
  	Heating = 7,
  	LevelUp = 8,
  	Count = 9
  }
  export interface FinalConsumption {
  	consumer: FinalConsumer;
  	consumption: number;
  }
  export interface FinalConsumptionQuery {
  	resource: Entity;
  	consumer: FinalConsumer;
  }
  export interface ResourceCategory {
  	entity: Entity;
  	name: string;
  	resources: Resource$1[];
  }
  interface Resource$1 {
  	entity: Entity;
  	name: string;
  	icon: string;
  	weight: number;
  	tradable: boolean;
  	unit: Unit;
  	producer: ProductionLink;
  	consumers: ProductionLink[];
  }
  export interface ProductionLink {
  	name: string;
  	icon: string;
  }
  export interface ResourceDetails {
  	inputs: Entity[][];
  	outputs: Entity[];
  	serviceOutputs: Entity[];
  }
  export interface ResourceData {
  	production: number;
  	surplus: number;
  	deficit: number;
  }
  export interface Service {
  	entity: Entity;
  	name: string;
  	icon: string;
  }
  export interface ResourceValue {
  	entity: Entity;
  	resource: string;
  	value: number;
  }
  export interface ProductionChainData {
  	consume1: ResourceValue;
  	consume2: ResourceValue;
  	produce: ResourceValue;
  }
  interface Service$1 {
  	entity: Entity;
  	name: string;
  	icon: string;
  	locked: boolean;
  	budget: number;
  }
  export interface ServiceDetails {
  	entity: Entity;
  	name: string;
  	icon: string;
  	locked: boolean;
  	budgetAdjustable: boolean;
  	budgetPercentage: number;
  	efficiency: number;
  	upkeep: number;
  	fees: ServiceFee$1[];
  }
  interface ServiceFee$1 {
  	resource: number;
  	name: string;
  	fee: number;
  	min: number;
  	max: number;
  	adjustable: boolean;
  	importable: boolean;
  	exportable: boolean;
  	incomeInternal: number;
  	incomeExports: number;
  	expenseImports: number;
  	consumptionMultiplier: number;
  	efficiencyMultiplier: number;
  	happinessEffect: number;
  }
  const services$$1: ValueBinding<Service$1[]>;
  const serviceDetails$: MapBinding<Entity, ServiceDetails | null>;
  function setServiceBudget(service: Entity, percentage: number): void;
  function setServiceFee(resource: number, amount: number): void;
  function resetService(service: Entity): void;
  export interface EventInfo {
  	id: string;
  	icon: string;
  	date: number;
  	data: EventData[] | null;
  	effects: EventData[] | null;
  }
  export interface EventData {
  	type: string;
  	value: number;
  }
  const eventMap$: MapBinding<Entity, EventInfo>;
  const events$: ValueBinding<Entity[]>;
  function onOpenJournal(): void;
  function onCloseJournal(): void;
  export enum GameScreen {
  	main = 0,
  	freeCamera = 1,
  	pauseMenu = 10,
  	saveGame = 11,
  	newGame = 12,
  	loadGame = 13,
  	options = 14
  }
  const activeGameScreen$: ValueBinding<GameScreen>;
  const setActiveGameScreen: (screen: GameScreen) => void;
  const canUseSaveSystem$: ValueBinding<boolean>;
  function showMainScreen(): void;
  function showPauseScreen(): void;
  function showFreeCameraScreen(): void;
  export enum LayoutPosition {
  	Undefined = 0,
  	Left = 1,
  	Center = 2,
  	Right = 3
  }
  const activeGamePanel$: ValueBinding<GamePanel | null>;
  const blockingPanelActive$: ValueBinding<boolean>;
  const activePanelPosition$: ValueBinding<LayoutPosition>;
  const toggleGamePanel: (panelType: string) => void;
  const showGamePanel: (panelType: string) => void;
  const closeGamePanel: (panelType: string) => void;
  const closeActiveGamePanel: () => void;
  export enum GamePanelType {
  	InfoviewMenu = "Game.UI.InGame.InfoviewMenu",
  	Progression = "Game.UI.InGame.ProgressionPanel",
  	Economy = "Game.UI.InGame.EconomyPanel",
  	CityInfo = "Game.UI.InGame.CityInfoPanel",
  	Statistics = "Game.UI.InGame.StatisticsPanel",
  	TransportationOverview = "Game.UI.InGame.TransportationOverviewPanel",
  	Chirper = "Game.UI.InGame.ChirperPanel",
  	LifePath = "Game.UI.InGame.LifePathPanel",
  	Journal = "Game.UI.InGame.JournalPanel",
  	Radio = "Game.UI.InGame.RadioPanel",
  	PhotoMode = "Game.UI.InGame.PhotoModePanel",
  	CinematicCamera = "Game.UI.InGame.CinematicCameraPanel",
  	Notifications = "Game.UI.InGame.NotificationsPanel",
  	Glossary = "Game.UI.InGame.GlossaryPanel",
  	ModsMenu = "Game.UI.InGame.ModsMenuPanel",
  	ParkManagement = "Game.UI.InGame.ParkManagementPanel",
  	DlcInfo = "Game.UI.InGame.DlcInfoPanel"
  }
  export interface GamePanels {
  	[GamePanelType.InfoviewMenu]: InfoviewMenu;
  	[GamePanelType.Progression]: ProgressionPanel;
  	[GamePanelType.Economy]: EconomyPanel;
  	[GamePanelType.CityInfo]: CityInfoPanel;
  	[GamePanelType.Statistics]: StatisticsPanel;
  	[GamePanelType.TransportationOverview]: TransportationOverviewPanel;
  	[GamePanelType.Chirper]: ChirperPanel;
  	[GamePanelType.LifePath]: LifePathPanel;
  	[GamePanelType.Journal]: JournalPanel;
  	[GamePanelType.Radio]: RadioPanel;
  	[GamePanelType.PhotoMode]: PhotoModePanel;
  	[GamePanelType.Notifications]: NotificationsPanel;
  	[GamePanelType.Glossary]: GlossaryPanel;
  	[GamePanelType.ModsMenu]: ModsMenuPanel;
  	[GamePanelType.ParkManagement]: ParkManagementPanel;
  	[GamePanelType.DlcInfo]: DlcInfoPanel;
  }
  export type GamePanel = TypeFromMap<GamePanels>;
  function toggleInfoviewMenu(): void;
  export interface InfoviewMenu {
  }
  export interface TabbedGamePanel {
  	selectedTab: number;
  	selectedCategory: number;
  }
  export interface ProgressionPanel extends TabbedGamePanel {
  }
  export enum ProgressionPanelTab {
  	Development = 0,
  	Milestones = 1,
  	Achievements = 2
  }
  const showProgressionPanel: (tab: number) => void;
  export interface EconomyPanel extends TabbedGamePanel {
  }
  export enum EconomyPanelTab {
  	Budget = 0,
  	Loan = 1,
  	Taxation = 2,
  	Services = 3,
  	Production = 4,
  	Recreation = 5
  }
  const showEconomyPanel: (tab: number) => void;
  export interface CityInfoPanel extends TabbedGamePanel {
  }
  export enum CityInfoPanelTab {
  	Demand = 0,
  	Policies = 1
  }
  const showCityInfoPanel: (tab: number) => void;
  export interface StatisticsPanel {
  }
  export interface TransportationOverviewPanel extends TabbedGamePanel {
  }
  const showTransportationOverviewPanel: (tab: number) => void;
  export enum TransportationOverviewPanelTab {
  	PublicTransport = 0,
  	Cargo = 1
  }
  export interface ChirperPanel {
  }
  export interface LifePathPanel {
  	selectedEntity: Entity;
  }
  function toggleLifePathPanel(): void;
  function showLifePathList(): void;
  const showLifePathDetail: (entity: Entity) => void;
  export interface JournalPanel {
  }
  export interface DlcInfoPanel {
  	dlc: string | null;
  }
  const showDlcInfoPanel: (dlc: string) => void;
  export interface RadioPanel {
  }
  function toggleRadioPanel(): void;
  function toggleTransportationOverviewPanel(): void;
  export interface PhotoModePanel {
  }
  export interface CinematicCameraPanel {
  }
  export interface NotificationsPanel {
  }
  export interface ModsMenuPanel {
  }
  export interface GlossaryPanel extends TabbedGamePanel {
  }
  export enum GlossaryPanelTab {
  	All = 0,
  	Roads = 1,
  	Zones = 2,
  	Utilities = 3,
  	Services = 4,
  	Transport = 5,
  	Events = 6,
  	Economy = 7,
  	Progression = 8,
  	Tools = 9,
  	Interface = 10
  }
  const showGlossaryPanel: (tab: number) => void;
  const setGlossaryCategory: (category: number) => void;
  export interface ParkManagementPanel extends TabbedGamePanel {
  }
  export enum ParkManagementPanelTab {
  	Economy = 0,
  	Rating = 1,
  	Statistics = 2,
  	Unlocks = 3,
  	Policies = 4
  }
  const showParkManagementPanel: (tab: number) => void;
  const showParkManagementPanelForEntity: (entity: Entity) => void;
  export interface FollowedCitizen {
  	entity: Entity;
  	name: Name;
  	age: string;
  }
  export interface LifePathDetails {
  	entity: Entity;
  	name: Name;
  	birthDay: number;
  	age: string;
  	education: string;
  	wealth: string;
  	occupation: string;
  	jobLevel: string;
  	residenceName: Name | null;
  	residenceEntity: Entity | null;
  	residenceKey: string;
  	workplaceName: Name | null;
  	workplaceEntity: Entity | null;
  	workplaceKey: string;
  	schoolName: Name | null;
  	schoolEntity: Entity | null;
  	conditions: NotificationData[];
  	happiness: NotificationData | null;
  	state: string;
  }
  export interface LifePathEvent {
  	entity: Entity;
  	date: number;
  	messageId: string;
  }
  export enum LifePathItemType {
  	Chirp = "chirper.Chirp",
  	LogEntry = "lifePath.LifePathEvent"
  }
  export interface LifePathItems {
  	[LifePathItemType.Chirp]: Chirp;
  	[LifePathItemType.LogEntry]: LifePathEvent;
  }
  export type LifePathItem = TypeFromMap<LifePathItems>;
  const followedCitizens$: ValueBinding<FollowedCitizen[]>;
  const lifePathDetails$: MapBinding<Entity, LifePathDetails | null>;
  const lifePathItems$: MapBinding<Entity, (LifePathItem | null)[]>;
  const maxFollowedCitizens$: ValueBinding<number>;
  function followCitizen(citizen: Entity): void;
  function unfollowCitizen(citizen: Entity): void;
  const mapTilePanelVisible$: ValueBinding<boolean>;
  const mapTileViewActive$: ValueBinding<boolean>;
  const buildableLand$: ValueBinding<MapTileResource>;
  const availableWater$: ValueBinding<MapTileResource>;
  const resources$$1: ValueBinding<MapTileResource[]>;
  const purchasePrice$: ValueBinding<number>;
  const purchaseUpkeep$: ValueBinding<number>;
  const purchaseFlags$: ValueBinding<number>;
  const permits$: ValueBinding<number>;
  const permitCost$: ValueBinding<number>;
  function setMapTileViewActive(enabled: boolean): void;
  function disableMapTileView(): void;
  function purchaseMapTiles(): void;
  export interface MapTileResource {
  	id: string;
  	icon: string;
  	value: number;
  	unit: Unit;
  }
  export enum MapTileStatus {
  	None = 0,
  	NoCurrentlyAvailable = 1,
  	NoAvailable = 2,
  	NoSelection = 4,
  	InsufficientFunds = 8,
  	InsufficientPermits = 16
  }
  const group$1 = "photoMode";
  function resetCamera(): void;
  const overlayHidden$: ValueBinding<boolean>;
  function setOverlayHidden(overlayHidden: boolean): void;
  const orbitCameraActive$: ValueBinding<boolean>;
  function toggleOrbitCameraActive(): void;
  function takeScreenshot(): void;
  export interface Tab {
  	id: string;
  	icon: string;
  }
  function selectTab(tab: string): void;
  function toggleCinematicCamera(visible: boolean): void;
  const cinematicCameraVisible$: ValueBinding<boolean>;
  const tabs$: ValueBinding<Tab[]>;
  const selectedTab$: ValueBinding<string>;
  export enum PhotoWidgetType {
  	DropdownField = "Game.UI.Widgets.DropdownField"
  }
  export interface PhotoModeWidgets {
  	[WidgetType.FloatSliderField]: FloatSliderField;
  	[WidgetType.IntSliderField]: IntSliderField;
  	[WidgetType.Group]: Group;
  	[WidgetType.ToggleField]: ToggleField;
  	[WidgetType.FloatInputField]: FloatInputField;
  	[WidgetType.IntInputField]: IntInputField;
  	[WidgetType.IconButton]: IconButton;
  	[WidgetType.EnumField]: EnumField;
  	[PhotoWidgetType.DropdownField]: DropdownField<any>;
  	[WidgetType.ColorField]: ColorField;
  }
  export type PhotoModeWidget = WidgetFromMap<PhotoModeWidgets>;
  const root: WidgetIdentifier;
  const adjustments$: ValueBinding<PhotoModeWidget[] | null>;
  export interface DevTreeService {
  	entity: Entity;
  	name: string;
  	icon: string;
  	locked: boolean;
  	uiTag: string;
  	requirements: UnlockingRequirements;
  }
  export interface DevTreeServiceDetails {
  	entity: Entity;
  	name: string;
  	icon: string;
  	locked: boolean;
  	milestoneRequirement: number;
  }
  export interface DevTreeNode {
  	entity: Entity;
  	name: string;
  	icon: string;
  	cost: number;
  	locked: boolean;
  	contentPrerequisite: string | null;
  	position: Number2;
  	requirements: Entity[];
  	unlockable: boolean;
  }
  export interface DevTreeNodeDetails {
  	entity: Entity;
  	name: string;
  	icon: string;
  	cost: number;
  	locked: boolean;
  	contentPrerequisite: string | null;
  	unlockable: boolean;
  	requirementCount: number;
  	milestoneRequirement: number;
  }
  const devPoints$: ValueBinding<number>;
  const services$$2: ValueBinding<DevTreeService[]>;
  const serviceDetails$$1: MapBinding<Entity, DevTreeServiceDetails | null>;
  const nodes$: MapBinding<Entity, DevTreeNode[]>;
  const nodeDetails$: MapBinding<Entity, DevTreeNodeDetails | null>;
  const selectedDevTree$: {
  	readonly listeners: {
  		listener: BindingListener<Entity> | undefined;
  		set: (listener: BindingListener<Entity>) => void;
  		call: (newValue: Entity) => void;
  	}[];
  	disposed: boolean;
  	_value: Entity;
  	readonly registered: boolean;
  	readonly value: Entity;
  	subscribe: (listener?: BindingListener<Entity> | undefined) => {
  		readonly value: Entity;
  		setChangeListener: (listener: BindingListener<Entity>) => void;
  		dispose(): void;
  	};
  	dispose: () => void;
  	update: (newValue: Entity) => void;
  };
  const selectedNode$: {
  	readonly listeners: {
  		listener: BindingListener<Entity> | undefined;
  		set: (listener: BindingListener<Entity>) => void;
  		call: (newValue: Entity) => void;
  	}[];
  	disposed: boolean;
  	_value: Entity;
  	readonly registered: boolean;
  	readonly value: Entity;
  	subscribe: (listener?: BindingListener<Entity> | undefined) => {
  		readonly value: Entity;
  		setChangeListener: (listener: BindingListener<Entity>) => void;
  		dispose(): void;
  	};
  	dispose: () => void;
  	update: (newValue: Entity) => void;
  };
  const highlightedNode$: {
  	readonly listeners: {
  		listener: BindingListener<Entity> | undefined;
  		set: (listener: BindingListener<Entity>) => void;
  		call: (newValue: Entity) => void;
  	}[];
  	disposed: boolean;
  	_value: Entity;
  	readonly registered: boolean;
  	readonly value: Entity;
  	subscribe: (listener?: BindingListener<Entity> | undefined) => {
  		readonly value: Entity;
  		setChangeListener: (listener: BindingListener<Entity>) => void;
  		dispose(): void;
  	};
  	dispose: () => void;
  	update: (newValue: Entity) => void;
  };
  function purchaseNode(node: Entity): void;
  const unlockedDlc$: {
  	readonly listeners: {
  		listener: BindingListener<string | null> | undefined;
  		set: (listener: BindingListener<string | null>) => void;
  		call: (newValue: string | null) => void;
  	}[];
  	disposed: boolean;
  	_value: string | null;
  	readonly registered: boolean;
  	readonly value: string | null;
  	subscribe: (listener?: BindingListener<string | null> | undefined) => {
  		readonly value: string | null;
  		setChangeListener: (listener: BindingListener<string | null>) => void;
  		dispose(): void;
  	};
  	dispose: () => void;
  	update: (newValue: string | null) => void;
  };
  function clearUnlockedDlc(): void;
  const lockedFeatures$: ValueBinding<LockedFeature[]>;
  export interface LockedFeature {
  	name: string;
  	requirements: UnlockingRequirements;
  }
  export interface UnlockingProps {
  	locked: boolean;
  	requirements: UnlockingRequirements;
  }
  function useFeatureUnlocking(feature: string): UnlockingProps;
  function useFeatureLocked(feature: string): boolean;
  function isFeatureLocked(feature: string): boolean;
  export interface XpMessage {
  	amount: number;
  	reason: string;
  }
  export interface Milestone {
  	entity: Entity;
  	index: number;
  	major: boolean;
  	locked: boolean;
  	isVictory?: boolean;
  }
  export interface MilestoneDetails {
  	entity: Entity;
  	index: number;
  	xpRequirement: number;
  	reward: number;
  	devTreePoints: number;
  	mapTiles: number;
  	loanLimit: number;
  	image: string;
  	backgroundColor: Color;
  	accentColor: Color;
  	textColor: Color;
  	locked: boolean;
  	isVictory: boolean;
  }
  const defaultMilestoneDetails: MilestoneDetails;
  export interface Feature {
  	entity: Entity;
  	icon: string;
  	name: string;
  }
  interface Service$2 {
  	entity: Entity;
  	icon: string;
  	name: string;
  	devTreeUnlocked: boolean;
  	assets: Asset[];
  }
  export enum MilestoneUnlockType {
  	Feature = "milestone.Feature",
  	Service = "milestone.Service",
  	Zone = "milestone.Asset",
  	Policy = "milestone.Policy"
  }
  export interface MilestoneUnlocks {
  	[MilestoneUnlockType.Feature]: Feature;
  	[MilestoneUnlockType.Service]: Service$2;
  	[MilestoneUnlockType.Zone]: Asset;
  	[MilestoneUnlockType.Policy]: Policy;
  }
  export type MilestoneUnlock = TypeFromMap<MilestoneUnlocks>;
  export interface Asset {
  	entity: Entity;
  	name: string;
  	icon: string;
  	themes: Entity[];
  }
  export interface Policy {
  	entity: Entity;
  	name: string;
  	icon: string;
  }
  export interface UnlockDetails {
  	entity: Entity;
  	icon: string;
  	titleId: string;
  	descriptionId: string;
  	locked: boolean;
  	hasDevTree: boolean;
  }
  const achievedMilestone$: ValueBinding<number>;
  const achievedMilestoneXP$: ValueBinding<number>;
  const nextMilestoneXP$: ValueBinding<number>;
  const totalXP$: ValueBinding<number>;
  const xpMessageAdded$: EventBinding<XpMessage>;
  const maxMilestoneReached$: ValueBinding<boolean>;
  const milestones$: ValueBinding<Milestone[]>;
  const unlockedMilestone$: ValueBinding<Entity>;
  function clearUnlockedMilestone(): void;
  const milestoneDetails$: MapBinding<Entity, MilestoneDetails | null>;
  const milestoneUnlocks$: MapBinding<Entity, MilestoneUnlock[]>;
  const unlockDetails$: MapBinding<Entity, UnlockDetails | null>;
  const unlockAll$: ValueBinding<boolean>;
  const reachedPopulationGoal$: ValueBinding<boolean>;
  const victoryPopupShown$: ValueBinding<boolean>;
  const unlockedSignatures$: ValueBinding<Entity[]>;
  function removeUnlockedSignature(): void;
  const radioEnabled$: ValueBinding<boolean>;
  const volume$: ValueBinding<number>;
  const paused$: ValueBinding<boolean>;
  const muted$: ValueBinding<boolean>;
  const skipAds$: ValueBinding<boolean>;
  const emergencyMode$: ValueBinding<boolean>;
  const emergencyFocusable$: ValueBinding<boolean>;
  const emergencyMessage$: ValueBinding<LocElement | null>;
  const selectedNetwork$: ValueBinding<string | null>;
  const selectedStation$: ValueBinding<string | null>;
  const networks$: ValueBinding<RadioNetwork[]>;
  const stations$: ValueBinding<RadioStation[]>;
  const currentSegment$: ValueBinding<RadioClip | null>;
  const segmentChanged$: EventBinding<unknown>;
  function setVolume(volume: number): void;
  function setPaused(paused: boolean): void;
  function togglePaused(): void;
  function setMuted(muted: boolean): void;
  function toggleMuted(): void;
  function setSkipAds(skipAds: boolean): void;
  function toggleSkipAds(): void;
  function playPrevious(): void;
  function playNext(): void;
  function focusEmergency(): void;
  function selectNetwork(name: string): void;
  function selectStation(name: string): void;
  export interface RadioNetwork {
  	name: string;
  	nameId: string;
  	description: string;
  	descriptionId: string;
  	icon: string;
  }
  export interface RadioStation {
  	name: string;
  	nameId: string;
  	description: string;
  	icon: string;
  	network: string;
  	currentProgram: RadioProgram | null;
  	schedule: RadioProgram[];
  }
  export interface RadioProgram {
  	name: string;
  	description: string;
  	startTime: number;
  	endTime: number;
  	duration: number;
  	active: boolean;
  }
  export interface RadioClip {
  	title: string;
  	info: string | null;
  }
  export interface StatCategory {
  	entity: Entity;
  	key: string;
  	locked: boolean;
  }
  export interface StatItem {
  	category: Entity;
  	group: Entity;
  	entity: Entity;
  	statisticType: number;
  	unitType: number;
  	parameterIndex: number;
  	key: string;
  	color: Color;
  	locked: boolean;
  	isGroup: boolean;
  	isSubgroup: boolean;
  	stacked: boolean;
  }
  const sampleRange$: ValueBinding<number>;
  const sampleCount$: ValueBinding<number>;
  const activeGroup$: ValueBinding<Entity>;
  const activeCategory$: ValueBinding<Entity>;
  const stacked$: ValueBinding<boolean>;
  const statisticsCategories$: ValueBinding<StatCategory[]>;
  const statLabels$: ValueBinding<number[]>;
  const statGroupsMap$: MapBinding<Entity, StatItem[]>;
  const statsData$: ValueBinding<ChartDataset<"line", Number2[]>[]>;
  const selectedStatistics$: ValueBinding<StatItem[]>;
  const statUnlockingRequirements$: MapBinding<Entity, UnlockingRequirements>;
  const updatesPerDay$: ValueBinding<number>;
  function addStat(stat: StatItem): void;
  function addStatChildren(stat: StatItem): void;
  function removeStat(stat: StatItem): void;
  function clearStats(): void;
  function setSampleRange(range: number): void;
  const taxRate: ValueBinding<number>;
  const taxEffect: ValueBinding<number>;
  const taxIncome: ValueBinding<number>;
  const minTaxRate: ValueBinding<number>;
  const maxTaxRate: ValueBinding<number>;
  const areaTypes$: ValueBinding<TaxAreaType[]>;
  const areaTaxRates$: MapBinding<number, number>;
  const areaTaxIncomes$: MapBinding<number, number>;
  const areaTaxEffects$: MapBinding<number, number>;
  const areaResourceTaxRanges$: MapBinding<number, Bounds1>;
  const areaResources$: MapBinding<number, TaxResource[]>;
  const resourceTaxRates: MapBinding<TaxResource, number>;
  const resourceTaxIncomes: MapBinding<TaxResource, number>;
  const taxResourceInfos: MapBinding<TaxResource, TaxResourceInfo>;
  export interface TaxAreaType {
  	index: number;
  	id: string;
  	icon: string;
  	taxRateMin: number;
  	taxRateMax: number;
  	resourceTaxRateMin: number;
  	resourceTaxRateMax: number;
  	locked: boolean;
  }
  export interface TaxResource {
  	resource: number;
  	area: number;
  }
  export interface TaxResourceInfo {
  	id: string;
  	icon: string;
  }
  const setTaxRate: (rate: number) => void;
  const setAreaTaxRate: (area: number, rate: number) => void;
  const setResourceTaxRate: (resource: number, area: number, rate: number) => void;
  export interface ToolbarGroup {
  	entity: Entity;
  	children: ToolbarItem[];
  }
  export interface ToolbarItem {
  	entity: Entity;
  	name: string;
  	type: ToolbarItemType;
  	icon: string;
  	locked: boolean;
  	uiTag: string;
  	requirements: UnlockingRequirements;
  	highlight: boolean;
  	selectSound: UISound | string | null;
  	deselectSound: UISound | string | null;
  	shortcut: InputActionName;
  }
  export enum ToolbarItemType {
  	asset = 0,
  	menu = 1
  }
  export interface AssetCategory {
  	entity: Entity;
  	name: string;
  	icon: string;
  	locked: boolean;
  	uiTag: string;
  	highlight: boolean;
  }
  interface Asset$1 {
  	entity: Entity;
  	name: string;
  	priority: number;
  	icon: string;
  	dlc: string | null;
  	theme: string | null;
  	locked: boolean;
  	lockedByDevTree: boolean;
  	uiTag: string;
  	unique: boolean;
  	placed: boolean;
  	highlight: boolean;
  	constructionCost: NumericProperty | null;
  }
  interface Theme$1 {
  	entity: Entity;
  	name: string;
  	icon: string;
  	highlight: boolean;
  }
  export interface AssetPack {
  	entity: Entity;
  	name: string;
  	icon: string;
  	highlight: boolean;
  }
  const toolbarGroups$: ValueBinding<ToolbarGroup[]>;
  const consoleToolbarGroups$: ValueBinding<ToolbarGroup[]>;
  const bulldozeTool$: ValueBinding<ToolbarItem>;
  const assetCategories$: MapBinding<Entity, AssetCategory[]>;
  const assets$: MapBinding<Entity, Asset$1[]>;
  const themes$$1: ValueBinding<Theme$1[]>;
  const selectedThemes$: ValueBinding<Entity[]>;
  const vegetationAges$: ValueBinding<Theme$1[]>;
  const assetPacks$: ValueBinding<AssetPack[]>;
  const selectedAssetPacks$: ValueBinding<Entity[]>;
  const vanillaSelected$: ValueBinding<boolean>;
  const modsSelected$: ValueBinding<boolean>;
  const hasVanillaAssets$: ValueBinding<boolean>;
  const hasModAssets$: ValueBinding<boolean>;
  const selectedAssetMenu$: ValueBinding<Entity>;
  const selectedAssetCategory$: ValueBinding<Entity>;
  const selectedAsset$: ValueBinding<Entity>;
  const parkAreaAsset$: ValueBinding<Entity>;
  const ageMask$$1: ValueBinding<number>;
  const decorationMode$$1: ValueBinding<boolean>;
  const setAgeMask$1: (ageMask: number) => void;
  const setSelectedThemes: (themes: Entity[]) => void;
  const setSelectedAssetPacks: (packs: Entity[]) => void;
  const setVanillaSelected: (vanillaSelected: boolean) => void;
  const setModsSelected: (modsSelected: boolean) => void;
  const selectAssetMenu: (assetMenu: Entity) => void;
  const selectAssetCategory: (assetCategory: Entity) => void;
  const selectAsset: (asset: Entity, updateTool: boolean) => void;
  const clearAssetSelection: () => void;
  const toggleToolOptions: (isActive: boolean) => void;
  const CompareAssetsByPriority: (a: Asset$1, b: Asset$1) => number;
  const population$$1: ValueBinding<number>;
  const populationDelta$: ValueBinding<number>;
  const money$: ValueBinding<number>;
  const moneyDelta$: ValueBinding<number>;
  const cityName$: ValueBinding<string>;
  const unlimitedMoney$: ValueBinding<boolean>;
  const populationTrendThresholds$: ValueBinding<Number2>;
  const moneyTrendThresholds$: ValueBinding<Number2>;
  function setCityName(name: string): void;
  const passengerTypes$: ValueBinding<TransportType[]>;
  const cargoTypes$: ValueBinding<TransportType[]>;
  const transportLines$: ValueBinding<TransportLine[]>;
  const selectedPassengerType$: ValueBinding<string>;
  const selectedCargoType$: ValueBinding<string>;
  const selectLine: (entity: Entity) => void;
  const deleteLine: (entity: Entity) => void;
  const renameLine: (entity: Entity, name: string) => void;
  const setLineColor: (entity: Entity, color: Color) => void;
  const setLineActive: (entity: Entity, active: boolean) => void;
  const showLine: (entity: Entity, hideOthers: boolean) => void;
  const hideLine: (entity: Entity, showOthers: boolean) => void;
  const setLineSchedule: (entity: Entity, schedule: number) => void;
  const resetVisibility: () => void;
  const toggleHighlight: (entity: Entity) => void;
  const setSelectedPassengerType: (type: string) => void;
  const setSelectedCargoType: (type: string) => void;
  export interface TransportType {
  	id: string;
  	icon: string;
  	locked: boolean;
  	requirements: UnlockingRequirements;
  }
  export interface TransportLine {
  	name: Name | null;
  	vkName: Name | null;
  	lineData: TransportLineData;
  }
  export interface TransportLineData {
  	entity: Entity;
  	active: boolean;
  	visible: boolean;
  	isCargo: boolean;
  	color: Color;
  	schedule: number;
  	type: string;
  	length: number;
  	stops: number;
  	vehicles: number;
  	cargo: number;
  	usage: number;
  }
  export interface TransportStop {
  	name: Name;
  	entity: Entity;
  	position: number;
  	passengers: Entity[];
  }
  export type BalloonDirection = "up" | "down" | "left" | "right";
  export type BalloonAlignment = "start" | "center" | "end";
  export type CornerAlignment = "none" | "topLeft" | "topRight" | "bottomLeft" | "bottomRight";
  const tutorialsEnabled$: ValueBinding<boolean>;
  const tutorialIntroActive$: ValueBinding<boolean>;
  const activeTutorialList$: ValueBinding<TutorialList | null>;
  const nextTutorial$: ValueBinding<Entity>;
  const tutorialPending$: ValueBinding<Entity>;
  const tutorialCategories$: ValueBinding<AdvisorCategory[]>;
  const tutorialGroups$: MapBinding<Entity, AdvisorItem[]>;
  const tutorialListFocused$: {
  	readonly listeners: {
  		listener: BindingListener<boolean> | undefined;
  		set: (listener: BindingListener<boolean>) => void;
  		call: (newValue: boolean) => void;
  	}[];
  	disposed: boolean;
  	_value: boolean;
  	readonly registered: boolean;
  	readonly value: boolean;
  	subscribe: (listener?: BindingListener<boolean> | undefined) => {
  		readonly value: boolean;
  		setChangeListener: (listener: BindingListener<boolean>) => void;
  		dispose(): void;
  	};
  	dispose: () => void;
  	update: (newValue: boolean) => void;
  };
  const setTutorialListFocused: (focused: boolean) => void;
  const tutorials$: MapBinding<Entity, Tutorial | null>;
  const activeTutorial$: ValueBinding<Tutorial | null>;
  const activeTutorialPhase$: ValueBinding<TutorialPhase | null>;
  const listIntroActive$: ValueBinding<boolean>;
  const listOutroActive$: ValueBinding<boolean>;
  const activateTutorial: (tutorial: Entity) => void;
  const activateTutorialPhase: (tutorial: Entity, phase: Entity) => void;
  const forceTutorial: (tutorial: Entity, phase: Entity, advisorActivation: boolean) => void;
  const toggleTutorialListFocus: (state?: boolean) => void;
  const completeActiveTutorialPhase: () => void;
  const completeActiveTutorial: () => void;
  const completeIntro: (tutorialsEnabled: boolean) => void;
  const completeListIntro: () => void;
  const completeListOutro: () => void;
  const tutorialAutoplay$: ValueBinding<boolean>;
  const setTutorialAutoplay: (autoplay: boolean) => void;
  const activateTutorialTag: (tag: string, active: boolean) => void;
  const triggerTutorialTag: (trigger: string) => void;
  const untriggerTutorialTag: (trigger: string) => void;
  const useTutorialTagActivation: (uiTag: string | undefined, active?: boolean) => void;
  const useTutorialTagTrigger: (uiTag: string | undefined, active?: boolean) => void;
  function useTutorialTag(uiTag: string | undefined, active?: boolean): void;
  const advisorPanelVisible$: {
  	readonly listeners: {
  		listener: BindingListener<boolean> | undefined;
  		set: (listener: BindingListener<boolean>) => void;
  		call: (newValue: boolean) => void;
  	}[];
  	disposed: boolean;
  	_value: boolean;
  	readonly registered: boolean;
  	readonly value: boolean;
  	subscribe: (listener?: BindingListener<boolean> | undefined) => {
  		readonly value: boolean;
  		setChangeListener: (listener: BindingListener<boolean>) => void;
  		dispose(): void;
  	};
  	dispose: () => void;
  	update: (newValue: boolean) => void;
  };
  function toggleAdvisorPanel(state?: boolean): void;
  export interface AdvisorCategory {
  	entity: Entity;
  	name: string;
  	shown: boolean;
  	force: boolean;
  	locked: boolean;
  	children: AdvisorItem[];
  }
  export enum AdvisorItemType {
  	Tutorial = 0,
  	Group = 1
  }
  export interface AdvisorItem {
  	entity: Entity;
  	name: string;
  	icon: string | null;
  	type: AdvisorItemType;
  	shown: boolean;
  	force: boolean;
  	locked: boolean;
  	children: AdvisorItem[];
  }
  export interface TutorialList {
  	entity: Entity;
  	name: string;
  	tutorials: Tutorial[];
  	hints: Tutorial[];
  	intro: boolean;
  	hintsVisible: boolean;
  	disabledVisible: boolean;
  	enableAutoCollapse: boolean;
  	enableAutoExpand: boolean;
  	autoplayDefault: boolean;
  }
  export interface Tutorial {
  	entity: Entity;
  	name: string;
  	icon: string;
  	locked: boolean;
  	priority: number;
  	active: boolean;
  	completed: boolean;
  	shown: boolean;
  	force: boolean;
  	mandatory: boolean;
  	advisorActivation: boolean;
  	phases: TutorialPhase[];
  	filters: string[] | null;
  	alternatives: Entity[] | null;
  	category: TutorialCategory;
  }
  export enum TutorialControlScheme {
  	KeyboardAndMouse = 1,
  	Gamepad = 2,
  	All = 3
  }
  export interface TutorialPhase {
  	entity: Entity;
  	name: string;
  	type: TutorialPhaseType;
  	active: boolean;
  	shown: boolean;
  	force: boolean;
  	completed: boolean;
  	forcesCompletion: boolean;
  	isBranch: boolean;
  	image: string | null;
  	infoPanelImages: string[] | null;
  	overrideImagePS: string | null;
  	overrideImageXbox: string | null;
  	icon: string | null;
  	titleVisible: boolean;
  	descriptionVisible: boolean;
  	balloonTargets: BalloonUITarget[];
  	highlightTargets: UIHighlightTarget[];
  	controlScheme: TutorialControlScheme;
  	trigger: TutorialTrigger | null;
  	scrollable: boolean;
  	autoScroll: boolean;
  }
  export interface BalloonUITarget {
  	uiTag: string;
  	direction: BalloonDirection;
  	alignment: BalloonAlignment;
  	cornerAlignment: CornerAlignment;
  	hideArrow: boolean;
  	highlightUiElement: boolean;
  }
  export interface UIHighlightTarget {
  	uiTag: string;
  	highlightUiElement: boolean;
  }
  export interface TutorialTrigger {
  	entity: Entity;
  	name: string;
  	blinkTags: string[][];
  	displayUI: boolean;
  	active: boolean;
  	completed: boolean;
  	preCompleted: boolean;
  	phaseBranching: boolean;
  }
  export enum TutorialPhaseType {
  	Balloon = 0,
  	Card = 1,
  	CenterCard = 2,
  	InfoPanel = 3
  }
  export enum TutorialCategory {
  	None = 0,
  	ZoneBasics = 1,
  	UtilityBasics = 2
  }
  const upgrades$: MapBinding<Entity, Asset$1[]>;
  const upgradeDetails$: MapBinding<Entity, PrefabDetails | null>;
  const selectedUpgrade$: ValueBinding<Entity>;
  const upgrading$: ValueBinding<boolean>;
  function selectUpgrade(entity: Entity, upgradeEntity: Entity): void;
  function clearUpgradeSelection(): void;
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
  
  export namespace upgrade {
  	export { clearUpgradeSelection, selectUpgrade, selectedUpgrade$, upgradeDetails$, upgrades$, upgrading$ };
  }
  export namespace budget {
  	export { ServiceBudget, ServiceBuildingBudgetData, ServiceBuildingBudgetInfo, ServiceFee };
  }
  export namespace camera {
  	export { focusEntity, focusedEntity$ };
  }
  export namespace chirper {
  	export { Chirp, ChirpLink, ChirpSender, addLike, chirpAdded$, chirps$, removeLike, selectLink };
  }
  export namespace cinematic {
  	export { CinematicCameraAsset, CinematicCameraCurveModifier, addKeyFrame, availableCloudTargets$, captureKey, cinematicCameraSequenceAssets$, deleteCinematicCameraSequence, getControllerDelta, getControllerPanDelta, getControllerZoomDelta, group, lastLoadedCinematicCameraSequence$, loadCinematicCameraSequence, loop$, modifierAnimationCurveData$, moveKeyFrame, onAfterPlaybackDurationChange, playbackDuration$, playing$, removeCameraTransformKey, removeKeyFrame, resetCinematicCameraSequence, saveCinematicCameraSequence, selectCloudTarget, selectedCloudTarget$, setPlaybackDuration, setTimelinePosition, stopPlayback, timelineLength$, timelinePosition$, toggleCurveEditorFocus, toggleLoop, togglePlayback, transformAnimationCurveData$, useCinematicCameraBindings };
  }
  export namespace cityInfo {
  	export { Factor, commercialDemand$, commercialFactors$, happiness$, happinessFactors$, industrialDemand$, industrialFactors$, officeDemand$, officeFactors$, residentialHighDemand$, residentialHighFactors$, residentialLowDemand$, residentialLowFactors$, residentialMediumDemand$, residentialMediumFactors$ };
  }
  export namespace climate {
  	export { Season, WeatherType, seasonName$, temperature$, weather$ };
  }
  export namespace economyBudget {
  	export { BudgetItem, BudgetSource, expenseItems$, expenseValues$, getItemValue, incomeItems$, incomeValues$, totalExpenses$, totalIncome$ };
  }
  export namespace loan {
  	export { Loan, acceptLoanOffer, currentLoan$, loanLimit$, loanOffer$, requestLoanOffer, resetLoanOffer };
  }
  export namespace production {
  	export { FinalConsumer, FinalConsumption, FinalConsumptionQuery, ProductionChainData, ProductionLink, Resource$1 as Resource, ResourceCategory, ResourceData, ResourceDetails, ResourceValue, Service, consumptionProduction$, finalConsumption$, importExport$, maxProduction$, maxProgress$, productionChainData$, resourceCategories$, resourceDetails$, resources$, selectedResource$, selectedResourceCategory$, serviceUpkeepConsumption$, services$, storedResource$ };
  }
  export namespace service {
  	export { Service$1 as Service, ServiceDetails, ServiceFee$1 as ServiceFee, resetService, serviceDetails$, services$$1 as services$, setServiceBudget, setServiceFee };
  }
  export namespace event$1 {
  	export { EventData, EventInfo, eventMap$, events$, onCloseJournal, onOpenJournal };
  }
  export namespace game {
  	export { ChirperPanel, CinematicCameraPanel, CityInfoPanel, CityInfoPanelTab, DlcInfoPanel, EconomyPanel, EconomyPanelTab, GamePanel, GamePanelType, GamePanels, GameScreen, GlossaryPanel, GlossaryPanelTab, InfoviewMenu, JournalPanel, LayoutPosition, LifePathPanel, ModsMenuPanel, NotificationsPanel, ParkManagementPanel, ParkManagementPanelTab, PhotoModePanel, ProgressionPanel, ProgressionPanelTab, RadioPanel, StatisticsPanel, TabbedGamePanel, TransportationOverviewPanel, TransportationOverviewPanelTab, activeGamePanel$, activeGameScreen$, activePanelPosition$, blockingPanelActive$, canUseSaveSystem$, closeActiveGamePanel, closeGamePanel, setActiveGameScreen, setGlossaryCategory, showCityInfoPanel, showDlcInfoPanel, showEconomyPanel, showFreeCameraScreen, showGamePanel, showGlossaryPanel, showLifePathDetail, showLifePathList, showMainScreen, showParkManagementPanel, showParkManagementPanelForEntity, showPauseScreen, showProgressionPanel, showTransportationOverviewPanel, toggleGamePanel, toggleInfoviewMenu, toggleLifePathPanel, toggleRadioPanel, toggleTransportationOverviewPanel };
  }
  export namespace infoview {
  	export { CargoSummary, ChartData, IndicatorValue, LeisureSourceHappiness, PassengerSummary, TransportSummaries, activeInfoview$, ageData$, arrestedCriminals$, attractiveness$, availableFertility$, availableFish$, availableForest$, availableOil$, availableOre$, averageAirPollution$, averageCrimeProbability$, averageFees$, averageFireHazard$, averageGroundPollution$, averageHealth$, averageHotelPrice$, averageIncome$, averageLandValue$, averageNoisePollution$, averageRent$, averageResourceCost$, averageUpkeep$, averageWaterPollution$, averageWealth$, batteryCharge$, bikeParking$, bikeParkingAvailability$, birthRate$, cemeteryAvailability$, cemeteryCapacity$, cemeteryUse$, clearActiveInfoview, closeInfoviewMenu, collectedMail$, collegeAvailability$, collegeCapacity$, collegeEligible$, collegeStudents$, commercialLevels$, commercialProfitability$, crimePerMonth$, crimeProbability$, crimeProducers$, criminals$, deathRate$, deathcareAvailability$, deliveredMail$, educationData$, electricityAvailability$, electricityConsumption$, electricityExport$, electricityImport$, electricityProduction$, electricityTrade$, electricityTransmission$, electricityTransmitted$, elementaryAvailability$, elementaryCapacity$, elementaryEligible$, elementaryStudents$, employed$, employeesData$, escapedRate$, fertilityExtractionRate$, fertilityRenewalRate$, fishExtractionRate$, fishRenewalRate$, forestExtractionRate$, forestRenewalRate$, garbageProcessingRate$, garbageProductionRate$, healthcareAvailability$, hiddenParkAreas$, highSchoolAvailability$, highSchoolCapacity$, highSchoolEligible$, highSchoolStudents$, homeless$, homelessness$, inJail$, inPrison$, industrialLevels$, industrialProfitability$, infoviews$, jailAvailability$, jailCapacity$, jobs$, landfillAvailability$, landfillCapacity$, leisureSourceHappiness$, mailProductionRate$, movedAway$, movedIn$, officeLevels$, officeProfitability$, oilExtractionRate$, oreExtractionRate$, parkedCars$, parkingAvailability$, parkingCapacity$, parkingIncome$, patientCapacity$, patientCount$, population$, postServiceAvailability$, prisonAvailability$, prisonCapacity$, prisoners$, processingAvailability$, processingRate$, residentialLevels$, setActiveInfoview, setInfomodeActive, setParkAreaVisible, setZoneAlpha, sewageAvailability$, sewageCapacity$, sewageConsumption$, sewageExport$, shelterAvailability$, shelterCapacity$, shelteredCount$, sickCount$, storedGarbage$, topExportColors$, topExportData$, topExportNames$, topImportColors$, topImportData$, topImportNames$, tourismRate$, trafficFlow$, transportSummaries$, unemployment$, universityAvailability$, universityCapacity$, universityEligible$, universityStudents$, useInfoviewToggle, waterAvailability$, waterCapacity$, waterConsumption$, waterExport$, waterImport$, waterTrade$, weatherEffect$, workers$, workplacesData$, worksplaces$, zoneInfos$ };
  }
  export namespace infoviewTypes {
  	export { ActiveInfoview, Infomode, InfomodeColorLegend, InfomodeGradientLegend, Infoview, ZoneInfo };
  }
  export namespace life {
  	export { FollowedCitizen, LifePathDetails, LifePathEvent, LifePathItem, LifePathItemType, LifePathItems, followCitizen, followedCitizens$, lifePathDetails$, lifePathItems$, maxFollowedCitizens$, unfollowCitizen };
  }
  export namespace map {
  	export { MapTileResource, MapTileStatus, availableWater$, buildableLand$, disableMapTileView, mapTilePanelVisible$, mapTileViewActive$, permitCost$, permits$, purchaseFlags$, purchaseMapTiles, purchasePrice$, purchaseUpkeep$, resources$$1 as resources$, setMapTileViewActive };
  }
  export namespace photo {
  	export { PhotoModeWidget, PhotoModeWidgets, PhotoWidgetType, Tab, adjustments$, cinematicCameraVisible$, group$1 as group, orbitCameraActive$, overlayHidden$, resetCamera, root, selectTab, selectedTab$, setOverlayHidden, tabs$, takeScreenshot, toggleCinematicCamera, toggleOrbitCameraActive };
  }
  export namespace policy {
  	export { PolicyData, PolicySliderData, PolicySliderProp, cityPolicies$, setCityPolicy, setPolicy };
  }
  export namespace prefab {
  	export { ManualUITagsConfiguration, PrefabDetails, Theme, UnlockingRequirements, emptyPrefabDetails, manualUITags$, prefabDetails$, themes$ };
  }
  export namespace prefabEffects {
  	export { AdjustHappinessEffect, AppealBreakdown, CityModifier, CityModifierEffect, CityModifierType, DistrictModifier, DistrictModifierEffect, DistrictModifierType, LeisureProvider, LeisureProviderEffect, LeisureType, LocalModifier, LocalModifierEffect, LocalModifierType, MinimumParkVisitorsEffect, ParkTierEffect, PrefabEffect, PrefabEffectType, PrefabEffects };
  }
  export namespace prefabProperties {
  	export { CONSUMPTION_PROPERTY, ConsumptionProperty, ELECTRICITY_PROPERTY, ElectricityProperty, POLLUTION_PROPERTY, Pollution, PollutionProperty, PrefabProperties, PrefabProperty, TRANSPORT_STOP_PROPERTY, TransportStopProperty, UPKEEPNUMBER2_PROPERTY, UPKEEPNUMBER_PROPERTY, UpkeepNumber2Property, UpkeepNumberProperty, Voltage };
  }
  export namespace prefabRequirements {
  	export { AreaType, CitizenRequirement, DevTreeNodeRequirement, LeisureTypeRequirement, MilestoneRequirement, ObjectBuiltRequirement, PrefabRequirement, PrefabRequirementType, PrefabRequirements, ProcessingRequirement, StrictObjectBuiltRequirement, TransportRequirement, TutorialRequirement, UnlockRequirement, ZoneBuiltRequirement };
  }
  export namespace devTree {
  	export { DevTreeNode, DevTreeNodeDetails, DevTreeService, DevTreeServiceDetails, clearUnlockedDlc, devPoints$, highlightedNode$, nodeDetails$, nodes$, purchaseNode, selectedDevTree$, selectedNode$, serviceDetails$$1 as serviceDetails$, services$$2 as services$, unlockedDlc$ };
  }
  export namespace feature {
  	export { UnlockingProps, isFeatureLocked, lockedFeatures$, useFeatureLocked, useFeatureUnlocking };
  }
  export namespace milestone {
  	export { Asset, Feature, Milestone, MilestoneDetails, MilestoneUnlock, MilestoneUnlockType, MilestoneUnlocks, Policy, Service$2 as Service, UnlockDetails, XpMessage, achievedMilestone$, achievedMilestoneXP$, clearUnlockedMilestone, defaultMilestoneDetails, maxMilestoneReached$, milestoneDetails$, milestoneUnlocks$, milestones$, nextMilestoneXP$, reachedPopulationGoal$, totalXP$, unlockAll$, unlockDetails$, unlockedMilestone$, victoryPopupShown$, xpMessageAdded$ };
  }
  export namespace signatureBuilding {
  	export { removeUnlockedSignature, unlockedSignatures$ };
  }
  export namespace radio {
  	export { RadioClip, RadioNetwork, RadioProgram, RadioStation, currentSegment$, emergencyFocusable$, emergencyMessage$, emergencyMode$, focusEmergency, muted$, networks$, paused$, playNext, playPrevious, radioEnabled$, segmentChanged$, selectNetwork, selectStation, selectedNetwork$, selectedStation$, setMuted, setPaused, setSkipAds, setVolume, skipAds$, stations$, toggleMuted, togglePaused, toggleSkipAds, volume$ };
  }
  export namespace selectedInfo {
  	export { ActionsSection, AnimalSection, AttractivenessFactor, AttractivenessSection, AverageHappinessSection, BatterySection, BuildingTrait, BuildingTraitPolarity, BuildingTraitsSection, BuildingUtilitiesDebugSection, CapacityInfo, CargoSection, CargoTransportVehicleSection, CitizenLeisureDebugSection, CitizenLeisureDistrictDebugSection, CitizenLeisureSearchDebugSection, CitizenSection, ColorSection, ColorSet, ComfortSection, CompanySection, ContentPrerequisiteSection, DeathcareSection, DeathcareVehicleSection, DeliveryVehicleSection, DescriptionSection, DestroyedBuildingSection, DestroyedTreeSection, DeveloperSection, DeveloperSubsection, DeveloperSubsectionType, DeveloperSubsections, DispatchedVehiclesSection, District, DistrictPollutionSection, DistrictUpkeepSection, DistrictVisibilityMode, DistrictVisibilitySection, DistrictVisibilityType, DistrictsSection, DummyHumanSection, EducationSection, EfficiencyFactor, EfficiencySection, ElectricitySection, EmployeesSection, ExtractorVehicleSection, FireSection, FireVehicleSection, GarbageSection, GarbageVehicleSection, GenericInfo, HealthcareSection, HealthcareVehicleSection, HouseholdSidebarItem, HouseholdSidebarSection, HouseholdSidebarVariant, HouseholdWealthData, InfoList, Item, LINE_STOP, LINE_VEHICLE, LeisureCandidate, LeisureCandidateOutcome, LeisureDistrictAppealSection, LeisureDistrictInfoSection, LeisureDistrictStatusSection, LeisureHappinessDebugInfo, LeisureSearch, LeisureSearchResult, LeisureStayRoll, LeisureTypePointsItem, LeisureTypeWeight, LevelSection, Line, LineItem, LineSection, LineSegment, LineStop, LineType, LineVehicle, LineVisualizerSection, LinesSection, LoadSection, LocalServiceBuilding, LocalServicesSection, Location$1 as Location, MailSection, MailSectionType, MaintenanceVehicleDebugSection, MaintenanceVehicleSection, NotificationsSection, OverlayDistrictType, ParkManagementDebugSection, ParkManagementSection, ParkSection, ParkVisitorDebugSection, ParkVisitorsSection, ParkingSection, PassengersSection, PdxModsSection, PoliceSection, PoliceVehicleSection, PoliciesSection, Pollution$1 as Pollution, PollutionLevels, PollutionSection, PollutionSensitivitySection, PollutionSensitivityStatus, PostVehicleSection, PrisonSection, PrivateVehicleSection, ProfitabilitySection, PublicTransportVehicleSection, ResidentsSection, Resource, ResourceSection, ReviewFactor, ReviewRating, RoadSection, ScheduleSection, SectionType, SelectVehiclesSection, SelectedInfoPanelTab, SelectedInfoSection, SelectedInfoSectionBase, SelectedInfoSectionProps, SelectedInfoSections, SewageSection, ShelterSection, StatusSection, StorageSection, TicketPriceSection, TitleSection, TradedResourcesSection, TransformerSection, Upgrade, UpgradeInfo, UpgradePropertiesSection, UpgradeType, UpgradesSection, UpkeepItem, UpkeepSection, UtilityCalculationPolicy, UtilityCalculationStep, Vehicle, VehicleCountSection, VehiclePrefab, VehicleSectionProps, VehicleWithLineSectionProps, VehiclesSection, VisualCustomizeSection, WaterSection, activeSelection$, bottomSections$, clearSelection, developerSection$, householdSidebarSection$, lineVisualizerSection$, middleSections$, selectEntity, selectedEntity$, selectedInfoPosition$, selectedParkEntity$, selectedRoute$, selectedTrailerController$, selectedUITag$, setSelectedRoute, titleSection$, tooltipTags$, topSections$, useGeneratedTooltipParagraphs, useTooltipParagraph, useTooltipParagraphs };
  }
  export namespace statistics {
  	export { StatCategory, StatItem, activeCategory$, activeGroup$, addStat, addStatChildren, clearStats, removeStat, sampleCount$, sampleRange$, selectedStatistics$, setSampleRange, stacked$, statGroupsMap$, statLabels$, statUnlockingRequirements$, statisticsCategories$, statsData$, updatesPerDay$ };
  }
  export namespace taxation {
  	export { TaxAreaType, TaxResource, TaxResourceInfo, areaResourceTaxRanges$, areaResources$, areaTaxEffects$, areaTaxIncomes$, areaTaxRates$, areaTypes$, maxTaxRate, minTaxRate, resourceTaxIncomes, resourceTaxRates, setAreaTaxRate, setResourceTaxRate, setTaxRate, taxEffect, taxIncome, taxRate, taxResourceInfos };
  }
  export namespace time {
  	export { LightingState, SimulationDate, SimulationDateTime, SimulationTime, TimeSettings, calculateDateFromDays, calculateDateFromTicks, calculateDateTimeFromTicks, calculateMinutesSinceMidnightFromTicks, calculateTimeFromMinutesSinceMidnight, dateEquals, day$, lightingState$, setSimulationPaused, setSimulationSpeed, simulationPaused$, simulationPausedBarrier$, simulationSpeed$, simulationSpeedModeBarrier$, speedModeStateActive$, ticks$, timeSettings$ };
  }
  export namespace tool {
  	export { AREA_TOOL, AgeMask, BULLDOZE_TOOL, Brush, ColorVariationOption, DEFAULT_TOOL, MIRROR_PLACEMENT_ICONS, MirrorPlacementType, NET_TOOL, OBJECT_TOOL, OVERLAY_SNAP_OPTIONS, OVERLAY_SNAP_OPTION_ICONS, OverlaySnapOption, ROUTE_TOOL, SELECTION_TOOL, TERRAIN_TOOL, Tool, ToolMode, UPGRADE_TOOL, WATER_TOOL, ZONE_TOOL, activeTool$, activityGuidelines$, activityGuidelinesAvailable$, age$, ageMask$, allSnapMask$, allowBrush$, applyPlacementPalette, availableSnapMask$, brushAngle$, brushHeight$, brushHeightMax$, brushHeightMin$, brushSize$, brushSizeMax$, brushSizeMin$, brushStrength$, brushes$, bulldozeConfirmationRequested$, canAddPlacementPalette$, changeElevation, color$, colorSupported$, colorVariationNumber$, colorVariations$, confirmBulldoze, contourMode$, copyPlacementColor, decorationMode$, distance$, distanceScale$, elevation$, elevationDown, elevationDownDisabled$, elevationRange$, elevationScroll, elevationStep$, elevationUp, elevationUpDisabled$, getOverlaySnapIndices, groupIndexOverrideEnabled$, groupIndexStagedValue$, hasCopiedColorSet$, isEditor$, isOverlaySnapOption, mirrorPlacement$, mirrorPlacementSupported$, mirrorPlacementType$, objectOverrideSupported$, parallelMode$, parallelModeSupported$, parallelOffset$, parallelSwitchSide$, parentMeshOverrideEnabled$, parentMeshOverrideSupported$, parentMeshStagedValue$, pastePlacementColor, placementColor0$, placementColor1$, placementColor2$, placementColorEdited$, placementColorSupported$, placementPalettes$, probabilityOverrideEnabled$, probabilityStagedValue$, randomizeAge$, removePlacementPalette, replacingTrees$, resetPlacementColor, savePlacementPalette, selectBrush, selectTool, selectToolMode, selectedBrush$, selectedSnapMask$, setActivityGuidelines, setAge, setAgeMask, setBrushAngle, setBrushHeight, setBrushSize, setBrushStrength, setColor, setColorVariationNumber, setContourMode, setDecorationMode, setDefaultToolInteraction, setDistance, setElevationStep, setGroupIndexOverrideEnabled, setGroupIndexStagedValue, setMirrorPlacement, setParallelOffset, setParallelSwitchSide, setParentMeshOverrideEnabled, setParentMeshStagedValue, setPlacementColor, setProbabilityOverrideEnabled, setProbabilityStagedValue, setRandomizeAge, setSelectedSnapMask, setShowWaterSourceNames, setSideSnapOffsetStep, setSimulateBackdropWater, setSurfaceLayer, setUndergroundMode, setWaterSimSpeed, showWaterSourceNames$, sideSnapOffset$, sideSnapOffsetDown, sideSnapOffsetEnabled$, sideSnapOffsetRange$, sideSnapOffsetStep$, sideSnapOffsetSupported$, sideSnapOffsetUp, simulateBackdropWater$, snapOptionNames$, surfaceLayer$, surfaceLayerNames$, surfaceLayerSupported$, toggleParallelMode, undergroundMode$, undergroundModeSupported$, waterSimSpeed$ };
  }
  export namespace toolbar$1 {
  	export { Asset$1 as Asset, AssetCategory, AssetPack, CompareAssetsByPriority, Theme$1 as Theme, ToolbarGroup, ToolbarItem, ToolbarItemType, ageMask$$1 as ageMask$, assetCategories$, assetPacks$, assets$, bulldozeTool$, clearAssetSelection, consoleToolbarGroups$, decorationMode$$1 as decorationMode$, hasModAssets$, hasVanillaAssets$, modsSelected$, parkAreaAsset$, selectAsset, selectAssetCategory, selectAssetMenu, selectedAsset$, selectedAssetCategory$, selectedAssetMenu$, selectedAssetPacks$, selectedThemes$, setAgeMask$1 as setAgeMask, setModsSelected, setSelectedAssetPacks, setSelectedThemes, setVanillaSelected, themes$$1 as themes$, toggleToolOptions, toolbarGroups$, vanillaSelected$, vegetationAges$ };
  }
  export namespace toolbarBottom {
  	export { cityName$, money$, moneyDelta$, moneyTrendThresholds$, population$$1 as population$, populationDelta$, populationTrendThresholds$, setCityName, unlimitedMoney$ };
  }
  export namespace transport {
  	export { TransportLine, TransportLineData, TransportStop, TransportType, cargoTypes$, deleteLine, hideLine, passengerTypes$, renameLine, resetVisibility, selectLine, selectedCargoType$, selectedPassengerType$, setLineActive, setLineColor, setLineSchedule, setSelectedCargoType, setSelectedPassengerType, showLine, toggleHighlight, transportLines$ };
  }
  export namespace tutorial {
  	export { AdvisorCategory, AdvisorItem, AdvisorItemType, BalloonUITarget, Tutorial, TutorialCategory, TutorialControlScheme, TutorialList, TutorialPhase, TutorialPhaseType, TutorialTrigger, UIHighlightTarget, activateTutorial, activateTutorialPhase, activateTutorialTag, activeTutorial$, activeTutorialList$, activeTutorialPhase$, advisorPanelVisible$, completeActiveTutorial, completeActiveTutorialPhase, completeIntro, completeListIntro, completeListOutro, forceTutorial, listIntroActive$, listOutroActive$, nextTutorial$, setTutorialAutoplay, setTutorialListFocused, toggleAdvisorPanel, toggleTutorialListFocus, triggerTutorialTag, tutorialAutoplay$, tutorialCategories$, tutorialGroups$, tutorialIntroActive$, tutorialListFocused$, tutorialPending$, tutorials$, tutorialsEnabled$, untriggerTutorialTag, useTutorialTag, useTutorialTagActivation, useTutorialTagTrigger };
  }
  
  export {
  	budget,
  	camera,
  	chirper,
  	cinematic,
  	cityInfo,
  	climate,
  	devTree,
  	economyBudget,
  	event$1 as event,
  	feature,
  	game,
  	infoview,
  	infoviewTypes,
  	life,
  	loan,
  	map,
  	milestone,
  	photo,
  	policy,
  	prefab,
  	prefabEffects,
  	prefabProperties,
  	prefabRequirements,
  	production,
  	radio,
  	selectedInfo,
  	service,
  	signatureBuilding,
  	statistics,
  	taxation,
  	time,
  	tool,
  	toolbar$1 as toolbar,
  	toolbarBottom,
  	transport,
  	tutorial,
  	upgrade,
  };
  
  export {};
  
}