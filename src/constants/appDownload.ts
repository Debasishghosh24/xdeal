const rawBase = import.meta.env.BASE_URL || '/'
const normalizedBase = rawBase.endsWith('/') ? rawBase : `${rawBase}/`

export const APP_DOWNLOAD = {
  fileName: 'XDEAL-1-v1.0.apk',
  version: 'v1.0',
  apkUrl: `${normalizedBase}downloads/XDEAL-1-v1.0.apk`,
  supportingLabel: 'Available for Android · APK v1.0',
  eyebrow: 'XDEAL AI MOBILE APP',
  heading: 'Take XDeal AI',
  headingHighlight: 'Wherever You Go.',
  description: 'Access XDeal AI directly from your Android device.',
  buttonLabel: 'Download App',
  sectionButtonLabel: 'Download APK',
  iosNotice: 'Provided APK package (XDEAL-1-v1.0.apk) is for Android devices only.',
} as const
