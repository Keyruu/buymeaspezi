export const languages = {
  de: 'Deutsch',
  en: 'English',
};

export const defaultLang = 'de';

export function getLangFromUrl(url: URL) {
  const [, lang] = url.pathname.split('/');
  if (lang in languages) return lang as keyof typeof languages;
  return defaultLang;
}

export function useTranslations(lang: keyof typeof languages) {
  return function t(key: keyof typeof ui[typeof defaultLang]) {
    return ui[lang][key] || ui[defaultLang][key];
  }
}

export const ui = {
  de: {
    'title': 'Kauf mir einen Spezi',
    'description': 'Kauf Keyruu / Lucas einen Spezi und mach ihn damit verdammt glücklich.',
    'tagLine': 'oder flüssiges',
    'gold': 'Gold',
    'cheesy': `Das Benzin für meinen Motor. Das Öl für meine Kette. Der Treibstoff für meine Seele.
        Kauf mir eine (oder mehrere) und ich bin glücklich. Bitte.`,
    'paypal': 'Kauf mir Spezi',
    'madeBy': 'Erstellt von ',
    'website': 'Webseite',
    'imprint': 'Impressum',
    'pick': 'Welches Spezi soll es sein?',
    'bottles': 'Flaschen',
    'crates': 'Kästen (je 20)',
    'more': 'weitere Kästen',
    'add': 'mehr',
    'remove': 'weniger',
    'mood1': 'Ein Spezi. Der Tag ist gerettet.',
    'mood2': 'Jetzt wird es gemütlich.',
    'mood6': 'Das reicht fürs Wochenende.',
    'mood20': 'Ein ganzer Kasten! Du bist mein Lieblingsmensch.',
    'mood40': 'Mehrere Kästen! Ich fange an zu stapeln.',
    'mood100': 'Ich brauche einen größeren Kühlschrank.',
    'disclaimer': 'Privates Fanprojekt, keine Verbindung zu Paulaner, Krombacher oder Spezi.',
  },
  en: {
    'title': 'Buy me a Spezi',
    'description': 'Buy Keyruu / Lucas a Spezi and make him damn happy with it.',
    'tagLine': 'or liquid',
    'gold': 'Gold',
    'cheesy': `The gasoline for my engine. The oil for my chain. The fuel for my soul.
        Buy me one (or more) and I'll be happy. Please.`,
    'paypal': 'Buy me Spezi',
    'madeBy': 'Made by ',
    'website': 'Website',
    'imprint': 'Imprint',
    'pick': 'Which Spezi will it be?',
    'bottles': 'Bottles',
    'crates': 'Crates (20 each)',
    'more': 'more crates',
    'add': 'more',
    'remove': 'fewer',
    'mood1': 'One Spezi. The day is saved.',
    'mood2': 'Now we are getting comfortable.',
    'mood6': 'That covers the weekend.',
    'mood20': 'A whole crate! You are my favourite person.',
    'mood40': 'Multiple crates! I am starting to stack them.',
    'mood100': 'I am going to need a bigger fridge.',
    'disclaimer': 'Private fan project, not affiliated with Paulaner, Krombacher or Spezi.',
  },
} as const;
