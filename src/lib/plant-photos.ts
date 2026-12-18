/**
 * 写真素材の対応表。
 *
 * 画像の import は Astro（Vite）のビルドが解決するので、**このファイルは .astro からだけ
 * import する**。`src/lib/plants.ts` は `node --test` から素のNodeで読み込まれるため、
 * あちらに画像 import を持ち込むとテストが動かなくなる。だからデータ（plants.ts）と
 * 素材（ここ）を分けている。
 *
 * `<Image>`（astro:assets）に渡すとビルド時にリサイズ・WebP化されて dist/_astro に出る。
 * 生成された <img> は静的HTMLに入るので、クローラーにもそのまま見える
 * （vault: 3-resources/knowledge/20260811-client-render-kills-seo.md）。
 *
 * 出典・撮影者は src/assets/photos/CREDITS.md に一覧化している（表示義務はないが、
 * 差し替えるときに元をたどれるようにするため）。
 */
import type { ImageMetadata } from 'astro';

import heroPhoto from '../assets/photos/hero-plants.jpg';
import pachiraPhoto from '../assets/photos/pachira.jpg';
import monsteraPhoto from '../assets/photos/monstera.jpg';
import sansevieriaPhoto from '../assets/photos/sansevieria.jpg';
import sansevieriaThumbPhoto from '../assets/photos/sansevieria-thumb.jpg';
import pothosPhoto from '../assets/photos/pothos.jpg';
import gajumaruPhoto from '../assets/photos/gajumaru.jpg';
import gajumaruThumbPhoto from '../assets/photos/gajumaru-thumb.jpg';
import arecaPalmPhoto from '../assets/photos/areca-palm.jpg';
import arecaPalmThumbPhoto from '../assets/photos/areca-palm-thumb.jpg';
import peperomiaPhoto from '../assets/photos/peperomia.jpg';
import tillandsiaPhoto from '../assets/photos/tillandsia.jpg';
import tillandsiaThumbPhoto from '../assets/photos/tillandsia-thumb.jpg';
import pruningPhoto from '../assets/photos/pruning.jpg';
import wateringPhoto from '../assets/photos/watering.jpg';
import leafProblemsPhoto from '../assets/photos/leaf-problems.jpg';
import travelWateringPhoto from '../assets/photos/travel-watering.jpg';
import soilPhoto from '../assets/photos/soil.jpg';
import afterPurchasePhoto from '../assets/photos/after-purchase.jpg';
import hydroculturePhoto from '../assets/photos/hydroculture.jpg';
import displayIdeasPhoto from '../assets/photos/display-ideas.jpg';
import rootRotPhoto from '../assets/photos/root-rot.jpg';
import plantDiseasesPhoto from '../assets/photos/plant-diseases.jpg';
import growLightPhoto from '../assets/photos/grow-light.jpg';
import hyakkinPlantsPhoto from '../assets/photos/hyakkin-plants.jpg';
import displayByPlantPhoto from '../assets/photos/display-by-plant.jpg';
import entranceTreePhoto from '../assets/photos/entrance-tree.jpg';
import bringIndoorsPhoto from '../assets/photos/bring-indoors.jpg';
import rainyDaysPhoto from '../assets/photos/rainy-days.jpg';
import longWeekendPhoto from '../assets/photos/long-weekend.jpg';
import soilDisposalPhoto from '../assets/photos/soil-disposal.jpg';
import giftPlantsPhoto from '../assets/photos/gift-plants.jpg';
import sunbathingPhoto from '../assets/photos/sunbathing.jpg';
import airflowPhoto from '../assets/photos/airflow.jpg';
import windowDirectionPhoto from '../assets/photos/window-direction.jpg';
import leafCleaningPhoto from '../assets/photos/leaf-cleaning.jpg';
import temperatureSwingsPhoto from '../assets/photos/temperature-swings.jpg';
import winterHumidityPhoto from '../assets/photos/winter-humidity.jpg';
import christmasPlantsPhoto from '../assets/photos/christmas-plants.jpg';
import straightGrowthPhoto from '../assets/photos/straight-growth.jpg';
import starterToolsPhoto from '../assets/photos/starter-tools.jpg';
import hangingPlantsPhoto from '../assets/photos/hanging-plants.jpg';
import winterSlowdownPhoto from '../assets/photos/winter-slowdown.jpg';
import winterBuyingPhoto from '../assets/photos/winter-buying.jpg';
import windowColdPhoto from '../assets/photos/window-cold.jpg';
import newYearLuckyPlantsPhoto from '../assets/photos/new-year-lucky-plants.jpg';
import newYearPlantCarePhoto from '../assets/photos/new-year-plant-care.jpg';
import heaterPlacementPhoto from '../assets/photos/heater-placement.jpg';
import thermoHygrometerPhoto from '../assets/photos/thermo-hygrometer.jpg';
import deskPlantsPhoto from '../assets/photos/desk-plants.jpg';
import bedroomPlantsPhoto from '../assets/photos/bedroom-plants.jpg';
import yearEndCleaningPhoto from '../assets/photos/year-end-cleaning.jpg';
import kitchenBathroomPlantsPhoto from '../assets/photos/kitchen-bathroom-plants.jpg';
import firstPlantPhoto from '../assets/photos/first-plant.jpg';
import careCalendarPhoto from '../assets/photos/care-calendar.jpg';
import smallRoomPhoto from '../assets/photos/small-room.jpg';
import roomMakeoverPhoto from '../assets/photos/room-makeover.jpg';
import condensationPhoto from '../assets/photos/condensation.jpg';
import plantNameIdPhoto from '../assets/photos/plant-name-id.jpg';
import coldWavePhoto from '../assets/photos/cold-wave.jpg';
import deadOrAlivePhoto from '../assets/photos/dead-or-alive.jpg';
import largePlantsPhoto from '../assets/photos/large-plants.jpg';
import plantDiaryPhoto from '../assets/photos/plant-diary.jpg';

export interface Photo {
  src: ImageMetadata;
  /** alt は「写真に何が写っているか」を日本語で書く。装飾ではなく内容の説明にする */
  alt: string;
  /**
   * 一覧・診断結果カードの小さいサムネイル用に、あらかじめ寄って切り出した別カット。
   * 未指定なら `src` をそのまま中央基準でクロップする（PlantCard.astro側の処理）。
   * サンスベリア・ガジュマルは元写真が横長/縦長すぎて56角のサムネイルだと
   * 主役が真ん中に来なかったため専用カットを用意した
   * （2026-08-13、管理者の見た目フィードバックで追加）。
   * アレカヤシ・チランジアも同じ理由（株が小さく写っていて56角だと何の植物か伝わらない）で
   * 寄せたカットを持たせている（2026-08-14）。
   */
  thumbSrc?: ImageMetadata;
}

/** トップページのヒーロー写真 */
export const HERO_PHOTO: Photo = {
  src: heroPhoto,
  alt: '光が入る明るいミニマルな部屋に、棚や窓辺へ何鉢もの観葉植物がすっきりと飾られている様子',
};

/** 記事の見出し写真。キーは plants.ts の slug と一致させる */
export const PLANT_PHOTOS: Record<string, Photo> = {
  pachira: {
    src: pachiraPhoto,
    alt: '明るい背景の中、テラコッタ鉢に植えられた、手のひらを広げたような葉をつけるパキラ',
  },
  monstera: {
    src: monsteraPhoto,
    alt: '白い鉢に植えられ、白い背景の中で深い切れ込みの入った葉を広げるモンステラ',
  },
  sansevieria: {
    src: sansevieriaPhoto,
    thumbSrc: sansevieriaThumbPhoto,
    alt: '白い鉢に植えられ、白い背景の中で肉厚の葉をまっすぐ上へ伸ばすサンスベリア',
  },
  pothos: {
    src: pothosPhoto,
    alt: '白いボウル型の鉢に植えられ、白い背景の中でハート形の葉を茂らせるポトス',
  },
  gajumaru: {
    src: gajumaruPhoto,
    thumbSrc: gajumaruThumbPhoto,
    alt: '白い背景を大きく取り、上へまっすぐ伸びる枝先に茂る葉をアップで見せるガジュマル',
  },
  'areca-palm': {
    src: arecaPalmPhoto,
    thumbSrc: arecaPalmThumbPhoto,
    alt: '白い鉢に植えられ、明るい窓辺のサイドテーブルの上で細い葉を涼しげに広げるアレカヤシ',
  },
  peperomia: {
    src: peperomiaPhoto,
    alt: 'クリーム色と緑の斑入りの葉が明るく茂る、白い背景に置かれたペペロミア',
  },
  tillandsia: {
    src: tillandsiaPhoto,
    thumbSrc: tillandsiaThumbPhoto,
    alt: '白い壁に置かれ、土も鉢も使わずに細く波打った葉を四方へ伸ばすチランジア（エアプランツ）',
  },
};

/** slug に対応する写真を返す。未登録なら undefined（記事側で写真なしとして扱う） */
export function findPlantPhoto(slug: string): Photo | undefined {
  return PLANT_PHOTOS[slug];
}

/**
 * 横断ガイド記事（/guides/<slug>/）の見出し写真。キーは src/lib/guides.ts の slug と一致させる。
 *
 * 2026-08-22、SNSシェア時のリンクカード画像（public/og/guide-<slug>.jpg、
 * BaseLayoutのogImagePath）を記事ごとに個別化した際、当初はhero-plants/pachira/monsteraを
 * 複数ガイドで使い回していて「タイムラインで画像を見ても記事の見分けがつかない」と本人指摘。
 * OGP画像とこの見出し写真がずれるとクリック後の見た目が変わって違和感が出るため、
 * 両方まとめて8ガイド全てに重複のない写真を割り当て直した（新規素材は増やさず、
 * 既存の8種＋ヒーロー写真の中からrelatedPlantsを優先しつつ全て別カットになるよう選定）。
 * - 初心者のNG行動＝特定の種の話ではなく「部屋に植物を置く」全体の話なのでヒーロー写真
 * - 虫対策＝丈夫で虫がつきにくいと言われる代表種のサンスベリア
 * - 日当たり＝いちばん耐陰性の高いポトス
 * - ペット＝ASPCA基準で非毒性とされるアレカヤシ（4種中もっとも「観葉植物らしい」見た目）
 * - 季節のお手入れ＝土を使わない分、季節による水やり頻度の調整が特に必要なチランジア
 * - 鉢の選び方＝8種のうち唯一テラコッタ鉢が写り込んでいるパキラ
 * - 植え替え＝鉢に植わった株がはっきり写っていて、大きく育つぶん根詰まりの話が想像しやすいモンステラ
 * - 肥料＝葉の斑（色の変化）が出やすく、肥料の効き・与えすぎの影響が視覚的に伝わりやすいペペロミア
 * - 増やし方（2026-08-22追加）＝挿し木で増やせるガジュマル。相性は良いがrelatedPlantsは
 *   水挿しの定番であるポトス・モンステラにしている（記事本文の主役と写真の主役をあえて分け、
 *   8本+本記事で9本とも重複のない写真になるようにした）
 * - 剪定・切り戻し（2026-08-25追加）＝**この記事のためだけに新規調達した写真**
 *   （`src/assets/photos/pruning.jpg`）。上の9本でヒーロー写真＋植物8種を1枚ずつ使い切っており、
 *   10本目で既存を再利用すると「記事の見分けがつかない」問題が再発するため。
 *   植物の記事ではないので PLANT_PHOTOS には入れず、ここだけで持っている
 * - 水やり（2026-08-30追加）＝**この記事のためだけに新規調達した写真**
 *   （`src/assets/photos/watering.jpg`）。じょうろから鉢へ水を注いでいる手元のクローズアップ
 * - 葉のトラブル（2026-08-30追加）＝**この記事のためだけに新規調達した写真**
 *   （`src/assets/photos/leaf-problems.jpg`）。葉が黄色〜茶色に傷んだモンステラ。
 *   PLANT_PHOTOS.monstera（健康な株）とは別の写真で、症状そのものが写っている方をこちらに使う
 * - 留守中・旅行中の水やり（2026-09-01追加）＝**この記事のためだけに新規調達した写真**
 *   （`src/assets/photos/travel-watering.jpg`）。出かける支度をしたスーツケースと、
 *   家に残る鉢植えが同じ画面に入っている構図。記事のテーマ（留守にするあいだの水やり）が
 *   写真だけで伝わるものを選んだ
 * - 土・用土選び（2026-09-05追加）＝**この記事のためだけに新規調達した写真**
 *   （`src/assets/photos/soil.jpg`）。白い背景の中、鉢に土を入れて植えている手元と、
 *   すでに土から抜かれた根も写り込んでいる構図。植物の種の紹介写真ではないので
 *   PLANT_PHOTOSには入れず、ここだけで持っている
 * - 買ってきたら最初にやること（2026-09-07追加）＝**この記事のためだけに新規調達した写真**
 *   （`src/assets/photos/after-purchase.jpg`）。木箱に入れたサンスベリアと観葉植物を小脇に抱えて
 *   持ち帰っているところ。「お店から持ち帰った直後」がひと目で伝わる構図で、既存の記事写真
 *   （植物単体・作業中の手元）とは見分けがつく。植物の種の紹介写真ではないので
 *   PLANT_PHOTOSには入れず、ここだけで持っている
 * - ハイドロカルチャー（2026-09-10追加）＝**この記事のためだけに新規調達した写真**
 *   （`src/assets/photos/hydroculture.jpg`）。透明なガラス瓶に挿したオリヅルラン（スパイダー
 *   プラント）が、水に浸かった白い根ごとはっきり見える構図。植物の種の紹介写真ではないので
 *   PLANT_PHOTOSには入れず、ここだけで持っている
 * - 部屋の飾り方アイデア（2026-09-10追加）＝**この記事のためだけに新規調達した写真**
 *   （`src/assets/photos/display-ideas.jpg`）。明るい白壁の部屋で、木製チェストの上に
 *   テラコッタ鉢の観葉植物を何鉢も並べ、床にも大きめの鉢を置いている構図。「棚」と「床」
 *   両方の飾り方が1枚に収まっている。植物の種の紹介写真ではないので
 *   PLANT_PHOTOSには入れず、ここだけで持っている
 * - 根腐れ（2026-09-12追加）＝**この記事のためだけに新規調達した写真**
 *   （`src/assets/photos/root-rot.jpg`）。**構図を切り出している**（原本は1600×2400の縦長で、
 *   見出し写真の4:3切り抜き（`GuideArticleHeader.astro`）に素で掛けると、株元の葉か根の下部の
 *   どちらかが画面外へ出てしまうため、葉と根鉢の両方がなるべく収まる範囲を選んだ）。
 *   切り出しコマンドは`CREDITS.md`に記載。原本はPexelsのURLから再取得できる。
 *   軍手をした手が鉢から抜いた根鉢を持ち上げ、根が土からほぐれて見えている構図。
 *   植物の種の紹介写真ではないため、PLANT_PHOTOSには入れず`GUIDE_PHOTOS`だけで持っている
 * - 病気（2026-09-12追加）＝**この記事のためだけに新規調達した写真**
 *   （`src/assets/photos/plant-diseases.jpg`）。原本のまま加工なし（1600×1067）。
 *   葉に茶色い斑点が広がったマクロ写真で、症状そのものが写っている。
 *   `PLANT_PHOTOS.monstera`等の健康な株の紹介写真とは別物なので取り違えないこと。
 *   植物の種の紹介写真ではないため、PLANT_PHOTOSには入れず`GUIDE_PHOTOS`だけで持っている
 * - 育成ライト（2026-09-17追加）＝**この記事のためだけに新規調達した写真**
 *   （`src/assets/photos/grow-light.jpg`）。**構図を切り出している**（原本は1600×2400の縦長で、
 *   下部に書籍が写り込んでいるうえ見出し写真の4:3切り抜きに素で掛けると鉢が画面外へ出るため、
 *   ライトとポトスの葉が収まる上寄りの範囲を選んだ）。切り出しコマンドはCREDITS.mdに記載。
 *   白いクリップ式LEDライトがポトスを照らしている構図。植物の種の紹介写真ではないため、
 *   PLANT_PHOTOSには入れず`GUIDE_PHOTOS`だけで持っている
 * - 100均の観葉植物（2026-09-17追加）＝**この記事のためだけに新規調達した写真**
 *   （`src/assets/photos/hyakkin-plants.jpg`）。**構図を切り出している**（原本は1600×2416の縦長で、
 *   上部の大半が白い壁の余白のため、鉢が並んでいる下部の範囲を選んだ）。切り出しコマンドは
 *   CREDITS.mdに記載。白い小さな鉢が3つ並んだ構図。植物の種の紹介写真ではないため、
 *   PLANT_PHOTOSには入れず`GUIDE_PHOTOS`だけで持っている
 * - 種類別の飾り方（2026-09-19追加）＝**この記事のためだけに新規調達した写真**
 *   （`src/assets/photos/display-by-plant.jpg`）。既存の`display-ideas.jpg`（部屋全体の配置の原則）とは
 *   別の写真。**構図を切り出している**（原本は1600×2416の縦長で、見出し写真の4:3切り抜きに素で掛けると
 *   鉢の下部か吊り紐の上部が画面外へ出るため、金属リングの鉢とポトスの垂れる葉が収まる範囲を選んだ）。
 *   切り出しコマンドはCREDITS.mdに記載。白い壁と木製ドア枠を背景に、金色のリングプランターに植えた
 *   ポトスが天井から吊るされている構図（「吊るして飾る」が一目で伝わるものを選んだ）。植物の種の
 *   紹介写真ではないため、PLANT_PHOTOSには入れず`GUIDE_PHOTOS`だけで持っている
 * - 玄関におすすめの木（2026-09-21追加）＝**この記事のためだけに新規調達した写真**
 *   （`src/assets/photos/entrance-tree.jpg`）。屋外の庭木を扱う初めての記事のため、8種＋既存ガイド写真の
 *   使い回しはできず新規調達した。**構図を切り出している**（原本は1600×2400の縦長で、見出し写真の
 *   4:3切り抜きに素で掛けると株元の幹か上部の花房のどちらかが画面外へ出るため、複数の幹が根元から
 *   立ち上がる様子とレンガの園路がどちらも収まる範囲を選んだ）。切り出しコマンドはCREDITS.mdに記載。
 *   白壁の家の角、レンガ敷きの園路のわきに、複数の幹が根元から分かれて立ち上がる（株立ち）中くらいの
 *   高さの花木が白い花を咲かせている構図。植物の種の紹介写真ではないため、PLANT_PHOTOSには入れず
 *   `GUIDE_PHOTOS`だけで持っている
 * - 秋の取り込みガイド（2026-09-26追加）＝**この記事のためだけに新規調達した写真**
 *   （`src/assets/photos/bring-indoors.jpg`）。窓辺に何鉢もの観葉植物が寄せて置かれている様子が
 *   必要で、既存8種の写真は1鉢ずつのポートレートのため使い回せず新規調達した。原本は1600×2400の
 *   縦長で、見出し写真の4:3切り抜きは中央（上下とも600pxずつ切り落とす、cropOffset指定なしの
 *   中央クロップ）で複数の鉢がバランスよく収まったため、オフセット指定はしていない。切り出しコマンドは
 *   CREDITS.mdに記載。逆光ぎみの窓を背景に、赤黒い光沢のあるハート形の葉・黄緑の細長い葉・
 *   斑入りの丸葉など、葉の色や形が異なる観葉植物が植わった複数の鉢が寄せて置かれている構図
 *   （種名は断定しない）。植物の種の紹介写真ではないため、PLANT_PHOTOSには入れず
 *   `GUIDE_PHOTOS`だけで持っている
 * - 雨続きガイド（2026-09-30追加）＝**この記事のためだけに新規調達した写真**
 *   （`src/assets/photos/rainy-days.jpg`）。雨粒の付いた窓を背景にした窓辺の鉢植えが必要で、
 *   既存の写真には無い構図のため新規調達した。原本は1600×2844の縦長で、4:3の中央よりやや
 *   上寄り（縦オフセット1000px）で切り出している。切り出しコマンドはCREDITS.mdに記載。
 *   雨粒の付いた窓を背景に、白い縞の入った細長い葉と、小さな丸い葉を茂らせた細い茎の鉢植えが
 *   窓辺に並ぶ構図（種名は断定しない）。植物の種の紹介写真ではないため、PLANT_PHOTOSには入れず
 *   `GUIDE_PHOTOS`だけで持っている。全体に緑がかった色調の写真
 * - 3連休のお手入れ・古い土の捨て方・贈り物ガイド（2026-10-03追加）＝**それぞれ新規調達した写真**
 *   （`long-weekend.jpg` / `soil-disposal.jpg` / `gift-plants.jpg`）。soil-disposalとgift-plantsは縦長原本から
 *   4:3に切り出している。切り出しの詳細と出典はCREDITS.mdに記載。種名は断定しない。
 *   植物の種の紹介写真ではないため、PLANT_PHOTOSには入れず`GUIDE_PHOTOS`だけで持っている
 * - 日光浴・風通し（2026-10-08追加）＝**それぞれ新規調達した写真**（`sunbathing.jpg` / `airflow.jpg`）。
 *   airflowは周囲の白縁を切り詰めている。出典と詳細はCREDITS.mdに記載。種名は断定しない。
 *   植物の種の紹介写真ではないため、PLANT_PHOTOSには入れず`GUIDE_PHOTOS`だけで持っている
 * - 窓の向き・葉っぱの掃除（2026-10-15追加）＝**それぞれ新規調達した写真**（`window-direction.jpg` / `leaf-cleaning.jpg`）。
 *   加工なし。出典と詳細はCREDITS.mdに記載。種名は断定しない。
 *   植物の種の紹介写真ではないため、PLANT_PHOTOSには入れず`GUIDE_PHOTOS`だけで持っている
 * - 寒暖差（2026-10-19追加）＝**新規調達した写真**（`temperature-swings.jpg`）。原本の縦長を4:3に切り出している。出典はCREDITS.md。種名は断定しない。
 * - 冬の加湿・クリスマス（2026-10-23追加）＝**それぞれ新規調達した写真**（`winter-humidity.jpg` / `christmas-plants.jpg`）。いずれも原本を4:3に切り出している。出典はCREDITS.md。種名は断定しない。
 * - まっすぐ育てる・最初にそろえる道具（2026-10-26追加）＝**それぞれ新規調達した写真**（`straight-growth.jpg` / `starter-tools.jpg`）。いずれも原本の縦長を4:3に切り出している。出典はCREDITS.md。種名は断定しない。
 * - 吊るして飾る（2026-11-04追加）＝**新規調達した写真**（`hanging-plants.jpg`）。原本が横長（1600×1067・3:2）で4:3に切り出せないためそのまま使っている。出典はCREDITS.md。種名は断定しない。
 * - 冬の元気がない・冬の買い方・窓ぎわの冷え（2026-11-08追加）＝**それぞれ新規調達した写真**（`winter-slowdown.jpg` / `winter-buying.jpg` / `window-cold.jpg`）。winter-slowdownは原本が3:2（1600×1067）のためそのまま、他2枚は原本の縦長を4:3に切り出している。出典はCREDITS.md。種名は断定しない。
 * alt はどれも「写っているもの」の説明なので、記事が変わってもそのまま使える。
 */
export const GUIDE_PHOTOS: Record<string, Photo> = {
  'beginner-mistakes': HERO_PHOTO,
  'pest-control': PLANT_PHOTOS.sansevieria,
  'low-light-plants': PLANT_PHOTOS.pothos,
  'pet-safe-plants': PLANT_PHOTOS['areca-palm'],
  'seasonal-care': PLANT_PHOTOS.tillandsia,
  'pot-guide': PLANT_PHOTOS.pachira,
  repotting: PLANT_PHOTOS.monstera,
  fertilizer: PLANT_PHOTOS.peperomia,
  propagation: PLANT_PHOTOS.gajumaru,
  pruning: {
    src: pruningPhoto,
    alt: '明るい白い背景の中で、素焼き鉢に植えられた丸い葉の観葉植物の茎を、手にしたはさみで切っているところ',
  },
  watering: {
    src: wateringPhoto,
    alt: '明るい部屋の木のテーブルの上で、白い鉢に植えられた植物へ、細口のじょうろから水を注いでいる手元',
  },
  'leaf-problems': {
    src: leafProblemsPhoto,
    alt: '白い壁を背景に、葉のふちから内側へ黄色〜茶色に変色して傷んだモンステラの大きな葉のクローズアップ',
  },
  'travel-watering': {
    src: travelWateringPhoto,
    alt: '明るいリビングのソファの前に置かれた大小2つの白いスーツケースと、その奥の床に置かれた鉢植えの観葉植物',
  },
  soil: {
    src: soilPhoto,
    alt: '白い机の上で、根がむき出しになった観葉植物を持ち上げ、こんもりと盛られた黒い土を鉢へ入れようとしている手元',
  },
  'after-purchase': {
    src: afterPurchasePhoto,
    alt: '白い壁を背景に、コートを着た人が木箱に入ったサンスベリアと観葉植物を小脇に抱えて歩いている様子',
  },
  hydroculture: {
    src: hydroculturePhoto,
    alt: '白い背景の中、透明なガラス瓶に挿されたオリヅルランの葉が水面から伸び、水中には白い根がまっすぐ垂れている',
  },
  'display-ideas': {
    src: displayIdeasPhoto,
    alt: '明るい白壁の部屋で、木製チェストの上にスパティフィラムやサンスベリアなど何鉢ものテラコッタ鉢が並び、床にも大きめの観葉植物が2鉢置かれている',
  },
  'root-rot': {
    src: rootRotPhoto,
    alt: '軍手をした手が、鉢から抜いた植物の根鉢を持ち上げ、土からほぐれた根と茎の下部が見えている様子',
  },
  'plant-diseases': {
    src: plantDiseasesPhoto,
    alt: '茶色く盛り上がった斑点がいくつも広がった、緑の葉のマクロクローズアップ',
  },
  'grow-light': {
    src: growLightPhoto,
    alt: '白い壁を背景に、クリップ式のLED育成ライトに照らされたポトスの葉が明るく浮かび上がっている様子',
  },
  'hyakkin-plants': {
    src: hyakkinPlantsPhoto,
    alt: '白いテーブルの上に、小さな白い鉢に植えられた3つの小さな多肉植物が並んでいる様子',
  },
  'display-by-plant': {
    src: displayByPlantPhoto,
    alt: '白い壁と木製のドア枠を背景に、金色のリングプランターに植えられたポトスが天井から吊るされ、垂れた葉が大きく茂っている様子',
  },
  'entrance-tree': {
    src: entranceTreePhoto,
    alt: '白壁の家の角とレンガ敷きの園路のわきで、複数の幹が根元から分かれて立ち上がる中くらいの高さの庭木が、白い花を株いっぱいに咲かせている様子',
  },
  'bring-indoors': {
    src: bringIndoorsPhoto,
    alt: '逆光ぎみの窓を背景に、赤黒い光沢のあるハート形の葉、黄緑の細長い葉、斑入りの丸葉など、葉の色や形が異なる観葉植物の鉢が窓辺に何鉢も寄せて置かれている様子',
  },
  'rainy-days': {
    src: rainyDaysPhoto,
    alt: '雨粒がびっしり付いた窓を背景に、白い縞の入った細長い葉や、小さな丸い葉をつけた細い茎の鉢植えが窓辺に並んでいる様子',
  },
  'long-weekend': {
    src: longWeekendPhoto,
    alt: '明るい室内で、細長い緑の葉をつけた観葉植物の葉を、手に持った布でやさしく拭いている様子',
  },
  'soil-disposal': {
    src: soilDisposalPhoto,
    alt: '白い布の上に、土の入った半透明のバケツとスコップ、重ねた空の鉢が置かれている様子',
  },
  'gift-plants': {
    src: giftPlantsPhoto,
    alt: 'ピンクのリボンを結んだ白い陶器の鉢に、白と薄いピンクの斑が入った葉の植物が植わり、両手で差し出されている様子',
  },
  sunbathing: {
    src: sunbathingPhoto,
    alt: '日ざしの差し込む窓辺の白い天板に、素焼きの鉢に入った緑の葉の植物が置かれ、葉と天板に日が当たっている様子',
  },
  airflow: {
    src: airflowPhoto,
    alt: '窓辺の木の台に、細かい葉がふわりと広がる鉢植えと、青い羽根の小さな卓上扇風機が並んでいる様子',
  },
  'window-direction': {
    src: windowDirectionPhoto,
    alt: '木枠のガラス窓の前の窓台に、細い葉が放射状に広がる鉢植えが置かれ、窓の外の緑がやわらかく透けている様子',
  },
  'leaf-cleaning': {
    src: leafCleaningPhoto,
    alt: '片手でつやのある濃い緑の葉を支え、もう一方の手で布を当てて葉をやさしく拭いている手元',
  },
  'temperature-swings': {
    src: temperatureSwingsPhoto,
    alt: '明るい窓の窓台に数鉢の観葉植物が並び、手前のソファの肘掛けに編みのひざ掛けとクッションが置かれている室内',
  },
  'winter-humidity': {
    src: winterHumidityPhoto,
    alt: '壁ぎわの棚や丸椅子に大きな葉の観葉植物が多数が並び、足元に白い加湿器が2台置かれている室内',
  },
  'christmas-plants': {
    src: christmasPlantsPhoto,
    alt: '丸い小さなテーブルの上に、赤い苞のポインセチアと針葉樹を寄せ植えにした鉢が置かれ、両脇にアームチェアがある室内',
  },
  'straight-growth': {
    src: straightGrowthPhoto,
    alt: '白い壁の前の床に、細長い葉がまっすぐ上に伸びた小さな鉢植えが置かれている',
  },
  'starter-tools': {
    src: starterToolsPhoto,
    alt: '明るい白壁の前の木のベンチに、葉の大きな観葉植物の鉢と、小ぶりな真鍮色のジョウロが置かれている',
  },
  'hanging-plants': {
    src: hangingPlantsPhoto,
    alt: '白い棚のある明るい部屋で、マクラメのハンガーで吊るした素焼き鉢がいくつも並び、つるや葉が垂れている',
  },
  'winter-slowdown': {
    src: winterSlowdownPhoto,
    alt: '眼鏡をかけたニット姿の人が、丸い葉をつけた鉢植えの葉を間近で確かめている',
  },
  'winter-buying': {
    src: winterBuyingPhoto,
    alt: '白い壁の前で、冬のコートを着た人が、細長い葉や小さな葉の鉢植えが入った木箱を抱えている',
  },
  'window-cold': {
    src: windowColdPhoto,
    alt: '夕方の明るい窓の前の窓台に、大きな切れ込みの葉や細かい葉の鉢植えがいくつか並び、手前は暗くなっている',
  },
  'heater-placement': {
    src: heaterPlacementPhoto,
    alt: '窓台に置いた細長い葉の鉢植えと、その下の暖房器具',
  },
  'thermo-hygrometer': {
    src: thermoHygrometerPhoto,
    alt: '白い壁に掛けた、金色の枠の丸いアナログ温湿度計',
  },
  'desk-plants': {
    src: deskPlantsPhoto,
    alt: '黒い机のノートパソコンの横に、小さな鉢植えがいくつか並んでいる',
  },
  'bedroom-plants': {
    src: bedroomPlantsPhoto,
    alt: 'ベッド脇の小さな棚に、丸い葉の小さな鉢植えが置かれている寝室',
  },
  'year-end-cleaning': {
    src: yearEndCleaningPhoto,
    alt: '鉢植えが並ぶ明るい部屋で、床を掃除している人',
  },
  'kitchen-bathroom-plants': {
    src: kitchenBathroomPlantsPhoto,
    alt: '夜の窓の前の流し台に、鉢植えがいくつか並んでいる',
  },
  'large-plants': {
    src: largePlantsPhoto,
    alt: '白いソファの横に置いた、白い鉢の背の高いヤシのような植物',
  },
  'plant-diary': {
    src: plantDiaryPhoto,
    alt: '土と鉢植えに囲まれて、ノートに書き込んでいる手元',
  },
  'new-year-lucky-plants': {
    src: newYearLuckyPlantsPhoto,
    alt: '枝先に赤い実がたくさん集まってついた植物の接写',
  },
  'new-year-plant-care': {
    src: newYearPlantCarePhoto,
    alt: '鉢に植えた、白や紅色の葉が重なる葉牡丹が並んでいる',
  },
  'first-plant': {
    src: firstPlantPhoto,
    alt: '棚に白や黒の鉢が並ぶ売り場で、鉢をひとつ手に取って見ている人（顔は写らない）',
  },
  'care-calendar': {
    src: careCalendarPhoto,
    alt: '木のテーブルの上の大きな葉の鉢植えと、卓上カレンダーに手を添えている様子',
  },
  'small-room': {
    src: smallRoomPhoto,
    alt: '白い壁に掛けた三段の吊り棚に、小さな鉢植えがいくつも並んでいる',
  },
  'room-makeover': {
    src: roomMakeoverPhoto,
    alt: '段ボール箱が置かれた部屋で、白い机の上に背の高い葉の鉢植えがある',
  },
  'condensation': {
    src: condensationPhoto,
    alt: '白く曇った窓の前の窓台に、水を入れたびんに挿したつる性の植物が二つ並んでいる',
  },
  'plant-name-id': {
    src: plantNameIdPhoto,
    alt: '大きな葉の植物をスマートフォンのカメラで撮ろうとしている手元',
  },
  'cold-wave': {
    src: coldWavePhoto,
    alt: '曇り空の窓の前の窓台に、小さな鉢植えがいくつか並ぶ薄暗い部屋',
  },
  'dead-or-alive': {
    src: deadOrAlivePhoto,
    alt: '乾いた土と枯れた茎が残る素焼きの鉢を、片手で持ち上げている',
  },
};

export function findGuidePhoto(slug: string): Photo | undefined {
  return GUIDE_PHOTOS[slug];
}
