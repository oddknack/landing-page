import type { Locale } from './index';

interface Guide {
  intro: string;
  clips: [string, string, string];
  heading: string;
  walk: string;
  tap: string;
  roll: string;
  swipe: string;
  delivery: string;
  example: string;
}

export const guide: Record<Locale, Guide> = {
  'zh-cn': {
    intro: '第 1、8 关 · 两口一滚',
    clips: ['蜂蜜猜谜，滚到哪儿停？', '撞上蘑菇，往哪儿弹？', '穿过传送门，雪地送货'],
    heading: '瘦走，胖滚',
    walk: '瘦走 · 点按移动',
    tap: '两腮里有 0 或 1 颗零食时，点格子让仓鼠走过去，路过零食就会捡起。点远处也能自动走，每走一格算一步。',
    roll: '胖滚 · 滑动出发',
    swipe:
      '捡到第 2 颗零食，仓鼠就鼓成球。向上、下、左或右滑动，沿直线滚到墙边才停。中途不能手动转弯，滚多远都只算一步。',
    delivery:
      '经过图案相同的小屋，零食就会自动送达。滚动中送出第一颗也不会立刻停下，沿途还能再送一家。把所有零食送到家就过关。',
    example:
      '只送出一颗怎么办？第 2 关里，仓鼠滚到墙边时只剩一颗零食，就会变瘦。再点按转过拐角，把剩下的零食送到第二间小屋。',
  },
  'zh-tw': {
    intro: '第 1、8 關 · 兩口一滾',
    clips: ['蜂蜜謎題，會停在哪裡？', '撞上蘑菇，會往哪裡彈？', '穿過傳送門，雪地送貨'],
    heading: '瘦走，胖滾',
    walk: '瘦走 · 點按移動',
    tap: '兩頰裡有 0 或 1 份點心時，點格子讓倉鼠走過去，沿途會自動撿起點心。點遠處也能自動走，每走一格算一步。',
    roll: '胖滾 · 滑動出發',
    swipe:
      '撿到第 2 份點心，倉鼠就鼓成球。往上、下、左或右滑動，直直滾到牆邊才停。途中不能手動轉彎，滾多遠都只算一步。',
    delivery:
      '經過圖案相同的小屋就會自動送達。滾動途中送出第一份也不會立刻停下，沿途還能再送一家。送完所有點心就過關。',
    example:
      '只送出一份怎麼辦？第 2 關裡，倉鼠滾到牆邊只剩一份點心，就會變瘦。再點按轉過彎，把點心送到第二間小屋。',
  },
  en: {
    intro: 'Levels 1 & 8 · Two snacks, one roll',
    clips: [
      'Where will the honey stop you?',
      'Which way will you bounce?',
      'A snowy shortcut through the portal',
    ],
    heading: 'Walk when slim, roll when full',
    walk: 'Tap to walk',
    tap: 'With zero or one snack, tap a tile to walk there and pick up snacks along the way. Tap farther ahead to walk several tiles. Each tile costs one move.',
    roll: 'Swipe to roll',
    swipe:
      'The second snack turns you into a ball. Swipe up, down, left or right to roll straight to a wall. You can’t steer mid-roll, but the whole roll costs just one move.',
    delivery:
      'Pass a cottage with the matching symbol to deliver automatically. The first delivery won’t stop a roll, so you can reach two homes in one move. Deliver every snack to clear the level.',
    example:
      'Only delivered one? Watch Level 2. With one snack left when you stop at the wall, you become slim again. Tap to walk around the corner to the second cottage.',
  },
  ja: {
    intro: 'ステージ1・8｜おやつ2つでひと転がり',
    clips: ['はちみつでどこに止まる？', 'キノコでどっちに跳ねる？', '雪道のワープで配達'],
    heading: '身軽なら歩く、ほっぺがふくらむと転がる',
    walk: 'タップで歩く',
    tap: 'おやつが0〜1個のときは、マスをタップして歩き、途中のおやつを拾います。遠くをタップしても1マスごとに1手です。',
    roll: 'スワイプで転がる',
    swipe:
      '2個目を拾うとボールに変身。上下左右にスワイプすると壁まで一直線。途中で自分では曲がれませんが、何マス進んでも1手です。',
    delivery:
      '同じマークの家を通ると自動で配達。1軒目に届けても転がり続けるので、1手で2軒に届けられます。全部届けたらクリア！',
    example:
      'ステージ2では、壁で止まったときにおやつが残り1個なので、身軽な姿に戻ります。タップで角を曲がり、2軒目に届けましょう。',
  },
  ko: {
    intro: '1·8단계 · 간식 두 개로 한 번에',
    clips: ['꿀 위에서 어디에 멈출까요?', '버섯에 부딪히면 어디로 튈까요?', '포털을 통과하는 눈길 배달'],
    heading: '가벼울 땐 걷고, 볼이 차면 굴러요',
    walk: '눌러서 걷기',
    tap: '간식이 없거나 하나일 때는 칸을 눌러 걸으며 간식을 주워요. 멀리 있는 칸을 눌러도 한 칸마다 한 수가 들어요.',
    roll: '밀어서 구르기',
    swipe:
      '두 번째 간식을 주우면 공이 돼요. 상하좌우로 밀면 벽까지 곧장 굴러요. 중간에 직접 방향을 바꿀 수 없지만 아무리 멀리 굴러도 한 수예요.',
    delivery:
      '같은 그림의 집을 지나면 자동으로 배달돼요. 첫 배달 뒤에도 계속 굴러서 한 번에 두 집까지 갈 수 있어요. 모두 배달하면 성공!',
    example:
      '2단계에서는 한 집에 배달하고 벽에 멈추면 간식 하나만 남아 다시 날씬해져요. 칸을 눌러 모퉁이를 돌아 두 번째 집에 배달하세요.',
  },
  fr: {
    intro: 'Niveaux 1 et 8 · Deux friandises, une roulade',
    clips: ['Où le miel va-t-il t’arrêter ?', 'Dans quel sens vas-tu rebondir ?', 'Un portail dans la neige'],
    heading: 'Marche à vide, roule les joues pleines',
    walk: 'Touche une case pour marcher',
    tap: 'Avec zéro ou une friandise, touche une case pour y aller et ramasser les friandises en chemin. Même si tu vises loin, chaque case coûte un coup.',
    roll: 'Glisse pour rouler',
    swipe:
      'La deuxième friandise te transforme en boule. Glisse vers le haut, le bas, la gauche ou la droite. Tu files tout droit jusqu’au mur, sans pouvoir tourner. Une roulade coûte un seul coup.',
    delivery:
      'Passe devant la maison au symbole correspondant pour livrer. La première livraison ne te freine pas. Tu peux donc en faire deux en un coup. Livre tout pour finir le niveau.',
    example:
      'Au niveau 2, il te reste une friandise quand tu t’arrêtes au mur. Tu peux de nouveau marcher. Touche les cases pour tourner au coin et atteindre la deuxième maison.',
  },
  es: {
    intro: 'Niveles 1 y 8 · Dos bocados y a rodar',
    clips: ['¿Dónde te frenará la miel?', '¿Hacia dónde rebotarás?', 'Una entrega por el portal nevado'],
    heading: 'Camina ligero y rueda con las mejillas llenas',
    walk: 'Toca para caminar',
    tap: 'Con cero o un bocado, toca una casilla para caminar hasta ella y recoger comida por el camino. Aunque toques una casilla lejana, cada casilla cuesta un movimiento.',
    roll: 'Desliza para rodar',
    swipe:
      'El segundo bocado te convierte en una bola. Desliza hacia arriba, abajo, izquierda o derecha. Rodarás en línea recta hasta la pared sin poder girar. Todo el recorrido cuenta como un movimiento.',
    delivery:
      'Pasa por la casa con el símbolo correspondiente para entregar cada bocado. La primera entrega no te frena, así que puedes hacer dos de una vez. Entrega todo para completar el nivel.',
    example:
      'En el nivel 2, al parar junto a la pared te queda un bocado y vuelves a caminar. Toca las casillas para doblar la esquina y llegar a la segunda casa.',
  },
};

export const sceneLabels: Record<Locale, [string, string, string, string, string]> = {
  'zh-cn': ['开启原声', '关闭原声', '两家都送到了！', '再玩一次', '下一站，去哪儿？'],
  'zh-tw': ['開啟原聲', '關閉原聲', '兩家都送到了！', '再玩一次', '下一站，去哪裡？'],
  en: ['Sound on', 'Mute', 'Both snacks delivered!', 'Play again', 'Where to next?'],
  ja: ['音をオン', '音をオフ', '2軒とも配達完了！', 'もう一度', '次はどこへ？'],
  ko: ['소리 켜기', '소리 끄기', '두 집 모두 배달 완료!', '다시 하기', '다음은 어디로 갈까요?'],
  fr: ['Activer le son', 'Couper le son', 'Deux livraisons réussies !', 'Rejouer', 'Prochaine destination ?'],
  es: ['Activar sonido', 'Silenciar', '¡Dos entregas completadas!', 'Volver a jugar', '¿Adónde vamos ahora?'],
};
