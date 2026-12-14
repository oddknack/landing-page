const local = import.meta.env.DEV || import.meta.env.PUBLIC_LOCAL_MEDIA === '1';
const cdn = 'https://media.oddknack.com/cheeky-roll';

export const cheekyRollMediaBase = local ? '/local-media/cheeky-roll' : cdn;
export const studioMedia = local ? '/studio' : cdn;
export const trailer = studioMedia + '/cheeky-roll-trailer.mp4';
