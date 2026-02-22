export type Language = 'en' | 'ja' | 'zh' | 'tet';

export const translations = {
  en: {
    heroTag: "Version 2.0 Live • Kaizen Cup Edition",
    heroTitle: "Collaboration,",
    heroTitleSpan: "Elevated.",
    heroDesc: "The official communication platform for the Kaizen Cup and professional work meetings. Experience high-fidelity video and real-time messaging built by Daniel Dionson.",
    loginMicrosoft: "Continue with Microsoft",
    loginGoogle: "Google",
    loginGuest: "Or continue as a guest (Demo Mode)",
    feature1Title: "Mobile First",
    feature1Desc: "Fully responsive PWA. Works seamlessly on iOS and Android.",
    feature2Title: "Secure by Design",
    feature2Desc: "Enterprise-grade encryption and Role-Based Access Control.",
    feature3Title: "Lightning Fast",
    feature3Desc: "Real-time message delivery and low-latency WebRTC video.",
    footerRights: "Kaizen Teams Inc. All rights reserved.",
    termsLink: "Terms & Conditions",
    privacyLink: "Privacy Policy",
    supportLink: "Support",
    navFeatures: "Features",
    navSecurity: "Security",
    navLogin: "Log in",
    navGetStarted: "Get Started",
    trustedBy: "Trusted by Kaizen Cup Teams",
    termsModalTitle: "Terms and Conditions",
    termsModalIntro: "Welcome to Kaizen Teams.",
    termsModalBody: "This application is architected and built by Daniel Dionson specifically for the Kaizen Cup ecosystem and professional work meetings.",
    termsModalClose: "Close",
    
    // Feature Modal
    featuresModalTitle: "Platform Capabilities",
    featRealtimeTitle: "Real-time Messaging",
    featRealtimeDesc: "Instant delivery with presence indicators and read receipts using Supabase Realtime.",
    featVideoTitle: "HD Video Conferencing",
    featVideoDesc: "Native WebRTC implementation supporting mesh networking for low-latency group calls.",
    featFileTitle: "Secure File Sharing",
    featFileDesc: "Drag-and-drop file sharing protected by Row Level Security policies.",
    featLangTitle: "Global Localization",
    featLangDesc: "Built-in support for English, Japanese, Chinese, and Tetum.",

    // Security Modal
    securityModalTitle: "Security Architecture",
    secEncryptionTitle: "End-to-End Encryption",
    secEncryptionDesc: "Data is encrypted in transit using TLS 1.3 and at rest using AES-256.",
    secRlsTitle: "Row Level Security (RLS)",
    secRlsDesc: "Database policies ensure users can only access data belonging to their specific teams and channels.",
    secAuthTitle: "Enterprise Authentication",
    secAuthDesc: "Integration with Azure AD and Google OAuth for robust identity management.",
    
    // Internal App
    activity: "Activity",
    chat: "Chat",
    teams: "Teams",
    calendar: "Calendar",
    settings: "Settings",
    signOut: "Sign Out",
    searchPlaceholder: "Search messages...",
    meetNow: "Meet Now",
    channels: "Channels",
    
    // Chat
    typeMessage: "Type a message...",
    pressEnter: "Press Enter to send",
    guestChatAlert: "Guest Mode: Please sign in to participate.",
    attachment: "Attachment",
    clickToView: "Click to view",

    // Activity
    activityFeed: "Activity Feed",
    mentionedYou: "mentioned you in",
    missedCall: "Missed call from",
    
    // Teams
    yourTeams: "Your Teams",
    createTeam: "Create Team",
    members: "Members",
    public: "Public",
    createNewTeam: "Create New Team",
    teamName: "Team Name",
    cancel: "Cancel",
    create: "Create",

    // Calendar
    calendarSchedule: "Calendar & Schedule",
    scheduleMeeting: "Schedule Meeting",
    noMeetings: "No upcoming meetings scheduled.",
    scheduleNewMeeting: "Schedule New Meeting",
    title: "Title",
    date: "Date",
    time: "Time",
    schedule: "Schedule",
    details: "Details",
    
    // Settings
    profile: "Profile",
    preferences: "Preferences",
    language: "Language",
    languageDesc: "Choose your preferred interface language",
    darkMode: "Dark Mode",
    darkModeDesc: "Switch between light and dark themes",
    about: "About",
    version: "Version",
    
    // Video Call
    joinNow: "Join now",
    customSetup: "Custom Setup",
    leave: "Leave",
    you: "You",
    me: "Me",
    preview: "Preview",
    
    // Alerts
    guestRestrictedTitle: "Guest Restricted",
    guestRestrictedBody: "This feature is available for registered users only. Please sign in or create an account to access video calls, team creation, and scheduling.",
    dismiss: "Dismiss",
    signIn: "Sign In",
    
    // Meeting Setup
    startMeeting: "Start a Meeting",
    meetingNamePlaceholder: "Meeting Name",
    instantMeeting: "Instant Meeting",
    instantMeetingDesc: "Generate a unique ID and start talking instantly.",
    hardwareNote: "Hardware Setup Note",
    hardwareDesc: "Kaizen Teams optimized your setup, but we noticed the following inputs are not available:"
  },
  ja: {
    heroTag: "バージョン2.0 公開 • Kaizen Cup エディション",
    heroTitle: "コラボレーションを、",
    heroTitleSpan: "高みへ。",
    heroDesc: "Kaizen Cupおよびプロフェッショナルな会議のための公式コミュニケーションプラットフォーム。Daniel Dionsonによって構築された高忠実度のビデオとリアルタイムメッセージングを体験してください。",
    loginMicrosoft: "Microsoftで続行",
    loginGoogle: "Google",
    loginGuest: "ゲストとして続行（デモモード）",
    feature1Title: "モバイルファースト",
    feature1Desc: "完全レスポンシブなPWA。iOSとAndroidでシームレスに動作します。",
    feature2Title: "安全な設計",
    feature2Desc: "エンタープライズグレードの暗号化とロールベースのアクセス制御。",
    feature3Title: "超高速",
    feature3Desc: "リアルタイムのメッセージ配信と低遅延のWebRTCビデオ。",
    footerRights: "Kaizen Teams Inc. 無断複写・転載を禁じます。",
    termsLink: "利用規約",
    privacyLink: "プライバシーポリシー",
    supportLink: "サポート",
    navFeatures: "機能",
    navSecurity: "セキュリティ",
    navLogin: "ログイン",
    navGetStarted: "始める",
    trustedBy: "Kaizen Cup チームからの信頼",
    termsModalTitle: "利用規約",
    termsModalIntro: "Kaizen Teamsへようこそ。",
    termsModalBody: "このアプリケーションは、Kaizen Cupのエコシステムおよび業務会議のために、Daniel Dionsonによって設計・構築されました。",
    termsModalClose: "閉じる",

    // Feature Modal
    featuresModalTitle: "プラットフォーム機能",
    featRealtimeTitle: "リアルタイムメッセージング",
    featRealtimeDesc: "Supabase Realtimeを使用したプレゼンス表示と既読確認付きの即時配信。",
    featVideoTitle: "HDビデオ会議",
    featVideoDesc: "低遅延のグループ通話を実現するメッシュネットワーク対応のネイティブWebRTC実装。",
    featFileTitle: "安全なファイル共有",
    featFileDesc: "行レベルセキュリティ（RLS）ポリシーで保護されたドラッグ＆ドロップファイル共有。",
    featLangTitle: "グローバルローカリゼーション",
    featLangDesc: "英語、日本語、中国語、テトゥン語を標準サポート。",

    // Security Modal
    securityModalTitle: "セキュリティアーキテクチャ",
    secEncryptionTitle: "エンドツーエンド暗号化",
    secEncryptionDesc: "データはTLS 1.3を使用して転送中に暗号化され、保存時にはAES-256で暗号化されます。",
    secRlsTitle: "行レベルセキュリティ (RLS)",
    secRlsDesc: "データベースポリシーにより、ユーザーは特定のチームやチャンネルに属するデータのみにアクセスできます。",
    secAuthTitle: "エンタープライズ認証",
    secAuthDesc: "Azure ADおよびGoogle OAuthとの統合による堅牢なID管理。",

    // Internal App
    activity: "アクティビティ",
    chat: "チャット",
    teams: "チーム",
    calendar: "カレンダー",
    settings: "設定",
    signOut: "ログアウト",
    searchPlaceholder: "メッセージを検索...",
    meetNow: "今すぐ会議",
    channels: "チャンネル",
    
    // Chat
    typeMessage: "メッセージを入力...",
    pressEnter: "Enterで送信",
    guestChatAlert: "ゲストモード: チャットに参加するにはサインインしてください。",
    attachment: "添付ファイル",
    clickToView: "クリックして表示",

    // Activity
    activityFeed: "アクティビティフィード",
    mentionedYou: "さんがあなたにメンションしました: ",
    missedCall: "不在着信: ",
    
    // Teams
    yourTeams: "チーム一覧",
    createTeam: "チーム作成",
    members: "メンバー",
    public: "公開",
    createNewTeam: "新しいチームを作成",
    teamName: "チーム名",
    cancel: "キャンセル",
    create: "作成",

    // Calendar
    calendarSchedule: "カレンダーと予定",
    scheduleMeeting: "会議を予約",
    noMeetings: "予定されている会議はありません。",
    scheduleNewMeeting: "新しい会議を予約",
    title: "タイトル",
    date: "日付",
    time: "時間",
    schedule: "予約する",
    details: "詳細",
    
    // Settings
    profile: "プロフィール",
    preferences: "環境設定",
    language: "言語",
    languageDesc: "インターフェースの言語を選択",
    darkMode: "ダークモード",
    darkModeDesc: "ライトモードとダークモードの切り替え",
    about: "情報",
    version: "バージョン",
    
    // Video Call
    joinNow: "今すぐ参加",
    customSetup: "カスタム設定",
    leave: "退出",
    you: "あなた",
    me: "自分",
    preview: "プレビュー",
    
    // Alerts
    guestRestrictedTitle: "ゲスト制限",
    guestRestrictedBody: "この機能は登録ユーザーのみ利用可能です。ビデオ通話、チーム作成、スケジュール機能を利用するにはサインインしてください。",
    dismiss: "閉じる",
    signIn: "サインイン",
    
    // Meeting Setup
    startMeeting: "会議を開始",
    meetingNamePlaceholder: "会議名",
    instantMeeting: "インスタント会議",
    instantMeetingDesc: "固有IDを生成してすぐに通話を開始します。",
    hardwareNote: "ハードウェア設定",
    hardwareDesc: "セットアップを確認しましたが、以下の入力デバイスが見つかりませんでした:"
  },
  zh: {
    heroTag: "2.0 版本上线 • Kaizen Cup 特别版",
    heroTitle: "协作，",
    heroTitleSpan: "更上一层楼。",
    heroDesc: "Kaizen Cup 和专业工作会议的官方沟通平台。体验由 Daniel Dionson 构建的高保真视频和实时消息传递。",
    loginMicrosoft: "通过 Microsoft 继续",
    loginGoogle: "Google",
    loginGuest: "以访客身份继续（演示模式）",
    feature1Title: "移动优先",
    feature1Desc: "完全响应式 PWA。在 iOS 和 Android 上无缝运行。",
    feature2Title: "安全设计",
    feature2Desc: "企业级加密和基于角色的访问控制。",
    feature3Title: "闪电般快速",
    feature3Desc: "实时消息传递和低延迟 WebRTC 视频。",
    footerRights: "Kaizen Teams Inc. 保留所有权利。",
    termsLink: "条款和条件",
    privacyLink: "隐私政策",
    supportLink: "支持",
    navFeatures: "功能",
    navSecurity: "安全",
    navLogin: "登录",
    navGetStarted: "开始使用",
    trustedBy: "受到 Kaizen Cup 团队的信任",
    termsModalTitle: "条款和条件",
    termsModalIntro: "欢迎使用 Kaizen Teams。",
    termsModalBody: "此应用程序由 Daniel Dionson 专为 Kaizen Cup 生态系统和专业工作会议架构和构建。",
    termsModalClose: "关闭",

    // Feature Modal
    featuresModalTitle: "平台功能",
    featRealtimeTitle: "实时消息",
    featRealtimeDesc: "使用 Supabase Realtime 即时传递，支持在线状态指示和已读回执。",
    featVideoTitle: "高清视频会议",
    featVideoDesc: "原生 WebRTC 实现，支持网状网络，实现低延迟群组通话。",
    featFileTitle: "安全文件共享",
    featFileDesc: "受行级安全策略保护的拖放式文件共享。",
    featLangTitle: "全球本地化",
    featLangDesc: "内置支持英语、日语、中文和德顿语。",

    // Security Modal
    securityModalTitle: "安全架构",
    secEncryptionTitle: "端到端加密",
    secEncryptionDesc: "数据在传输过程中使用 TLS 1.3 加密，静态数据使用 AES-256 加密。",
    secRlsTitle: "行级安全 (RLS)",
    secRlsDesc: "数据库策略确保用户只能访问属于其特定团队和频道的数据。",
    secAuthTitle: "企业认证",
    secAuthDesc: "集成 Azure AD 和 Google OAuth，实现强大的身份管理。",

    // Internal App
    activity: "活动",
    chat: "聊天",
    teams: "团队",
    calendar: "日历",
    settings: "设置",
    signOut: "退出登录",
    searchPlaceholder: "搜索消息...",
    meetNow: "立即开会",
    channels: "频道",
    
    // Chat
    typeMessage: "输入消息...",
    pressEnter: "按 Enter 发送",
    guestChatAlert: "访客模式：请登录以参与聊天。",
    attachment: "附件",
    clickToView: "点击查看",

    // Activity
    activityFeed: "活动动态",
    mentionedYou: "提到了你：",
    missedCall: "未接来电：",
    
    // Teams
    yourTeams: "你的团队",
    createTeam: "创建团队",
    members: "成员",
    public: "公开",
    createNewTeam: "创建新团队",
    teamName: "团队名称",
    cancel: "取消",
    create: "创建",

    // Calendar
    calendarSchedule: "日历与日程",
    scheduleMeeting: "安排会议",
    noMeetings: "暂无即将举行的会议。",
    scheduleNewMeeting: "安排新会议",
    title: "标题",
    date: "日期",
    time: "时间",
    schedule: "安排",
    details: "详情",
    
    // Settings
    profile: "个人资料",
    preferences: "偏好设置",
    language: "语言",
    languageDesc: "选择界面语言",
    darkMode: "深色模式",
    darkModeDesc: "切换浅色和深色主题",
    about: "关于",
    version: "版本",
    
    // Video Call
    joinNow: "立即加入",
    customSetup: "自定义设置",
    leave: "离开",
    you: "你",
    me: "我",
    preview: "预览",
    
    // Alerts
    guestRestrictedTitle: "访客受限",
    guestRestrictedBody: "此功能仅限注册用户使用。请登录或创建帐户以使用视频通话、团队创建和日程安排功能。",
    dismiss: "关闭",
    signIn: "登录",
    
    // Meeting Setup
    startMeeting: "开始会议",
    meetingNamePlaceholder: "会议名称",
    instantMeeting: "即时会议",
    instantMeetingDesc: "生成唯一 ID 并立即开始通话。",
    hardwareNote: "硬件设置提示",
    hardwareDesc: "我们检查了您的设置，但未检测到以下输入设备："
  },
  tet: {
    heroTag: "Versaun 2.0 Live • Edisaun Kaizen Cup",
    heroTitle: "Kolaborasaun,",
    heroTitleSpan: "Aas Liu.",
    heroDesc: "Platform komunikasaun ofisiál ba Kaizen Cup no reuniaun serbisu nian. Esperiénsia video ho kualidade aas no mensajen tempu-real ne'ebé harii husi Daniel Dionson.",
    loginMicrosoft: "Kontinua ho Microsoft",
    loginGoogle: "Google",
    loginGuest: "Kontinua nu'udar bainaka (Demo)",
    feature1Title: "Mobile Uluk",
    feature1Desc: "PWA responsivu tebes. Serbisu di'ak iha iOS no Android.",
    feature2Title: "Seguru",
    feature2Desc: "Enkriptasaun nivel emprezáriu no kontrolu asesu.",
    feature3Title: "Lais Tebes",
    feature3Desc: "Mensajen tempu-real no video WebRTC laténsia ki'ik.",
    footerRights: "Kaizen Teams Inc. Direitu hotu-hotu rezervadu.",
    termsLink: "Termus & Kondisaun",
    privacyLink: "Polítika Privasidade",
    supportLink: "Suporte",
    navFeatures: "Fitur",
    navSecurity: "Seguransa",
    navLogin: "Login",
    navGetStarted: "Hahú Agora",
    trustedBy: "Konfia husi Ekipa Kaizen Cup",
    termsModalTitle: "Termus no Kondisaun",
    termsModalIntro: "Benvindo mai Kaizen Teams.",
    termsModalBody: "Aplikasaun ne'e dezenha no harii husi Daniel Dionson espesifikamente ba ekosistema Kaizen Cup no reuniaun serbisu.",
    termsModalClose: "Taka",

    // Feature Modal
    featuresModalTitle: "Kapasidade Plataforma",
    featRealtimeTitle: "Mensajen Tempu-Real",
    featRealtimeDesc: "Entrega kedas ho indikadór prezensa no le'e ona uza Supabase Realtime.",
    featVideoTitle: "Video Konferénsia HD",
    featVideoDesc: "Implementasaun WebRTC nativu suporta rede mesh ba xamada grupu ho laténsia ki'ik.",
    featFileTitle: "Fahe File Seguru",
    featFileDesc: "Fahe file uza drag-and-drop protejidu husi polítika Seguransa Nivel Liña (RLS).",
    featLangTitle: "Lokalizasaun Global",
    featLangDesc: "Suporte integradu ba Inglés, Japonés, Xinu, no Tetum.",

    // Security Modal
    securityModalTitle: "Arkitektura Seguransa",
    secEncryptionTitle: "Enkriptasaun End-to-End",
    secEncryptionDesc: "Dadus enkriptadu iha tránzitu uza TLS 1.3 no rai hela uza AES-256.",
    secRlsTitle: "Seguransa Nivel Liña (RLS)",
    secRlsDesc: "Polítika database garante uza-na'in sira bele asesu de'it dadus husi sira nia ekipa no kanál.",
    secAuthTitle: "Autentikasaun Emprezáriu",
    secAuthDesc: "Integrasaun ho Azure AD no Google OAuth ba jestaun identidade forte.",

    // Internal App
    activity: "Atividade",
    chat: "Konversa",
    teams: "Ekipa",
    calendar: "Kalendáriu",
    settings: "Konfigurasaun",
    signOut: "Sai",
    searchPlaceholder: "Buka mensajen...",
    meetNow: "Reuniaun Agora",
    channels: "Kanál",
    
    // Chat
    typeMessage: "Hakerek mensajen...",
    pressEnter: "Hanehan Enter atu haruka",
    guestChatAlert: "Modu Bainaka: Favor login atu partisipa.",
    attachment: "Anexu",
    clickToView: "Klik atu haree",

    // Activity
    activityFeed: "Feed Atividade",
    mentionedYou: "temi ita iha",
    missedCall: "Xamada la simu husi",
    
    // Teams
    yourTeams: "Ita nia Ekipa",
    createTeam: "Kria Ekipa",
    members: "Membru",
    public: "Públiku",
    createNewTeam: "Kria Ekipa Foun",
    teamName: "Naran Ekipa",
    cancel: "Kansela",
    create: "Kria",

    // Calendar
    calendarSchedule: "Kalendáriu & Oráriu",
    scheduleMeeting: "Marka Reuniaun",
    noMeetings: "Laiha reuniaun.",
    scheduleNewMeeting: "Marka Reuniaun Foun",
    title: "Títulu",
    date: "Data",
    time: "Oras",
    schedule: "Marka",
    details: "Detalle",
    
    // Settings
    profile: "Perfil",
    preferences: "Preferénsia",
    language: "Língua",
    languageDesc: "Hili língua interface nian",
    darkMode: "Modu Nakukun",
    darkModeDesc: "Troka entre modu naroman no nakukun",
    about: "Sobre",
    version: "Versaun",
    
    // Video Call
    joinNow: "Tama Agora",
    customSetup: "Konfigurasaun",
    leave: "Sai",
    you: "Ita",
    me: "Ha'u",
    preview: "Preview",
    
    // Alerts
    guestRestrictedTitle: "Restrisaun Bainaka",
    guestRestrictedBody: "Fitur ne'e ba deit uza-na'in rejistadu. Favor login ka kria konta atu asesu video call, kria ekipa, no oráriu.",
    dismiss: "Taka",
    signIn: "Login",
    
    // Meeting Setup
    startMeeting: "Hahú Reuniaun",
    meetingNamePlaceholder: "Naran Reuniaun",
    instantMeeting: "Reuniaun Instantánea",
    instantMeetingDesc: "Jera ID no hahú koalia kedas.",
    hardwareNote: "Nota Hardware",
    hardwareDesc: "Ami nota katak input sira ne'e la disponivel:"
  }
};