import { getContext, setContext, hasContext } from 'svelte';
import type { Locale, I18nContext } from '$lib/types/i18n.js';

export const I18N_CONTEXT_KEY = Symbol('shellfish-i18n');

export const translations: Record<Locale, Record<string, string>> = {
	'pt-BR': {
		'common.close': 'Fechar',
		'common.cancel': 'Cancelar',
		'common.confirm': 'Confirmar',
		'common.save': 'Salvar',
		'common.delete': 'Excluir',
		'common.search': 'Pesquisar',
		'common.add': 'Adicionar',
		'common.notifications': 'Notificações',
		'common.disabled': 'Desabilitado',
		'common.loading': 'Carregando...',
		'dialog.close': 'Fechar diálogo',
		'theme.toggle': 'Alternar tema',
		'locale.toggle': 'Alternar idioma',
		'locale.current': 'BR',
		'document.title': 'Shellfish',
		'showcase.page_title': 'Showcase · Shellfish',
		'image.title': 'Image',
		'image.interactive_playground': 'Preview',
		'image.state_success': 'Válida',
		'image.state_error': 'Erro',
		'image.state_empty': 'Fallback',
		'image.aspect_ratios': 'Aspect Ratio',
		'image.sizes_and_fallbacks': 'Tamanhos e Fallbacks',
		'image.fit_cover': 'Cover',
		'image.fit_contain': 'Contain',
		'image.radius_cycle': 'Cantos',
		'image.sample_alt': 'Ilustração geométrica Shellfish',
		'image.avatar_sample_alt': 'Avatar de exemplo',
		'image.load_error': 'Erro ao carregar',
		'image.no_image': 'Sem imagem',
		'popover.title': 'Popover',
		'popover.alignments': 'Alinhamento',
		'popover.align_start': 'Início',
		'popover.align_center': 'Centro',
		'popover.align_end': 'Fim',
		'popover.placements': 'Posicionamento',
		'popover.placement_auto': 'Auto',
		'popover.placement_top': 'Acima',
		'popover.placement_bottom': 'Abaixo',
		'popover.interactive_profile': 'Menu de Usuário',
		'popover.profile_role': 'Engenheiro de Software',
		'popover.profile_account': 'Minha Conta',
		'popover.profile_settings': 'Configurações',
		'popover.profile_logout': 'Encerrar Sessão',
		'popover.panel_sample_desc': 'Conteúdo do painel popover.',
		'modal.title': 'Modal',
		'modal.open_button': 'Abrir Modal',
		'modal.sample_title': 'Confirmar Ação',
		'modal.sample_desc': 'Deseja confirmar a operação selecionada?',
		'drawer.title': 'Drawer',
		'drawer.open_button': 'Abrir Drawer',
		'drawer.sample_desc': 'Conteúdo do painel lateral.',
		'tooltip.title': 'Tooltip',
		'tooltip.sample_button': 'Passe o mouse',
		'tooltip.sample_text': 'Dica contextual.',
		'banner.title': 'FloatingBanner',
		'banner.toggle_button': 'Alternar Banner Flutuante',
		'banner.sample_text': 'Painel flutuante inferior não-bloqueante acima do rodapé.',
		'banner.share_action': 'Compartilhar',
		'catalog.maxwidth_title': 'Largura Contida (maxWidth)',
		'palette.theme_tokens_title': 'Tokens do Tema Ativo (SHELLFISH_THEME_TOKENS)',
		'brand.name': 'Shellfish',
		'brand.company': 'Monsan',
		'demo.user_name': 'Lucas Monsan',
		'catalog.button_title': 'Button',
		'catalog.badge_divider_title': 'Badge & Divider',
		'catalog.card_title': 'Card',
		'catalog.spinner_title': 'Spinner',
		'catalog.icons_title': 'Icons',
		'catalog.tabs_title': 'Tabs',
		'catalog.tabs_sample_extrato': 'Extrato',
		'catalog.tabs_sample_graficos': 'Gráficos',
		'catalog.tabs_sample_metas': 'Metas',
		'catalog.table_title': 'Table',
		'catalog.table_col_date': 'Data',
		'catalog.table_col_desc': 'Descrição',
		'catalog.table_col_category': 'Categoria',
		'catalog.table_col_amount': 'Valor',
		'catalog.progress_title': 'Progress',
		'catalog.skeleton_title': 'Skeleton',
		'catalog.toast_title': 'Toast',
		'catalog.toast_btn_success': 'Sucesso',
		'catalog.toast_btn_error': 'Erro',
		'catalog.toast_btn_warning': 'Aviso',
		'catalog.toast_btn_info': 'Info',
		'catalog.toast_msg_success': 'Carteira sincronizada com sucesso!',
		'catalog.toast_msg_error': 'Falha na conexão com o servidor.',
		'catalog.toast_msg_warning': 'Atenção: Limite orçamentário em 85%.',
		'catalog.toast_msg_info': 'Backup automático agendado para as 03:00.',
		'common.total': 'Total',
		'catalog.sample_tx_1': 'Aporte Tesouro Direto',
		'catalog.sample_tx_2': 'Supermercado Central',
		'catalog.sample_tx_3': 'Assinatura Owlth Pro',
		'catalog.sample_cat_1': 'Investimentos',
		'catalog.sample_cat_2': 'Alimentação',
		'catalog.sample_cat_3': 'Software',
		'catalog.sample_amt_1': '+R$ 1.500,00',
		'catalog.sample_amt_2': '-R$ 342,50',
		'catalog.sample_amt_3': '-R$ 49,90',
		'catalog.sample_amt_total': '+R$ 1.107,60',
		'catalog.variants': 'Variantes',
		'catalog.sizes': 'Tamanhos',
		'catalog.size_sm': 'sm',
		'catalog.size_md': 'md',
		'catalog.size_lg': 'lg',
		'catalog.loading_icon_button': 'Ações',
		'catalog.sizes_vertical_divider': 'Tamanhos',
		'catalog.icon': 'Ícone',
		'variants.primary': 'Principal',
		'variants.secondary': 'Secundário',
		'variants.danger': 'Perigo',
		'variants.warning': 'Aviso',
		'variants.success': 'Sucesso',
		'variants.outline': 'Contorno',
		'variants.ghost': 'Fantasma',
		'card.primary': 'principal',
		'card.elevated': 'elevado',
		'card.secondary': 'secundário',
		'card.outlined': 'contornado',
		'forms.title': 'Forms',
		'forms.size_sm': 'sm',
		'forms.size_md': 'md',
		'forms.size_lg': 'lg',
		'forms.search': 'Pesquisar',
		'forms.search_placeholder': 'Buscar...',
		'forms.password': 'Senha',
		'forms.password_placeholder': 'Digite sua senha...',
		'forms.show_password': 'Exibir senha',
		'forms.hide_password': 'Ocultar senha',
		'forms.clear': 'Limpar',
		'forms.price': 'Preço',
		'forms.currency_symbol': 'R$',
		'forms.disabled': 'Desabilitado',
		'forms.readonly': 'Somente leitura',
		'forms.validation': 'Validação',
		'forms.email': 'Email',
		'forms.email_placeholder': 'nome@exemplo.com',
		'forms.email_helper': 'Nunca compartilharemos seu email.',
		'forms.error_label': 'Campo com erro',
		'forms.error_message': 'Este campo é obrigatório.',
		'forms.form': 'Formulário',
		'forms.name': 'Nome',
		'forms.name_placeholder': 'Seu nome completo',
		'forms.submit': 'Enviar',
		'forms.submitted': 'Enviado com sucesso!',
		'forms.selection_title': 'Seleção',
		'forms.checkbox_label': 'Lembrar de mim',
		'forms.checkbox_indeterminate': 'Selecionar todos',
		'forms.radio_plan_free': 'Gratuito',
		'forms.radio_plan_pro': 'Profissional',
		'forms.radio_plan_enterprise': 'Corporativo',
		'forms.switch_notifications': 'Notificações por email',
		'forms.switch_dark_mode': 'Modo escuro automático',
		'forms.select_label': 'Seletor',
		'forms.select_placeholder': 'Selecione uma opção',
		'forms.select_textarea_title': 'Select & Textarea',
		'forms.country_label': 'País de Residencia',
		'forms.country_placeholder': 'Selecione um país...',
		'forms.country_br': 'Brasil',
		'forms.country_us': 'Estados Unidos',
		'forms.country_es': 'Espanha',
		'forms.country_pt': 'Portugal',
		'forms.bio_label': 'Biografia ou Observações',
		'forms.bio_placeholder': 'Escreva uma breve descrição (máx. 120 caracteres)...',
		'forms.advanced_title': 'Upload, Tags & Pickers',
		'forms.tag_input_label': 'Adicionar Tags',
		'forms.tag_input_placeholder': 'Digite uma tag e pressione Enter...',
		'forms.upload_label': 'Upload de Anexos',
		'forms.color_label': 'Cor de Destaque',
		'forms.color_palette_title': 'Paleta Monsan',
		'palette.title': 'Paleta',
		'palette.terracotta': 'Vermilion',
		'palette.amber': 'Saffron',
		'palette.olive': 'Viridian',
		'palette.emerald': 'Celadon',
		'palette.celadon': 'Cerulean',
		'palette.cobalt': 'Indigo',
		'palette.indigo': 'Lavender',
		'palette.plum': 'Fuchsia',
		'palette.crimson': 'Cinnabar',
		'palette.slate': 'Pewter',
		'palette.swatch_preview': 'Amostra {name}',
		'forms.color_custom_title': 'Cor personalizada',
		'forms.date_label': 'Data de Início',
		'forms.time_label': 'Hora',
		'forms.tag_remove': 'Remover',
		'forms.tags_placeholder': 'Digite e pressione Enter...',
		'forms.color_picker_label': 'Seletor de cor',
		'forms.color_preset': 'Cor {color}',
		'forms.color_hex_code': 'Código hexadecimal',
		'forms.slider_title': 'Slider',
		'forms.slider_volume': 'Volume',
		'forms.slider_crossfade': 'Crossfade',
		'forms.slider_helper': '0% – 100%',
		'forms.slider_error': 'Valor inválido',
		'dnd.drag_handle': 'Reordenar item',
		'catalog.sortable_title': 'SortableList',
		'catalog.marquee_title': 'Marquee',
		'catalog.marquee_sample':
			'Faixa de Áudio com Título Longo para Demonstração de Scroll Sob Demanda',
		'catalog.avatar_menu': 'Abrir menu da conta',
		'catalog.row_menu': 'Ações do item',
		'forms.upload_primary': 'Arraste ou clique para enviar',
		'forms.upload_default_help': 'PNG, JPG ou PDF até {maxSize}MB',
		'forms.upload_file_size_error': 'O arquivo "{name}" excede o tamanho máximo de {maxSize} MB.',
		'forms.upload_max_files_error': 'Limite máximo de {maxFiles} arquivo(s) atingido.',
		'forms.upload_input_label': 'Upload de arquivos',
		'forms.upload_dropzone_label': 'Área de envio de arquivos',
		'forms.upload_selected_files': 'Arquivos selecionados',
		'forms.upload_remove_file': 'Remover {name}'
	},
	'en-US': {
		'common.close': 'Close',
		'common.cancel': 'Cancel',
		'common.confirm': 'Confirm',
		'common.save': 'Save',
		'common.delete': 'Delete',
		'common.search': 'Search',
		'common.add': 'Add',
		'common.notifications': 'Notifications',
		'common.disabled': 'Disabled',
		'common.loading': 'Loading...',
		'dialog.close': 'Close dialog',
		'theme.toggle': 'Toggle theme',
		'locale.toggle': 'Toggle language',
		'locale.current': 'EN',
		'document.title': 'Shellfish',
		'showcase.page_title': 'Showcase · Shellfish',
		'image.title': 'Image',
		'image.interactive_playground': 'Preview',
		'image.state_success': 'Valid',
		'image.state_error': 'Error',
		'image.state_empty': 'Fallback',
		'image.aspect_ratios': 'Aspect Ratio',
		'image.sizes_and_fallbacks': 'Sizes and Fallbacks',
		'image.fit_cover': 'Cover',
		'image.fit_contain': 'Contain',
		'image.radius_cycle': 'Radius',
		'image.sample_alt': 'Shellfish geometric illustration',
		'image.avatar_sample_alt': 'Sample avatar',
		'image.load_error': 'Failed to load',
		'image.no_image': 'No image',
		'popover.title': 'Popover',
		'popover.alignments': 'Alignment',
		'popover.align_start': 'Start',
		'popover.align_center': 'Center',
		'popover.align_end': 'End',
		'popover.placements': 'Placement',
		'popover.placement_auto': 'Auto',
		'popover.placement_top': 'Top',
		'popover.placement_bottom': 'Bottom',
		'popover.interactive_profile': 'User Menu',
		'popover.profile_role': 'Software Engineer',
		'popover.profile_account': 'My Account',
		'popover.profile_settings': 'Settings',
		'popover.profile_logout': 'Sign Out',
		'popover.panel_sample_desc': 'Popover panel content.',
		'modal.title': 'Modal',
		'modal.open_button': 'Open Modal',
		'modal.sample_title': 'Confirm Action',
		'modal.sample_desc': 'Do you want to confirm this operation?',
		'drawer.title': 'Drawer',
		'drawer.open_button': 'Open Drawer',
		'drawer.sample_desc': 'Side panel content.',
		'tooltip.title': 'Tooltip',
		'tooltip.sample_button': 'Hover or focus',
		'tooltip.sample_text': 'Contextual tooltip.',
		'banner.title': 'FloatingBanner',
		'banner.toggle_button': 'Toggle Floating Banner',
		'banner.sample_text': 'Non-blocking bottom floating banner above the footer.',
		'banner.share_action': 'Share',
		'catalog.maxwidth_title': 'Contained Width (maxWidth)',
		'palette.theme_tokens_title': 'Active Theme Tokens (SHELLFISH_THEME_TOKENS)',
		'brand.name': 'Shellfish',
		'brand.company': 'Monsan',
		'demo.user_name': 'Lucas Monsan',
		'catalog.button_title': 'Button',
		'catalog.badge_divider_title': 'Badge & Divider',
		'catalog.card_title': 'Card',
		'catalog.spinner_title': 'Spinner',
		'catalog.icons_title': 'Icons',
		'catalog.tabs_title': 'Tabs',
		'catalog.tabs_sample_extrato': 'Statement',
		'catalog.tabs_sample_graficos': 'Charts',
		'catalog.tabs_sample_metas': 'Budgets',
		'catalog.table_title': 'Table',
		'catalog.table_col_date': 'Date',
		'catalog.table_col_desc': 'Description',
		'catalog.table_col_category': 'Category',
		'catalog.table_col_amount': 'Amount',
		'catalog.progress_title': 'Progress',
		'catalog.skeleton_title': 'Skeleton',
		'catalog.toast_title': 'Toast',
		'catalog.toast_btn_success': 'Success',
		'catalog.toast_btn_error': 'Error',
		'catalog.toast_btn_warning': 'Warning',
		'catalog.toast_btn_info': 'Info',
		'catalog.toast_msg_success': 'Wallet successfully synced!',
		'catalog.toast_msg_error': 'Connection to server failed.',
		'catalog.toast_msg_warning': 'Warning: Budget limit reached 85%.',
		'catalog.toast_msg_info': 'Automatic backup scheduled for 03:00.',
		'common.total': 'Total',
		'catalog.sample_tx_1': 'Treasury Direct Investment',
		'catalog.sample_tx_2': 'Central Supermarket',
		'catalog.sample_tx_3': 'Owlth Pro Subscription',
		'catalog.sample_cat_1': 'Investments',
		'catalog.sample_cat_2': 'Groceries',
		'catalog.sample_cat_3': 'Software',
		'catalog.sample_amt_1': '+$1,500.00',
		'catalog.sample_amt_2': '-$342.50',
		'catalog.sample_amt_3': '-$49.90',
		'catalog.sample_amt_total': '+$1,107.60',
		'catalog.variants': 'Variants',
		'catalog.sizes': 'Sizes',
		'catalog.size_sm': 'sm',
		'catalog.size_md': 'md',
		'catalog.size_lg': 'lg',
		'catalog.loading_icon_button': 'Actions',
		'catalog.sizes_vertical_divider': 'Sizes',
		'catalog.icon': 'Icon',
		'variants.primary': 'Primary',
		'variants.secondary': 'Secondary',
		'variants.danger': 'Danger',
		'variants.warning': 'Warning',
		'variants.success': 'Success',
		'variants.outline': 'Outline',
		'variants.ghost': 'Ghost',
		'card.primary': 'primary',
		'card.elevated': 'elevated',
		'card.secondary': 'secondary',
		'card.outlined': 'outlined',
		'forms.title': 'Forms',
		'forms.size_sm': 'sm',
		'forms.size_md': 'md',
		'forms.size_lg': 'lg',
		'forms.search': 'Search',
		'forms.search_placeholder': 'Search...',
		'forms.password': 'Password',
		'forms.password_placeholder': 'Enter your password...',
		'forms.show_password': 'Show password',
		'forms.hide_password': 'Hide password',
		'forms.clear': 'Clear',
		'forms.price': 'Price',
		'forms.currency_symbol': '$',
		'forms.disabled': 'Disabled',
		'forms.readonly': 'Readonly',
		'forms.validation': 'Validation',
		'forms.email': 'Email',
		'forms.email_placeholder': 'name@example.com',
		'forms.email_helper': 'We will never share your email.',
		'forms.error_label': 'Field with error',
		'forms.error_message': 'This field is required.',
		'forms.form': 'Form',
		'forms.name': 'Name',
		'forms.name_placeholder': 'Your full name',
		'forms.submit': 'Submit',
		'forms.submitted': 'Submitted successfully!',
		'forms.selection_title': 'Selection',
		'forms.checkbox_label': 'Remember me',
		'forms.checkbox_indeterminate': 'Select all',
		'forms.radio_plan_free': 'Free',
		'forms.radio_plan_pro': 'Pro',
		'forms.radio_plan_enterprise': 'Enterprise',
		'forms.switch_notifications': 'Email notifications',
		'forms.switch_dark_mode': 'Automatic dark mode',
		'forms.select_label': 'Select',
		'forms.select_placeholder': 'Select an option',
		'forms.select_textarea_title': 'Select & Textarea',
		'forms.country_label': 'Country of Residence',
		'forms.country_placeholder': 'Select a country...',
		'forms.country_br': 'Brazil',
		'forms.country_us': 'United States',
		'forms.country_es': 'Spain',
		'forms.country_pt': 'Portugal',
		'forms.bio_label': 'Biography or Notes',
		'forms.bio_placeholder': 'Write a brief description (max 120 characters)...',
		'forms.advanced_title': 'Upload, Tags & Pickers',
		'forms.tag_input_label': 'Add Tags',
		'forms.tag_input_placeholder': 'Type a tag and press Enter...',
		'forms.upload_label': 'File Upload',
		'forms.color_label': 'Accent Color',
		'forms.color_palette_title': 'Monsan Palette',
		'palette.title': 'Palette',
		'palette.terracotta': 'Vermilion',
		'palette.amber': 'Saffron',
		'palette.olive': 'Viridian',
		'palette.emerald': 'Celadon',
		'palette.celadon': 'Cerulean',
		'palette.cobalt': 'Indigo',
		'palette.indigo': 'Lavender',
		'palette.plum': 'Fuchsia',
		'palette.crimson': 'Cinnabar',
		'palette.slate': 'Pewter',
		'palette.swatch_preview': 'Swatch {name}',
		'forms.color_custom_title': 'Custom Color',
		'forms.date_label': 'Start Date',
		'forms.time_label': 'Time',
		'forms.tag_remove': 'Remove',
		'forms.tags_placeholder': 'Type and press Enter...',
		'forms.color_picker_label': 'Color picker',
		'forms.color_preset': 'Color {color}',
		'forms.color_hex_code': 'Hexadecimal code',
		'forms.slider_title': 'Slider',
		'forms.slider_volume': 'Volume',
		'forms.slider_crossfade': 'Crossfade',
		'forms.slider_helper': '0% – 100%',
		'forms.slider_error': 'Invalid value',
		'dnd.drag_handle': 'Reorder item',
		'catalog.sortable_title': 'SortableList',
		'catalog.marquee_title': 'Marquee',
		'catalog.marquee_sample': 'Long Audio Track Title Demonstrating On-Demand Horizontal Scroll',
		'catalog.avatar_menu': 'Open account menu',
		'catalog.row_menu': 'Item actions',
		'forms.upload_primary': 'Drag or click to upload',
		'forms.upload_default_help': 'PNG, JPG or PDF up to {maxSize}MB',
		'forms.upload_file_size_error': 'File "{name}" exceeds maximum size of {maxSize} MB.',
		'forms.upload_max_files_error': 'Maximum limit of {maxFiles} file(s) reached.',
		'forms.upload_input_label': 'File upload',
		'forms.upload_dropzone_label': 'File upload dropzone',
		'forms.upload_selected_files': 'Selected files',
		'forms.upload_remove_file': 'Remove {name}'
	},
	es: {
		'common.close': 'Cerrar',
		'common.cancel': 'Cancelar',
		'common.confirm': 'Confirmar',
		'common.save': 'Guardar',
		'common.delete': 'Eliminar',
		'common.search': 'Buscar',
		'common.add': 'Añadir',
		'common.notifications': 'Notificaciones',
		'common.disabled': 'Deshabilitado',
		'common.loading': 'Cargando...',
		'dialog.close': 'Cerrar diálogo',
		'theme.toggle': 'Cambiar tema',
		'locale.toggle': 'Cambiar idioma',
		'locale.current': 'ES',
		'document.title': 'Shellfish',
		'showcase.page_title': 'Showcase · Shellfish',
		'image.title': 'Image',
		'image.interactive_playground': 'Preview',
		'image.state_success': 'Válida',
		'image.state_error': 'Error',
		'image.state_empty': 'Fallback',
		'image.aspect_ratios': 'Aspect Ratio',
		'image.sizes_and_fallbacks': 'Tamaños y Respaldos',
		'image.fit_cover': 'Cover',
		'image.fit_contain': 'Contain',
		'image.radius_cycle': 'Esquinas',
		'image.sample_alt': 'Ilustración geométrica Shellfish',
		'image.avatar_sample_alt': 'Avatar de ejemplo',
		'image.load_error': 'Error al cargar',
		'image.no_image': 'Sin imagen',
		'popover.title': 'Popover',
		'popover.alignments': 'Alineación',
		'popover.align_start': 'Inicio',
		'popover.align_center': 'Centro',
		'popover.align_end': 'Fin',
		'popover.placements': 'Posicionamiento',
		'popover.placement_auto': 'Auto',
		'popover.placement_top': 'Arriba',
		'popover.placement_bottom': 'Abajo',
		'popover.interactive_profile': 'Menú de Usuario',
		'popover.profile_role': 'Ingeniero de Software',
		'popover.profile_account': 'Mi Cuenta',
		'popover.profile_settings': 'Configuraciones',
		'popover.profile_logout': 'Cerrar Sesión',
		'popover.panel_sample_desc': 'Contenido del panel popover.',
		'modal.title': 'Modal',
		'modal.open_button': 'Abrir Modal',
		'modal.sample_title': 'Confirmar Acción',
		'modal.sample_desc': '¿Desea confirmar la operación seleccionada?',
		'drawer.title': 'Drawer',
		'drawer.open_button': 'Abrir Drawer',
		'drawer.sample_desc': 'Contenido del panel lateral.',
		'tooltip.title': 'Tooltip',
		'tooltip.sample_button': 'Pase el ratón',
		'tooltip.sample_text': 'Pista contextual.',
		'banner.title': 'FloatingBanner',
		'banner.toggle_button': 'Alternar Banner Flotante',
		'banner.sample_text': 'Panel flotante inferior no bloqueante sobre el pie de página.',
		'banner.share_action': 'Compartir',
		'catalog.maxwidth_title': 'Ancho Contenido (maxWidth)',
		'palette.theme_tokens_title': 'Tokens del Tema Activo (SHELLFISH_THEME_TOKENS)',
		'brand.name': 'Shellfish',
		'brand.company': 'Monsan',
		'demo.user_name': 'Lucas Monsan',
		'catalog.button_title': 'Button',
		'catalog.badge_divider_title': 'Badge & Divider',
		'catalog.card_title': 'Card',
		'catalog.spinner_title': 'Spinner',
		'catalog.icons_title': 'Icons',
		'catalog.tabs_title': 'Tabs',
		'catalog.tabs_sample_extrato': 'Extracto',
		'catalog.tabs_sample_graficos': 'Gráficos',
		'catalog.tabs_sample_metas': 'Metas',
		'catalog.table_title': 'Table',
		'catalog.table_col_date': 'Fecha',
		'catalog.table_col_desc': 'Descripción',
		'catalog.table_col_category': 'Categoría',
		'catalog.table_col_amount': 'Monto',
		'catalog.progress_title': 'Progress',
		'catalog.skeleton_title': 'Skeleton',
		'catalog.toast_title': 'Toast',
		'catalog.toast_btn_success': 'Éxito',
		'catalog.toast_btn_error': 'Error',
		'catalog.toast_btn_warning': 'Aviso',
		'catalog.toast_btn_info': 'Info',
		'catalog.toast_msg_success': '¡Cartera sincronizada con éxito!',
		'catalog.toast_msg_error': 'Error de conexión con el servidor.',
		'catalog.toast_msg_warning': 'Atención: Límite presupuestario al 85%.',
		'catalog.toast_msg_info': 'Copia de seguridad automática programada para las 03:00.',
		'common.total': 'Total',
		'catalog.sample_tx_1': 'Aporte Tesoro Directo',
		'catalog.sample_tx_2': 'Supermercado Central',
		'catalog.sample_tx_3': 'Suscripción Owlth Pro',
		'catalog.sample_cat_1': 'Inversiones',
		'catalog.sample_cat_2': 'Alimentación',
		'catalog.sample_cat_3': 'Software',
		'catalog.sample_amt_1': '+€1.500,00',
		'catalog.sample_amt_2': '-€342,50',
		'catalog.sample_amt_3': '-€49,90',
		'catalog.sample_amt_total': '+€1.107,60',
		'catalog.variants': 'Variantes',
		'catalog.sizes': 'Tamaños',
		'catalog.size_sm': 'sm',
		'catalog.size_md': 'md',
		'catalog.size_lg': 'lg',
		'catalog.loading_icon_button': 'Acciones',
		'catalog.sizes_vertical_divider': 'Tamaños',
		'catalog.icon': 'Ícono',
		'variants.primary': 'Principal',
		'variants.secondary': 'Secundario',
		'variants.danger': 'Peligro',
		'variants.warning': 'Advertencia',
		'variants.success': 'Éxito',
		'variants.outline': 'Contorno',
		'variants.ghost': 'Fantasma',
		'card.primary': 'principal',
		'card.elevated': 'elevado',
		'card.secondary': 'secundario',
		'card.outlined': 'contornado',
		'forms.title': 'Forms',
		'forms.size_sm': 'sm',
		'forms.size_md': 'md',
		'forms.size_lg': 'lg',
		'forms.search': 'Buscar',
		'forms.search_placeholder': 'Buscar...',
		'forms.password': 'Contraseña',
		'forms.password_placeholder': 'Ingrese su contraseña...',
		'forms.show_password': 'Mostrar contraseña',
		'forms.hide_password': 'Ocultar contraseña',
		'forms.clear': 'Limpiar',
		'forms.price': 'Precio',
		'forms.currency_symbol': '$',
		'forms.disabled': 'Deshabilitado',
		'forms.readonly': 'Solo lectura',
		'forms.validation': 'Validación',
		'forms.email': 'Correo',
		'forms.email_placeholder': 'nombre@ejemplo.com',
		'forms.email_helper': 'Nunca compartiremos su correo.',
		'forms.error_label': 'Campo con error',
		'forms.error_message': 'Este campo es obligatorio.',
		'forms.form': 'Formulario',
		'forms.name': 'Nombre',
		'forms.name_placeholder': 'Su nombre completo',
		'forms.submit': 'Enviar',
		'forms.submitted': '¡Enviado con éxito!',
		'forms.selection_title': 'Selección',
		'forms.checkbox_label': 'Recordarme',
		'forms.checkbox_indeterminate': 'Seleccionar todo',
		'forms.radio_plan_free': 'Gratis',
		'forms.radio_plan_pro': 'Profesional',
		'forms.radio_plan_enterprise': 'Corporativo',
		'forms.switch_notifications': 'Notificaciones por correo',
		'forms.switch_dark_mode': 'Modo oscuro automático',
		'forms.select_label': 'Selector',
		'forms.select_placeholder': 'Seleccione una opción',
		'forms.select_textarea_title': 'Select & Textarea',
		'forms.country_label': 'País de Residencia',
		'forms.country_placeholder': 'Seleccione un país...',
		'forms.country_br': 'Brasil',
		'forms.country_us': 'Estados Unidos',
		'forms.country_es': 'España',
		'forms.country_pt': 'Portugal',
		'forms.bio_label': 'Biografía u Observaciones',
		'forms.bio_placeholder': 'Escriba una breve descripción (máx. 120 caracteres)...',
		'forms.advanced_title': 'Upload, Tags & Pickers',
		'forms.tag_input_label': 'Añadir Etiquetas',
		'forms.tag_input_placeholder': 'Escriba una etiqueta y presione Enter...',
		'forms.upload_label': 'Subida de Archivos',
		'forms.color_label': 'Color de Acento',
		'forms.color_palette_title': 'Paleta Monsan',
		'palette.title': 'Paleta',
		'palette.terracotta': 'Vermilion',
		'palette.amber': 'Saffron',
		'palette.olive': 'Viridian',
		'palette.emerald': 'Celadon',
		'palette.celadon': 'Cerulean',
		'palette.cobalt': 'Indigo',
		'palette.indigo': 'Lavender',
		'palette.plum': 'Fuchsia',
		'palette.crimson': 'Cinnabar',
		'palette.slate': 'Pewter',
		'palette.swatch_preview': 'Muestra {name}',
		'forms.color_custom_title': 'Color personalizado',
		'forms.date_label': 'Fecha de Inicio',
		'forms.time_label': 'Hora',
		'forms.tag_remove': 'Eliminar',
		'forms.tags_placeholder': 'Escriba y presione Enter...',
		'forms.color_picker_label': 'Selector de color',
		'forms.color_preset': 'Color {color}',
		'forms.color_hex_code': 'Código hexadecimal',
		'forms.slider_title': 'Slider',
		'forms.slider_volume': 'Volumen',
		'forms.slider_crossfade': 'Crossfade',
		'forms.slider_helper': '0% – 100%',
		'forms.slider_error': 'Valor inválido',
		'dnd.drag_handle': 'Reordenar elemento',
		'catalog.sortable_title': 'SortableList',
		'catalog.marquee_title': 'Marquee',
		'catalog.marquee_sample': 'Pista de Audio con Título Largo para Demostración de Desplazamiento',
		'catalog.avatar_menu': 'Abrir menú de cuenta',
		'catalog.row_menu': 'Acciones del elemento',
		'forms.upload_primary': 'Arrastre o haga clic para enviar',
		'forms.upload_default_help': 'PNG, JPG o PDF hasta {maxSize}MB',
		'forms.upload_file_size_error': 'El archivo "{name}" supera el tamaño máximo de {maxSize} MB.',
		'forms.upload_max_files_error': 'Límite máximo de {maxFiles} archivo(s) alcanzado.',
		'forms.upload_input_label': 'Subida de archivos',
		'forms.upload_dropzone_label': 'Área de subida de archivos',
		'forms.upload_selected_files': 'Archivos seleccionados',
		'forms.upload_remove_file': 'Eliminar {name}'
	}
};

export function parseAcceptLanguage(header: string | null | undefined): Locale {
	if (!header) return 'pt-BR';

	const parsed = header
		.split(',')
		.map((item) => {
			const [tag, ...params] = item.trim().split(';');
			let q = 1.0;
			for (const param of params) {
				const trimmed = param.trim();
				if (trimmed.startsWith('q=')) {
					const val = parseFloat(trimmed.slice(2));
					if (!Number.isNaN(val)) {
						q = Math.max(0, Math.min(1, val));
					}
				}
			}
			return { tag: tag.trim().toLowerCase(), q };
		})
		.filter((item) => item.tag.length > 0 && item.q > 0)
		.sort((a, b) => b.q - a.q);

	for (const item of parsed) {
		if (item.tag === 'en' || item.tag.startsWith('en-') || item.tag.startsWith('en_')) {
			return 'en-US';
		}
		if (item.tag === 'es' || item.tag.startsWith('es-') || item.tag.startsWith('es_')) {
			return 'es';
		}
		if (item.tag === 'pt' || item.tag.startsWith('pt-') || item.tag.startsWith('pt_')) {
			return 'pt-BR';
		}
	}

	return 'pt-BR';
}

export function createI18n(
	initialLocale: Locale | (() => Locale) = 'pt-BR',
	storageKey = 'monsan_locale'
): I18nContext {
	const getInitial = typeof initialLocale === 'function' ? initialLocale() : initialLocale;
	let currentLocale = $state<Locale>(getInitial || 'pt-BR');
	let activeStorageKey = storageKey;

	const instance: I18nContext = {
		get currentLocale(): Locale {
			return currentLocale;
		},
		get locale(): Locale {
			return currentLocale;
		},
		get storageKey(): string {
			return activeStorageKey;
		},
		set storageKey(val: string) {
			activeStorageKey = val;
		},
		setLocale(val: Locale, persist = true) {
			if (translations[val]) {
				currentLocale = val;
				if (typeof document !== 'undefined') {
					document.documentElement.lang = val;
				}
				if (persist) {
					if (typeof document !== 'undefined') {
						try {
							document.cookie = `${activeStorageKey}=${val}; path=/; max-age=31536000; SameSite=Lax`;
						} catch {
							// Ignora indisponibilidade de cookie
						}
					}
					if (typeof window !== 'undefined') {
						try {
							window.localStorage?.setItem(activeStorageKey, val);
						} catch {
							// Ignora indisponibilidade do storage
						}
					}
				}
			}
		},
		toggleLocale(): Locale {
			const cycle: Record<Locale, Locale> = {
				'pt-BR': 'en-US',
				'en-US': 'es',
				es: 'pt-BR'
			};
			const next = cycle[currentLocale] || 'pt-BR';
			this.setLocale(next, true);
			return next;
		},
		t(key: string, params?: Record<string, string | number>): string {
			// Acessa currentLocale diretamente para garantir reatividade no Svelte 5
			const dict = translations[currentLocale] || translations['pt-BR'];
			let msg = dict[key] || translations['pt-BR']?.[key] || key;
			if (params) {
				for (const [k, v] of Object.entries(params)) {
					msg = msg.replaceAll(`{${k}}`, String(v));
				}
			}
			return msg;
		},
		hydrateFromLocalStorage(hasLocaleCookie = false) {
			let stored: Locale | null = null;
			if (typeof window !== 'undefined') {
				try {
					stored = window.localStorage?.getItem(activeStorageKey) as Locale | null;
				} catch {
					// Ignora indisponibilidade do storage
				}
			}

			if (hasLocaleCookie) {
				if (stored && stored !== currentLocale && typeof window !== 'undefined') {
					try {
						window.localStorage?.setItem(activeStorageKey, currentLocale);
					} catch {
						// Ignora indisponibilidade do storage
					}
				}
				return;
			}

			if (
				stored &&
				(stored === 'pt-BR' || stored === 'en-US' || stored === 'es') &&
				stored !== currentLocale
			) {
				this.setLocale(stored, true);
			}
		}
	};

	return instance;
}

const defaultInstance = createI18n('pt-BR');

export function setI18n(instance: I18nContext): I18nContext {
	return setContext(I18N_CONTEXT_KEY, instance);
}

export function getI18n(): I18nContext {
	if (hasContext(I18N_CONTEXT_KEY)) {
		return getContext<I18nContext>(I18N_CONTEXT_KEY);
	}
	return defaultInstance;
}

export const i18n = defaultInstance;
export const t = (key: string, params?: Record<string, string | number>) =>
	defaultInstance.t(key, params);
