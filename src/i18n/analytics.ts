import type { Locale } from './index';

export const consent: Record<Locale, [string, string, string, string]> = {
  'zh-cn': [
    '允许使用 Google Analytics Cookie 统计浏览和点击，帮助我们改进游戏介绍吗？',
    '允许',
    '拒绝',
    '统计偏好',
  ],
  'zh-tw': [
    '允許使用 Google Analytics Cookie 統計瀏覽和點擊，協助我們改善遊戲介紹嗎？',
    '允許',
    '拒絕',
    '統計偏好',
  ],
  en: [
    'May we use Google Analytics cookies to measure views and clicks and improve our game pages?',
    'Allow',
    'Decline',
    'Analytics settings',
  ],
  ja: [
    'ゲーム紹介の改善のため、Google Analytics の Cookie で閲覧やクリックを計測してもよろしいですか？',
    '許可',
    '拒否',
    '解析設定',
  ],
  ko: [
    '게임 소개를 개선하기 위해 Google Analytics 쿠키로 조회와 클릭을 측정해도 될까요?',
    '허용',
    '거부',
    '분석 설정',
  ],
  fr: [
    'Pouvons-nous utiliser les cookies Google Analytics pour mesurer les vues et les clics et améliorer nos pages de jeux ?',
    'Accepter',
    'Refuser',
    'Préférences de mesure',
  ],
  es: [
    '¿Podemos usar cookies de Google Analytics para medir visitas y clics y mejorar nuestras páginas de juegos?',
    'Aceptar',
    'Rechazar',
    'Preferencias de análisis',
  ],
};
