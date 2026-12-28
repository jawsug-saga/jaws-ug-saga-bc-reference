// 日本語の原文 → 英訳。原文を変えたら、ここのキーも合わせて変える
const en: Record<string, string> = {
  // layout
  "AWS BuilderCards v2 初心者リファレンス":
    "AWS BuilderCards v2 Beginner's Reference",
  "AWS BuilderCards v2 初心者リファレンス - JAWS-UG佐賀":
    "AWS BuilderCards v2 Beginner's Reference by JAWS-UG Saga",
  "ホーム":
    "Home",
  "カード一覧":
    "Cards",
  "チートシート":
    "Cheat Sheet",
  "初心者ガイド":
    "Beginner's Guide",
  "拡張パック":
    "Expansions",
  "楽しみながら学べる AWS BuilderCards の遊び方、そして日本語化に込めた思い":
    "How to play AWS BuilderCards, and the story behind the Japanese edition (Japanese)",
  "AWS BuilderCards 2nd Edition 完全ガイド (Zenn)":
    "Complete guide to AWS BuilderCards 2nd Edition (Zenn, Japanese)",
  "AWS BuilderCards 2nd Edition の遊び方":
    "How to play AWS BuilderCards 2nd Edition (Japanese)",
  "JAWS-UG AWS BuilderCards 日本語化プロジェクト":
    "JAWS-UG AWS BuilderCards Japanese localization project",
  "メインメニュー":
    "Main menu",
  "ダークモード":
    "Dark mode",
  "ライト / ダークを切り替え":
    "Switch between light and dark",
  "メニュー":
    "Menu",
  "JAWS-UG 佐賀":
    "JAWS-UG Saga",
  "謝辞":
    "Acknowledgements",
  "AWS アイコンは AWS Architecture Icons を使用しています":
    "AWS icons are from AWS Architecture Icons",
  // index
  "初心者リファレンス":
    "Beginner's Reference",
  "カードの組み合わせに迷ったら、ここを見ればOK。":
    "Not sure which cards go together? Start here.",
  "36種・143枚のカードを使いこなして、アーキテクチャを組み立てよう。":
    "Get to know the cards and build your architecture.",
  "全36サービス":
    "36 services",
  "143枚":
    "143 cards",
  "10カテゴリ":
    "10 categories",
  "全カード一覧":
    "All Cards",
  "36サービスカードをカテゴリ別に一覧。枚数とコストカードを確認。":
    "All 36 service cards by category, with card counts and cost cards marked.",
  "迷ったらこの組み合わせ。EC2・Lambda・S3を中心としたコンボ集。":
    "Go-to combinations built around EC2, Lambda, and S3.",
  "公式ルールに沿った手番の流れと、最初のゲームで役立つ戦略をまとめて解説。":
    "How a turn works under the official rules, plus strategy for your first game.",
  "Security / Resilience / Generative AI など、基本セットに追加して遊べる拡張パックの概要。":
    "An overview of the expansions you can add to the base game, including Security, Resilience, and Generative AI.",
  "BuilderCards v2 とは？":
    "What is BuilderCards v2?",
  "AWS BuilderCards は、AWSサービスの組み合わせを学べるカードゲームです。サービスカードを集めてアーキテクチャを組み、生み出したクレジットで Well-Architected カードを獲得してポイントを競います。":
    "AWS BuilderCards is a card game that teaches you how AWS services fit together. Collect service cards, build architectures, and use the credits they generate to acquire Well-Architected cards, which are worth points.",
  "デッキは3種類のカードで構成されています：":
    "The game uses three types of cards:",
  "Starter カード":
    "Starter cards",
  "40枚":
    "40",
  "各プレイヤーの初期デッキ":
    "Each player's starting deck",
  "Builder カード":
    "Builder cards",
  "91枚":
    "91",
  "サービスカード（メインのデッキ）":
    "Service cards (the main deck)",
  "Well-Architected カード":
    "Well-Architected cards",
  "12枚":
    "12",
  "勝敗を決めるポイント":
    "The points that decide the winner",
  // cards page
  "36サービス・合計{n}枚のBuilderカードをカテゴリ別に表示":
    "36 services and {n} Builder cards, grouped by category",
  "デッキ構成":
    "Deck composition",
  "合計 143枚（Starterは各プレイヤーに10枚ずつ）":
    "143 cards in total (each player gets 10 Starter cards)",
  "Builder + WA = 103枚が共通のカード":
    "Builder + WA = 103 shared cards",
  "★ = コストカード（獲得にクレジットが必要）":
    "★ = Cost card (you pay credits to acquire it)",
  "({n}サービス)":
    "(services: {n})",
  "コストカード":
    "Cost card",
  "{n}枚":
    "{n} cards",
  "コンピューティング":
    "Compute",
  "ストレージ":
    "Storage",
  "データベース":
    "Database",
  "ネットワーク":
    "Networking",
  "アプリケーション統合":
    "Application Integration",
  "分析":
    "Analytics",
  "管理・ガバナンス":
    "Management & Governance",
  "セキュリティ":
    "Security",
  "開発者ツール":
    "Developer Tools",
  "クラウド財務管理":
    "Cloud Financial Management",
  "仮想サーバー。OS やミドルウェアを自由に選べる汎用コンピューティング基盤。スケールアウトや冗長構成の軸になる。":
    "Virtual servers. General-purpose compute where you choose the OS and middleware. The core of scale-out and redundant designs.",
  "サーバーレスの関数実行環境。イベント駆動で動き、使った分だけ課金。API や非同期処理に最適。":
    "Serverless functions. Event-driven and billed only for what you use. Ideal for APIs and asynchronous processing.",
  "サーバーレスのコンテナ実行環境。EC2 インスタンスの管理不要で、コンテナだけに集中できる。":
    "Serverless compute for containers. No EC2 instances to manage, so you can focus on the containers.",
  "AWS ネイティブのコンテナオーケストレーション。Docker コンテナのデプロイ・管理・スケールを行う。":
    "AWS-native container orchestration. Deploys, manages, and scales Docker containers.",
  "マネージド Kubernetes サービス。K8s エコシステムをそのまま使いたい場合に選択する。":
    "Managed Kubernetes. Choose it when you want to use the Kubernetes ecosystem as is.",
  "EC2 の台数を負荷に応じて自動増減。ELB と組み合わせることで高可用性を実現する。":
    "Adds and removes EC2 instances automatically as load changes. Pair it with ELB for high availability.",
  "サードパーティ製ソフトウェアを簡単に検索・購入・デプロイできるオンラインストア。":
    "An online store for finding, buying, and deploying third-party software.",
  "オブジェクトストレージ。容量無制限で高耐久。静的サイトホスティングやデータレイクの基盤に使える。":
    "Object storage with virtually unlimited capacity and high durability. A foundation for static sites and data lakes.",
  "マネージド NFS ファイルシステム。複数の EC2 から同時にマウントして共有できる。":
    "A managed NFS file system that many EC2 instances can mount and share at once.",
  "フルマネージド NoSQL データベース。ミリ秒レベルのレイテンシで、どんなスケールでも一貫した性能を発揮する。":
    "A fully managed NoSQL database with consistent, millisecond-level latency at any scale.",
  "マネージドリレーショナル DB。MySQL, PostgreSQL 等に対応。バックアップやパッチ適用を自動化。":
    "A managed relational database for MySQL, PostgreSQL, and more. Automates backups and patching.",
  "AWS 独自の高性能リレーショナル DB。MySQL/PostgreSQL 互換で、標準の最大5倍のスループット。":
    "AWS's own high-performance relational database. Compatible with MySQL and PostgreSQL, with up to 5x the standard throughput.",
  "インメモリキャッシュサービス（Redis / Memcached）。DB の前段に置いてレスポンスを高速化する。":
    "An in-memory cache (Redis / Memcached). Put it in front of a database to speed up responses.",
  "Pub/Sub 型メッセージング。1つのメッセージを複数の宛先（Lambda, SQS, メール等）へ同時配信できる。":
    "Pub/sub messaging. Delivers one message to many destinations at once, such as Lambda, SQS, and email.",
  "フルマネージドメッセージキュー。システム間を疎結合にし、非同期処理や負荷平準化を実現する。":
    "A fully managed message queue. Decouples systems, enables asynchronous processing, and smooths out load.",
  "サーバーレスイベントバス。スケジュール実行やイベントルーティングの起点として使う。":
    "A serverless event bus. The starting point for scheduled jobs and event routing.",
  "サーバーレスワークフロー。複数の Lambda や AWS サービスを順序立てて実行・分岐・並列処理できる。":
    "Serverless workflows. Runs Lambda functions and other AWS services in sequence, in branches, or in parallel.",
  "API の作成・公開・管理を行うフルマネージドサービス。Lambda と組み合わせてサーバーレス API を構築。":
    "A fully managed service for creating, publishing, and managing APIs. Combine it with Lambda to build a serverless API.",
  "スケーラブルな DNS サービス。ドメイン登録からヘルスチェック・ルーティングまで一括管理。":
    "Scalable DNS. Handles everything from domain registration to health checks and routing.",
  "仮想ネットワーク。サブネット、ルートテーブル、セキュリティグループで AWS リソースを論理的に隔離する。":
    "A virtual network. Isolates AWS resources with subnets, route tables, and security groups.",
  "負荷分散サービス。受信トラフィックを複数のターゲットに分散し、高可用性を実現する。":
    "Load balancing. Spreads incoming traffic across multiple targets for high availability.",
  "グローバル CDN。世界中のエッジロケーションからコンテンツを低レイテンシで配信する。":
    "A global CDN. Delivers content with low latency from edge locations around the world.",
  "リアルタイムストリーミングデータの収集・処理基盤。ログ、IoT、クリックストリーム等を即時処理。":
    "Collects and processes streaming data in real time, such as logs, IoT data, and clickstreams.",
  "ストリーミングデータを S3, Redshift 等へ自動配信。ETL 処理も組み込める。":
    "Delivers streaming data to S3, Redshift, and other destinations automatically. Can include ETL steps.",
  "ペタバイト規模のデータウェアハウス。大量データの集計・分析を高速 SQL で実行する。":
    "A petabyte-scale data warehouse. Runs fast SQL aggregation and analysis on large datasets.",
  "S3 上のデータを直接 SQL で分析できるサーバーレスクエリサービス。インフラ管理不要。":
    "A serverless query service that analyzes data in S3 directly with SQL. No infrastructure to manage.",
  "ログ分析・全文検索・ダッシュボード可視化を行うマネージド検索サービス。":
    "A managed search service for log analytics, full-text search, and dashboards.",
  "AWS API コールを記録する監査ログサービス。誰が何をいつ行ったかを追跡できる。":
    "Audit logs of AWS API calls. Tracks who did what, and when.",
  "モニタリング・ログ・アラームの統合サービス。リソースの状態を可視化し、異常を検知する。":
    "Monitoring, logs, and alarms in one service. Shows the state of your resources and detects anomalies.",
  "EC2 やオンプレサーバーの運用管理ツール群。パッチ適用、コマンド実行、構成管理を一元化。":
    "Operations tools for EC2 and on-premises servers. Centralizes patching, command execution, and configuration management.",
  "テンプレートで AWS リソースをコード化。インフラを宣言的に定義し、再現可能にデプロイする。":
    "Defines AWS resources as code in templates. Declare your infrastructure and deploy it repeatably.",
  "アーキテクチャのベストプラクティスに基づくレビューツール。改善ポイントを可視化する。":
    "Reviews your architecture against best practices and shows what to improve.",
  "AWS 利用コストの可視化・分析・最適化ツール。予算管理やコスト配分タグで費用を管理する。":
    "Tools to see, analyze, and optimize AWS costs. Manage spending with budgets and cost allocation tags.",
  "複数 AWS アカウントへのシングルサインオン(SSO)を提供。ユーザーとアクセス権限を一元管理する。":
    "Single sign-on (SSO) to multiple AWS accounts. Manages users and permissions in one place.",
  "TypeScript や Python 等のプログラミング言語でインフラを定義する IaC フレームワーク。":
    "An IaC framework for defining infrastructure in languages such as TypeScript and Python.",
  "ソフトウェア開発の統合サービス。リポジトリ、CI/CD、Issue 管理、開発環境を一箇所に集約。":
    "A unified software development service. Repositories, CI/CD, issue tracking, and dev environments in one place.",
  // cheatsheet
  "迷ったらこの組み合わせ":
    "When in doubt, try these combos",
  "軸カード3枚から考える ─ EC2（8枚）・Lambda（6枚）・S3（4枚）を中心に":
    "Start from three hub cards: EC2 (8 cards), Lambda (6), and S3 (4)",
  "最多。堅実に積む軸":
    "the most copies; a solid base",
  "相手を選ばない万能軸":
    "versatile; pairs with almost anything",
  "何にでも繋がる受け皿":
    "connects to everything",
  "仮想サーバー。「サーバーに何を足すと強くなるか」で考える":
    "Virtual servers. Ask: what would make this server stronger?",
  "負荷分散＋自動増減。EC2の王道強化セット":
    "Load balancing plus auto scaling. The classic EC2 upgrade",
  "アプリサーバー＋DBの基本2層構成":
    "The basic two tiers: app server and database",
  "複数EC2で同じファイルを共有。水平スケール時の定番":
    "Share files across EC2 instances. Standard when scaling out",
  "DBの手前にキャッシュを置いて高速化":
    "Put a cache in front of the database for speed",
  "ネットワークに収容し、SSHレスで安全に運用":
    "Place it in a network and operate it safely without SSH",
  "イベントで動く関数。「何をきっかけに動くか」で考える":
    "Event-driven functions. Ask: what triggers it?",
  "サーバーレスAPIの黄金トリオ":
    "The golden trio for serverless APIs",
  "アップロードをトリガーに自動処理（サムネイル生成など）":
    "Process files automatically on upload, such as creating thumbnails",
  "キューから受けて処理、結果を通知。疎結合の基本":
    "Take work from a queue, then notify the result. Decoupling basics",
  "スケジュール実行・イベントルーティングの起点":
    "The starting point for schedules and event routing",
  "複数のLambdaをワークフローとして束ねる":
    "Tie multiple Lambda functions into a workflow",
  "ストリームデータをリアルタイム処理":
    "Process streaming data in real time",
  "オブジェクトストレージ。「データの置き場所」として繋ぐ":
    "Object storage. Connect it as the place where data lives",
  "静的サイト配信の最小構成。まずはこの2枚から":
    "The smallest static site setup. Start with these two",
  "S3上のデータをSQLで直接分析":
    "Analyze data in S3 directly with SQL",
  "ストリームをS3へ自動配信してデータレイク化":
    "Deliver streams to S3 to build a data lake",
  "溜めたデータをDWH分析・全文検索へ展開":
    "Use stored data for warehouse analytics and full-text search",
  "監査ログの保存先＋監視。どの構成にも後乗せ可":
    "Audit log storage plus monitoring. Add it to any design",
  "🏗️ 定番アーキテクチャ 5構成":
    "🏗️ Five classic architectures",
  "この並びを目指せば迷わない ─ 左から右へトラフィックが流れるイメージ":
    "Aim for these lineups. Traffic flows from left to right",
  "静的サイト配信":
    "Static site",
  "最小構成でWebサイトを配信。S3に静的ファイルを置き、CloudFrontでCDN配信する。":
    "The smallest website setup. Store static files in S3 and deliver them through the CloudFront CDN.",
  "サーバーレスAPI":
    "Serverless API",
  "サーバー管理不要のAPI。リクエストに応じてLambdaが実行され、DynamoDBにデータを保存する。":
    "An API with no servers to manage. Lambda runs on each request and stores data in DynamoDB.",
  "スケーラブルWeb":
    "Scalable web app",
  "負荷に応じてスケールする王道Web構成。Route 53でDNS、ELBで負荷分散、EC2でアプリ実行。":
    "The classic web design that scales with load. Route 53 for DNS, ELB for load balancing, and EC2 to run the app.",
  "イベント駆動非同期":
    "Event-driven async",
  "イベントをトリガーに非同期処理。疎結合で障害に強い構成。":
    "Asynchronous processing triggered by events. Loosely coupled and resilient to failures.",
  "コンテナ実行":
    "Containers",
  "コンテナでアプリを実行。Fargateでサーバーレスにコンテナを動かし、Auroraでデータ永続化。":
    "Run your app in containers. Fargate runs them without servers, and Aurora stores the data.",
  "★ 補助カード（コストあり）":
    "★ Support cards (with a cost)",
  "構成に後乗せして価値を高める。獲得にはクレジットが必要なぶん、強い効果を持つ上級枠。":
    "Add these to a design to raise its value. They cost credits to acquire, but their effects are strong.",
  "★2枚":
    "★ 2 cards",
  "★3枚":
    "★ 3 cards",
  "EC2の台数を自動で増減。ELBとセットで真価を発揮":
    "Scales EC2 automatically. At its best together with ELB",
  "SSHレスで安全に運用管理。EC2系構成の運用強化と相性◎":
    "Safe operations without SSH. Great for strengthening EC2 designs",
  "Well-Architectedカード（勝利点）獲得を見据えた終盤の一手":
    "A late-game move with Well-Architected cards (victory points) in mind",
  "コスト最適化。クレジット面を支える":
    "Cost optimization. Supports your credits",
  "IaC。どの構成にも合わせやすい汎用枠":
    "IaC. A flexible card that fits any design",
  "テンプレートで構成をコード化。どの構成にも合う":
    "Turns designs into code with templates. Fits any design",
  // expansions
  "AWS BuilderCards v2 の拡張パック（Security / Resilience / Generative AI / Builder's Galore / Frugal Architect）の概要":
    "An overview of the AWS BuilderCards v2 expansions: Security, Resilience, Generative AI, Builder's Galore, and Frugal Architect",
  "基本セットに追加して遊べる拡張パックの概要":
    "An overview of the expansions you can add to the base game",
  "⚠️ 拡張パックには公式のカードリストが公開されていないものが多く、このページは公開されている記事や実物のカードをもとにまとめています。内容は変わる場合があるため、最新の情報は各出典を確認してください。拡張パックのカードは「カード一覧」ページには含めていません。":
    "⚠️ Many expansions have no official public card list, so this page is based on published articles and physical cards. Details may change, so check each source for the latest information. Expansion cards are not included on the Cards page.",
  "🚧 Security のイベントカードと、Resilience・Generative AI・Frugal Architect のカード一覧は準備中です。情報が確認でき次第追加します。":
    "🚧 The Security event cards and the card lists for Resilience, Generative AI, and Frugal Architect are still in progress. We will add them once the details are confirmed.",
  "ネットワーク・インフラ":
    "Network and infrastructure",
  "アプリケーション・ランタイム":
    "Applications and runtime",
  "データ・データベース":
    "Data and databases",
  "ID・アクセス管理":
    "Identity and access management",
  "無料":
    "Free",
  "コスト 1":
    "Cost 1",
  "コスト 3":
    "Cost 3",
  "（{n} 枚）":
    "({n} cards)",
  "AWS BuilderCards セキュリティ拡張パック ポケットガイド (Qiita)":
    "AWS BuilderCards Security Expansion Pack pocket guide (Qiita, Japanese)",
  "セキュリティ拡張パックのルール解説（USiZE テックブログ）":
    "Security Expansion Pack rules explained (USiZE Tech Blog, Japanese)",
  "日本語ルールブック（JAWS-UG Chiba 作成）":
    "Japanese rulebook (by JAWS-UG Chiba)",
  "Amazon.co.uk 商品ページ":
    "Amazon.co.uk product page",
  "公式ページ（AWS GameTech）":
    "Official page (AWS GameTech)",
  "ルール PDF":
    "Rules PDF",
  "基本セットのルール PDF":
    "Base game rules PDF",
  "Generative AI add-on のまとめ（DevelopersIO）":
    "Generative AI add-on summary (DevelopersIO, Japanese)",
  "全員で 1 つのチームとしてアーキテクチャを組む協力型ルール。ラウンドの終わりごとにカオスイベントが起き、後半ほど難しくなる。全イベントを解決したときの Resilience ポイントがチームのスコアになる。":
    "A cooperative mode where everyone builds one architecture as a team. A chaos event strikes at the end of each round, and they get harder as you go. Your Resilience points once all events are resolved are the team's score.",
  "単体では遊べない。2nd Edition の基本セットが必要（Well-Architected カードは使わない）":
    "Not playable on its own. Requires the 2nd Edition base game (Well-Architected cards are not used)",
  "全 70 枚：スケール 2、イベント 18（3 フェーズ × 6 枚）、キャラクター 4、AWS Managed Services 1、追加の Builder カード 45":
    "70 cards: 2 scale, 18 event (3 phases × 6), 4 character, 1 AWS Managed Services, and 45 additional Builder cards",
  "キャラクターは Architect / Developer / Operations Engineer / IT Manager の 4 人で、それぞれ固有の能力を持つ":
    "Four characters, each with a unique ability: Architect, Developer, Operations Engineer, and IT Manager",
  "カオスイベントの例として Elastic Disaster Recovery・ECS・EKS が登場する":
    "Example chaos events feature Elastic Disaster Recovery, ECS, and EKS",
  "re:Invent 2023 のブースで配布。ルール PDF は公式サイトから入手できる":
    "Given out at the re:Invent 2023 booth. The rules PDF is on the official site",
  "生成 AI と AWS アーキテクチャの関係を学ぶためのアドオン。BuilderCards 50 枚と Mission カードが入っている。Mission カードの QR コードからベストプラクティスやソリューションのページを開ける。":
    "An add-on for learning how generative AI fits into AWS architectures. Contains 50 BuilderCards plus Mission cards, whose QR codes open best-practice and solution pages.",
  "追加ルールはなく、カードを基本セットに混ぜて遊ぶ":
    "No extra rules. Just mix the cards into the base game",
  "Builder カードは Amazon Q 8 枚、Amazon SageMaker 8 枚、Amazon Bedrock 6 枚など":
    "Builder cards include 8 Amazon Q, 8 Amazon SageMaker, and 6 Amazon Bedrock",
  "Mission カードは #1〜#10。使うかどうかは任意で、達成するとボーナスポイントが入る":
    "Mission cards #1 to #10. They are optional and give bonus points when completed",
  "空白の BuilderCards 5 枚と空白の Mission カード 2 枚が付属":
    "Comes with 5 blank BuilderCards and 2 blank Mission cards",
  "re:Invent 2024 のブースで配布":
    "Given out at the re:Invent 2024 booth",
  "AWS ブログは 2nd Edition 向けと書いているが、1st Edition 向けとする記事もある":
    "The AWS blog says it is for the 2nd Edition, but some articles say the 1st Edition",
  "コストを抑えながらアーキテクチャをスケールさせることに挑戦する拡張。re:Invent 2026 の AWS Builder Loft で、デジタル版の BuilderCards とともに先行体験として紹介された。":
    "An expansion about scaling an architecture while keeping costs down. It was previewed with the digital version of BuilderCards at the AWS Builder Loft at re:Invent 2026.",
  "カード構成・ルール・入手方法は確認できていない":
    "We have not been able to confirm its contents, rules, or availability",
  "🛡️ Security Expansion Pack（セキュリティ拡張パック）":
    "🛡️ Security Expansion Pack",
  "re:Invent 2025 で初公開 / 日本語ルールブックあり":
    "First shown at re:Invent 2025 / Japanese rulebook available",
  "Well-Architected フレームワークの「セキュリティの柱」がテーマです。ペットアクターが起こすセキュリティインシデントを、自分が組んだアーキテクチャで<strong>検知</strong>して<strong>対応</strong>します。":
    "Based on the Security pillar of the Well-Architected Framework. \"Pet actors\" cause security incidents, and you <strong>detect</strong> and <strong>respond</strong> to them with the architecture you have built.",
  "単体では遊べません":
    "Not playable on its own",
  "2nd Edition の基本セットと組み合わせて使います。":
    "You need the 2nd Edition base game.",
  "基本セットと組み合わせて使います。":
    "You need the base game.",
  "📦 内容物":
    "📦 Contents",
  "🧩 Builder カード 66 枚（18 種類）":
    "🧩 66 Builder cards (18 types)",
  "🃏 イベントカード 40 枚（ペットアクター 4 種 × 10 枚）":
    "🃏 40 event cards (4 pet actors × 10)",
  "💀 PWNED カード 10 枚":
    "💀 10 PWNED cards",
  "🎲 サイコロ 1 個":
    "🎲 1 die",
  "🗺️ プレイマット（コンソール、プレイヤーマット）":
    "🗺️ Play mats (console and player mats)",
  "🧩 Builder カード（66 枚）":
    "🧩 Builder cards (66)",
  "右上に「Security」のラベルが付いたカードです。獲得コストごとにまとめています。":
    "These cards have a \"Security\" label in the top right. They are grouped by the cost to acquire them.",
  "枚数は実物のカードと写真をもとに数えたもので、一部に推定を含みます。":
    "Counts are based on physical cards and photos, and some are estimates.",
  "🐾 ペットアクター（攻撃者）":
    "🐾 Pet actors (the attackers)",
  "🔄 セキュリティイベントの流れ":
    "🔄 How a security event works",
  "Well-Architected カードを獲得したら発生":
    "Triggered when you acquire a Well-Architected card",
  "購入フェーズで Well-Architected カードを獲得したときだけ、サイコロを振ってイベントカードを引く。":
    "Only when you acquire a Well-Architected card in the acquire phase, roll the die and draw an event card.",
  "DETECTION（検知）と RESPONSE（対応）を確認":
    "Check DETECTION and RESPONSE",
  "自分のアーキテクチャに条件のサービスがあるか確認する。箇条書きはどれか 1 つ（OR）、「+」は両方（AND）が必要。例：検知は CloudWatch、対応は EventBridge + Lambda。":
    "See whether your architecture has the required services. For bullet points you need any one (OR); for \"+\" you need both (AND). Example: CloudWatch to detect, EventBridge + Lambda to respond.",
  "IMPACT（結果）を適用":
    "Apply the IMPACT",
  "✅ 検知と対応の両方を満たす → 獲得をもう 1 回行える":
    "✅ Both detected and responded → acquire one more card",
  "⚠️ 片方だけ満たす → 次のターンの手札が 5 枚から 4 枚に減る":
    "⚠️ Only one of them → your next hand is 4 cards instead of 5",
  "❌ どちらも満たさない → PWNED カードを受け取る":
    "❌ Neither → take a PWNED card",
  "上記は代表的な例で、結果はカードごとに異なります。たとえば「猫を被ったニャンPT攻撃」では、両方満たすと次のターンを 6 枚で開始、片方だけなら影響なし、どちらも満たさないと PWNED カード 1 枚です。実際の結果はイベントカードの IMPACT 欄に従ってください。":
    "These are typical examples, and the result differs by card. On one Inside Cat card, for instance, meeting both starts your next turn with 6 cards, meeting one has no effect, and meeting neither gives you 1 PWNED card. Always follow the IMPACT section on the event card.",
  "🏆 勝利条件":
    "🏆 How to win",
  "Well-Architected カードのポイント合計から PWNED カードの枚数（1 枚につき 1 点）を引いた点数が最も高い人の勝ち。同点なら BuilderCards の枚数が多い人の勝ち。":
    "Add up your Well-Architected points and subtract 1 point for each PWNED card. The highest score wins. If tied, the player with more BuilderCards wins.",
  "💡 初心者向けヒント":
    "💡 Tip for beginners",
  "検知役の CloudWatch・CloudTrail、対応役の EventBridge・Lambda、守りの IAM・WAF・GuardDuty を意識して集めると、PWNED を受け取りにくくなります。":
    "To avoid PWNED cards, collect CloudWatch and CloudTrail for detection, EventBridge and Lambda for response, and IAM, WAF, and GuardDuty for defense.",
  "出典・参考":
    "Sources",
  "実物のカード（日本語版）":
    "Physical cards (Japanese edition)",
  "re:Invent 2025 で初公開 / 日本語の早見表あり":
    "First shown at re:Invent 2025 / Japanese quick reference included",
  "クラウドネイティブなアーキテクチャに焦点を当てた拡張です。オンプレミスのスターターカードを AWS サービスのスターターカードに差し替えて始めます。":
    "An expansion focused on cloud-native architectures. You replace the on-premises Starter cards with AWS service Starter cards.",
  "🃏 Builder カード（9 枚）":
    "🃏 Builder cards (9)",
  "🎴 スターターカード（40 枚 = 10 枚 × 4 人分）":
    "🎴 Starter cards (40 = 10 cards × 4 players)",
  "1 人分の内訳":
    "Cards per player",
  "🏆 Well-Architected カード（5 枚）":
    "🏆 Well-Architected cards (5)",
  "14 ポイントで獲得でき、<strong>6 ポイント</strong>が得られます。":
    "Each costs 14 to acquire and is worth <strong>6 points</strong>.",
  "このほかに、早見表が 1 枚入っています。":
    "One quick reference card is also included.",
  "🔧 準備":
    "🔧 Setup",
  "基本セットのスターターカードをすべて取り除く":
    "Remove all Starter cards of the base game",
  "各プレイヤーに、上記のスターターカードを 10 枚ずつ配る":
    "Give each player 10 of the Starter cards listed above",
  "1 ポイントの Well-Architected カードを取り除き、6 ポイントの Well-Architected カードを追加する":
    "Remove the 1-point Well-Architected cards and add the 6-point ones",
  "残りの BuilderCards を、基本セットの BuilderCards と合わせてシャッフルする":
    "Shuffle the remaining BuilderCards together with those of the base game",
  "📝 ルールの変更点":
    "📝 Rule changes",
  "スターターカードは退役できません。Console 上の BuilderCards は、ルールブックの上級ルールに従って退役できます。":
    "Starter cards cannot be retired. BuilderCards on the Console can be retired under the advanced rules in the rulebook.",
  "実物のカードと付属の早見表（日本語版）":
    "Physical cards and the included quick reference (Japanese edition)",
  "その他の拡張パック":
    "Other expansions",
  "出典":
    "Sources",
  "🎁 入手方法":
    "🎁 How to get them",
  "拡張パックは主に AWS re:Invent などのイベントで配布されています。Amazon.co.uk には Builder's Galore の商品ページがあります。Amazon.co.jp での取り扱いは確認できていないため、最新の状況は販売ページで確認してください。":
    "Expansions are mainly given out at events such as AWS re:Invent. Amazon.co.uk has a product page for Builder's Galore. We have not confirmed availability on Amazon.co.jp, so check the store page for the latest status.",
  "日本では JAWS-UG の BuilderCards ワークショップで遊べることがあります。":
    "In Japan, you can sometimes play at JAWS-UG BuilderCards workshops.",
  "JAWS-UG イベントカレンダー":
    "JAWS-UG event calendar",
  "カード本体の印刷用データは公開されていません。ルール PDF は公式サイトからダウンロードできます。":
    "Print files for the cards are not public. You can download the rules PDFs from the official site.",
  "ログを自動で集めて関連づけ、セキュリティ上の問題の原因や影響範囲を調査しやすくする。":
    "Collects and links log data automatically, making it easier to investigate the cause and scope of security issues.",
  "AWS のログや通信を継続的に分析し、不正アクセスやマルウェアなどの脅威を検出する。":
    "Continuously analyzes AWS logs and network activity to detect threats such as unauthorized access and malware.",
  "EC2、コンテナイメージ、Lambda の脆弱性や意図しないネットワーク公開を自動で検査する。":
    "Automatically scans EC2, container images, and Lambda for vulnerabilities and unintended network exposure.",
  "AWS リソースの設定変更を記録し、ルールに沿っているかを継続的に評価する。":
    "Records configuration changes to AWS resources and continuously checks them against your rules.",
  "AWS 上で使えるマネージド Microsoft Active Directory。既存のユーザー管理やドメイン参加を引き継げる。":
    "Managed Microsoft Active Directory on AWS. Keeps your existing user management and domain joins working.",
  "誰がどの AWS リソースに何をできるかを制御する。ユーザー、ロール、ポリシーで権限を管理する。":
    "Controls who can do what on which AWS resources, using users, roles, and policies.",
  "データの暗号化に使う鍵を作成・管理する。多くの AWS サービスと連携して保存データを暗号化できる。":
    "Creates and manages encryption keys. Works with many AWS services to encrypt data at rest.",
  "VPC の通信を検査し、不正な通信を遮断するマネージドファイアウォール。":
    "A managed firewall that inspects VPC traffic and blocks unwanted connections.",
  "複数の AWS アカウントを一元管理する。組織全体に権限の上限を設定し、請求もまとめられる。":
    "Manages multiple AWS accounts centrally. Sets permission limits across the organization and consolidates billing.",
  "パスワードや API キーを安全に保管する。自動ローテーションで定期的に更新できる。":
    "Stores passwords and API keys securely, and can rotate them automatically.",
  "複数のセキュリティサービスの検出結果を集約し、優先して対応すべき問題を見つけやすくする。":
    "Brings together findings from multiple security services so you can see which issues to fix first.",
  "DDoS 攻撃への高度な保護を提供する有料サービス。専門チームの支援も受けられる。":
    "A paid service with advanced protection against DDoS attacks, including help from a specialist team.",
  "Web アプリへのリクエストを検査し、SQL インジェクションやクロスサイトスクリプティングなどの攻撃を防ぐ。":
    "Inspects requests to web apps and blocks attacks such as SQL injection and cross-site scripting.",
  // guide
  "AWS BuilderCards 2nd Edition の準備、手番の流れ、最初のゲームで役立つ戦略を公式ルールに沿って解説":
    "Setup, turn flow, and first-game strategy for AWS BuilderCards 2nd Edition, based on the official rules",
  "初めて遊ぶ人向けに、公式ルールに沿って準備から戦略までをまとめました":
    "Everything from setup to strategy for first-time players, based on the official rules",
  "🎮 どんなゲーム？":
    "🎮 What kind of game is it?",
  "AWS サービスのカードを集めて自分のデッキを育てる、デッキ構築型のカードゲームです。カードを組み合わせてクレジットを生み出し、Well-Architected カードを獲得します。Well-Architected カードがすべてなくなったら終了で、合計ポイントが最も多い人の勝ちです。":
    "It is a deckbuilding game where you collect AWS service cards to grow your own deck. Combine cards to generate credits, then use them to acquire Well-Architected cards. The game ends when all Well-Architected cards are gone, and the player with the most points wins.",
  "👥 プレイヤー：2〜4人":
    "👥 Players: 2–4",
  "⏱️ プレイ時間：20〜30分":
    "⏱️ Play time: 20–30 minutes",
  "🃏 カード総数：143枚":
    "🃏 Cards: 143",
  "🎯 目的：Well-Architected ポイントを最も多く集める":
    "🎯 Goal: collect the most Well-Architected points",
  "🃏 カードは3種類":
    "🃏 The three card types",
  "Starter カード（40枚 = 10枚 × 4色）":
    "Starter cards (40 = 10 cards × 4 colors)",
  "最初から持っているオンプレミスのカード。Virtual Machine や Bare Metal Host など。AWS のカードが増えてきたら、退役させてデッキから減らしていく。":
    "The on-premises cards you start with, such as Virtual Machine and Bare Metal Host. As you collect AWS cards, retire these to thin your deck.",
  "Builder カード（91枚・36種）":
    "Builder cards (91 cards, 36 types)",
  "AWS サービスのカード。無料のカードと、獲得にクレジットが必要なコストカード（★）がある。並べて出すとアーキテクチャになり、クレジットや追加効果を生む。":
    "AWS service cards. Some are free, and cost cards (★) take credits to acquire. Played side by side they form an architecture, which gives credits and extra effects.",
  "Well-Architected カード（12枚）":
    "Well-Architected cards (12)",
  "勝敗を決めるポイント。1 ポイント（3 クレジット）が 7 枚、3 ポイント（8 クレジット）が 5 枚。1 ポイントの山がなくなると、3 ポイントのカードを獲得できるようになる。":
    "The points that decide the winner. There are seven 1-point cards (3 credits each) and five 3-point cards (8 credits each). The 3-point cards become available once the 1-point cards are gone.",
  "公式ルールには Mission カードもありますが、使うかどうかは任意です。初めて遊ぶときは、なしで始めるのがおすすめです。":
    "The official rules also include Mission cards, but they are optional. We recommend leaving them out of your first game.",
  "⚙️ 準備":
    "⚙️ Setup",
  "各プレイヤーが色を 1 つ選び、その色の Starter カード 10 枚を受け取る":
    "Each player picks a color and takes the 10 Starter cards of that color",
  "Well-Architected カードを人数に合わせて減らす。右上の人数アイコンを見て、2 人なら「2」だけ、3 人なら「2」と「3」、4 人なら全部を使う":
    "Reduce the Well-Architected cards to match the player count, using the icon in the top right: \"2\" only for 2 players, \"2\" and \"3\" for 3 players, and all of them for 4 players",
  "Well-Architected カードは、1 ポイントを上、3 ポイントを下にして表向きに重ねる":
    "Stack the Well-Architected cards face up, with the 1-point cards on top of the 3-point cards",
  "Builder カードを無料とコストありに分け、それぞれシャッフルして山札にする":
    "Split the Builder cards into free cards and cost cards, then shuffle each into its own pile",
  "無料の山から 4 種類、コストありの山から 1 種類を表向きに並べる。これが「コンソール」。同じカードが出たら重ねて、5 種類そろうまで引く":
    "Lay out 4 different cards from the free pile and 1 from the cost pile, face up. This is the Console. Stack duplicates and keep drawing until you have 5 different cards",
  "各自の 10 枚をシャッフルして裏向きの山札（リソース）にし、5 枚引いて手札にする":
    "Each player shuffles their 10 cards into a face-down draw pile (Resources) and draws 5 as their hand",
  "最初の人を決める。公式のおすすめは「AWS 認定の数が一番少ない人」。そこから時計回りに進む":
    "Decide who goes first. The official suggestion is the player with the fewest AWS certifications. Play goes clockwise",
  "💡 日本の解説記事では、始める前に各自が無料のカードを 2 枚ずつ選び、12 枚のデッキで始める方法も紹介されています。公式ルール PDF にはない手順なので、全員で決めてから始めましょう。":
    "💡 Some Japanese guides have each player pick 2 free cards before the game and start with a 12-card deck. This step is not in the official rules PDF, so agree on it together before you start.",
  "🔄 手番は3つのフェーズ":
    "🔄 A turn has three phases",
  "ビルド（カードを出す）":
    "Build (play cards)",
  "最初に手札 5 枚を確認する。Builder カードが Starter カードより多ければ、Starter カードを 1 枚退役できる（任意）":
    "First check your 5-card hand. If you have more Builder cards than Starter cards, you may retire 1 Starter card",
  "手札のカードを場に出す。1 枚だけでもよく、組み合わせてアーキテクチャにすると追加効果が出る":
    "Play cards from your hand. Single cards are fine, but combining them into an architecture gives extra effects",
  "「カードを 1 枚引く」効果はすぐに使う。引いたカードも続けて出せる":
    "Use \"draw a card\" effects right away. You can play the cards you draw too",
  "出したカードと効果のクレジットを合計する":
    "Add up the credits from your cards and effects",
  "獲得（カードを 1 枚選ぶ）":
    "Acquire (choose one card)",
  "獲得できるのは 1 手番に 1 枚。無料のカード、コストカード、Well-Architected カードのどれかを選ぶ":
    "You acquire 1 card per turn: a free card, a cost card, or a Well-Architected card",
  "「追加の獲得」効果があれば、その分だけ多く獲得できる":
    "\"Additional cloud adoption\" effects let you acquire that many more",
  "無料のカードは、コンソールの代わりに山札から裏向きのまま取ってもよい。ただし選び直しはできない":
    "Instead of a free card from the Console, you may take one blind from the free pile, but you cannot put it back",
  "Builder カードは捨て札に、Well-Architected カードは自分のポイント置き場に置く。空いたコンソールはすぐに補充する":
    "Builder cards go to your discard pile, and Well-Architected cards go to your own points pile. Refill empty Console slots right away",
  "終了（手札を入れ替える）":
    "End (get a new hand)",
  "出したカードと残った手札を、すべて捨て札に置く":
    "Put all played cards and the rest of your hand in your discard pile",
  "山札から 5 枚引く。足りなくなったら、捨て札をシャッフルして新しい山札にする":
    "Draw 5 cards. If the draw pile runs out, shuffle your discard pile to make a new one",
  "🧮 クレジットの数え方":
    "🧮 Counting credits",
  "CloudFront と S3 を組み合わせて出した場合の例です。":
    "Here is what you get for playing CloudFront and S3 as a combination.",
  "4 クレジット ＋ カードを 1 枚引く":
    "4 credits + draw a card",
  "引いたカードもこの手番で出せます。たとえば EC2 を引いて出せば、さらに 2 クレジット増えて合計 6 クレジットです。":
    "You can play the card you draw in the same turn. If you draw and play EC2, for example, you get 2 more credits for a total of 6.",
  "🏆 ゲームの終わりと勝敗":
    "🏆 Ending the game and winning",
  "最後の Well-Architected カードが獲得されたら、ゲーム終了":
    "The game ends when the last Well-Architected card is acquired",
  "Well-Architected ポイントの合計が最も多い人の勝ち":
    "The player with the most Well-Architected points wins",
  "同点なら、Builder カードの枚数が多い人の勝ち":
    "If tied, the player with more Builder cards wins",
  "💡 最初のゲームの進め方":
    "💡 A plan for your first game",
  "序盤：コンピューティングを集める":
    "Early: collect compute cards",
  "EC2・Lambda・ECS・EKS・Fargate は、多くのカードの組み合わせ相手になる。迷ったら枚数が多く、無料で 2 クレジットを生む EC2 から。カードを引ける効果も早めに取ると、手札が 5 枚より増えて組み合わせやすい。":
    "EC2, Lambda, ECS, EKS, and Fargate combine with many other cards. If unsure, start with EC2: it has the most copies, is free, and gives 2 credits. Cards that let you draw are also good early, because a hand of more than 5 cards is easier to combine.",
  "中盤：Starter を減らし、1 ポイントを取る":
    "Middle: retire Starters and take 1-point cards",
  "退役の条件を満たしたら、Starter カードを減らして強いカードが回ってくる回数を増やす。3 クレジットに届いたら、1 ポイントのカードも狙い始める。":
    "Whenever you are allowed to, retire a Starter card so your strong cards come up more often. Once you can reach 3 credits, start going for 1-point cards.",
  "終盤：8 クレジットで 3 ポイントを取り続ける":
    "Late: keep taking 3-point cards with 8 credits",
  "1 ポイントの山がなくなったら 3 ポイントの取り合いになる。毎手番 8 クレジットを出せるデッキを、それまでに作っておくのが理想。":
    "Once the 1-point cards are gone, everyone races for the 3-point cards. Ideally, your deck can produce 8 credits every turn by then.",
  "戦略は、プレイヤーによる攻略記事を参考にした一例です。公式の推奨ではありません。":
    "This strategy is one example based on a player's guide. It is not an official recommendation.",
  "⚠️ 間違えやすいポイント":
    "⚠️ Common mistakes",
  "クレジットが足りれば何枚でも獲得できる":
    "You can acquire as many cards as your credits allow",
  "1 手番に 1 枚。増やせるのは「追加の獲得」効果があるときだけ。":
    "You get 1 card per turn. Only \"additional cloud adoption\" effects raise that.",
  "コストカードは手番のたびにコストがかかる":
    "Cost cards cost credits every turn",
  "クレジットを払うのは獲得するときの 1 回だけ。":
    "You pay only once, when you acquire the card.",
  "Starter カードはいつでも退役できる":
    "You can retire Starter cards at any time",
  "手番の最初の手札 5 枚で、Builder カードのほうが多いときに 1 枚だけ。退役したら、その手番に必ず 1 枚以上獲得する。退役した分の手札は補充しない。":
    "Only 1 card, and only if your 5-card starting hand has more Builder cards than Starter cards. If you retire a card, you must acquire at least 1 card that turn. You do not draw a replacement.",
  "1 枚のカードを何枚とでも組み合わせられる":
    "One card can combine with any number of cards",
  "組み合わせは原則 1 対 1。「〜との組み合わせごとに」と書かれたカードだけ、複数と組み合わせられる。":
    "Combinations are normally one to one. Only cards that say \"for every combination with\" can combine with several.",
  "Well-Architected カードはデッキに混ざる":
    "Well-Architected cards go into your deck",
  "通常は自分のポイント置き場に置く。デッキに入れるのは、長く遊びたいときの選択ルール。":
    "They normally go to your own points pile. Putting them in your deck is an optional rule for a longer game.",
  "最後の 1 ポイントを何も考えずに取る":
    "Taking the last 1-point card without thinking",
  "取ると 3 ポイントの山が開き、次の人が先に狙える。次の人が 8 クレジットを出せそうか見てから決める。":
    "Taking it opens the 3-point cards, and the next player gets the first shot. Decide after judging whether they can reach 8 credits.",
  "公式ルール PDF（2nd Edition・2025年4月版・英語）":
    "Official rules PDF (2nd Edition, April 2025)",
  "公式 Builder's Guideline PDF（組み合わせの例・英語）":
    "Official Builder's Guideline PDF (combination examples)",
  "AWS BuilderCards 2nd Edition の遊び方（builders.flash・2025年9月）":
    "How to play AWS BuilderCards 2nd Edition (builders.flash, September 2025, Japanese)",
  "AWS BuilderCards (2nd Edition) ポケットガイド（Qiita・2026年3月更新）":
    "AWS BuilderCards (2nd Edition) pocket guide (Qiita, updated March 2026, Japanese)",
  "AWS BuilderCards 2nd Edition攻略（note・2026年8月追記）":
    "AWS BuilderCards 2nd Edition strategy (note, updated August 2026, Japanese)",
};

export default en;
