// RMS envelope of the 6.625 s reference clip, in 192 equal bins. No audio samples.
const envelope = [
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 18, 31, 26, 26, 2, 3, 9, 23, 10, 2, 12, 25, 42, 46, 36, 25, 29, 22, 15, 13,
  12, 25, 31, 38, 27, 8, 1, 1, 1, 1, 15, 33, 24, 22, 15, 11, 8, 10, 9, 6, 4, 15, 11, 8, 15, 18, 17, 12, 17, 15, 12,
  7, 7, 19, 23, 25, 20, 15, 6, 2, 9, 5, 2, 1, 8, 12, 2, 4, 11, 17, 35, 40, 33, 20, 4, 9, 17, 25, 28, 14, 12, 0, 5,
  2, 4, 11, 18, 19, 13, 10, 9, 6, 5, 5, 3, 18, 23, 22, 21, 18, 15, 14, 13, 11, 11, 10, 7, 1, 10, 8, 3, 4, 4, 3, 1,
  1, 9, 24, 30, 22, 17, 15, 23, 19, 2, 2, 1, 2, 4, 2, 11, 30, 34, 20, 10, 4, 9, 12, 15, 11, 9, 8, 11, 4, 1, 1, 14,
  8, 1, 8, 19, 31, 30, 23, 16, 11, 6, 1, 9, 11, 9, 7, 2, 3, 6, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
];

function renderReport(en) {
  const t = (zh, english) => (en ? english : zh);
  const $ = (id) => document.getElementById(id);
  document.documentElement.lang = t('zh-CN', 'en');
  document.title = t('麒麟 X90 端侧实时语音翻译', 'On-device speech translation on Kirin X90') + ' | HarmonyOS PC';
  $('language').textContent = t('English', '中文');
  $('language').lang = t('en', 'zh-CN');
  $('download').title = t('下载基准数据 JSON', 'Download benchmark JSON');
  $('download').setAttribute('aria-label', $('download').title);
  const nav = {
    overview: t('总览', 'Overview'),
    architecture: t('模型优化', 'Models'),
    streaming: t('实时调度', 'Streaming'),
    validation: t('质量验证', 'Validation'),
    benchmark: 'Benchmark',
  };
  document.querySelector('nav').innerHTML = Object.entries(nav)
    .map(([id, title]) => `<a href="#${id}">${title}</a>`)
    .join('');
  const section = (id, num, title, body) =>
    `<section id="${id}"><div class="eyebrow">${num} / ${nav[id]}</div><h2>${title}</h2>${body}</section>`;
  const model = (type, name, desc, detail, link) =>
    `<article class="stage ${type}"><div><b>${type.toUpperCase()}</b><h3>${name}</h3></div><div><p>${desc}</p><p>${detail}</p><a href="#${link}">${t('查看实测', 'Measurements')} ↘</a></div></article>`;
  const item = (title, body) => `<div><h3>${title}</h3><p>${body}</p></div>`;
  document.querySelector('main').innerHTML = `
  <section id="overview">
    <div class="eyebrow">KIRIN X90 &nbsp;/&nbsp; ${t('工程报告', 'ENGINEERING REPORT')} &nbsp;·&nbsp; 2026.12.22</div>
    <h1>${t('麒麟 X90 端侧实时语音翻译', 'On-device speech translation on Kirin X90')}</h1>
    <p class="lead">${t('Whisper Small 识别原文，MarianMT 翻译，Piper 合成译音。三步都在 HarmonyOS PC 本地执行，支持中英双向翻译。', 'Whisper Small transcribes speech, MarianMT translates it and Piper speaks the result. Both translation directions run locally on HarmonyOS PC.')}</p>
    <figure class="wave"><figcaption>LibriSpeech &nbsp; / &nbsp; EN → ZH <span>6.625 s</span></figcaption><div aria-hidden="true">${envelope.map((h) => `<i style="height:${Math.max(2, h * 2)}%"></i>`).join('')}</div></figure>
    <div id="roundtrip"></div>
    <p class="note">${t('同一段英文录音，按版本比较预热后的中位数。计时从提交音频到收到完整 WAV，含传输，不含录音、静音检测和播放。', 'Warm medians across builds on the same English clip. The clock runs from submission to complete WAV receipt, including transport but excluding capture, silence detection and playback.')}</p>
  </section>
  ${section(
    'architecture',
    '01',
    t('三段推理如何分配给 CPU 与 NPU', 'How the three stages share the CPU and NPU'),
    model(
      'stt',
      'Whisper Small',
      t(
        'NPU 负责 12 层编码器中前馈网络（FFN）的两次线性投影。音频前端、注意力和解码留在 CPU，计算内核使用 W8A8。把 QKV 投影也移到 NPU 后，12 段录音有 9 段变慢，因此默认保留 CPU 路径。',
        'The NPU runs both feed-forward projections in all 12 encoder layers. The CPU handles audio features, attention and decoding with W8A8 kernels. Offloading QKV slowed 9 of 12 clips, so QKV stays on the CPU by default.',
      ),
      t(
        '短句首尾很安静时优先用长静音窗，减少重复编码。遇到循环输出或缺少结束符时，换窗重试一次。该策略针对 1 至 6 秒的英文输入，跨草稿的编码器缓存仍待验证。',
        'For 1–6 s English clips with quiet edges, a longer silence window goes first. A token loop or missing end marker triggers one retry with the other window. Encoder reuse across drafts remains untested.',
      ),
      'corpus',
    ) +
      model(
        'mt',
        'MarianMT',
        t(
          '编码器和解码器的线性投影都在 NPU 执行。两次 FFN 投影、偏置和 Swish 融入一张 FP16 计算图，减少中间数据搬运。21 步译文的 NNRt 调用从 837 次降至 699 次。',
          'All encoder and decoder linear projections run on the NPU. One FP16 graph fuses both FFN projections, biases and Swish, reducing buffer transfers. A 21-step translation went from 837 to 699 NNRt calls.',
        ),
        t(
          '编码阶段预先计算交叉注意力的 K/V。解码时复用历史缓存和工作缓冲区，只有同一候选分出多条路径才复制历史。英译中保留 4 条候选，中译英保留 6 条。',
          'The encoder precomputes cross-attention keys and values. Decoding reuses scratch buffers and KV slots, copying history only when siblings branch. Beam widths stay at four for English to Chinese and six for the reverse.',
        ),
        'optimizations',
      ) +
      model(
        'tts',
        'Piper INT8',
        t(
          '在声码器前拆分 ONNX 图。三处转置卷积拆成 NPU 矩阵乘和 CPU 重叠相加，每一级的三条残差分支、六层卷积合成一张图。CPU 保留前端、末层卷积和波形缩放。',
          'The ONNX graph splits before the vocoder. Three transposed convolutions become NPU matrix multiplies and CPU overlap-add. Each stage fuses three residual branches with six convolutions. The CPU retains the frontend, final convolution and waveform scaling.',
        ),
        t(
          '每块处理 2,048 个采样点，两侧各保留 45 点上下文，并屏蔽补零区，保护句尾。短句测试比较 1 至 6 线程后，默认使用 4 线程，并按物理核心拓扑安排 Piper 和 MarianMT。',
          'Blocks of 2,048 samples keep 45 samples of context on each side. Padding masks protect the ending. Short-phrase tests favored four CPU threads. CPU placement follows physical-core topology for Piper and MarianMT.',
        ),
        'tts',
      ),
  )}
  ${section(
    'streaming',
    '02',
    t('让下一步提前开始', 'Starting the next stage sooner'),
    `
    <p class="lead">${t('跨句时，上一句的合成与下一句的识别可以并行。同一句里，稳定的前半句也能先交给 Piper。', 'Piper can synthesize one sentence while Whisper processes the next. Within a sentence, a stable opening can reach Piper before translation ends.')}</p>
    <figure class="lanes"><figcaption>${t('同句并行 · 实验模式', 'Within-sentence overlap · experimental')}<span>${t('示意图，非实测比例', 'Illustrative, not to scale')}</span></figcaption>
      ${[
        ['Whisper', 'stt', 1, 5, t('识别', 'Transcribe')],
        ['MarianMT', 'mt', 5, 11, t('翻译', 'Translate')],
        ['Piper', 'tts', 8, 15, t('合成首段及余文', 'Synthesize both parts')],
        [t('播放', 'Playback'), 'play', 11, 17, t('播放首段', 'Play first part')],
      ]
        .map(
          ([label, cls, a, b, desc]) =>
            `<div><strong>${label}</strong><div><span class="${cls}" style="grid-column:${a}/${b}">${desc}</span></div></div>`,
        )
        .join('')}
    </figure>
    <div class="method-grid">
    ${item(t('预加载与独立队列', 'Preload and separate queues'), t('打开页面时并行加载识别翻译模型和 Piper。翻译、合成各有独立队列，定稿优先，过期草稿取消。播放按原句顺序排队，关闭 TTS 会清空待播任务。', 'The page loads STT and MT alongside Piper. Separate queues prioritize final requests and discard stale drafts. Audio plays in order. Disabling TTS clears pending speech.'))}
    ${item(t('在停顿期间提前识别', 'Use the pause for recognition'), t('按采样点精确计算 480 ms 停顿。有效语音满 2 秒后尝试一次草稿。默认可在静音 320 ms 时提前识别；实验模式满足低噪声条件时可提早至 200 ms。继续说话会作废候选，确认后直接复用。', 'Sample counts set the 480 ms endpoint. A draft can start after 2 s of speech. An idle engine can try the final pass after 320 ms of silence, or 200 ms in quiet experimental conditions. Resumed speech invalidates it. Confirmation reuses the result.'))}
    ${item(t('区分草稿与稳定前缀', 'Separate drafts from stable prefixes'), t('两次草稿原文和首分句一致时可以预合成，只缓存音频。断句确认后，MarianMT 每步检查全部活跃候选和仍可能胜出的已结束候选。共同前缀到达自然分句边界、有足够后文时，允许提前播出首段。', 'Matching drafts can precompute audio without playing it. After endpoint confirmation, MarianMT checks every live beam and retained finished candidate. Only a shared prefix with a phrase boundary and enough right context can trigger early speech.'))}
    ${item(t('按文本位置续播', 'Resume from the speech cursor'), t('每句最多提前播一段，定稿后核对已提交文字，只合成剩余部分。遇到分歧时丢弃未播放的缓存，已播出则停止后续播报。缺少可靠分界时，等待整句译文。', 'At most one phrase plays early. The final pass checks its text and requests only the suffix. A mismatch discards unplayed audio or stops further speech if playback began. Without a reliable boundary, Piper waits for the full text.'))}
    </div><a class="more" href="#scheduling">${t('对比三种首播计时口径', 'Compare first-audio measurements')} ↘</a>`,
  )}
  ${section(
    'validation',
    '03',
    t('从字幕首字到译音首播', 'From first caption to first audio'),
    `
    <p class="lead">${t('演示时可以低声播放导入的原音。原音和识别分帧共用音频时钟，音量控制只影响监听。字幕可能在说完前出现，译音按队列排定，两者都以最后一个有声帧为参照。', 'The demo can play an imported recording quietly alongside the translation. Playback and segmentation share a clock, while monitor gain leaves recognition untouched. Captions may precede the last voiced frame. Scheduled speech includes the playback queue.')}</p>
    <div class="method-grid">
    ${item(t('异常复测', 'Regression check'), t('一条 4.82 秒录音曾触发重复听写。换窗重试配合翻译优化后，解码从 158 步缩短到 16 步，两次回归测试都恢复为单句。12 段对照中，11 段原文、10 段译文与原版逐字相同。', 'A 4.82 s clip once triggered repeated transcription. A window retry and MT changes cut decoding from 158 to 16 steps. Both regression runs recovered one sentence. Across 12 clips, 11 transcripts and 10 translations matched the original build exactly.'))}
    ${item(t('仍需验证', 'Open questions'), t('FP16 融合改变过一条译文的措辞。分段播报的语调、真实扬声器出声时间和大样本准确率还需评估。后续实验将测试增量 Mel 特征、编码复用和高置信候选的预合成。', 'FP16 fusion changed the wording of one translation. Prosody, physical speaker onset and accuracy at scale still need evaluation. Future tests include incremental Mel features, encoder reuse and speculative synthesis from high-confidence candidates.'))}
    </div>`,
  )}
  <section id="benchmark"><div class="eyebrow">04 / ${t('真机数据', 'DEVICE MEASUREMENTS')}</div><h2>Benchmark</h2><div id="tabs"></div><div id="panels"></div></section>
  <footer>HarmonyOS PC &nbsp; / &nbsp; Kirin X90 &nbsp; · &nbsp; ${t('实验数据快照', 'Experimental snapshot')} &nbsp; 2026.12.22</footer>`;
  renderPanels(t);
}

function renderPanels(t) {
  const block = (id, cls = '') => `<div id="${id}" class="${cls}"></div>`;
  const detail = (name, id) => `<details><summary>${name}</summary>${block(id)}</details>`;
  const controls = (key, choices) =>
    `<div class="segmented">${Object.entries(choices)
      .map(([v, name], i) => `<button data-${key}="${v}" aria-pressed="${!i}">${name}</button>`)
      .join('')}</div>`;
  const title = (name, id) => `<h3>${name}</h3>${block(id)}`;
  const note = (text) => `<p class="note">${text}</p>`;
  const panels = [
    [
      'optimizations',
      t('优化对比', 'Before / after'),
      t(
        '同一段 6.625 秒英文录音，比较两轮独立的优化实验。每列分别取稳态中位数。',
        'Two separate experiments on the same 6.625 s English clip. Each column reports its own warm median.',
      ),
      block('optimization-summary', 'summary') +
        title(
          t('第一轮 · FFN 融合、缓存复用与 CPU 调度', 'Round 1 · FFN fusion, buffer reuse and CPU placement'),
          'optimization-table',
        ) +
        title(t('第二轮 · Piper 声码器迁移到 NPU', 'Round 2 · Piper vocoder offload'), 'piper-ab-table') +
        title(
          t(
            'MarianMT 微基准 · 固定 16 行图，每组交替测试 200 次',
            'MarianMT microbenchmark · 16-row graphs, 200 alternating measurements per group',
          ),
          'ffn-table',
        ) +
        note(
          t(
            'FFN 相对 L2 误差约 0.21%。固定中间输入下，Piper 混合声码器相对原 INT8 波形的误差为中文 1.981%、英文 1.878%。听感需单独评估。',
            'Relative L2 error: ~0.21% for FFN. On fixed inputs the hybrid vocoder differed from INT8 by 1.981% in Chinese and 1.878% in English. Listening quality requires a separate evaluation.',
          ),
        ),
    ],
    [
      'scheduling',
      t('调度与首播', 'Scheduling'),
      t(
        '三种计时起点分别是已确认译文、识别原文和原句结束。各项测试独立进行。',
        'Independent tests start at confirmed text, the source transcript or the last voiced frame.',
      ),
      title(
        t('跨句并行 · 上句合成与下句翻译', 'Across sentences · previous TTS and next translation'),
        'schedule-table',
      ) +
        block('schedule-summary', 'summary small-summary') +
        note(
          t(
            '识别与翻译加载 3,431 ms，Piper 加载 2,629 ms。首块从提交已确认译文开始计时。两个任务共享算力，单项变慢时总用时仍可能缩短。',
            'STT and MT loaded in 3,431 ms, Piper in 2,629 ms. Chunk timing starts at confirmed text submission. Resource contention can slow each worker while the pair finishes sooner.',
          ),
        ) +
        title(
          t('同句并行 · 从收到原文到首块 WAV', 'Within a sentence · transcript to first WAV'),
          'prefix-table',
        ) +
        note(
          t(
            '6 对完整 WAV 请求中，3 对触发提前合成（表中列出），另 3 对等待整句。每种配置各测一次，原文、译文和首块文字一致。绕过网页断句和播放队列。',
            'Three of six pairs triggered early speech (shown); the others waited. One run per mode with matching transcript, translation and first phrase. The test bypassed segmentation and playback.',
          ),
        ) +
        title(
          t('网页调度 · 从末个有声帧到排定首播', 'Browser scheduling · last voiced frame to scheduled playback'),
          'adaptive-table',
        ) +
        note(
          t(
            '每 40 ms 送入一帧，真机推理、模拟 Web Audio 排队，每种模式各回放一次。包含排队，不含物理扬声器延迟。7 句定稿一致。',
            '40 ms frames, device inference, simulated Web Audio queue, one replay per mode. Includes queueing, excludes speaker latency. All seven final sentences matched.',
          ),
        ) +
        title(
          t('草稿去重 · 12 条录音离线模拟', 'Draft deduplication · 12-clip offline simulation'),
          'draft-table',
        ) +
        note(
          t(
            '假设引擎空闲。新调度复用 7 次提前请求、作废 3 次；提交时长包含作废请求，不能直接换算为计算耗时。',
            'Assumes an idle engine. Seven trials were reused and three discarded. Submitted duration includes canceled work and does not measure compute time.',
          ),
        ),
    ],
    [
      'translation',
      t('翻译延迟', 'Translation'),
      t(
        '英译中，6.625 秒输入。仅计翻译请求，不含合成。',
        'English to Chinese, 6.625 s input. Translation requests only, excluding synthesis.',
      ),
      block('summary', 'summary') +
        controls('latency', { seconds: t('秒', 'Seconds'), rtf: 'RTF' }) +
        block('latency-chart', 'chart') +
        block('translation-table') +
        detail(t('其他组合与历史测试', 'Other combinations and historical observations'), 'smoke-table') +
        detail(t('逐轮实测', 'Individual runs'), 'run-table'),
    ],
    [
      'throughput',
      t('吞吐率', 'Throughput'),
      t(
        '早期基线记录了 token；优化复测单独报告解码步数。不同分词器的 TPS 仅供参考。',
        'The baseline recorded tokens. Retests report decoder steps separately. Tokenizers differ across models.',
      ),
      controls('tps', {
        output_tps: t('输出', 'Output'),
        prefill_tps: t('预填充', 'Prefill'),
        decode_tps: t('解码', 'Decode'),
        combined_tps: t('合计', 'Combined'),
      }) +
        block('tps-chart', 'chart') +
        block('tps-table') +
        note(
          t(
            '解码 TPS 计入全部候选的计算量，输出 TPS 只计入选中译文的 token。',
            'Decoder TPS includes all beams. Output TPS counts tokens in the selected translation.',
          ),
        ) +
        title(t('解码步吞吐率', 'Decoder step throughput'), 'step-table'),
    ],
    [
      'resources',
      'CPU / NPU',
      t(
        '硬件 NPU 利用率不可用。NNRt 同步时间包含驱动和等待时间，不能与 CPU 占用率相加。',
        'Hardware NPU utilization is unavailable. NNRt sync includes driver and wait time and cannot be added to CPU usage.',
      ),
      block('resource-table') + title(t('各模型的计算分工', 'Execution coverage'), 'coverage'),
    ],
    [
      'tts',
      t('语音合成', 'Synthesis'),
      t(
        '相同中文译文。RTF 为合成耗时除以生成时长，小于 1 表示生成速度快于播放。Qwen 只测一次。',
        'Same Chinese text. RTF is synthesis time divided by generated duration. Below 1 means faster than playback. Qwen was measured once.',
      ),
      block('tts-chart', 'chart') +
        block('tts-table') +
        title(t('完整串行流程 · 含传输', 'Serial pipeline · including transport'), 'pipeline-table'),
    ],
    [
      'quality',
      t('译文样例', 'Outputs'),
      t(
        '保留模型原始输出，样例中可见误译与重复。',
        'Unedited model outputs include repetition and mistranslations.',
      ),
      controls('direction', { zh: 'EN → ZH', en: 'ZH → EN' }) +
        block('reference', 'reference') +
        block('quality-results') +
        block('reverse-table'),
    ],
    [
      'corpus',
      t('语料回归', 'Corpus'),
      t('同一组 12 条录音，每个版本每条测一次。', 'Same 12 clips, one request per clip per build.'),
      block('corpus-comparison') +
        controls('corpus', {
          after: t('优化版', 'Optimized'),
          before: t('原版', 'Baseline'),
          qkv: t('QKV 实验', 'QKV trial'),
        }) +
        block('corpus-summary', 'summary small-summary') +
        block('corpus-chart', 'chart') +
        block('failure') +
        block('corpus-table') +
        title(
          t('Whisper 自适应静音窗 · 独立实验', 'Whisper adaptive silence window · separate experiment'),
          'window-table',
        ) +
        note(
          t(
            '19.536 秒合成录音，5 句各跑 3 轮。仅统计最终识别请求，15 次平均，不含草稿、翻译或合成。两组原文与译文相同。',
            'A 19.536 s synthesized recording, five sentences over three rounds. Mean of 15 final recognition requests, excluding drafts, translation and synthesis. Transcripts and translations matched.',
          ),
        ),
    ],
    [
      'models',
      t('模型规格', 'Models'),
      t(
        '参数规模按标称值或部署文件估算，量化元数据和共享权重可能影响计数。',
        'Nominal or estimated parameter counts. Metadata and shared weights may affect estimates.',
      ),
      block('model-table'),
    ],
    [
      'method',
      t('测试方法', 'Methods'),
      t(
        'HarmonyOS PC · 麒麟 X90 · NNRt 原生推理 · 2026 年 12 月 22 日',
        'HarmonyOS PC · Kirin X90 · native NNRt inference · December 22, 2026',
      ),
      `
      <h3>${t('计时和样本', 'Timing and scope')}</h3><p>${t('默认剔除预热轮，各项独立取中位数。英译中主样本 6.625 秒，中译英样本 5.592 秒。翻译 RTF 为请求耗时除以输入时长。单条录音重复测量的结果仅代表该样本。', 'Unless specified, each metric is the median after removing warmup. The main English clip lasts 6.625 s and the Chinese clip 5.592 s. Translation RTF divides request time by input duration. Repeated-clip results apply to that clip.')}</p>
      <h3>${t('资源指标', 'Resource metrics')}</h3><p>${t('进程 CPU 时间除以实际耗时，100% 表示占满一个逻辑核。整机 CPU 为非空闲占比。NNRt 次数统计成功的 RunSync 调用。未测功耗、WER、BLEU 或系统听感。', 'Process CPU time divided by elapsed time gives CPU usage. 100% is one logical core. System CPU measures non-idle time. NNRt counts successful RunSync calls. Energy, WER, BLEU and systematic listening scores are unavailable.')}</p>
      <h3>${t('来源与复测', 'Provenance and reproduction')}</h3><p>${t('数据来自演示项目的 profile_comparison、profile_results.json 和单次验证记录。朗读语料来自 LibriSpeech（CC BY 4.0），电话样本来自 MINDS-14，省略电话文本。下载仅含脱敏数据。', 'Data: demo profile_comparison, profile_results.json and labeled smoke observations. Read speech: LibriSpeech (CC BY 4.0). Telephone clip: MINDS-14, text omitted. The download contains sanitized data only.')}</p>
      <pre>python3 harmony_demo/profile_demo.py --mode whisper-base --warmup 1 --runs 3 --no-tts
python3 harmony_demo/profile_demo.py --mode cascade/whisper-small/marian --tts-model piper --warmup 1 --runs 3</pre>`,
    ],
  ];
  document.getElementById('tabs').innerHTML = panels
    .map(([id, label]) => `<a href="#${id}">${label}</a>`)
    .join('');
  document.getElementById('panels').innerHTML = panels
    .map(
      ([id, label, desc, body]) => `<article id="${id}" hidden><h3>${label}</h3><p>${desc}</p>${body}</article>`,
    )
    .join('');
}

const coverage = [
  [
    'LFM3-Omni / LFM3 MT',
    ['线性投影、FFN、全注意力、滑窗注意力及词表投影', 'Projections, FFN, full and sliding attention, LM head'],
    [
      '音频编码器、短卷积、归一化、RoPE、激活与采样',
      'Audio encoder, short convolution, normalization, RoPE, activations, sampling',
    ],
  ],
  [
    'Whisper Base / Small',
    [
      '编码器 FFN；Small 实验 QKV 使调用从 48 增至 72 次',
      'Encoder FFN; experimental Small QKV raises calls from 48 to 72',
    ],
    [
      '前端、注意力、解码和默认 QKV。双服务测试中额外输出投影建图失败。',
      'Frontend, attention, decoding, default QKV. Extra output projection failed graph construction with two services.',
    ],
  ],
  [
    'SenseVoice Small',
    ['70 层中的 32 层 FFN', '32 of 70 FFN layers'],
    ['其余 FFN、注意力、前端、CTC', 'Remaining FFN, attention, frontend and CTC'],
  ],
  [
    'MarianMT',
    ['所有线性投影及融合 FFN', 'All linear projections and fused FFN'],
    ['注意力乘积、Softmax、归一化及束搜索', 'Attention products, softmax, normalization and beam search'],
  ],
  [
    'Piper INT8',
    ['可选声码器：矩阵乘和残差卷积', 'Optional vocoder: MatMul and residual convolutions'],
    [
      '前端、重叠相加、末层卷积、Tanh 和缩放；关闭加速后全程 CPU',
      'Frontend, overlap-add, final convolution, tanh and scaling; all operations when offload is off',
    ],
  ],
  ['Kokoro', ['无', 'None'], ['完整 ONNX 推理', 'Full ONNX inference']],
  [
    'Qwen3-TTS',
    ['编解码器卷积', 'Codec convolutions'],
    ['INT8 主干、代码预测与其余操作', 'INT8 backbone, code predictor and remaining operations'],
  ],
];
const zhModels = {
  omni: [
    '多模态自回归，混合注意力与短卷积',
    'GGUF 文本主干约 1.73B，音频编码器和投影约 115M，不计未使用的视觉与语音生成权重。',
  ],
  lfm3: ['自回归，混合注意力与短卷积', '与 Omni 共用文本主干，1,728,801,600 个张量元素，不加载音频编码器。'],
  sensevoice: ['70 层非自回归 SANM 编码器和 CTC', '量化 ONNX 约 234M 个初始化元素，含量化元数据。'],
  'whisper-base': ['自回归 Transformer，编码和解码各 6 层', '多语种 safetensors 包含约 72.6M 个张量元素。'],
  'whisper-small': ['自回归 Transformer，编码和解码各 12 层', '多语种 safetensors 包含约 241.7M 个张量元素。'],
  marian: [
    '专用 Transformer，编码和解码各 6 层',
    '两个方向各 77.48M 个元素，含位置嵌入与偏置；一次仅加载一个方向。',
  ],
  piper: ['VITS，中等规格音色', '每音色约 15.65M 个 ONNX 初始化元素，中文小雅、英文 Lessac，仅估算推理图。'],
  kokoro: ['基于 StyleTTS2 的语音合成', '标称 82M，导出图含附加常量与量化元数据，音色包单独存储。'],
  qwen: [
    '自回归语音码模型与神经音频编解码器',
    '主干 602.3M 个元素，预测器与编解码等另有 306.5M，部分共享或未使用。',
  ],
};
const zhLabels = {
  'Split ONNX + vocoder weights': '拆分后的 ONNX 和声码器权重',
  'telephone sample': '电话样本',
  'Mean STT (ms)': '平均识别耗时 (ms)',
  'Mean CPU time (ms)': '平均 CPU 时间 (ms)',
  'NNRt calls per replay': '每轮 NNRt 调用',
  'Retries per replay': '每轮重试',
  'Final segments': '最终语音段',
  'Draft requests': '草稿请求',
  'Submitted audio (s)': '累计提交音频 (s)',
  'Synthetic (5-utterance mean)': '合成录音（5 句均值）',
  'Fastest recorded translation': '最短翻译耗时',
  'Speedup vs Omni': '相对 Omni 加速',
  'Same 6.62 s English clip': '同一条 6.62 秒英文录音',
  'Fastest synthesis': '最快合成',
  'NPU utilization': 'NPU 利用率',
  'Successful NNRt calls recorded': '已记录 NNRt 成功调用次数',
  'MarianMT speedup': 'MarianMT 加速比',
  'FFN fusion + scheduling': 'FFN 融合与调度',
  'Piper speedup': 'Piper 加速比',
  'Tuned CPU → hybrid NPU': '调优 CPU → 混合推理',
  'Serial full pipeline': '完整串行耗时',
  'Hybrid · HTTP round trip': '混合推理，含 HTTP 往返',
  'MT dispatch reduction': '翻译调用减少',
  'Matched 21-step translation': '相同的 21 步译文',
  Metric: '指标',
  Change: '变化',
  'Original (n=5)': '原版 (n=5)',
  'Optimized (n=5)': '优化版 (n=5)',
  'Tuned CPU (n=3)': '调优 CPU (n=3)',
  'Hybrid NPU (n=3)': '混合推理 (n=3)',
  'STT wall (ms)': '识别耗时 (ms)',
  'MT wall (ms)': '翻译耗时 (ms)',
  'Prefill (ms)': '预填充 (ms)',
  'Decode (ms)': '解码 (ms)',
  'STT + MT wall (ms)': '识别与翻译 (ms)',
  'MT NNRt calls': '翻译 NNRt 次数',
  'Piper CPU wall (ms)': 'Piper 纯 CPU 耗时 (ms)',
  'Client total (ms)': '客户端总耗时 (ms)',
  'Combined process CPU time (ms)': '进程 CPU 时间合计 (ms)',
  'Piper wall (ms)': 'Piper 耗时 (ms)',
  'Piper CPU time (ms)': 'Piper CPU 时间 (ms)',
  'Piper NNRt calls': 'Piper NNRt 次数',
  'Piper NNRt sync (ms)': 'Piper NNRt 同步 (ms)',
  'Generated audio (s)': '生成音频 (s)',
  'Active rows': '有效行数',
  'Split wall (µs)': '分离耗时 (µs)',
  'Fused wall (µs)': '融合耗时 (µs)',
  Speedup: '加速比',
  'Split CPU (µs)': '分离 CPU (µs)',
  'Fused CPU (µs)': '融合 CPU (µs)',
  Build: '版本',
  'Decode steps': '解码步数',
  'Decoder steps': '解码步数',
  'Decode steps/s': '每秒解码步数',
  'Original split FFN': '原版分离 FFN',
  'Optimized fused FFN': '优化版融合 FFN',
  'Median request latency · lower is better': '请求耗时中位数 · 越低越好',
  seconds: '秒',
  Pipeline: '推理方案',
  Runs: '次数',
  Run: '轮次',
  'Wall (ms)': '耗时 (ms)',
  'Audio encoder (ms)': '音频编码 (ms)',
  'NNRt runs': 'NNRt 次数',
  FASTEST: '最快',
  OPTIMIZED: '优化版',
  Test: '测试',
  Evidence: '来源',
  'CPU time (ms)': 'CPU 时间 (ms)',
  'NNRt sync (ms)': 'NNRt 同步 (ms)',
  'Final output tokens': '最终输出 token',
  'Prefill input tokens': '预填充输入 token',
  'Decoder compute tokens (all beams)': '全部候选解码 token',
  'Prefill + decode compute tokens': '预填充与解码 token',
  'Prefill TPS': '预填充 TPS',
  'Decode TPS': '解码 TPS',
  'Output TPS': '输出 TPS',
  'Combined TPS': '总 TPS',
  'Input tokens': '输入 token',
  'Decode tokens': '解码 token',
  'Output tokens': '输出 token',
  'Process CPU %': '进程 CPU %',
  'System CPU %': '整机 CPU %',
  'NNRt sync %': 'NNRt 同步 %',
  'HW NPU %': '硬件 NPU %',
  Model: '模型',
  Type: '类型',
  Parameters: '参数规模',
  Architecture: '架构',
  'Count basis': '统计口径',
  'Real-time factor · below 1.0 is faster than playback': '实时因子 · 小于 1 表示快于播放',
  Weights: '权重',
  Execution: '执行设备',
  'Wall (s)': '耗时 (s)',
  'Audio (s)': '音频 (s)',
  'Load (ms)': '加载 (ms)',
  'Translation (s)': '翻译 (s)',
  'Client total (s)': '客户端总耗时 (s)',
  'Cold first request (s)': '冷启动首轮 (s)',
  'Original CPU': '初始 CPU',
  'Optimized CPU': '优化 CPU',
  'Tuned CPU (A/B)': '调优 CPU (A/B)',
  'Hybrid NPU (A/B)': '混合推理 (A/B)',
  'Optimized CPU · ZH → EN': '优化 CPU · 中译英',
  'Previous TTS + next translation': '上句合成与下句翻译',
  'Client pair (ms)': '合计耗时 (ms)',
  'TTS worker (ms)': '合成耗时 (ms)',
  'Translation (ms)': '翻译耗时 (ms)',
  Serial: '串行',
  Overlapped: '并行',
  'Concurrent preload': '并行预加载',
  'One cold load observation': '单次冷加载',
  'First audio chunk': '首块返回',
  'From submitted text · n=3': '从提交译文起算 · n=3',
  'Both chunks complete': '两块全部返回',
  'First chunk ≈ 1.9 s of audio': '首块时长约 1.9 秒',
  'Mistranslation: “brothels” rendered as a name': '误将 brothels 译为人名',
  'Repeated wording in translation': '译文有重复',
  'Repeated / incorrect transcription': '听写重复或有误',
  'Correct on this clip': '该样本听写正确',
  'Total (ms)': '总耗时 (ms)',
  Original: '原版',
  Optimized: '优化版',
  'Experimental QKV': 'QKV 实验',
  Clips: '样本数',
  'Median STT (ms)': '识别中位数 (ms)',
  'Median MT (ms)': '翻译中位数 (ms)',
  'Median translation (ms)': '识别与翻译中位数 (ms)',
  'Worst translation (ms)': '最长耗时 (ms)',
  'Median STT NNRt calls': '识别调用中位数',
  'Measured clips': '样本数',
  'Median latency': '中位耗时',
  'Mixed audio lengths': '不同时长的录音',
  'Worst case': '最长耗时',
  Clip: '录音',
  REPETITION: '重复',
  RECOVERED: '已恢复',
  'Piper INT8 (tuned CPU)': 'Piper INT8（调优 CPU）',
  'Piper INT8 (NPU vocoder)': 'Piper INT8（NPU 声码器）',
  'Whisper Small + MarianMT (optimized)': 'Whisper Small + MarianMT（优化版）',
  'Qwen3-TTS 0.6B (single run)': 'Qwen3-TTS 0.6B（单次）',
  '18 MiB / voice': '18 MiB / 音色',
  'Omni bilingual': 'Omni 双语',
  'Omni direct (Dec 18)': 'Omni 直接翻译（12 月 18 日）',
  'Qwen TTS (Dec 18)': 'Qwen TTS（12 月 18 日）',
  'Demo README, Dec 22 · single run': '12 月 22 日演示记录 · 单次',
  'Dec 22 selectable-model smoke test · single run': '12 月 22 日模型验证 · 单次',
};
