import { isTypingTarget } from './settings.js';

const translations = {
  en: {
    page_title: 'BananaDashboard | Desktop System Monitor',
    hero_description: 'A server dashboard for your local machine.',
    hero_download: 'Download',
    stat_stars: 'GitHub stars',
    stat_downloads: 'Downloads',
    feature_system_title: 'System overview',
    feature_system_desc:
      'See your OS, kernel, CPU, GPU, memory, and uptime in one view.',
    feature_live_title: 'Live resources',
    feature_live_desc:
      'Track CPU, GPU, memory, and disk usage with rolling charts.',
    feature_network_title: 'Network & battery',
    feature_network_desc:
      'Check connection speeds, battery charge, and time remaining.',
    feature_custom_title: 'Customization',
    feature_custom_desc:
      'Make BananaDashboard your own with a wide range of settings.',
    downloads_title: 'Download',
    release_notes: 'View release notes',
    all_releases: 'All releases',
    beta_note:
      'BananaDashboard is in beta. Some features are still in development.',
    windows_download_desc: 'Download the .exe installer for 64-bit Windows.',
    windows_download_btn: 'Download Windows installer',
    linux_download_desc:
      'Choose an AppImage or a .deb package for Debian or Ubuntu.',
    linux_appimage_btn: 'Download .AppImage',
    linux_deb_btn: 'Download .deb',
    aur_link: 'View package on the AUR',
    footer_copyright: 'Copyright BananaBrother77 2026',
    footer_terms: 'Terms',
    footer_privacy: 'Privacy',
    footer_feedback: 'Feedback',
    settings_title: 'Settings',
    settings_theme_title: 'Theme',
    theme_purple: 'Purple',
    theme_green: 'Green',
    theme_red: 'Red',
    theme_yellow: 'Yellow',
    theme_blue: 'Blue',
    theme_pink: 'Pink',
    settings_radius: 'Border Radius',
    settings_radius_desc: 'Adjust the roundness of panels, buttons and cards.',
    settings_radius_default: 'Default',
    settings_lang_title: 'Language',
    lang_name: 'English',
    settings_sync_theme: 'Sync theme across sites',
    settings_sync_theme_hint:
      'When enabled, your theme preference is shared across all BananaBrother77 websites via a cookie.',
  },
  de: {
    page_title: 'BananaDashboard | Desktop-Systemmonitor',
    hero_description: 'Ein Server-Dashboard für deinen lokalen Rechner.',
    hero_download: 'Herunterladen',
    stat_stars: 'GitHub-Sterne',
    stat_downloads: 'Downloads',
    feature_system_title: 'Systemübersicht',
    feature_system_desc:
      'Betriebssystem, Kernel, CPU, GPU, Arbeitsspeicher und Laufzeit auf einen Blick.',
    feature_live_title: 'Live-Ressourcen',
    feature_live_desc:
      'CPU-, GPU-, Speicher- und Festplattennutzung mit rollierenden Diagrammen verfolgen.',
    feature_network_title: 'Netzwerk & Akku',
    feature_network_desc:
      'Verbindungsgeschwindigkeit, Akkustand und verbleibende Laufzeit prüfen.',
    feature_custom_title: 'Anpassung',
    feature_custom_desc:
      'Mach BananaDashboard mit vielen Einstellungen zu deinem eigenen.',
    downloads_title: 'Download',
    release_notes: 'Versionshinweise ansehen',
    all_releases: 'Alle Versionen',
    beta_note:
      'BananaDashboard befindet sich in der Beta. Einige Funktionen sind noch in Entwicklung.',
    windows_download_desc:
      'Lade das .exe-Installationsprogramm für 64-Bit-Windows herunter.',
    windows_download_btn: 'Windows-Installationsprogramm herunterladen',
    linux_download_desc:
      'Wähle ein AppImage oder ein .deb-Paket für Debian oder Ubuntu.',
    linux_appimage_btn: '.AppImage herunterladen',
    linux_deb_btn: '.deb herunterladen',
    aur_link: 'Paket auf der AUR ansehen',
    footer_copyright: 'Copyright BananaBrother77 2026',
    footer_terms: 'Nutzungsbedingungen',
    footer_privacy: 'Datenschutz',
    footer_feedback: 'Feedback',
    settings_title: 'Einstellungen',
    settings_theme_title: 'Design',
    theme_purple: 'Lila',
    theme_green: 'Grün',
    theme_red: 'Rot',
    theme_yellow: 'Gelb',
    theme_blue: 'Blau',
    theme_pink: 'Pink',
    settings_radius: 'Rahmenradius',
    settings_radius_desc:
      'Passe die Rundung von Panels, Buttons und Karten an.',
    settings_radius_default: 'Standard',
    settings_lang_title: 'Sprache',
    lang_name: 'Deutsch',
    settings_sync_theme: 'Design über alle Websites synchronisieren',
    settings_sync_theme_hint:
      'Wenn aktiviert, wird deine Design-Einstellung über alle BananaBrother77-Websites per Cookie geteilt.',
  },
};

const savedLang = localStorage.getItem('language');
let currentLang =
  savedLang || (document.documentElement.lang === 'de' ? 'de' : 'en');

document.documentElement.lang = currentLang;

export function getTranslation(key) {
  return translations[currentLang]?.[key] || translations.en?.[key] || '';
}

export function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const value = getTranslation(el.getAttribute('data-i18n'));
    el.textContent = value;
  });
}

export function toggleLanguage() {
  currentLang = currentLang === 'en' ? 'de' : 'en';
  localStorage.setItem('language', currentLang);
  document.documentElement.lang = currentLang;
  applyTranslations();
}

applyTranslations();

const langSwitchBtn = document.getElementById('langSwitchBtn');
const settingsModal = document.getElementById('settingsModal');

if (langSwitchBtn) {
  langSwitchBtn.addEventListener('click', toggleLanguage);
}

document.addEventListener('keydown', (e) => {
  if (!settingsModal || isTypingTarget(e.target)) return;
  if (e.key === 'l') toggleLanguage();
});
