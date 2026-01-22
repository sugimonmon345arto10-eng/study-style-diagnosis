/**
 * 学習スタイル診断アプリ
 * 12問の質問に答えて、6つの学習タイプから最適なタイプを診断
 */

// =============================================
// データ定義
// =============================================

// 6つの学習タイプ
const TYPES = {
  sprinter: {
    id: 'sprinter',
    name: 'スプリンター型',
    icon: '🏃',
    image: 'images/sprinter_cheetah.png', // 生成予定の画像ファイル名
    className: 'type-sprinter',
    description: '短い時間で集中して一気に取り組むのが得意なタイプ！ダラダラするより、「今から30分だけ！」と決めた方がやる気が出るよ。',
    recommendations: [
      { icon: '⏱️', title: 'ポモドーロ法を使おう', text: '25分集中→5分休憩のサイクルで勉強。キッチンタイマーやスマホのタイマーアプリを使って、時間になったら必ず休憩！メリハリがつくよ。' },
      { icon: '🎯', title: '今日のゴールを3つ決める', text: '勉強を始める前に「今日はこの3つを終わらせる！」と紙に書いてから始めよう。終わったら線を引いて消すと達成感アップ！' },
      { icon: '🔥', title: 'タイムアタックで挑戦', text: '計算問題や漢字練習は時間を計って挑戦！「前回より速く解けた！」という成功体験がやる気につながるよ。' },
      { icon: '📱', title: '集中モードを作る', text: 'スマホは別の部屋に置く、机の上を片付ける、イヤホンで環境音（雨の音など）を聞くなど、集中できる環境を整えよう。' },
      { icon: '🚀', title: '「まず5分」作戦', text: 'やる気が出ないときは「5分だけやる」と決めて始めよう。5分やると意外と続けられることが多いよ！' },
      { icon: '📊', title: '時間の見える化', text: '勉強した時間を記録しよう。「今日は合計2時間できた！」と見えると、自信になるよ。アプリや手帳を活用してね。' }
    ]
  },
  marathon: {
    id: 'marathon',
    name: 'マラソン型',
    icon: '🐢',
    image: 'images/marathon_turtle.png',
    className: 'type-marathon',
    description: 'コツコツ続けることが得意なタイプ！毎日少しずつ積み重ねることで、大きな力になるよ。計画を立てるのも上手だね。',
    recommendations: [
      { icon: '📅', title: '週間スケジュールを作ろう', text: '日曜日に1週間の計画を立てよう。「月曜は算数、火曜は国語...」と曜日ごとに科目を決めておくと、迷わず始められるよ。' },
      { icon: '⏰', title: '勉強タイムを固定する', text: '「夕方5時から」「夕食後すぐ」など、毎日同じ時間に勉強を始めよう。歯みがきと同じように習慣になると、自然と机に向かえるよ。' },
      { icon: '📚', title: '予習・復習ルーティン', text: '授業の前日に教科書をさっと読む（予習）、授業の後にノートを見直す（復習）。この2つを習慣にすると、授業の理解度がグンと上がる！' },
      { icon: '✅', title: '学習記録ノートをつける', text: '毎日「今日やったこと」をノートに書こう。1週間後に見返すと「こんなに積み重ねた！」と自信になるよ。シールを貼るのもおすすめ！' },
      { icon: '🗓️', title: 'テストまでの逆算計画', text: 'テスト日から逆算して、「この日までにこの単元」と計画を立てよう。余裕を持った計画で、焦らず確実に進められるよ。' },
      { icon: '💪', title: '苦手科目は「毎日10分」', text: '苦手な科目こそ毎日少しずつ。「毎日10分だけ苦手な算数をやる」と決めると、いつの間にか得意になっているかも！' }
    ]
  },
  rival: {
    id: 'rival',
    name: 'ライバル型',
    icon: '🔥',
    image: 'images/rival_lion.png',
    className: 'type-rival',
    description: 'ライバルがいると燃えるタイプ！「負けたくない」「追いつきたい」という気持ちが、キミの大きなエネルギーになるよ。',
    recommendations: [
      { icon: '👥', title: 'ライバルを決めよう', text: '塾や学校で「この人に追いつきたい！」と思える相手を見つけよう。直接伝えなくてOK、心の中でライバル認定するだけで効果アリ！' },
      { icon: '📊', title: '順位目標を立てる', text: '「次の模試でクラス5位以内！」「偏差値〇〇以上！」など、具体的な数字の目標を立てよう。数字があると燃えるでしょ？' },
      { icon: '🏆', title: '過去の自分を超えろ', text: '前回のテストの点数、前回の模試の順位を書いて机に貼っておこう。「あの時の自分には負けない！」と自分と勝負するのも効果的！' },
      { icon: '📈', title: '成績グラフを作る', text: 'テストの点数をグラフにしてみよう。右肩上がりになると嬉しいし、下がったときは「次は絶対上げる！」と燃えられるよ。' },
      { icon: '🎖️', title: '塾のクラス昇格を目指す', text: '塾のクラスアップ、席順の前進など、目に見える形での成長を目標にしよう。達成したときの喜びは格別だよ！' },
      { icon: '⚔️', title: 'オンライン対戦学習', text: '計算や英単語のアプリで他の人とスコアを競うのもおすすめ。ゲーム感覚で勉強できて、負けたくない気持ちで頑張れるよ！' }
    ]
  },
  explorer: {
    id: 'explorer',
    name: '探究者型',
    icon: '🔬',
    image: 'images/explorer_owl.png',
    className: 'type-explorer',
    description: '「なぜ？」「どうして？」と深く考えるのが好きなタイプ！興味を持ったことはとことん調べたくなるよね。その好奇心が武器だよ！',
    recommendations: [
      { icon: '🔍', title: '「なぜ」ノートを作ろう', text: '勉強中に「なぜ？」と思ったことを専用ノートにメモしよう。調べた答えも書いておくと、オリジナルの参考書になるよ！' },
      { icon: '📖', title: '教科書＋αの本を読む', text: '興味を持った分野は、図書館で関連する本を探してみよう。理科なら科学雑誌「子供の科学」、歴史なら伝記マンガなどがおすすめ！' },
      { icon: '🗺️', title: 'マインドマップを描く', text: '学んだことを中心に書いて、関連することを線でつなげていこう。知識がつながると「あ、そういうことか！」と理解が深まるよ。' },
      { icon: '👨‍🏫', title: '先生に質問しに行こう', text: '授業でわからなかったことは、恥ずかしがらずに先生に質問！先生は質問してくれる生徒が大好きだよ。放課後がチャンス！' },
      { icon: '🎥', title: '動画で深掘り学習', text: 'NHK for Schoolや教育系YouTubeで、授業で習った内容を動画で見てみよう。映像で見ると「なるほど！」と理解しやすいよ。' },
      { icon: '🧪', title: '実験・体験を大切に', text: '理科の実験は真剣に取り組もう。社会科見学や博物館も積極的に！実際に見て触れた経験は、ずっと記憶に残るよ。' }
    ]
  },
  reward: {
    id: 'reward',
    name: 'ご褒美型',
    icon: '🎯',
    image: 'images/reward_squirrel.png',
    className: 'type-reward',
    description: '目標やご褒美があると頑張れるタイプ！「これが終わったら〇〇」と決めておくと、やる気がグンと上がるよ。',
    recommendations: [
      { icon: '🍰', title: 'ご褒美ルールを作ろう', text: '「宿題が終わったらおやつ」「1時間勉強したらYouTube15分」など、頑張った後の楽しみを決めておこう。親と相談して決めるといいよ！' },
      { icon: '⭐', title: 'ポイント＆シール制度', text: '30分勉強したらシール1枚、10枚たまったら好きなおやつをゲット！など、見える形で達成を積み上げていこう。モチベーション爆上がり！' },
      { icon: '🎮', title: 'メリハリスケジュール', text: '「17:00-18:00勉強→ゲーム30分→19:00-20:00勉強」のように、楽しみを間に挟んだスケジュールを作ろう。次の楽しみがあると頑張れる！' },
      { icon: '🏅', title: 'スモールゴール設定', text: '大きな目標を小さく分けよう。「問題集を終わらせる」→「今日は3ページ」→「まず1ページ」。小さな達成を積み重ねて、成功体験を増やそう！' },
      { icon: '📝', title: 'ごほうびリストを作る', text: '「テストでいい点とったら欲しいもの」「受験が終わったらやりたいこと」をリストアップ！見るだけでやる気が出るよ。壁に貼っておこう！' },
      { icon: '🎊', title: '達成のお祝いをしよう', text: '目標を達成したら、家族でお祝いしよう！外食に行く、ケーキを買うなど、特別感を大事に。次も頑張ろうという気持ちになれるよ！' }
    ]
  },
  team: {
    id: 'team',
    name: 'チームプレイ型',
    icon: '👥',
    image: 'images/team_dolphin.png',
    className: 'type-team',
    description: '誰かと一緒だと頑張れるタイプ！一人で勉強するより、友達や家族と一緒の方がやる気が出るよね。教え合いも得意！',
    recommendations: [
      { icon: '👨‍👩‍👧', title: '親子学習タイムを作ろう', text: '毎日決まった時間に、親が隣で本を読んだり仕事をしたりする「並行作業タイム」を作ろう。誰かがそばにいると集中できるよね！' },
      { icon: '👫', title: '教え合い勉強法', text: '友達と問題を出し合ったり、わからないところを教え合ったりしよう。教えることで自分の理解も深まる「教えるは学ぶ」効果があるよ！' },
      { icon: '🏫', title: '塾の自習室を活用', text: '塾の自習室や図書館など、周りも勉強している場所で勉強しよう。「みんな頑張ってるから自分も！」という気持ちになれるよ。' },
      { icon: '📢', title: '今日の目標を宣言', text: '「今日は算数のプリントを終わらせる！」と家族に宣言してから始めよう。言ったからにはやらなきゃ、という気持ちが働くよ！' },
      { icon: '💬', title: 'オンライン勉強会', text: '友達とビデオ通話をつなげて、一緒に勉強しよう（しゃべりすぎ注意！）。「◯時まで一緒にがんばろうね」と約束すると続けられるよ。' },
      { icon: '🎓', title: '家族に発表会をしよう', text: '今日学んだことを夕食のときに家族に説明してみよう。「今日算数で習った分数ってね...」と話すと、記憶に残りやすくなるよ！' }
    ]
  }
};

// 12問の質問（各質問で複数のタイプに点数を加算）
const QUESTIONS = [
  {
    id: 1,
    text: 'テスト勉強をするとき、どっちのやり方が好き？',
    options: [
      { text: 'テスト前に一気に集中して勉強する', scores: { sprinter: 3, rival: 1 } },
      { text: '毎日少しずつコツコツ勉強する', scores: { marathon: 3, reward: 1 } },
      { text: '友達と一緒に勉強会をする', scores: { team: 3, rival: 1 } },
      { text: '気になるところを深く調べながら勉強する', scores: { explorer: 3, marathon: 1 } }
    ]
  },
  {
    id: 2,
    text: '新しいゲームを始めたとき、どうする？',
    options: [
      { text: '最初から最後まで一気にクリアしたい', scores: { sprinter: 3, reward: 1 } },
      { text: '毎日少しずつ進めていく', scores: { marathon: 3 } },
      { text: '攻略法を調べてから始める', scores: { explorer: 3, marathon: 1 } },
      { text: '友達と一緒にやりたい', scores: { team: 3 } }
    ]
  },
  {
    id: 3,
    text: 'クラスで一番になれそうな教科があったら？',
    options: [
      { text: '絶対に1位を取りたい！燃える！', scores: { rival: 3, sprinter: 1 } },
      { text: '自分のペースで頑張れればいい', scores: { marathon: 3 } },
      { text: 'その教科をもっと深く勉強したい', scores: { explorer: 3 } },
      { text: '友達と一緒に上位を目指したい', scores: { team: 3, rival: 1 } }
    ]
  },
  {
    id: 4,
    text: '長い休みの宿題、どうやって終わらせる？',
    options: [
      { text: '最初の数日で一気に終わらせる', scores: { sprinter: 3 } },
      { text: '計画を立てて毎日少しずつやる', scores: { marathon: 3 } },
      { text: '終わったらご褒美！と決めて頑張る', scores: { reward: 3, sprinter: 1 } },
      { text: '友達と集まってみんなでやる', scores: { team: 3 } }
    ]
  },
  {
    id: 5,
    text: '授業で「なぜそうなるの？」と思ったとき、どうする？',
    options: [
      { text: 'すぐに調べたり先生に聞いたりする', scores: { explorer: 3 } },
      { text: 'とりあえず覚えて、あとで考える', scores: { sprinter: 2, marathon: 1 } },
      { text: '友達に「なんでだと思う？」と聞く', scores: { team: 3, explorer: 1 } },
      { text: 'テストに出るかどうかで判断する', scores: { reward: 2, rival: 1 } }
    ]
  },
  {
    id: 6,
    text: 'やる気が出ないとき、どうすると頑張れる？',
    options: [
      { text: '「あと5分だけ！」と短い時間で区切る', scores: { sprinter: 3 } },
      { text: '終わったら好きなことができると思う', scores: { reward: 3 } },
      { text: 'ライバルのことを思い出す', scores: { rival: 3 } },
      { text: '誰かと一緒に勉強する', scores: { team: 3 } }
    ]
  },
  {
    id: 7,
    text: '勉強するなら、どんな場所がいい？',
    options: [
      { text: '静かで集中できる自分の部屋', scores: { sprinter: 2, explorer: 1 } },
      { text: 'リビングで家族の近くで', scores: { team: 3 } },
      { text: '塾の自習室など周りも勉強している場所', scores: { rival: 2, team: 1 } },
      { text: 'カフェなど少し雑音がある場所', scores: { marathon: 2 } }
    ]
  },
  {
    id: 8,
    text: 'テストでいい点を取ったら、何がうれしい？',
    options: [
      { text: 'クラスで上位に入れたこと', scores: { rival: 3 } },
      { text: 'コツコツ頑張った成果が出たこと', scores: { marathon: 3 } },
      { text: '親や先生にほめてもらえること', scores: { team: 2, reward: 1 } },
      { text: '約束していたご褒美がもらえること', scores: { reward: 3 } }
    ]
  },
  {
    id: 9,
    text: '難しい問題に出会ったとき、どうする？',
    options: [
      { text: '時間をかけてでも自分で解きたい', scores: { explorer: 3, sprinter: 1 } },
      { text: '解説を見て効率よく理解する', scores: { sprinter: 2, marathon: 1 } },
      { text: '友達や先生に聞く', scores: { team: 3 } },
      { text: '一度飛ばして、できる問題を先にやる', scores: { reward: 2, rival: 1 } }
    ]
  },
  {
    id: 10,
    text: '目標を立てるなら、どんな目標がいい？',
    options: [
      { text: '「あの子に勝つ！」という目標', scores: { rival: 3 } },
      { text: '「毎日30分勉強する」という目標', scores: { marathon: 3 } },
      { text: '「〇〇を完璧に理解する」という目標', scores: { explorer: 3 } },
      { text: '「達成したら〇〇をする」というご褒美付き目標', scores: { reward: 3 } }
    ]
  },
  {
    id: 11,
    text: '塾や習い事で、どんなクラスがいい？',
    options: [
      { text: 'レベルが高くて競争があるクラス', scores: { rival: 3, sprinter: 1 } },
      { text: 'じっくり丁寧に教えてくれるクラス', scores: { marathon: 2, explorer: 1 } },
      { text: '友達がたくさんいるクラス', scores: { team: 3 } },
      { text: 'テストで成果が見えるクラス', scores: { reward: 2, rival: 1 } }
    ]
  },
  {
    id: 12,
    text: '将来、どんな勉強スタイルが理想？',
    options: [
      { text: '決めた時間にサッと集中して終わらせたい', scores: { sprinter: 3 } },
      { text: '毎日の習慣として自然に勉強したい', scores: { marathon: 3 } },
      { text: '興味のあることを深く追求したい', scores: { explorer: 3 } },
      { text: '仲間と一緒に成長していきたい', scores: { team: 3, rival: 1 } }
    ]
  }
];

// =============================================
// 状態管理
// =============================================

let currentQuestion = 0;
let answers = [];  // 各質問で選んだ選択肢のインデックスを保存

// =============================================
// DOM要素
// =============================================

const screens = {
  start: document.getElementById('start-screen'),
  question: document.getElementById('question-screen'),
  result: document.getElementById('result-screen')
};

const elements = {
  startBtn: document.getElementById('start-btn'),
  prevBtn: document.getElementById('prev-btn'),
  nextBtn: document.getElementById('next-btn'),
  progressCurrent: document.getElementById('progress-current'),
  progressFill: document.getElementById('progress-fill'),
  questionNumber: document.getElementById('question-number'),
  questionText: document.getElementById('question-text'),
  optionsContainer: document.getElementById('options-container'),
  resultIcon: document.getElementById('result-icon'),
  resultType: document.getElementById('result-type'),
  resultDescription: document.getElementById('result-description'),
  recommendationList: document.getElementById('recommendation-list'),
  subtypeName: document.getElementById('subtype-name'),
  resultCard: document.getElementById('result-card'),
  shareTwitter: document.getElementById('share-twitter'),
  shareLine: document.getElementById('share-line'),
  shareCopy: document.getElementById('share-copy'),
  saveBtn: document.getElementById('save-btn'),
  retryBtn: document.getElementById('retry-btn'),
  toast: document.getElementById('toast')
};

// =============================================
// 画面遷移
// =============================================

function showScreen(screenName) {
  Object.values(screens).forEach(screen => screen.classList.remove('active'));
  screens[screenName].classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// =============================================
// 質問表示
// =============================================

function renderQuestion() {
  const question = QUESTIONS[currentQuestion];

  // プログレス更新
  const progress = ((currentQuestion + 1) / QUESTIONS.length) * 100;
  elements.progressCurrent.textContent = `質問 ${currentQuestion + 1}`;
  elements.progressFill.style.width = `${progress}%`;

  // 質問番号と質問文
  elements.questionNumber.textContent = `Q${currentQuestion + 1}`;
  elements.questionText.textContent = question.text;

  // 選択肢
  elements.optionsContainer.innerHTML = question.options.map((option, index) => `
    <button class="option-btn ${answers[currentQuestion] === index ? 'selected' : ''}" data-index="${index}">
      <span class="option-marker">${['A', 'B', 'C', 'D'][index]}</span>
      <span class="option-text">${option.text}</span>
    </button>
  `).join('');

  // 選択肢にイベントリスナーを追加
  document.querySelectorAll('.option-btn').forEach(btn => {
    btn.addEventListener('click', () => selectOption(parseInt(btn.dataset.index)));
  });

  // ナビゲーションボタンの状態更新
  elements.prevBtn.disabled = currentQuestion === 0;
  elements.nextBtn.disabled = answers[currentQuestion] === undefined;
  elements.nextBtn.textContent = currentQuestion === QUESTIONS.length - 1 ? '結果を見る 🎉' : '次へ →';
}

function selectOption(index) {
  answers[currentQuestion] = index;

  // 選択状態を更新
  document.querySelectorAll('.option-btn').forEach((btn, i) => {
    btn.classList.toggle('selected', i === index);
  });

  // 次へボタンを有効化
  elements.nextBtn.disabled = false;
}

// =============================================
// 結果計算
// =============================================

function calculateResult() {
  // スコアを集計
  const scores = {
    sprinter: 0,
    marathon: 0,
    rival: 0,
    explorer: 0,
    reward: 0,
    team: 0
  };

  answers.forEach((answerIndex, questionIndex) => {
    const question = QUESTIONS[questionIndex];
    const selectedOption = question.options[answerIndex];

    Object.entries(selectedOption.scores).forEach(([type, score]) => {
      scores[type] += score;
    });
  });

  // スコアでソート
  const sortedTypes = Object.entries(scores)
    .sort((a, b) => b[1] - a[1])
    .map(([type]) => type);

  return {
    mainType: sortedTypes[0],
    subType: sortedTypes[1],
    scores
  };
}

// =============================================
// 結果表示
// =============================================

function renderResult() {
  const result = calculateResult();
  const mainType = TYPES[result.mainType];
  const subType = TYPES[result.subType];

  // メインタイプ
  elements.resultCard.className = `card ${mainType.className}`;

  // 結果ヘッダーのHTMLを再構築（画像表示用）
  const resultHeaderBox = document.querySelector('.result-header');
  resultHeaderBox.innerHTML = `
    <p class="result-label">あなたの学習タイプは...</p>
    <div class="result-character-container">
      <img src="${mainType.image}" alt="${mainType.name}キャラクター" class="result-character-img" onerror="this.classList.add('error'); this.closest('.result-header').classList.remove('has-image');">
    </div>
    <span id="result-icon" class="result-type-icon">${mainType.icon}</span>
    <h2 id="result-type" class="result-type">${mainType.name}</h2>
    <p id="result-description" class="result-description">${mainType.description}</p>
  `;

  // has-imageクラスを付与（CSSでアイコンを制御するため）
  resultHeaderBox.classList.add('has-image');

  // 要素参照を更新（書き換えたため）
  elements.resultIcon = document.getElementById('result-icon');
  elements.resultType = document.getElementById('result-type');
  elements.resultDescription = document.getElementById('result-description');

  // おすすめ勉強法
  elements.recommendationList.innerHTML = mainType.recommendations.map(rec => `
    <li class="recommendation-item">
      <span class="recommendation-icon">${rec.icon}</span>
      <span class="recommendation-text"><strong>${rec.title}</strong><br>${rec.text}</span>
    </li>
  `).join('');

  // サブタイプ
  elements.subtypeName.textContent = `${subType.icon} ${subType.name}の傾向もあり`;

  // アニメーション
  elements.resultCard.classList.add('pop-in');
}

// =============================================
// シェア機能
// =============================================

function getShareText() {
  const result = calculateResult();
  const mainType = TYPES[result.mainType];
  return `【学習スタイル診断】私は「${mainType.icon} ${mainType.name}」でした！\n\n${mainType.description.slice(0, 50)}...\n\n#学習スタイル診断`;
}

function shareTwitter() {
  const text = encodeURIComponent(getShareText());
  const url = encodeURIComponent(window.location.href);
  window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank');
}

function shareLine() {
  const text = encodeURIComponent(getShareText() + '\n' + window.location.href);
  window.open(`https://line.me/R/msg/text/?${text}`, '_blank');
}

function copyResult() {
  const text = getShareText() + '\n' + window.location.href;
  navigator.clipboard.writeText(text).then(() => {
    showToast('コピーしました！');
  });
}

// =============================================
// 保存機能
// =============================================

function saveResult() {
  const result = calculateResult();
  const saveData = {
    date: new Date().toISOString(),
    mainType: result.mainType,
    subType: result.subType,
    scores: result.scores
  };

  // 過去の結果を取得
  const history = JSON.parse(localStorage.getItem('studyStyleHistory') || '[]');
  history.unshift(saveData);

  // 最新10件を保存
  localStorage.setItem('studyStyleHistory', JSON.stringify(history.slice(0, 10)));

  showToast('結果を保存しました！');
}

// =============================================
// トースト通知
// =============================================

function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add('show');
  setTimeout(() => {
    elements.toast.classList.remove('show');
  }, 2000);
}

// =============================================
// 初期化・イベントリスナー
// =============================================

function init() {
  // スタートボタン
  elements.startBtn.addEventListener('click', () => {
    currentQuestion = 0;
    answers = [];
    showScreen('question');
    renderQuestion();
  });

  // 前へボタン
  elements.prevBtn.addEventListener('click', () => {
    if (currentQuestion > 0) {
      currentQuestion--;
      renderQuestion();
    }
  });

  // 次へボタン
  elements.nextBtn.addEventListener('click', () => {
    if (currentQuestion < QUESTIONS.length - 1) {
      currentQuestion++;
      renderQuestion();
    } else {
      // 結果表示
      showScreen('result');
      renderResult();
    }
  });

  // シェアボタン
  elements.shareTwitter.addEventListener('click', shareTwitter);
  elements.shareLine.addEventListener('click', shareLine);
  elements.shareCopy.addEventListener('click', copyResult);

  // 保存ボタン
  elements.saveBtn.addEventListener('click', saveResult);

  // もう一度ボタン
  elements.retryBtn.addEventListener('click', () => {
    currentQuestion = 0;
    answers = [];
    showScreen('start');
  });
}

// DOMが読み込まれたら初期化
document.addEventListener('DOMContentLoaded', init);
