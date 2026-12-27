import { describe, it, expect } from 'vitest';
import { render } from 'svelte/server';
import Spinner from '$lib/components/feedback/Spinner.svelte';
import {
	Sun,
	SunIcon,
	Moon,
	Globe,
	Search,
	X,
	Check,
	CheckIcon,
	ChevronDown,
	ChevronUp,
	ChevronLeft,
	ChevronRight,
	ArrowRight,
	Trash,
	Pencil,
	Plus,
	PlusIcon,
	Minus,
	Eye,
	EyeOff,
	AlertCircle,
	CheckCircle,
	Copy,
	Share,
	ShareIcon,
	User,
	Settings,
	LogOut,
	FileText,
	FileTextIcon,
	Folder,
	Lock,
	Unlock,
	RotateCw,
	Save,
	Download,
	Upload,
	ListBullets,
	BarChart,
	DotsSixVertical,
	DotsSixVerticalIcon,
	DotsThreeVertical,
	Sparkles,
	Zap,
	Construction,
	ConstructionIcon,
	Lightbulb,
	LightbulbIcon,
	Droplet,
	DropletIcon,
	Bus,
	BusIcon,
	HeartPulse,
	HeartPulseIcon,
	PawPrint,
	PawPrintIcon,
	Megaphone,
	MegaphoneIcon,
	MapPin,
	MapPinIcon,
	Mail,
	MailIcon,
	WhatsApp,
	WhatsAppIcon,
	Instagram,
	InstagramIcon,
	Facebook,
	FacebookIcon,
	Twitter,
	TwitterIcon,
	XTwitter,
	XTwitterIcon,
	YouTube,
	YouTubeIcon,
	Telegram,
	TelegramIcon,
	LinkedIn,
	LinkedInIcon,
	GitHub,
	GitHubIcon,
	Google,
	GoogleIcon,
	Play,
	PlayIcon,
	Pause,
	PauseIcon,
	SkipBack,
	SkipBackIcon,
	SkipForward,
	SkipForwardIcon,
	SpeakerSimpleHigh,
	SpeakerSimpleHighIcon,
	SpeakerSimpleSlash,
	SpeakerSimpleSlashIcon,
	MusicNotes,
	MusicNotesIcon,
	Repeat,
	RepeatIcon,
	RepeatOnce,
	RepeatOnceIcon,
	Repeat1,
	Repeat1Icon,
	Shuffle,
	ShuffleIcon,
	Activity,
	ActivityIcon,
	Apple,
	AppleIcon,
	ArrowLeft,
	ArrowLeftIcon,
	Axe,
	AxeIcon,
	Biohazard,
	BiohazardIcon,
	BookOpen,
	BookOpenIcon,
	BookmarkCheck,
	BookmarkCheckIcon,
	Brain,
	BrainIcon,
	Bug,
	BugIcon,
	Castle,
	CastleIcon,
	Clock,
	ClockIcon,
	Coins,
	CoinsIcon,
	Compass,
	CompassIcon,
	Cpu,
	CpuIcon,
	Crosshair,
	CrosshairIcon,
	DoorOpen,
	DoorOpenIcon,
	Feather,
	FeatherIcon,
	Flame,
	FlameIcon,
	FlaskConical,
	FlaskConicalIcon,
	Footprints,
	FootprintsIcon,
	Frown,
	FrownIcon,
	Gem,
	GemIcon,
	Ghost,
	GhostIcon,
	GitCommit,
	GitCommitIcon,
	HardDrive,
	HardDriveIcon,
	Heart,
	HeartIcon,
	HeartCrack,
	HeartCrackIcon,
	Home,
	HomeIcon,
	Info,
	InfoIcon,
	Key,
	KeyIcon,
	Layers,
	LayersIcon,
	LayoutGrid,
	LayoutGridIcon,
	Leaf,
	LeafIcon,
	Monitor,
	MonitorIcon,
	Mountain,
	MountainIcon,
	Package,
	PackageIcon,
	Pill,
	PillIcon,
	Radiation,
	RadiationIcon,
	Broadcast,
	BroadcastIcon,
	RadioIcon,
	Redo2,
	Redo2Icon,
	RefreshCw,
	RefreshCwIcon,
	RotateCcw,
	RotateCcwIcon,
	Rows3,
	Rows3Icon,
	Scroll,
	ScrollIcon,
	Shield,
	ShieldIcon,
	ShieldAlert,
	ShieldAlertIcon,
	ShieldCheck,
	ShieldCheckIcon,
	Shirt,
	ShirtIcon,
	Skull,
	SkullIcon,
	Sliders,
	SlidersIcon,
	Smile,
	SmileIcon,
	Snowflake,
	SnowflakeIcon,
	Sparkle,
	SparkleIcon,
	Sword,
	SwordIcon,
	Target,
	TargetIcon,
	Thermometer,
	ThermometerIcon,
	Type,
	TypeIcon,
	Undo2,
	Undo2Icon,
	UtensilsCrossed,
	UtensilsCrossedIcon,
	Weight,
	WeightIcon,
	Wind,
	WindIcon,
	Workflow,
	WorkflowIcon,
	ZoomIn,
	ZoomInIcon,
	ZoomOut,
	ZoomOutIcon
} from '$lib/components/icons/index.js';

describe('Spinner Component (spinCube)', () => {
	it('renders with role="status", accessible label, and spinCube style', () => {
		const result = render(Spinner, {
			props: {
				label: 'Processando...'
			}
		});

		expect(result.body).toContain('role="status"');
		expect(result.body).toContain('aria-live="polite"');
		expect(result.body).toContain('Processando...');
		expect(result.body).toContain('spinner');
	});

	it('applies fluid preset size classes (sm, md, lg)', () => {
		const sm = render(Spinner, { props: { size: 'sm' } });
		expect(sm.body).toContain('spinner sm');

		const md = render(Spinner, { props: { size: 'md' } });
		expect(md.body).toContain('spinner md');

		const lg = render(Spinner, { props: { size: 'lg' } });
		expect(lg.body).toContain('spinner lg');
	});

	it('applies custom numeric size in px', () => {
		const custom = render(Spinner, { props: { size: 40 } });
		expect(custom.body).toContain('width: 40px; height: 40px;');
	});
});

describe('Curated Vector Icons', () => {
	const icons = [
		{ name: 'Sun', component: Sun },
		{ name: 'Moon', component: Moon },
		{ name: 'Globe', component: Globe },
		{ name: 'Search', component: Search },
		{ name: 'X', component: X },
		{ name: 'Check', component: Check },
		{ name: 'ChevronDown', component: ChevronDown },
		{ name: 'ChevronUp', component: ChevronUp },
		{ name: 'ChevronLeft', component: ChevronLeft },
		{ name: 'ChevronRight', component: ChevronRight },
		{ name: 'ArrowRight', component: ArrowRight },
		{ name: 'Trash', component: Trash },
		{ name: 'Pencil', component: Pencil },
		{ name: 'Plus', component: Plus },
		{ name: 'Minus', component: Minus },
		{ name: 'Eye', component: Eye },
		{ name: 'EyeOff', component: EyeOff },
		{ name: 'AlertCircle', component: AlertCircle },
		{ name: 'CheckCircle', component: CheckCircle },
		{ name: 'Copy', component: Copy },
		{ name: 'Share', component: Share },
		{ name: 'User', component: User },
		{ name: 'Settings', component: Settings },
		{ name: 'LogOut', component: LogOut },
		{ name: 'FileText', component: FileText },
		{ name: 'Folder', component: Folder },
		{ name: 'Lock', component: Lock },
		{ name: 'Unlock', component: Unlock },
		{ name: 'RotateCw', component: RotateCw },
		{ name: 'Save', component: Save },
		{ name: 'Download', component: Download },
		{ name: 'Upload', component: Upload },
		{ name: 'ListBullets', component: ListBullets },
		{ name: 'BarChart', component: BarChart },
		{ name: 'DotsSixVertical', component: DotsSixVertical },
		{ name: 'DotsThreeVertical', component: DotsThreeVertical },
		{ name: 'Sparkles', component: Sparkles },
		{ name: 'Zap', component: Zap },
		{ name: 'Construction', component: Construction },
		{ name: 'Lightbulb', component: Lightbulb },
		{ name: 'Droplet', component: Droplet },
		{ name: 'Bus', component: Bus },
		{ name: 'HeartPulse', component: HeartPulse },
		{ name: 'PawPrint', component: PawPrint },
		{ name: 'Megaphone', component: Megaphone },
		{ name: 'MapPin', component: MapPin },
		{ name: 'Mail', component: Mail },
		{ name: 'WhatsApp', component: WhatsApp },
		{ name: 'Instagram', component: Instagram },
		{ name: 'Facebook', component: Facebook },
		{ name: 'Twitter', component: Twitter },
		{ name: 'YouTube', component: YouTube },
		{ name: 'Telegram', component: Telegram },
		{ name: 'LinkedIn', component: LinkedIn },
		{ name: 'GitHub', component: GitHub },
		{ name: 'Google', component: Google },
		{ name: 'Play', component: Play },
		{ name: 'Pause', component: Pause },
		{ name: 'SkipBack', component: SkipBack },
		{ name: 'SkipForward', component: SkipForward },
		{ name: 'SpeakerSimpleHigh', component: SpeakerSimpleHigh },
		{ name: 'SpeakerSimpleSlash', component: SpeakerSimpleSlash },
		{ name: 'MusicNotes', component: MusicNotes },
		{ name: 'Repeat', component: Repeat },
		{ name: 'RepeatOnce', component: RepeatOnce },
		{ name: 'Shuffle', component: Shuffle },
		{ name: 'Activity', component: Activity },
		{ name: 'Apple', component: Apple },
		{ name: 'ArrowLeft', component: ArrowLeft },
		{ name: 'Axe', component: Axe },
		{ name: 'Biohazard', component: Biohazard },
		{ name: 'BookOpen', component: BookOpen },
		{ name: 'BookmarkCheck', component: BookmarkCheck },
		{ name: 'Brain', component: Brain },
		{ name: 'Bug', component: Bug },
		{ name: 'Castle', component: Castle },
		{ name: 'Clock', component: Clock },
		{ name: 'Coins', component: Coins },
		{ name: 'Compass', component: Compass },
		{ name: 'Cpu', component: Cpu },
		{ name: 'Crosshair', component: Crosshair },
		{ name: 'DoorOpen', component: DoorOpen },
		{ name: 'Feather', component: Feather },
		{ name: 'Flame', component: Flame },
		{ name: 'FlaskConical', component: FlaskConical },
		{ name: 'Footprints', component: Footprints },
		{ name: 'Frown', component: Frown },
		{ name: 'Gem', component: Gem },
		{ name: 'Ghost', component: Ghost },
		{ name: 'GitCommit', component: GitCommit },
		{ name: 'HardDrive', component: HardDrive },
		{ name: 'Heart', component: Heart },
		{ name: 'HeartCrack', component: HeartCrack },
		{ name: 'Home', component: Home },
		{ name: 'Info', component: Info },
		{ name: 'Key', component: Key },
		{ name: 'Layers', component: Layers },
		{ name: 'LayoutGrid', component: LayoutGrid },
		{ name: 'Leaf', component: Leaf },
		{ name: 'Monitor', component: Monitor },
		{ name: 'Mountain', component: Mountain },
		{ name: 'Package', component: Package },
		{ name: 'Pill', component: Pill },
		{ name: 'Radiation', component: Radiation },
		{ name: 'Broadcast', component: Broadcast },
		{ name: 'Redo2', component: Redo2 },
		{ name: 'RefreshCw', component: RefreshCw },
		{ name: 'RotateCcw', component: RotateCcw },
		{ name: 'Rows3', component: Rows3 },
		{ name: 'Scroll', component: Scroll },
		{ name: 'Shield', component: Shield },
		{ name: 'ShieldAlert', component: ShieldAlert },
		{ name: 'ShieldCheck', component: ShieldCheck },
		{ name: 'Shirt', component: Shirt },
		{ name: 'Skull', component: Skull },
		{ name: 'Sliders', component: Sliders },
		{ name: 'Smile', component: Smile },
		{ name: 'Snowflake', component: Snowflake },
		{ name: 'Sparkle', component: Sparkle },
		{ name: 'Sword', component: Sword },
		{ name: 'Target', component: Target },
		{ name: 'Thermometer', component: Thermometer },
		{ name: 'Type', component: Type },
		{ name: 'Undo2', component: Undo2 },
		{ name: 'UtensilsCrossed', component: UtensilsCrossed },
		{ name: 'Weight', component: Weight },
		{ name: 'Wind', component: Wind },
		{ name: 'Workflow', component: Workflow },
		{ name: 'ZoomIn', component: ZoomIn },
		{ name: 'ZoomOut', component: ZoomOut }
	];

	for (const { name, component } of icons) {
		it(`renders <svg> for ${name} with default decorative mode`, () => {
			const result = render(component);
			expect(result.body).toContain('<svg');
			expect(result.body).toContain('width="20"');
			expect(result.body).toContain('height="20"');
			expect(result.body).toContain('stroke="currentColor"');
			expect(result.body).toContain('aria-hidden="true"');
			expect(result.body).not.toContain('shellfish-icon');
		});

		it(`renders ${name} with accessible aria-label when provided`, () => {
			const result = render(component, {
				props: {
					ariaLabel: `Ação ${name}`,
					size: 28,
					color: 'var(--color-primary)'
				}
			});

			expect(result.body).toContain('aria-label="Ação ' + name + '"');
			expect(result.body).toContain('width="28"');
			expect(result.body).toContain('stroke="var(--color-primary)"');
			expect(result.body).toContain('role="img"');
			expect(result.body).not.toContain('aria-hidden="true"');
		});
	}

	it('supports dual naming convention (Check and CheckIcon, Sun and SunIcon)', () => {
		expect(Check).toBe(CheckIcon);
		expect(Sun).toBe(SunIcon);
		expect(Plus).toBe(PlusIcon);
		expect(FileText).toBe(FileTextIcon);
		expect(Construction).toBe(ConstructionIcon);
		expect(Lightbulb).toBe(LightbulbIcon);
		expect(Droplet).toBe(DropletIcon);
		expect(Bus).toBe(BusIcon);
		expect(HeartPulse).toBe(HeartPulseIcon);
		expect(PawPrint).toBe(PawPrintIcon);
		expect(Megaphone).toBe(MegaphoneIcon);
		expect(MapPin).toBe(MapPinIcon);
		expect(Mail).toBe(MailIcon);
		expect(WhatsApp).toBe(WhatsAppIcon);
		expect(Instagram).toBe(InstagramIcon);
		expect(Facebook).toBe(FacebookIcon);
		expect(Twitter).toBe(TwitterIcon);
		expect(Twitter).toBe(XTwitter);
		expect(Twitter).toBe(XTwitterIcon);
		expect(YouTube).toBe(YouTubeIcon);
		expect(Telegram).toBe(TelegramIcon);
		expect(LinkedIn).toBe(LinkedInIcon);
		expect(GitHub).toBe(GitHubIcon);
		expect(Google).toBe(GoogleIcon);
		expect(Share).toBe(ShareIcon);
		expect(Play).toBe(PlayIcon);
		expect(Pause).toBe(PauseIcon);
		expect(SkipBack).toBe(SkipBackIcon);
		expect(SkipForward).toBe(SkipForwardIcon);
		expect(DotsSixVertical).toBe(DotsSixVerticalIcon);
		expect(SpeakerSimpleHigh).toBe(SpeakerSimpleHighIcon);
		expect(SpeakerSimpleSlash).toBe(SpeakerSimpleSlashIcon);
		expect(MusicNotes).toBe(MusicNotesIcon);
		expect(Repeat).toBe(RepeatIcon);
		expect(RepeatOnce).toBe(RepeatOnceIcon);
		expect(RepeatOnce).toBe(Repeat1);
		expect(RepeatOnce).toBe(Repeat1Icon);
		expect(Shuffle).toBe(ShuffleIcon);
		expect(Activity).toBe(ActivityIcon);
		expect(Apple).toBe(AppleIcon);
		expect(ArrowLeft).toBe(ArrowLeftIcon);
		expect(Axe).toBe(AxeIcon);
		expect(Biohazard).toBe(BiohazardIcon);
		expect(BookOpen).toBe(BookOpenIcon);
		expect(BookmarkCheck).toBe(BookmarkCheckIcon);
		expect(Brain).toBe(BrainIcon);
		expect(Bug).toBe(BugIcon);
		expect(Castle).toBe(CastleIcon);
		expect(Clock).toBe(ClockIcon);
		expect(Coins).toBe(CoinsIcon);
		expect(Compass).toBe(CompassIcon);
		expect(Cpu).toBe(CpuIcon);
		expect(Crosshair).toBe(CrosshairIcon);
		expect(DoorOpen).toBe(DoorOpenIcon);
		expect(Feather).toBe(FeatherIcon);
		expect(Flame).toBe(FlameIcon);
		expect(FlaskConical).toBe(FlaskConicalIcon);
		expect(Footprints).toBe(FootprintsIcon);
		expect(Frown).toBe(FrownIcon);
		expect(Gem).toBe(GemIcon);
		expect(Ghost).toBe(GhostIcon);
		expect(GitCommit).toBe(GitCommitIcon);
		expect(HardDrive).toBe(HardDriveIcon);
		expect(Heart).toBe(HeartIcon);
		expect(HeartCrack).toBe(HeartCrackIcon);
		expect(Home).toBe(HomeIcon);
		expect(Info).toBe(InfoIcon);
		expect(Key).toBe(KeyIcon);
		expect(Layers).toBe(LayersIcon);
		expect(LayoutGrid).toBe(LayoutGridIcon);
		expect(Leaf).toBe(LeafIcon);
		expect(Monitor).toBe(MonitorIcon);
		expect(Mountain).toBe(MountainIcon);
		expect(Package).toBe(PackageIcon);
		expect(Pill).toBe(PillIcon);
		expect(Radiation).toBe(RadiationIcon);
		expect(Broadcast).toBe(BroadcastIcon);
		expect(Broadcast).toBe(RadioIcon);
		expect(Redo2).toBe(Redo2Icon);
		expect(RefreshCw).toBe(RefreshCwIcon);
		expect(RotateCcw).toBe(RotateCcwIcon);
		expect(Rows3).toBe(Rows3Icon);
		expect(Scroll).toBe(ScrollIcon);
		expect(Shield).toBe(ShieldIcon);
		expect(ShieldAlert).toBe(ShieldAlertIcon);
		expect(ShieldCheck).toBe(ShieldCheckIcon);
		expect(Shirt).toBe(ShirtIcon);
		expect(Skull).toBe(SkullIcon);
		expect(Sliders).toBe(SlidersIcon);
		expect(Smile).toBe(SmileIcon);
		expect(Snowflake).toBe(SnowflakeIcon);
		expect(Sparkle).toBe(SparkleIcon);
		expect(Sword).toBe(SwordIcon);
		expect(Target).toBe(TargetIcon);
		expect(Thermometer).toBe(ThermometerIcon);
		expect(Type).toBe(TypeIcon);
		expect(Undo2).toBe(Undo2Icon);
		expect(UtensilsCrossed).toBe(UtensilsCrossedIcon);
		expect(Weight).toBe(WeightIcon);
		expect(Wind).toBe(WindIcon);
		expect(Workflow).toBe(WorkflowIcon);
		expect(ZoomIn).toBe(ZoomInIcon);
		expect(ZoomOut).toBe(ZoomOutIcon);
	});
});
