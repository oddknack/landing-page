import type { Locale } from '../i18n';

export interface CheekyStoreInfo {
  iosUrl: string;
  qrSrc: string;
  iosLiveBadge: string;
  iosCta: string;
  qrLabel: string;
  qrHint: string;
  qrAlt: string;
  androidBadge: string;
  androidCta: string;
  featureChips: string[];
}

export const CHEEKY_STORE_INFO: Record<Locale, CheekyStoreInfo> = {
  'zh-cn': {
    iosUrl: 'https://apps.apple.com/sg/app/id6843923727',
    qrSrc: '/games/cheeky-roll/qr-ios-zh-cn.png',
    iosLiveBadge: 'iOS 已上线',
    iosCta: '前往 App Store 下载',
    qrLabel: '扫码下载 iOS 版',
    qrHint: 'iPhone 相机扫码直达商店',
    qrAlt: 'Cheeky Roll 鼓腮滚滚 iOS App Store 下载二维码',
    androidBadge: 'Android 即将发布',
    androidCta: '预约 Android 上线通知',
    featureChips: ['8 大世界 · 120 关', '离线免登录畅玩', '0 体力 · 无倒计时', '每日挑战与萌帽衣橱'],
  },
  'zh-tw': {
    iosUrl: 'https://apps.apple.com/tw/app/id6843923727',
    qrSrc: '/games/cheeky-roll/qr-ios-zh-tw.png',
    iosLiveBadge: 'iOS 已上架',
    iosCta: '前往 App Store 下載',
    qrLabel: '掃碼下載 iOS 版',
    qrHint: 'iPhone 相機掃碼直達商店',
    qrAlt: 'Cheeky Roll 鼓腮滾滾 iOS App Store 下載 QR Code',
    androidBadge: 'Android 即將推出',
    androidCta: '訂閱 Android 上線通知',
    featureChips: ['8 大世界 · 120 關', '離線免登入暢玩', '無體力 · 無倒數計時', '每日挑戰與萌帽衣櫥'],
  },
  en: {
    iosUrl: 'https://apps.apple.com/us/app/id6843923727',
    qrSrc: '/games/cheeky-roll/qr-ios-en.png',
    iosLiveBadge: 'LIVE ON iOS',
    iosCta: 'Download on App Store',
    qrLabel: 'Scan for iOS',
    qrHint: 'Point iPhone camera to install',
    qrAlt: 'QR code to download Cheeky Roll on the iOS App Store',
    androidBadge: 'Android Coming Soon',
    androidCta: 'Get Android Launch Alert',
    featureChips: ['8 Worlds · 120 Puzzles', '100% Offline Playable', 'No Timers · No Energy', 'Daily Challenge & Hats'],
  },
  ja: {
    iosUrl: 'https://apps.apple.com/jp/app/id6843923727',
    qrSrc: '/games/cheeky-roll/qr-ios-ja.png',
    iosLiveBadge: 'iOS 配信中',
    iosCta: 'App Store で入手',
    qrLabel: 'QR で iOS 版を入手',
    qrHint: 'iPhone カメラで読み取り',
    qrAlt: 'Cheeky Roll（ほっぺころころ）iOS App Store ダウンロード用 QR コード',
    androidBadge: 'Android 版 まもなく配信',
    androidCta: 'Android 配信通知を受け取る',
    featureChips: ['全8ワールド・120ステージ', 'オフライン対応・登録不要', '時間制限＆スタミナなし', '毎日パズル＆帽子コレクション'],
  },
  ko: {
    iosUrl: 'https://apps.apple.com/kr/app/id6843923727',
    qrSrc: '/games/cheeky-roll/qr-ios-ko.png',
    iosLiveBadge: 'iOS 출시 완료',
    iosCta: 'App Store에서 다운로드',
    qrLabel: 'QR로 iOS 다운로드',
    qrHint: 'iPhone 카메라로 바로 스캔',
    qrAlt: 'Cheeky Roll (볼빵빵 굴러요) iOS App Store 다운로드 QR 코드',
    androidBadge: 'Android 곧 출시',
    androidCta: 'Android 출시 알림 받기',
    featureChips: ['8개 월드 · 120개 스테이지', '오프라인 · 로그인 불필요', '시간 제한·하트 없음', '데일리 챌린지 & 모자 꾸미기'],
  },
  fr: {
    iosUrl: 'https://apps.apple.com/us/app/id6843923727',
    qrSrc: '/games/cheeky-roll/qr-ios-en.png',
    iosLiveBadge: 'DISPO SUR iOS',
    iosCta: 'Télécharger sur l’App Store',
    qrLabel: 'Scanner pour iOS',
    qrHint: 'Scannez avec votre iPhone',
    qrAlt: 'QR code pour télécharger Cheeky Roll sur l’App Store iOS',
    androidBadge: 'Android bientôt disponible',
    androidCta: 'Être prévenu pour Android',
    featureChips: ['8 mondes · 120 niveaux', '100 % jouable hors ligne', 'Sans chrono ni énergie', 'Défi quotidien & chapeaux'],
  },
  es: {
    iosUrl: 'https://apps.apple.com/us/app/id6843923727',
    qrSrc: '/games/cheeky-roll/qr-ios-en.png',
    iosLiveBadge: 'YA EN iOS',
    iosCta: 'Descargar en App Store',
    qrLabel: 'Escanear para iOS',
    qrHint: 'Apunta la cámara de tu iPhone',
    qrAlt: 'Código QR para descargar Cheeky Roll en iOS App Store',
    androidBadge: 'Android muy pronto',
    androidCta: 'Avísame al salir en Android',
    featureChips: ['8 mundos · 120 puzles', '100 % jugable sin conexión', 'Sin reloj ni energía', 'Reto diario y sombreros'],
  },
};
