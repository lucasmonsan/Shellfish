import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import * as PublicApi from '$lib/index.js';

describe('Public API Contract Snapshot Invariant', () => {
	it('guarantees that all official components and utilities are properly exported', () => {
		const expectedExports = [
			// Utilitários de i18n
			'i18n',
			't',
			'translations',
			'createI18n',
			'setI18n',
			'getI18n',
			'parseAcceptLanguage',
			'I18N_CONTEXT_KEY',

			// Layout
			'AppShell',
			'Column',
			'Grid',
			'Row',
			'Section',
			'SortableList',
			'SortableItem',
			'createSortableList',
			'resolveSpacePadding',

			// Actions
			'Button',
			'IconButton',
			'DragHandle',

			// Display
			'Badge',
			'Card',
			'Disclosure',
			'Divider',
			'Heading',
			'Image',
			'Marquee',
			'Text',
			'Video',
			'Table',
			'TableHeader',
			'TableBody',
			'TableRow',
			'TableCell',
			'TableFooter',

			// Feedback
			'Spinner',
			'Progress',
			'Skeleton',
			'SplashScreen',
			'Toast',
			'ToastContainer',
			'toast',

			// Navigation
			'Tabs',
			'TabList',
			'Tab',
			'TabPanel',

			// Overlays
			'Popover',
			'Modal',
			'Drawer',
			'Tooltip',
			'FloatingBanner',
			'overlayStack',

			// Icons & Tokens
			'Share',
			'ShareIcon',
			'Import',
			'ImportIcon',
			'Export',
			'ExportIcon',
			'CircleHelp',
			'CircleHelpIcon',
			'Cave',
			'CaveIcon',
			'Tent',
			'TentIcon',
			'Trees',
			'TreesIcon',
			'Flag',
			'FlagIcon',
			'Star',
			'StarIcon',
			'Anchor',
			'AnchorIcon',
			'Stairs',
			'StairsIcon',
			'Play',
			'PlayIcon',
			'Pause',
			'PauseIcon',
			'SkipBack',
			'SkipBackIcon',
			'SkipForward',
			'SkipForwardIcon',
			'DotsSixVertical',
			'DotsSixVerticalIcon',
			'SpeakerSimpleHigh',
			'SpeakerSimpleHighIcon',
			'SpeakerSimpleSlash',
			'SpeakerSimpleSlashIcon',
			'MusicNotes',
			'MusicNotesIcon',
			'Repeat',
			'RepeatIcon',
			'RepeatOnce',
			'RepeatOnceIcon',
			'Repeat1',
			'Repeat1Icon',
			'Shuffle',
			'ShuffleIcon',
			'Dumbbell',
			'DumbbellIcon',
			'Timer',
			'TimerIcon',
			'Camera',
			'CameraIcon',
			'Calendar',
			'CalendarIcon',
			'Bookmark',
			'BookmarkIcon',
			'Ruler',
			'RulerIcon',
			'Bell',
			'BellIcon',
			'Users',
			'UsersIcon',
			'CreditCard',
			'CreditCardIcon',
			'Activity',
			'ActivityIcon',
			'Apple',
			'AppleIcon',
			'ArrowLeft',
			'ArrowLeftIcon',
			'Axe',
			'AxeIcon',
			'Biohazard',
			'BiohazardIcon',
			'BookOpen',
			'BookOpenIcon',
			'BookmarkCheck',
			'BookmarkCheckIcon',
			'Brain',
			'BrainIcon',
			'Bug',
			'BugIcon',
			'Castle',
			'CastleIcon',
			'Clock',
			'ClockIcon',
			'Coins',
			'CoinsIcon',
			'Compass',
			'CompassIcon',
			'Cpu',
			'CpuIcon',
			'Crosshair',
			'CrosshairIcon',
			'DoorOpen',
			'DoorOpenIcon',
			'Feather',
			'FeatherIcon',
			'Flame',
			'FlameIcon',
			'FlaskConical',
			'FlaskConicalIcon',
			'Footprints',
			'FootprintsIcon',
			'Frown',
			'FrownIcon',
			'Gem',
			'GemIcon',
			'Ghost',
			'GhostIcon',
			'GitCommit',
			'GitCommitIcon',
			'HardDrive',
			'HardDriveIcon',
			'Heart',
			'HeartIcon',
			'HeartCrack',
			'HeartCrackIcon',
			'Home',
			'HomeIcon',
			'Info',
			'InfoIcon',
			'Key',
			'KeyIcon',
			'Layers',
			'LayersIcon',
			'LayoutGrid',
			'LayoutGridIcon',
			'Leaf',
			'LeafIcon',
			'Monitor',
			'MonitorIcon',
			'Mountain',
			'MountainIcon',
			'Package',
			'PackageIcon',
			'Pill',
			'PillIcon',
			'Radiation',
			'RadiationIcon',
			'Broadcast',
			'BroadcastIcon',
			'RadioIcon',
			'Redo2',
			'Redo2Icon',
			'RefreshCw',
			'RefreshCwIcon',
			'RotateCcw',
			'RotateCcwIcon',
			'Rows3',
			'Rows3Icon',
			'Scroll',
			'ScrollIcon',
			'Shield',
			'ShieldIcon',
			'ShieldAlert',
			'ShieldAlertIcon',
			'ShieldCheck',
			'ShieldCheckIcon',
			'Shirt',
			'ShirtIcon',
			'Skull',
			'SkullIcon',
			'Sliders',
			'SlidersIcon',
			'Smile',
			'SmileIcon',
			'Snowflake',
			'SnowflakeIcon',
			'Sparkle',
			'SparkleIcon',
			'Sword',
			'SwordIcon',
			'Target',
			'TargetIcon',
			'Thermometer',
			'ThermometerIcon',
			'Type',
			'TypeIcon',
			'Undo2',
			'Undo2Icon',
			'UtensilsCrossed',
			'UtensilsCrossedIcon',
			'Weight',
			'WeightIcon',
			'Wind',
			'WindIcon',
			'Workflow',
			'WorkflowIcon',
			'ZoomIn',
			'ZoomInIcon',
			'ZoomOut',
			'ZoomOutIcon',
			'PALETTE_COLOR_IDS',
			'SHELLFISH_THEME_TOKENS',

			// Forms
			'Input',
			'FormField',
			'FormStack',
			'Checkbox',
			'Radio',
			'RadioGroup',
			'Switch',
			'Select',
			'Textarea',
			'Tag',
			'Chip',
			'Tags',
			'TagInput',
			'FileUpload',
			'ColorPicker',
			'DatePicker',
			'TimePicker',
			'Slider'
		];

		const actualExports = Object.keys(PublicApi);

		for (const exp of expectedExports) {
			expect(
				actualExports,
				`Export público '${exp}' não foi encontrado em src/lib/index.ts`
			).toContain(exp);

			expect(
				PublicApi[exp as keyof typeof PublicApi],
				`Export público '${exp}' está undefined em src/lib/index.ts`
			).toBeDefined();
		}

		// Garante que Chip e TagInput são aliases idênticos
		expect(PublicApi.Chip).toBe(PublicApi.Tag);
		expect(PublicApi.TagInput).toBe(PublicApi.Tags);

		// Garante cobertura contratual de TODOS os ícones em src/lib/components/icons/
		const iconsDir = path.resolve('src/lib/components/icons');
		const iconNames = fs
			.readdirSync(iconsDir)
			.filter((file) => file.endsWith('.svelte'))
			.map((file) => file.replace('.svelte', ''));

		for (const icon of iconNames) {
			expect(actualExports, `Ícone '${icon}' ausente em src/lib/index.ts`).toContain(icon);
			expect(actualExports, `Alias '${icon}Icon' ausente em src/lib/index.ts`).toContain(
				`${icon}Icon`
			);
			expect(PublicApi[icon as keyof typeof PublicApi]).toBeDefined();
			expect(PublicApi[`${icon}Icon` as keyof typeof PublicApi]).toBeDefined();
		}

		expect(PublicApi.XTwitter).toBe(PublicApi.Twitter);
		expect(PublicApi.XTwitterIcon).toBe(PublicApi.Twitter);
	});

	it('guarantees that compiled dist/ package has zero unresolved $lib aliases and valid CSS exports', () => {
		const distPath = path.resolve('dist');
		if (!fs.existsSync(distPath)) {
			try {
				execSync('pnpm run build:package', { stdio: 'pipe' });
			} catch (err) {
				expect.fail(`Falha ao compilar o pacote com 'pnpm run build:package': ${String(err)}`);
			}
		}

		if (!fs.existsSync(distPath)) {
			expect.fail('Diretório dist/ não pôde ser gerado para os testes de integridade do pacote.');
		}

		const indexJsPath = path.join(distPath, 'index.js');
		const indexDtsPath = path.join(distPath, 'index.d.ts');
		const cssPath = path.join(distPath, 'styles/index.css');
		const varsPath = path.join(distPath, 'styles/variables.css');

		expect(fs.existsSync(indexJsPath), 'dist/index.js deve existir').toBe(true);
		expect(fs.existsSync(indexDtsPath), 'dist/index.d.ts deve existir').toBe(true);
		expect(fs.existsSync(cssPath), 'dist/styles/index.css deve existir').toBe(true);
		expect(fs.existsSync(varsPath), 'dist/styles/variables.css deve existir').toBe(true);

		const indexJs = fs.readFileSync(indexJsPath, 'utf8');
		expect(indexJs).not.toContain('$lib/');

		const indexDts = fs.readFileSync(indexDtsPath, 'utf8');
		expect(indexDts).not.toContain('$lib/');
	});
});
