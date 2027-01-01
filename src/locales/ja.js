import legal from './legal/ja.js';

// Site copy; plan names and prices live in the pages, the legal pages in ./legal.
export default {
  legal,
  "ui": {
    "language": "言語",
    "madeBy": "Comet Pocket Machinery 制作",
    "coffee": "開発者にコーヒーをおごる",
    "contact": "お問い合わせ",
    "privacy": "プライバシー",
    "terms": "利用規約",
    "rights": "© 2026 MerchantGo"
  },
  "nav": {
    "home": "ホーム",
    "pricing": "料金",
    "downloads": "ダウンロード",
    "startFree": "無料ではじめる"
  },
  "home": {
    "title": "カフェ、キッチンカー、レストラン、バーのためのレジ。",
    "body": "注文を受け、キッチンに送り、レシートを印刷し、1日を締める。Web、Windows、Linux、Androidで使えます。インターネットが切れても販売を続けます。",
    "ctaFree": "無料ではじめる",
    "ctaDownload": "アプリをダウンロード",
    "freeNote": "ひとりで1つのカウンターなら無料。カード登録は不要です。",
    "stockTitle": "StockMachine と連携",
    "stockBody": "有料プランでは StockMachine と接続すると、支払い済みの注文ごとに材料が在庫から差し引かれます。在庫が足りないメニューはレジで売り切れと表示され、メニューには各料理の原価と利益率が表示されます。",
    "stockCta": "StockMachine について",
    "featuresTitle": "できること",
    "features": [
      {
        "title": "注文とテーブル",
        "desc": "カウンターで会計するか、テーブルごとに伝票を開き、追加注文や担当の交代もできます。"
      },
      {
        "title": "キッチン表示",
        "desc": "注文は送信した瞬間にキッチン画面へ届き、調理担当が「完了」をタップします。"
      },
      {
        "title": "レシートと税",
        "desc": "店名、税、通貨を入れたレシートを印刷または保存できます。"
      },
      {
        "title": "現金、カード、チップ、割り勘",
        "desc": "現金やカードを記録したり、Mercado Pago Point端末でカード決済したりできます。チップの追加や、1つの会計を複数人で分けることもできます。"
      },
      {
        "title": "1日の締め",
        "desc": "Zレポートでシフトの現金とカードを集計。取消や返金は理由とともに残ります。"
      },
      {
        "title": "オフラインでも動作",
        "desc": "デスクトップとAndroidはネットがなくても販売を続け、復旧すると同期します。"
      }
    ]
  },
  "register": {
    "title": "レジ",
    "sticker": "試してね",
    "items": [
      "ラテ",
      "タコス",
      "ミネラルウォーター",
      "チュロス"
    ],
    "ticket": "伝票",
    "empty": "商品をタップして会計に追加します。",
    "subtotal": "小計",
    "tax": "税 {rate}%",
    "total": "合計",
    "charge": "{total} を会計",
    "paid": "支払い済み",
    "newSale": "新しい会計",
    "add": "{item} を追加",
    "demo": "デモです。何も保存されません。"
  },
  "pricing": {
    "title": "料金",
    "intro": "無料ではじめて、スタッフ、商品数、店舗数が必要になったらアプリからアップグレードできます。",
    "soloTeam": "Solo はあなたひとりで、スタッフアカウントはありません。Team ではスタッフが自分のPINと役割でサインインでき、人数はプランの上限までです。",
    "perMonth": "月額 {price}",
    "team": "Team：月額 {price}",
    "free": "無料",
    "startFree": "無料ではじめる",
    "upgrade": "アプリでアップグレード",
    "freeNote": "Webアプリでアカウントを作成。カード登録は不要です。",
    "paidNote": "Webアプリにサインインし、プロフィールからアップグレードします。",
    "plans": [
      {
        "target": "ひとりで1つのカウンター：コーヒーカート、屋台、キオスク。",
        "features": [
          "商品25件、1店舗",
          "Web、Windows、Linux、Androidでレジ",
          "税と通貨を入れたレシート",
          "自分のZレポートと売上レポート",
          "メニューは端末に保存し、ご自身のGoogleドライブで同期"
        ]
      },
      {
        "target": "スタッフが少しいるキッチンカーやカフェ。",
        "features": [
          "商品100件、Teamならスタッフ3人まで",
          "メニューをクラウドで全端末に",
          "サイズやトッピングなどのオプション",
          "チップ、割引、分割払い",
          "テーブルと未会計の伝票"
        ]
      },
      {
        "target": "フルサービスのレストラン、バー、複数店舗のオーナー。",
        "features": [
          "商品250件、Teamならスタッフ100人まで",
          "最大25店舗、店舗切り替えと合算レポート",
          "キッチン表示",
          "店舗全体のレジ締め"
        ]
      }
    ]
  },
  "downloads": {
    "title": "ダウンロード",
    "intro": "MerchantGoはブラウザで使えます。レジ用のパソコンや、スマートフォン、タブレットにもインストールできます。",
    "checking": "確認中…",
    "comingSoon": "近日公開",
    "onGithub": "GitHubから入手",
    "release": "リリース {tag}",
    "desktopTitle": "デスクトップ版レジ",
    "desktopDesc": "レジ担当のパソコン用：レジ、未会計の伝票、レシート、1日の締めのZレポート。",
    "windows": "Windows インストーラー",
    "linux": "Linux（.deb）",
    "mobileTitle": "Android",
    "mobileDesc": "ホールやキッチンカーの窓口で使うスマートフォンとタブレット用。スタッフ交代時はPINでロックします。",
    "android": "Android アプリ（.apk）",
    "webTitle": "Webアプリ",
    "webDesc": "インストール不要：メニュー、スタッフ、テーブル、レポート、設定をどのブラウザでも。",
    "webLabel": "Webアプリを開く",
    "webNote": "常に最新",
    "warningTitle": "Windowsが警告することがあります",
    "disclaimer": "Windowsインストーラーにはまだコード署名がないため、SmartScreenの警告が表示されることがあります。「詳細情報」を選び、「実行」を押してください。"
  },
  "notFound": {
    "title": "ページが見つかりません",
    "body": "このアドレスに該当するページはありません。",
    "home": "ホームページへ"
  }
};
