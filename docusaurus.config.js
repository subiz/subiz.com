// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

/** @type {import('@docusaurus/types').Config} */
const config = {
	title: 'Tài liệu Subiz',
	tagline: 'Chúng tôi sẵn sàng trợ giúp bạn',
	url: 'https://subiz.com.vn',
	baseUrl: '/docs',
	onBrokenLinks: 'throw',
	markdown: {
		hooks: {
			onBrokenMarkdownLinks: 'warn',
		},
	},
	favicon: '/img/favicon.ico',
	organizationName: 'subiz',
	projectName: 'subizhome',
	plugins: [
		'plugin-image-zoom',
		// require.resolve('docusaurus-lunpluginrp-search')
		[
			'@docusaurus/plugin-client-redirects',
			{
				redirects: [
					{
						to: '/1650757486-bat-thong-bao-subiz-tren-may-tinh',
						from: ['/1856216042-bat-thong-bao-subiz-tren-may-tinh'],
					},
					{
						to: '/1993838013-bat-thong-bao-subiz-tren-mobile',
						from: ['/366663380-bat-thong-bao-subiz-tren-mobile'],
					},
					{
						to: '/1652749777-chinh-sach-thu-phi-whatsapp-business-api',
						from: ['/596785414-chinh-sach-thu-phi-whatsapp-business-api'],
					},
					{
						to: '/158784942-dong-bo-san-pham-hieu-qua-len-subiz-voi-json-ld',
						from: ['/706493308-dong-bo-san-pham-hieu-qua-len-subiz-voi-json-ld'],
					},
					{
						to: '/841240379-hoan-thanh-hoi-thoai-la-gi',
						from: ['/265031674-hoan-thanh-hoi-thoai-la-gi'],
					},
					{
						to: '/1377061259-phan-biet-agent-thanh-vien-va-agent-phu-trach-hoi-thoai',
						from: ['/886031833-phan-biet-agent-thanh-vien-va-agent-phu-trach-hoi-thoai'],
					},
					{
						to: '/584223592-toi-uu-chi-phi-ai-auto-collect',
						from: ['/1328081089-toi-uu-chi-phi-ai-auto-collect'],
					},
					{
						to: '/936258922-vi-sao-hoi-thoai-tren-subiz-duoc-tu-dong-hoan-thanh',
						from: ['/664059940-vi-sao-hoi-thoai-tren-subiz-duoc-tu-dong-hoan-thanh'],
					},
					{
						to: '/587325543-phieu-ghi-ticket',
						from: ['/587325543-phieu-ghi-cham-soc-khach-hang'],
					},
					{
						to: '/115690085-khac-phuc-su-co',
						from: [
							'/344116404-xu-ly-loi-tong-dai',
							'/1045817660-xu-ly-loi-tren-fanpage',
							'/1779729704-xu-ly-loi-zalo-oa',
						],
					},
					{
						to: '/1387158228-quan-ly-hoi-thoai',
						from: ['/1387158228-quan-ly-hoi-thoai-tin-nhan'],
					},

					{
						to: '/2039731542-nhac-viec',
						from: ['/2039731542-nhac-viec-can-lam'],
					},
					{
						to: '/1957649110-sdk-tuy-chinh-cua-so-chat',
						from: ['/1957649110-api-ket-noi-subiz'],
					},
					{
						to: '/50701647-hanh-trinh-su-dung',
						from: ['/352944605-bang-tinh-nang-subiz'],
					},
					{
						to: '/583253150-cua-so-chat',
						from: ['/1583390769-ket-noi-website'],
					},
					{
						to: '616313114-zbs-zalo',
						from: [
							'/391541760-zns-zalo',
							'/735781858-faqs-ve-zns',
							'/735781858-faqs---cau-hoi-thuong-gap-ve-zns',
							'/735781858-faqs-cau-hoi-thuong-gap-ve-zns',
							'/1543153800-cach-tao-mau-tin-nhan-zns',
							'/1543153800-mau-tin-nhan-zns',
							'/300561377-gui-tin-nhan-zns',
							'/300561377-gui-tin-nhan-zns-tren-subiz',
						],
					},
					{
						to: '/1168493719-email-marketing',
						from: ['/1168493719-gui-hang-loat-email-marketing'],
					},
					{
						to: '/583253150-cua-so-chat',
						from: ['/583253150-chinh-sua-cua-so-chat-dep'],
					},
					{
						to: '/1139647591-fanpage',
						from: ['/1139647591-ket-noi-fanpage'],
					},
					{
						to: '/777741175-ho-so-khach-hang',
						from: ['/1991884824-ho-so-khach-hang'],
					},
					{
						to: '/1139647591-fanpage',
						from: ['/1068952124-cac-tinh-nang-subiz-ho-tro-fanpage'],
					},
					{
						to: '/1579085486-zalo-ca-nhan',
						from: ['/1579085486-tich-hop-zalo-ca-nhan-vao-subiz'],
					},
					{
						to: '/297964546-zalo-oa',
						from: ['/297964546-ket-noi-zalo-oa'],
					},
					{
						to: '/1245788391-email',
						from: ['/1245788391-ket-noi-email'],
					},
					{
						to: '/984010358-google-business',
						from: ['/984010358-kenh-google'],
					},
					{
						to: '/732776091-instagram',
						from: ['/732776091-ket-noi-instagram'],
					},
					{
						to: '/628554948-agent',
						from: ['/628554948-agent-la-gi', '/628554948-agent-la-gi-'],
					},
					{
						to: '/972963943-rule-phan-phoi',
						from: ['/254864040-rule-phan-phoi', '/972963943-rule-phan-phoi-hoi-thoai'],
					},
					{
						to: '/33314021-ban-giao-du-lieu',
						from: ['/33314021-ban-giao-truoc-khi-agent-nghi', '/33314021-xu-ly-khi-co-nhan-vien-nghi-viec-tren-subiz'],
					},
					{
						to: '/1181424137-nhung-ma-code-subiz-vao-website',
						from: [
							'/21395065-nhung-ma-code-subiz-vao-website',
							'/21395065-nhung-ma-vao-giao-dien-website',
						],
					},
					{
						to: '/1387158228-quan-ly-hoi-thoai',
						from: ['/956862628-giam-sat-vien-hoi-thoai', '/573485226-tu-dong-hoan-thanh-hoi-thoai'],
					},
					{
						to: '/1732524189-thong-tin-co-ban-ve-subiz',
						from: ['/1732524189-thong-tin-lien-he-subiz'],
					},
					{
						to: '/1625367101-tong-dai',
						from: [
							'/573464542-quan-ly-nhieu-tong-dai',
							'/846069684-rule-phan-phoi-cuoc-goi',
							'/900316123-su-dung-tong-dai',
							'/tong-dai-dien-thoai',
						],
					},
					{
						to: '/628554948-agent',
						from: ['/1893632067-quan-ly-doi-nhom'],
					},

					{
						to: '/83590084-nhan-vien-ai-hoi-tham-lai-thong-minh',
						from: [
							'/2015105931-nhan-vien-ai-hoi-tham-lai-thong-minh',
							'/2015105931-chatbot-ai-hoi-tham-lai-thong-minh',
						],
					},
					{
						to: '/698043010-nhan-vien-ai',
						from: ['/698043010-chatbot-ai', '/698043010-su-dung-subiz-chatbot-ai'],
					},
					{
						to: '/102007810-mau-chatbot-kich-ban',
						from: [
							'/102007810-kich-ban-chatbot-mau',
							'/102007810-mot-so-mau-kich-ban-bot',
							'/102007810-mot-so-vi-du-kich-ban-bot',
						],
					},
					{
						to: '/1806634622-cac-cach-phan-phoi-hoi-thoai',
						from: [
							'/1652325030-cac-cach-phan-phoi-hoi-thoai',
							'/1652325030-mau-rule-phan-phoi',
							'/1652325030-rule-phan-phoi-mau-tren-subiz',
						],
					},
					{
						to: '/959627293-kham-pha-cac-chuc-nang-cua-nhan-vien-ai',
						from: [
							'/959627293-kham-pha-cac-tinh-nang-cua-nhan-vien-ai',
							'/959627293-kham-pha-cac-tinh-nang-cua-chatbot-ai',
						],
					},
					{
						to: '/1879342131-giai-thich-thuat-ngu-tren-subiz',
						from: ['/1879342131-giai-thich-thuat-ngu-subiz'],
					},
					{
						to: '/1540866648-chatbot-kich-ban',
						from: ['/1540866648-auto-chatbot', '/1540866648-bot-tu-dong-nhan-tin', '/1540866648-chatbot-kich-ban-san'],
					},
					{
						to: '/1083215603-popup',
						from: ['/1083215603-popup-chuyen-doi-khach-tiem-nang'],
					},
					{
						to: '/1968656234-subiz-live',
						from: ['/1968656234-subiz-live-khach-truy-cap-web'],
					},

					{
						to: '/1221805713-khach-hang-tiem-nang',
						from: ['/1221805713-quan-ly-khach-tiem-nang'],
					},
					{
						to: '/1802811302-nhan-phan-loai',
						from: ['/1802811302-nhan-phan-loai-khach-hang'],
					},
					{
						to: '/1625367101-tong-dai',
						from: [
							'/456469809-ket-noi-so-tong-dai',
							'/66096501-chien-dich-telesales',
							'/1812321398-ket-noi-cuoc-goi-zalo-oa',
							'/456469809-tich-hop-dau-so',
						],
					},

					{
						to: '/1139647591-fanpage',
						from: ['/1068952124-tu-dong-phan-hoi-fanpage'],
					},
				],
			},
		],
	],
	presets: [
		[
			'classic',
			/** @type {import('@docusaurus/preset-classic').Options} */
			{
				sitemap: {
					lastmod: 'date',
					changefreq: 'weekly',
					priority: 0.5,
					ignorePatterns: ['/tags/**'],
					filename: 'sitemap.xml',
				},
				docs: {
					showLastUpdateTime: true,
					breadcrumbs: false,
					sidebarCollapsible: false,
					sidebarPath: require.resolve('./sidebars.js'),
					routeBasePath: '/',
				},
				blog: false,
				theme: {
					customCss: require.resolve('./src/css/custom.css'),
				},
			},
		],
	],

	i18n: {
		defaultLocale: 'vi',
		locales: ['en', 'vi'],
		localeConfigs: {
			en: {
				htmlLang: 'en-US',
			},
			// You can omit a locale (e.g. fr) if you don't need to override the defaults
			vi: {
				htmlLang: 'vi-VN',
			},
		},
	},
	clientModules: ['./static/js/custom.js'],
	themeConfig: {
		tableOfContents: {
			minHeadingLevel: 2,
			maxHeadingLevel: 2,
		},
		docs: {
			sidebar: {
				hideable: false,
				autoCollapseCategories: false,
			},
		},
		algolia: {
			// The application ID provided by Algolia
			appId: 'KMSSP41O2O', // hamy@subiz.com

			// Public API key: it is safe to commit it
			apiKey: '1dfabfe59e75bf2e37d5b037ac6dee95',

			indexName: 'subiz-com',
		},
		imageZoom: {
			// CSS selector to apply the plugin to, defaults to '.markdown img'
			selector: '.markdown img',
			// Optional medium-zoom options
			// see: https://www.npmjs.com/package/medium-zoom#options
			options: {
				background: 'rgba(0, 0, 0, 0.75)',
			},
		},
		colorMode: {
			disableSwitch: true,
		},
		navbar: {
			title: 'Subiz hỗ trợ',
			logo: {
				alt: 'Subiz Logo',
				href: 'https://subiz.com.vn',
				src: '/img/logo.svg',
				width: 30,
				height: 32,
			},
			items: [
				{
					type: 'localeDropdown',
					position: 'left',
				},
				{
					href: 'https://app.subiz.com.vn',
					label: 'Gặp tư vấn viên',
					position: 'right',
				},

				{
					href: 'https://app.subiz.com.vn',
					label: 'Trang quản trị',
					position: 'right',
				},
			],
		},
		// prism: {
		// theme: darkCodeTheme,
		// darkTheme: darkCodeTheme,
		//},
		footer: {
			links: [
				{
					label: 'Về chúng tôi',
					href: 'https://subiz.com.vn/vi/whyus.html',
				},
				{
					label: 'Fanpage',
					href: 'https://www.facebook.com/subizdotcom/',
				},
				{
					label: 'Zalo',
					href: 'https://zalo.me/935022139843821727',
				},
				{
					label: 'Điều khoản và chính sách',
					href: 'https://subiz.com.vn/terms-of-service',
				},
			],
		},
	},
}

module.exports = config
