export const cheekyRollMediaBase = import.meta.env.DEV || import.meta.env.PUBLIC_LOCAL_MEDIA === '1'
  ? '/local-media/cheeky-roll'
  : 'https://media.oddknack.com/cheeky-roll';
