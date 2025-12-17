
export const translations: Record<string, any> = {
  US: {
    app: {
      name: "Mind-Link-China",
      slogan: "Your trusted companion for daily life in China.",
      tip: "Most places prefer WeChat Pay or Alipay over cash. Make sure your accounts are set up!"
    },
    nav: {
      home: "Home",
      food: "Food",
      travel: "Travel",
      health: "Health",
      help: "Help"
    },
    home: {
      welcome: "Welcome to",
      welcomeChina: "Welcome to China",
      quickActions: "Quick Actions",
      tools: "Tools"
    },
    tools: {
      menu: { title: "Menu Decoder", subtitle: "Scan & Translate", desc: "Identify dishes & spice levels" },
      map: { title: "Travel Guide", subtitle: "Navigation", desc: "Translate signs & maps" },
      medical: { title: "Dr. Helper", subtitle: "Medical Translator", desc: "Communicate with doctors" },
      emergency: { title: "SOS & Pay", subtitle: "Cards", desc: "Emergency & Payment cards" },
      culture: { title: "App Guide", subtitle: "Digital Life", desc: "Master Chinese apps" },
      editor: { title: "Magic Editor", subtitle: "AI Image Edit", desc: "Edit photos with text" }
    },
    editor: {
      title: "Magic AI Editor",
      subtitle: "Smart Image Editing",
      promptLabel: "Edit Instructions",
      placeholder: "e.g., Add a retro filter, remove background person",
      button: "Generate Edit",
      loading: "AI is working magic...",
      error: "Failed to edit image. Try another prompt."
    },
    menu: {
      title: "Menu Decoder",
      upload: "Take Photo / Upload",
      analyze: "Analyze Menu",
      loading: "Reading the menu...",
      spiciness: "Spiciness",
      error: "Failed to analyze menu. Please try a clearer photo."
    },
    map: {
      title: "Travel Guide",
      instruction: "Upload a map or street sign.",
      placeholder: "e.g., How do I get there?",
      button: "Ask Guide",
      resultHeader: "Guide"
    },
    medical: {
      title: "Medical Translator",
      intro: "Hello. I am your medical translator. Describe your symptoms in [LANG] or take a photo, and I will translate for the doctor.",
      placeholder: "Type symptoms...",
      send: "Send"
    },
    emergency: {
      title: "Help Cards",
      instruction: "Show these cards to locals.",
      numbers: "Emergency Numbers"
    },
    culture: {
      title: "App Translator",
      placeholder: "e.g., How do I call a taxi on Didi?",
      button: "Ask Guide",
      answer: "Answer",
      modes: {
        label: "Select Mode",
        quick: "Quick Translate",
        read: "Read Mode",
        learn: "Learning Mode"
      }
    },
    scenario: {
      back: "Back",
      customTitle: "Custom Translate",
      customPlaceholder: "Type what you want to say...",
      phrasesTitle: "Quick Phrases"
    },
    scenarios: {
        taxi: { title: "Taxi", phrases: ["Please take me to this address.", "Pull over here, please.", "How much is it?", "I pay with WeChat/Alipay."] },
        hotel: { title: "Hotel", phrases: ["I want to check in.", "What is the Wi-Fi password?", "My room key is not working.", "Can you store my luggage?"] },
        shopping: { title: "Shopping", phrases: ["How much is this?", "Can you give me a discount?", "Do you have a larger size?", "I will take it."] },
        subway: { title: "Metro", phrases: ["Where can I buy a ticket?", "Does this go to [Place]?", "Which exit for [Place]?", "Please help me."] }
    }
  },
  JP: {
    app: {
      name: "Mind-Link-China",
      slogan: "中国での日常生活の信頼できるパートナー。",
      tip: "ほとんどの場所で現金よりもWeChat PayやAlipayが好まれます。アカウント設定をお忘れなく！"
    },
    nav: {
      home: "ホーム",
      food: "食事",
      travel: "移動",
      health: "健康",
      help: "ヘルプ"
    },
    home: {
      welcome: "ようこそ",
      welcomeChina: "中国へようこそ",
      quickActions: "クイックアクション",
      tools: "便利ツール"
    },
    tools: {
      menu: { title: "メニュー翻訳", subtitle: "スキャン＆翻訳", desc: "料理名と辛さを特定" },
      map: { title: "トラベルガイド", subtitle: "道案内", desc: "看板や地図を翻訳" },
      medical: { title: "医療アシスタント", subtitle: "医療通訳", desc: "医師とのコミュニケーション" },
      emergency: { title: "SOS & 決済", subtitle: "カード提示", desc: "緊急時・支払い用カード" },
      culture: { title: "アプリガイド", subtitle: "デジタルライフ", desc: "中国アプリの使い方" },
      editor: { title: "マジックエディタ", subtitle: "AI画像編集", desc: "テキストで写真を編集" }
    },
    editor: {
      title: "AIマジックエディタ",
      subtitle: "スマート画像編集",
      promptLabel: "編集の指示",
      placeholder: "例：レトロなフィルターを追加、背景の人を削除",
      button: "編集を生成",
      loading: "AIが魔法をかけています...",
      error: "画像の編集に失敗しました。別の指示を試してください。"
    },
    menu: {
      title: "メニュー翻訳",
      upload: "写真を撮る / アップロード",
      analyze: "メニューを分析",
      loading: "メニューを読み取っています...",
      spiciness: "辛さ",
      error: "メニューの分析に失敗しました。より鮮明な写真を試してください。"
    },
    map: {
      title: "トラベルガイド",
      instruction: "地図や道路標識の写真をアップロードしてください。",
      placeholder: "例：ここへはどう行けばいいですか？",
      button: "ガイドに聞く",
      resultHeader: "ガイド"
    },
    medical: {
      title: "医療通訳",
      intro: "こんにちは。医療通訳アシスタントです。症状を日本語で説明するか、写真を撮ってください。医師のために翻訳します。",
      placeholder: "症状を入力...",
      send: "送信"
    },
    emergency: {
      title: "ヘルプカード",
      instruction: "現地の人やドライバーにこれらのカードを見せてください。",
      numbers: "緊急連絡先"
    },
    culture: {
      title: "アプリ翻訳",
      placeholder: "例：DiDiでタクシーを呼ぶには？",
      button: "ガイドに聞く",
      answer: "回答",
      modes: {
        label: "モード選択",
        quick: "クイック翻訳",
        read: "読み方モード",
        learn: "学習モード"
      }
    },
    scenario: {
      back: "戻る",
      customTitle: "リアルタイム翻訳",
      customPlaceholder: "言いたいことを入力...",
      phrasesTitle: "よく使うフレーズ"
    },
    scenarios: {
        taxi: { title: "タクシー", phrases: ["この住所までお願いします。", "ここで止めてください。", "いくらですか？", "WeChat PayかAlipayで支払います。"] },
        hotel: { title: "ホテル", phrases: ["チェックインをお願いします。", "Wi-Fiのパスワードは？", "ルームキーが使えません。", "荷物を預かってもらえますか？"] },
        shopping: { title: "買い物", phrases: ["これはいくらですか？", "まけてもらえますか？", "大きいサイズはありますか？", "これにします。"] },
        subway: { title: "地下鉄", phrases: ["切符はどこで買えますか？", "これは[場所]に行きますか？", "[場所]への出口はどこですか？", "助けてください。"] }
    }
  },
  CN: {
    app: {
      name: "Mind-Link-China",
      slogan: "您在中国生活的贴心助手。",
      tip: "大多数地方首选微信支付或支付宝。请确保您的账户已设置好！"
    },
    nav: {
      home: "首页",
      food: "美食",
      travel: "出行",
      health: "医疗",
      help: "帮助"
    },
    home: {
      welcome: "欢迎使用",
      welcomeChina: "欢迎来中国",
      quickActions: "常用场景",
      tools: "实用工具"
    },
    tools: {
      menu: { title: "菜单翻译", subtitle: "拍照翻译", desc: "识别菜名和辣度" },
      map: { title: "出行指南", subtitle: "导航助手", desc: "翻译路牌和地图" },
      medical: { title: "就医助手", subtitle: "医疗翻译", desc: "辅助与医生沟通" },
      emergency: { title: "求助卡片", subtitle: "紧急卡", desc: "紧急情况与支付" },
      culture: { title: "应用指南", subtitle: "数字生活", desc: "中国APP使用指南" },
      editor: { title: "魔法编辑", subtitle: "AI 图像编辑", desc: "用文字指令修改照片" }
    },
    editor: {
      title: "AI 魔法编辑器",
      subtitle: "智能图像编辑",
      promptLabel: "编辑指令",
      placeholder: "例如：添加复古滤镜，移除背景人物",
      button: "生成修改",
      loading: "AI 正在施展魔法...",
      error: "编辑失败，请尝试其他指令。"
    },
    menu: {
      title: "菜单翻译",
      upload: "拍照 / 上传",
      analyze: "分析菜单",
      loading: "正在识别菜单...",
      spiciness: "辣度",
      error: "识别失败，请尝试更清晰的照片。"
    },
    map: {
      title: "出行指南",
      instruction: "上传地图截图或路牌照片。",
      placeholder: "例如：我该怎么去这里？",
      button: "咨询指南",
      resultHeader: "指南建议"
    },
    medical: {
      title: "医疗翻译",
      intro: "您好，我是您的医疗翻译助手。请描述您的症状或拍照。",
      placeholder: "输入症状...",
      send: "发送"
    },
    emergency: {
      title: "求助卡片",
      instruction: "向当地人展示这些卡片。",
      numbers: "紧急电话"
    },
    culture: {
      title: "应用翻译",
      placeholder: "例如：怎么用滴滴打车？",
      button: "咨询",
      answer: "回答",
      modes: {
        label: "模式",
        quick: "快速翻译",
        read: "阅读模式",
        learn: "学习模式"
      }
    },
    scenario: {
      back: "返回",
      customTitle: "实时翻译",
      customPlaceholder: "输入您想说的话...",
      phrasesTitle: "常用短语"
    },
    scenarios: {
        taxi: { title: "打车", phrases: ["请带我去这个地址。", "请在这里停车。", "请问多少钱？", "我用微信或支付宝支付。"] },
        hotel: { title: "酒店", phrases: ["我要办理入住。", "Wi-Fi密码是多少？", "我的房卡刷不开门。", "可以寄存行李吗？"] },
        shopping: { title: "购物", phrases: ["这个多少钱？", "便宜一点可以吗？", "有大一点的吗？", "我要了。"] },
        subway: { title: "地铁", phrases: ["哪里可以买票？", "这辆车去...吗？", "去...走哪个出口？", "请帮帮我。"] }
    }
  }
};
