const BASE_QUESTIONS = [{"id": 1, "level": "Orta", "topic": "Hücre Zarı", "q": "Aşağıdakilerden hangisi hücre zarının temel özelliklerinden biri değildir?", "options": ["Canlı ve esnek yapıdadır.", "Üzerindeki boşluklar sayesinde her türlü maddenin geçişine izin verir.", "Hücreye dışarıdan şekil verir ve onu korur.", "Madde alışverişini kontrol eder."], "ans": 1, "exp": "Hücre zarı 'seçici geçirgen' bir yapıya sahiptir; yani her maddeyi rastgele içeri almaz veya dışarı çıkarmaz."}, {"id": 2, "level": "Orta", "topic": "Hücre Duvarı", "q": "Aşağıdaki yapılardan hangisi bitki hücrelerinde bulunup hayvan hücrelerinde bulunmaz ve cansız/tam geçirgen özelliktedir?", "options": ["Hücre zarı", "Sitoplazma", "Hücre duvarı (Hücre çeperi)", "Çekirdek"], "ans": 2, "exp": "Hücre duvarı bitki hücrelerinde hücre zarının dışında bulunur, cansızdır ve tam geçirgendir; hayvan hücrelerinde yoktur."}, {"id": 3, "level": "Orta", "topic": "Sitoplazma", "q": "Sitoplazma ile ilgili olarak aşağıda verilen bilgilerden hangisi doğrudur?", "options": ["Büyük ölçüde sudan oluşan, yarı akışkan ve jelimsi bir maddedir.", "Yalnızca hayvan hücrelerinde bulunan sert bir tabakadır.", "Hücrenin kalıtsal yönetim merkezidir.", "Cansızdır ve sadece su ile tuzdan oluşur."], "ans": 0, "exp": "Sitoplazma yumurta akı kıvamında, yarı akışkan ve jelimsi bir sıvıdır; hayatsal faaliyetler burada gerçekleşir."}, {"id": 4, "level": "Orta", "topic": "Çekirdek", "q": "Bir hücrede çekirdek çıkarıldığında veya zarar gördüğünde hücrede ilk olarak hangi durumun gerçekleşmesi beklenir?", "options": ["Hücre daha hızlı bölünmeye başlar.", "Hücre duvarı kalınlaşır.", "Hücre sadece şekil değiştirir ama yaşamına aynı şekilde devam eder.", "Hücrenin yönetim ve kontrolü aksar, bir süre sonra hücre ölür."], "ans": 3, "exp": "Çekirdek hücrenin yönetim ve kalıtım merkezidir; onun yokluğunda hücre hayati faaliyetlerini sürdüremez."}, {"id": 5, "level": "Orta", "topic": "Bitki ve Hayvan Hücresi Farkları", "q": "Aşağıdakilerden hangisi bitki ve hayvan hücreleri arasında ortak olan temel kısımlardan biridir?", "options": ["Hücre duvarı", "Çekirdek", "Köşeli hücre şekli", "Kloroplast organeli"], "ans": 1, "exp": "Çekirdek, sitoplazma ve hücre zarı hem bitki hem de hayvan hücresinde ortak olarak bulunur."}, {"id": 6, "level": "Orta", "topic": "Kalıtsal Yapılar", "q": "Kalıtsal yapılar olan kromozom, DNA, gen ve çekirdek yapılarının karmaşıktan basite doğru sıralaması hangi seçenekte doğru verilmiştir?", "options": ["Gen - DNA - Kromozom - Çekirdek", "DNA - Kromozom - Çekirdek - Gen", "Çekirdek - Kromozom - DNA - Gen", "Kromozom - Çekirdek - Gen - DNA"], "ans": 2, "exp": "En kapsamlı yapı çekirdek, onun içinde kromozom, kromozomun yapısında DNA ve DNA'nın görev birimi olan gen yer alır (Çekirdek > Kromozom > DNA > Gen)."}, {"id": 7, "level": "Orta", "topic": "Hücrenin Temel Kısımları", "q": "Bir hayvan hücresinde dıştan içe doğru temel kısımların sıralaması hangi seçenekte doğru verilmiştir?", "options": ["Hücre zarı -> Sitoplazma -> Çekirdek", "Çekirdek -> Sitoplazma -> Hücre zarı", "Hücre duvarı -> Hücre zarı -> Çekirdek", "Sitoplazma -> Hücre zarı -> Çekirdek"], "ans": 0, "exp": "Hayvan hücresinin en dışında hücre zarı bulunur; içinde sitoplazma ve merkeze yakın yerde ise çekirdek yer alır."}, {"id": 8, "level": "Orta", "topic": "Hücre Duvarı", "q": "Aşağıdakilerden hangisi hücre zarı ile hücre duvarı arasındaki farklardan biri değildir?", "options": ["Hücre zarı canlıdır, hücre duvarı cansızdır.", "Hücre zarı seçici geçirgendir, hücre duvarı tam geçirgendir.", "Hücre zarı her iki hücre tipinde de varken, hücre duvarı sadece bitki hücrelerinde bulunur.", "Her ikisi de esnek ve yumuşak yapıda olup hücreye şekil verir."], "ans": 3, "exp": "Hücre duvarı esnek değil, sert ve dayanıklıdır; bitki hücresine sabit bir köşeli şekil kazandırır."}, {"id": 9, "level": "Orta", "topic": "Çekirdek", "q": "Göz rengi, saç şekli ve ten rengi gibi kalıtsal özelliklerimizin şifreleri hücrenin hangi temel kısmında saklanır?", "options": ["Hücre zarı", "Çekirdek", "Sitoplazma", "Hücre duvarı"], "ans": 1, "exp": "Kalıtsal materyal (DNA, kromozom) çekirdeğin içerisinde bulunur."}, {"id": 10, "level": "Orta", "topic": "Sitoplazma", "q": "Sitoplazma içerisinde gerçekleşen olaylarla ilgili aşağıdaki ifadelerden hangisi doğrudur?", "options": ["Sadece katı maddeler bulunur, sıvı yer almaz.", "Kalıtsal bilgiyi sonraki nesillere aktaran DNA molekülü sitoplazmada üretilir.", "Beslenme, solunum ve boşaltım gibi hayatsal faaliyetlerin gerçekleştiği yerdir.", "Hücreyi dış etkenlere karşı tamamen izole eder ve madde girişini engeller."], "ans": 2, "exp": "Hücredeki temel hayatsal faaliyetler yarı akışkan sıvı olan sitoplazma içinde gerçekleşir."}, {"id": 11, "level": "Zor", "topic": "Hücre Zarı - Deney Analizi", "q": "Öğretmen laboratuvarda iki özdeş yumurtanın kabuğunu sirke içinde eriterek sadece zarını (hücre zarı modeli) ortaya çıkarıyor. 1. yumurtayı saf suya, 2. yumurtayı ise yoğun tuzlu suya koyuyor. Bir süre sonra 1. yumurtanın şiştiğini, 2. yumurtanın ise büzüştüğünü gözlemliyor. Bu deneye dayanarak aşağıdakilerden hangisi söylenebilir?", "options": ["Hücre zarı seçici geçirgen özelliğe sahiptir ve su molekülleri zarından geçiş yapabilir.", "Yumurta zarı cansız olduğu için her iki yönde de madde geçişini durdurmuştur.", "Hücre zarı sadece büyük maddelerin geçişine izin verir.", "Yumurtanın kabuğu eridiği için hücre çekirdeği yok olmuştur."], "ans": 0, "exp": "Yumurta zarı su giriş çıkışına izin vererek hücre zarı gibi davranmış ve su geçişiyle boyut değiştirmiştir."}, {"id": 12, "level": "Zor", "topic": "Bitki ve Hayvan Hücresi - Gözlem", "q": "Bir öğrenci mikroskop altında iki farklı hücreyi inceliyor: 1. Hücre köşeli şekilde ve dış kısmında kalın, sert bir sınır var. 2. Hücre oval şekilde ve sadece esnek, ince bir dış sınır var. Bu öğrencinin gözlemleriyle ilgili aşağıdaki yorumlardan hangisi kesinlikle doğrudur?", "options": ["1. hücre hayvan hücresi, 2. hücre bitki hücresidir.", "Her iki hücrede de çekirdek bulunmaz.", "1. hücrede hücre duvarı varken 2. hücrede yoktur.", "1. hücre bitki hücresi olup hücre duvarına sahiptir; 2. hücre ise hayvan hücresidir."], "ans": 3, "exp": "Köşeli yapı ve kalın dış sınır hücre duvarını (bitki hücresi), ince esnek sınır ise hücre zarını (hayvan hücresi) işaret eder."}, {"id": 13, "level": "Zor", "topic": "Hücre Temel Kısımları - Tablo Analizi", "visual": "<table style=\"width:100%;max-width:440px;margin:12px auto;border-collapse:collapse;font-size:14px;text-align:center;background:#fff;\"><thead><tr style=\"background:#e2e8f0;color:#0f172a;\"><th style=\"border:1px solid #94a3b8;padding:6px;\">Hücre</th><th style=\"border:1px solid #94a3b8;padding:6px;\">Hücre Zarı</th><th style=\"border:1px solid #94a3b8;padding:6px;\">Sitoplazma</th><th style=\"border:1px solid #94a3b8;padding:6px;\">Çekirdek</th><th style=\"border:1px solid #94a3b8;padding:6px;\">Hücre Duvarı</th></tr></thead><tbody><tr><td style=\"border:1px solid #94a3b8;padding:6px;font-weight:bold;\">K</td><td style=\"border:1px solid #94a3b8;padding:6px;\">+</td><td style=\"border:1px solid #94a3b8;padding:6px;\">+</td><td style=\"border:1px solid #94a3b8;padding:6px;\">+</td><td style=\"border:1px solid #94a3b8;padding:6px;\">-</td></tr><tr><td style=\"border:1px solid #94a3b8;padding:6px;font-weight:bold;\">L</td><td style=\"border:1px solid #94a3b8;padding:6px;\">+</td><td style=\"border:1px solid #94a3b8;padding:6px;\">+</td><td style=\"border:1px solid #94a3b8;padding:6px;\">+</td><td style=\"border:1px solid #94a3b8;padding:6px;\">+</td></tr><tr><td style=\"border:1px solid #94a3b8;padding:6px;font-weight:bold;\">M</td><td style=\"border:1px solid #94a3b8;padding:6px;\">-</td><td style=\"border:1px solid #94a3b8;padding:6px;\">+</td><td style=\"border:1px solid #94a3b8;padding:6px;\">+</td><td style=\"border:1px solid #94a3b8;padding:6px;\">-</td></tr></tbody></table>", "q": "Tabloda K, L ve M hücrelerinin sahip olduğu temel yapılar '+' işaretiyle gösterilmiştir. Buna göre K, L ve M hücrelerinin sınıflandırılması aşağıdakilerin hangisinde doğru verilmiştir?", "options": ["K ve L bitki hücresidir; M canlı değildir.", "K hayvan hücresi, L bitki hücresi; M ise hücre zarı eksik olduğu için temel kısımlar bakımından hatalı bir gösterimdir.", "K, L ve M bitki hücresidir.", "K bitki hücresi, L hayvan hücresidir."], "ans": 1, "exp": "Hücre zarı olmayan bir yapı canlı bir hücre kabul edilemez; duvarı olmayan K hayvan, duvarı olan L ise bitki hücresidir."}, {"id": 14, "level": "Zor", "topic": "Kalıtsal Yapılar - Muhakeme", "q": "Fen Bilimleri dersinde bir öğrenci: 'Gelişmiş canlıların her zaman daha fazla kromozoma sahip olması gerekir' şeklinde bir hipotez kuruyor. Ancak eğrelti otunun 500, insanın ise 46 kromozoma sahip olduğunu öğreniyor. Bu durumda öğrencinin hipoteziyle ilgili aşağıdaki çıkarımlardan hangisi doğrudur?", "options": ["Hipotez doğrudur, çünkü eğrelti otu insandan daha gelişmiş bir canlıdır.", "Kromozomlar çekirdekte değil sitoplazmada yer alır.", "Hipotez yanlıştır; kromozom sayısının fazla olması canlının daha gelişmiş olduğunu göstermez.", "Eğrelti otunda çekirdek bulunmaz."], "ans": 2, "exp": "Kromozom sayısı türden türe değişir ve canlının gelişmişlik düzeyiyle doğrudan ilişkili değildir."}, {"id": 15, "level": "Zor", "topic": "Hücre Zarı ve Hücre Duvarı - Senaryo", "q": "Bir bitki hücresi çok bol su bulunan saf su ortamına bırakıldığında şişer fakat patlamaz. Aynı deney bir hayvan hücresinde yapıldığında hayvan hücresi su alarak şişer ve bir süre sonra patlar. Bu durumun temel sebebi aşağıdakilerden hangisidir?", "options": ["Bitki hücresinde hücre zarının dışında yer alan sert hücre duvarının hücreyi aşırı şişmeye karşı koruması.", "Hayvan hücresinde hücre zarı bulunmaması.", "Bitki hücresinde çekirdek bulunmaması.", "Hayvan hücresinin sitoplazmasının çok sert olması."], "ans": 0, "exp": "Cansız ve sert olan hücre duvarı (hücre çeperi), bitki hücresinin aşırı su alıp patlamasını önler."}, {"id": 16, "level": "Zor", "topic": "Çekirdek ve Kalıtsal Yapılar", "q": "Çekirdek içerisinde yer alan kalıtsal yapılarla ilgili bir model hazırlamak isteyen bir öğrenci, en büyük yapıdan en küçük birime doğru 1: DNA, 2: Kromozom, 3: Gen, 4: Çekirdek kartlarını hazırlamıştır. Bu kartları dıştan içe (kapsayıcıdan özele) doğru dizebilmesi için doğru sıralama nasıl olmalıdır?", "options": ["3 - 1 - 2 - 4", "2 - 4 - 1 - 3", "4 - 2 - 1 - 3", "1 - 3 - 2 - 4"], "ans": 2, "exp": "Çekirdek (4) en kapsayıcıdır; içinde kromozom (2), kromozomun içinde DNA (1) ve DNA'nın görev birimi gen (3) bulunur."}, {"id": 17, "level": "Zor", "topic": "Hücre Zarı - Seçici Geçirgenlik Deneyi", "q": "Laboratuvarda bir kap içerisine nişasta ve su karışımı konuyor. Bu kabın ağzına seçici geçirgen bir zar gerilip saf su dolu başka bir kabın içine daldırılıyor. Bir süre sonra su moleküllerinin zardan geçip nişasta bulunan kaba girdiği, fakat nişasta moleküllerinin dışarı çıkamadığı gözlemleniyor. Bu deney hücre zarının hangi özelliğini doğrudan kanıtlar?", "options": ["Hücre zarının 'seçici geçirgen' (bazı maddeleri geçirip bazılarını geçirmeyen) yapıda olduğunu.", "Hücre zarının cansız ve tam geçirgen olduğunu.", "Çekirdeğin hücreyi yönettiğini.", "Sitoplazmanın yarı akışkan olduğunu."], "ans": 0, "exp": "Küçük moleküllerin (su) geçmesine izin verirken büyük moleküllerin (nişasta) geçişine izin vermemesi seçici geçirgenliktir."}, {"id": 18, "level": "Zor", "topic": "Hücrenin Temel Kısımları - Sentez", "q": "Bir araştırmacı, elindeki bilinmeyen bir tek hücreli canlının dış yüzeyini incelediğinde hem esnek bir zar hem de bu zarın dışında sert ek bir katman (hücre duvarı) tespit ediyor. Ayrıca canlıda tek bir yönetim merkezi (çekirdek) ve arayı dolduran jelimsi bir sıvı görüyor. Buna göre bu canlıyla ilgili aşağıdakilerden hangisi söylenebilir?", "options": ["Kesinlikle hayvanlar alemine ait bir hücredir.", "Temel kısımları sadece sitoplazma ve çekirdektir.", "Hücre zarı, sitoplazma, çekirdek ve hücre duvarı gibi temel kısımların tamamına sahip hücre duvarlı bir canlıdır.", "Bu canlıda kalıtsal bilgi bulunmaz."], "ans": 2, "exp": "Açıklamadaki yapılar (hücre zarı + hücre duvarı + sitoplazma + çekirdek) hücre duvarı taşıyan gelişmiş bir hücreyi tanımlar."}, {"id": 19, "level": "Zor", "topic": "Sitoplazma ve Hayatsal Faaliyetler", "q": "Hücrede gerçekleşen solunum, beslenme ve atık maddelerin uzaklaştırılması gibi olayların büyük bir kısmı sitoplazma içerisinde gerçekleşir. Sitoplazmanın bu işlevi görebilmesi için öncelikli olarak aşağıdakilerden hangisine sahip olması gerekir?", "options": ["Tamamen katı ve kristalize bir yapıya", "Yarı akışkan, jelimsi ve madde alışverişine uygun sıvı bir ortama", "Dış ortamla irtibatı tamamen kesen sert bir duvara", "Kalıtsal genleri doğrudan kendisinin üretmesine"], "ans": 1, "exp": "Jelimsi ve yarı akışkan yapısı, maddelerin sitoplazma içerisinde rahatça hareket etmesine ve tepkimelerin gerçekleşmesine olanak tanır."}, {"id": 20, "level": "Zor", "topic": "Hücre Modeli ve Analiz", "q": "Bir öğrenci okul projesi için hücre modeli tasarlıyor: En dışa sert plastik bir kavanoz koyuyor (1. kısım), kavanozun hemen içine esnek şeffaf bir poşet yerleştiriyor (2. kısım), içini jelatinle dolduruyor (3. kısım) ve tam merkeze yönetici kartların olduğu küçük bir kutu koyuyor (4. kısım). Bu modelde sırasıyla 1, 2, 3 ve 4 numaralı kısımlar hücrenin hangi yapılarına karşılık gelir?", "options": ["1: Hücre zarı, 2: Hücre duvarı, 3: Çekirdek, 4: Sitoplazma", "1: Sitoplazma, 2: Çekirdek, 3: Hücre zarı, 4: Hücre duvarı", "1: Hücre zarı, 2: Sitoplazma, 3: Çekirdek, 4: Hücre duvarı", "1: Hücre duvarı, 2: Hücre zarı, 3: Sitoplazma, 4: Çekirdek"], "ans": 3, "exp": "En dıştaki sert kavanoz hücre duvarı (1), altındaki esnek poşet hücre zarı (2), içindeki jelatin sitoplazma (3) ve yönetim kutusu çekirdektir (4)."}];
const LETTERS = ["A", "B", "C", "D"];

let activeQuestions = [];
let userAnswers = [];
let currentIndex = 0;
let timerInterval = null;
let remainingSeconds = 1200;
let isTimed = true;
let isFinished = false;
let soundEnabled = true;
let audioCtx = null;

function getAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    try {
      const resumeResult = audioCtx.resume();
      if (resumeResult && typeof resumeResult.catch === "function") {
        resumeResult.catch(() => {});
      }
    } catch (e) {
      // Ses başlatılamasa da test çalışmaya devam eder.
    }
  }
  return audioCtx;
}

function playTone(freq, startTime, duration, type, volume) {
  const ctx = getAudioContext();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type || "sine";
  osc.frequency.setValueAtTime(freq, startTime);

  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.exponentialRampToValueAtTime(volume || 0.18, startTime + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(startTime);
  osc.stop(startTime + duration + 0.02);
}

function playSound(kind) {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  if (kind === "correct") {
    playTone(523.25, now, 0.13, "triangle", 0.2);        // C5
    playTone(659.25, now + 0.11, 0.13, "triangle", 0.22); // E5
    playTone(783.99, now + 0.22, 0.25, "triangle", 0.24); // G5
  } else if (kind === "wrong") {
    playTone(311.13, now, 0.18, "sawtooth", 0.14);        // Eb4
    playTone(233.08, now + 0.16, 0.30, "sawtooth", 0.16); // Bb3
  } else if (kind === "finish") {
    playTone(523.25, now, 0.12, "sine", 0.18);
    playTone(659.25, now + 0.12, 0.12, "sine", 0.18);
    playTone(783.99, now + 0.24, 0.12, "sine", 0.18);
    playTone(1046.50, now + 0.36, 0.32, "sine", 0.22);
  }
}

function toggleSound() {
  soundEnabled = !soundEnabled;
  const btn = document.getElementById("sound-toggle-btn");
  btn.textContent = soundEnabled ? "🔊 Ses Açık" : "🔇 Ses Kapalı";
  if (soundEnabled) {
    const ctx = getAudioContext();
    if (ctx) playTone(660, ctx.currentTime, 0.1, "sine", 0.15);
  }
}

function shuffleArray(arr) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }
  return copy;
}

function prepareQuestions() {
  const shuffleQ = document.getElementById("shuffle-questions-chk").checked;
  const shuffleO = document.getElementById("shuffle-options-chk").checked;

  let cloned = BASE_QUESTIONS.map(q => {
    const mappedOpts = q.options.map((text, idx) => ({
      text: text,
      isCorrect: idx === q.ans
    }));
    const finalOpts = shuffleO ? shuffleArray(mappedOpts) : mappedOpts;
    const newAnsIndex = finalOpts.findIndex(o => o.isCorrect);

    return {
      id: q.id,
      level: q.level,
      topic: q.topic,
      visual: q.visual || "",
      q: q.q,
      options: finalOpts.map(o => o.text),
      ans: newAnsIndex,
      exp: q.exp
    };
  });

  if (shuffleQ) {
    cloned = shuffleArray(cloned);
  }
  return cloned;
}

function startQuiz() {
  soundEnabled = document.getElementById("sound-chk").checked;
  document.getElementById("sound-toggle-btn").textContent = soundEnabled ? "🔊 Ses Açık" : "🔇 Ses Kapalı";
  // Ses sistemi desteklenmese bile testin başlamasını engelleme.
  if (soundEnabled) {
    try { getAudioContext(); } catch (e) { soundEnabled = false; }
  }

  activeQuestions = prepareQuestions();
  userAnswers = new Array(activeQuestions.length).fill(null);
  currentIndex = 0;
  isFinished = false;

  const mins = parseInt(document.getElementById("duration-select").value, 10);
  isTimed = mins > 0;
  remainingSeconds = mins * 60;

  document.getElementById("menu-screen").classList.add("hidden");
  document.getElementById("result-screen").classList.add("hidden");
  document.getElementById("quiz-screen").classList.remove("hidden");

  renderDots();
  renderQuestion();

  clearInterval(timerInterval);
  const timerEl = document.getElementById("timer-display");
  if (isTimed) {
    timerEl.classList.remove("hidden", "timer-low");
    updateTimerDisplay();
    timerInterval = setInterval(() => {
      if (isFinished) {
        clearInterval(timerInterval);
        return;
      }
      remainingSeconds--;
      updateTimerDisplay();
      if (remainingSeconds <= 0) {
        clearInterval(timerInterval);
        finishQuiz(true);
      }
    }, 1000);
  } else {
    timerEl.classList.add("hidden");
  }
}

function updateTimerDisplay() {
  const m = Math.floor(Math.max(0, remainingSeconds) / 60);
  const s = Math.max(0, remainingSeconds) % 60;
  const el = document.getElementById("timer-display");
  el.textContent = String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  if (remainingSeconds <= 60) {
    el.classList.add("timer-low");
  } else {
    el.classList.remove("timer-low");
  }
}

function renderDots() {
  const container = document.getElementById("q-dots");
  container.innerHTML = "";
  activeQuestions.forEach((q, idx) => {
    const btn = document.createElement("button");
    btn.className = "dot";
    btn.textContent = idx + 1;
    if (idx === currentIndex) btn.classList.add("active");
    if (userAnswers[idx] !== null) {
      if (userAnswers[idx] === q.ans) btn.classList.add("done-ok");
      else btn.classList.add("done-err");
    }
    btn.onclick = () => {
      currentIndex = idx;
      renderQuestion();
    };
    container.appendChild(btn);
  });
}

function renderQuestion() {
  const q = activeQuestions[currentIndex];
  const chosen = userAnswers[currentIndex];

  document.getElementById("progress-text").textContent = "Soru: " + (currentIndex + 1) + " / " + activeQuestions.length;
  document.getElementById("q-number").textContent = "Soru " + (currentIndex + 1);
  document.getElementById("q-topic").textContent = q.topic;

  const levelEl = document.getElementById("q-level");
  levelEl.textContent = q.level;
  levelEl.className = q.level === "Zor" ? "q-level-zor" : "q-level-orta";

  document.getElementById("q-visual").innerHTML = q.visual ? q.visual : "";
  document.getElementById("q-text").textContent = q.q;

  const optsContainer = document.getElementById("options-container");
  optsContainer.innerHTML = "";

  q.options.forEach((optText, idx) => {
    const btn = document.createElement("button");
    btn.className = "opt-btn";
    btn.innerHTML = '<span class="opt-letter">' + LETTERS[idx] + '</span><span>' + optText + '</span>';

    if (chosen !== null || isFinished) {
      btn.disabled = true;
      if (idx === q.ans) {
        btn.classList.add("opt-correct");
      } else if (idx === chosen && chosen !== q.ans) {
        btn.classList.add("opt-wrong");
      }
    } else {
      btn.onclick = () => selectOption(idx);
    }
    optsContainer.appendChild(btn);
  });

  const expBox = document.getElementById("exp-box");
  if (chosen !== null || isFinished) {
    expBox.style.display = "block";
    if (chosen === q.ans) {
      expBox.className = "exp-box exp-ok";
      expBox.innerHTML = "<strong>Doğru!</strong> " + q.exp;
    } else if (chosen === null) {
      expBox.className = "exp-box exp-err";
      expBox.innerHTML = "<strong>Boş Bırakıldı (Doğru Cevap: " + LETTERS[q.ans] + ").</strong> " + q.exp;
    } else {
      expBox.className = "exp-box exp-err";
      expBox.innerHTML = "<strong>Yanlış (Doğru Cevap: " + LETTERS[q.ans] + ").</strong> " + q.exp;
    }
  } else {
    expBox.style.display = "none";
  }

  document.getElementById("prev-btn").disabled = currentIndex === 0;
  const nextBtn = document.getElementById("next-btn");
  if (currentIndex === activeQuestions.length - 1) {
    nextBtn.textContent = isFinished ? "Sonuçlara Dön" : "Testi Bitir ✓";
    nextBtn.onclick = () => finishQuiz(false);
  } else {
    nextBtn.textContent = "Sonraki →";
    nextBtn.onclick = () => changeQuestion(1);
  }

  renderDots();
}

function selectOption(idx) {
  if (userAnswers[currentIndex] !== null || isFinished) return;
  userAnswers[currentIndex] = idx;
  const isRight = idx === activeQuestions[currentIndex].ans;
  playSound(isRight ? "correct" : "wrong");
  renderQuestion();
}

function changeQuestion(delta) {
  const next = currentIndex + delta;
  if (next >= 0 && next < activeQuestions.length) {
    currentIndex = next;
    renderQuestion();
  }
}

function finishQuiz(timeUp) {
  if (!isFinished) {
    playSound("finish");
  }
  isFinished = true;
  clearInterval(timerInterval);

  let correct = 0;
  let wrong = 0;
  let empty = 0;

  activeQuestions.forEach((q, idx) => {
    if (userAnswers[idx] === null) empty++;
    else if (userAnswers[idx] === q.ans) correct++;
    else wrong++;
  });

  document.getElementById("quiz-screen").classList.add("hidden");
  document.getElementById("result-screen").classList.remove("hidden");

  document.getElementById("result-title").textContent = timeUp ? "Süre Doldu!" : "Test Tamamlandı!";
  document.getElementById("result-subtitle").textContent = "Toplam " + activeQuestions.length + " sorudan " + correct + " doğru yaptınız (Puan: " + (correct * 5) + " / 100).";
  document.getElementById("stat-correct").textContent = correct;
  document.getElementById("stat-wrong").textContent = wrong;
  document.getElementById("stat-empty").textContent = empty;
}

function reviewQuiz() {
  document.getElementById("result-screen").classList.add("hidden");
  document.getElementById("quiz-screen").classList.remove("hidden");
  currentIndex = 0;
  renderQuestion();
}

function goMenu() {
  clearInterval(timerInterval);
  document.getElementById("quiz-screen").classList.add("hidden");
  document.getElementById("result-screen").classList.add("hidden");
  document.getElementById("menu-screen").classList.remove("hidden");
}
