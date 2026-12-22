(() => {
  'use strict';
  const data = window.BENCHMARK_DATA;
  const $ = (id) => document.getElementById(id);
  let en = new URLSearchParams(location.search).get('lang') === 'en';
  const t = (zh, english) => (en ? english : zh);
  const tr = (s) => (en ? s : Object.hasOwn(zhLabels, s) ? zhLabels[s] : s);
  const esc = (value) =>
    String(value ?? 'N/A').replace(
      /[&<>"']/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
    );
  const n = (value, digits = 2) =>
    Number.isFinite(value)
      ? value.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits })
      : 'N/A';
  const median = (values) => {
    const sorted = values.filter(Number.isFinite).sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    return sorted.length ? (sorted[mid] + sorted[Math.floor((sorted.length - 1) / 2)]) / 2 : null;
  };
  const measured = (s) => s.runs.filter((r) => !r.warmup);
  const med = (s, path) => median(measured(s).map((r) => path.split('.').reduce((value, key) => value?.[key], r)));
  const wall = (s) => med(s, 'profile.wall_ms');
  const stage = (s, name) => med(s, `profile.stages.${name}.wall_ms`);
  const sec = (ms) => (Number.isFinite(ms) ? ms / 1000 : null);
  const fmtSec = (ms) => n(sec(ms), 3);
  const count = (s) => measured(s).length;
  const rtf = (s) => wall(s) / 1000 / s.input_seconds;
  const badge = (text, warn = false) => `<span class="tag${warn ? ' warn' : ''}">${esc(tr(text))}</span>`;
  const stat = (label, value, context) =>
    `<div class="stat"><div class="stat-label">${esc(tr(label))}</div><div class="stat-value">${esc(value)}</div><div class="stat-context">${esc(tr(context))}</div></div>`;
  const cell = (value, digits = 0) => ({ html: n(value, digits), numeric: true });
  const text = (value) => ({ html: esc(tr(value)), numeric: false });
  const rich = (html) => ({ html, numeric: false });
  const modelMeta = (s) =>
    (s.components || [])
      .map((key) => data.models[key])
      .map((m) => `${m.role} · ${m.size.replace(' class', t(' 级', ' class'))}`)
      .join(' + ');
  const modelLabel = (s) =>
    `${esc(tr(s.label))}${s.components?.length ? `<span class="model-meta" title="${esc(s.components.map((key) => (en ? data.models[key].architecture : zhModels[key][0])).join(' + '))}">${esc(modelMeta(s))}</span>` : ''}`;
  const modelCell = (s) => rich(modelLabel(s));
  const opt = data.optimization;
  const warm = (rows) => rows.filter((r) => !r.warmup);
  const rowMed = (rows, getter) => median(warm(rows).map(getter));
  const msMed = (rows, key) => rowMed(rows, (r) => r.ms[key]);
  function table(id, headers, rows) {
    headers = headers.map(tr);
    $(id).innerHTML =
      `<div class="table-scroll" tabindex="0" role="region" aria-label="${esc(headers.join(', '))}"><table><thead><tr>${headers.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows
        .map(
          (row) =>
            `<tr>${row
              .map((c, i) => {
                const tag = i === 0 ? 'th' : 'td';
                return `<${tag}${i === 0 ? ' scope="row"' : ''}${c.numeric ? ' class="num"' : ''}>${c.html}</${tag}>`;
              })
              .join('')}</tr>`,
        )
        .join('')}</tbody></table></div>`;
  }
  function chart(id, rows, caption, unit, digits = 2, legend = '') {
    caption = tr(caption);
    unit = tr(unit);
    rows = rows.map((r) => ({ ...r, label: tr(r.label) }));
    const max = Math.max(...rows.map((r) => r.value), 0.00001);
    $(id).innerHTML =
      `<div class="chart-caption"><span>${esc(caption)}</span><span>${esc(unit)}</span></div><div class="bar-grid">${rows.map((r) => `<div class="bar-row"><span class="bar-label">${modelLabel(r)}</span><div class="bar-track" role="img" aria-label="${esc(`${r.label}: ${n(r.value, digits)} ${unit}`)}"><div class="bar-fill ${esc(r.family || 'marian')}" style="width:${(100 * r.value) / max}%"></div></div><span class="bar-value">${n(r.value, digits)}</span></div>`).join('')}</div>${legend}`;
  }
  const selection = {};
  function switchButtons(attribute, callback) {
    document.querySelectorAll(`[data-${attribute}]`).forEach((button) =>
      button.addEventListener('click', () => {
        document
          .querySelectorAll(`[data-${attribute}]`)
          .forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
        selection[attribute] = button.dataset[attribute];
        callback(selection[attribute]);
      }),
    );
    if (selection[attribute]) document.querySelector(`[data-${attribute}="${selection[attribute]}"]`).click();
  }
  function render() {
    renderReport(en);
    const translation = [...data.translation].sort((a, b) => wall(a) - wall(b));
    const translationWithRetest = [...translation, opt.translation].sort((a, b) => wall(a) - wall(b));
    const tts = [...data.tts, ...opt.piper_ab].sort((a, b) => med(a, 'rtf') - med(b, 'rtf'));
    const fastest = translationWithRetest[0];
    const omni = data.translation.find((s) => s.family === 'omni');
    const piper = tts[0];
    $('summary').innerHTML = [
      stat(
        'Fastest recorded translation',
        `${n(sec(wall(fastest)), 2)} s`,
        `${tr(fastest.label)} (${modelMeta(fastest)})`,
      ),
      stat('Speedup vs Omni', `${n(wall(omni) / wall(fastest), 1)}x`, 'Same 6.62 s English clip'),
      stat('Fastest synthesis', `${n(med(piper, 'rtf'), 3)} RTF`, `${tr(piper.label)} (${modelMeta(piper)})`),
      stat('NPU utilization', 'N/A', 'Successful NNRt calls recorded'),
    ].join('');
    const [piperCpu, piperNpu] = opt.piper_pipeline;
    const before = opt.before,
      after = opt.after;
    const change = (a, b) => (a ? `${b > a ? '+' : ''}${n((100 * (b - a)) / a, 1)}%` : 'N/A');
    const improvement = (a, b) => n(a / b, 2) + 'x';
    const initial = msMed(before, 'client'),
      latest = msMed(piperNpu, 'client');
    $('roundtrip').innerHTML =
      `<div class="headline"><h3>${t('提交音频至完整译音返回', 'Submission to complete translated audio')}</h3><strong>${change(initial, latest).replace('-', '−')}</strong></div>
    <div class="key"><span class="stt">${t('识别与翻译', 'Recognition + translation')}</span><span class="tts">Piper</span><span class="other">${t('其余耗时', 'Remainder')}</span></div>` +
      [
        [t('初始版', 'Original'), before],
        [t('算子与调度优化', 'Fusion + scheduling'), after],
        [t('加上 NPU 声码器', 'With NPU vocoder'), piperNpu],
      ]
        .map(([label, rows]) => {
          const total = msMed(rows, 'client'),
            mt = msMed(rows, 'translation'),
            speech = msMed(rows, 'piper');
          return `<div class="duration"><span>${label}</span><div style="width:${(100 * total) / initial}%"><i class="stt" style="width:${(100 * mt) / total}%" title="STT + MT: ${n(mt, 0)} ms"></i><i class="tts" style="width:${(100 * speech) / total}%" title="Piper: ${n(speech, 0)} ms"></i></div><b>${fmtSec(total)} s</b></div>`;
        })
        .join('');
    const extra = opt.streaming;
    table(
      'prefix-table',
      [
        t('样本', 'Clip'),
        t('提前提交 (ms)', 'Lead (ms)'),
        t('整句等待 (ms)', 'Wait for final (ms)'),
        t('前缀合成 (ms)', 'Early start (ms)'),
        'Change',
      ],
      extra.prefix.map((r) => [
        text(r.clip),
        cell(r.lead_ms),
        cell(r.wait_ms),
        cell(r.early_ms),
        text(change(r.wait_ms, r.early_ms)),
      ]),
    );
    table(
      'adaptive-table',
      [
        t('样本', 'Clip'),
        t('默认 (ms)', 'Default (ms)'),
        t('实验 (ms)', 'Adaptive (ms)'),
        t('累计提交 (s)', 'Audio submitted (s)'),
      ],
      extra.replay.map((r) => [
        text(tr(r.clip)),
        cell(r.default_ms),
        cell(r.adaptive_ms),
        text(r.submitted_s.join(' → ')),
      ]),
    );
    for (const [id, rows] of [
      ['window-table', extra.window],
      ['draft-table', extra.drafts],
    ]) {
      table(
        id,
        ['Metric', t('原策略', 'Baseline'), t('新策略', 'Updated'), 'Change'],
        Object.entries(rows).map(([label, [a, b]]) => [
          text(label),
          cell(a, Number.isInteger(a) ? 0 : 2),
          cell(b, Number.isInteger(b) ? 0 : 2),
          text(change(a, b)),
        ]),
      );
    }
    $('optimization-summary').innerHTML = [
      stat('MarianMT speedup', improvement(msMed(before, 'mt'), msMed(after, 'mt')), 'FFN fusion + scheduling'),
      stat(
        'Piper speedup',
        improvement(msMed(piperCpu, 'piper'), msMed(piperNpu, 'piper')),
        'Tuned CPU → hybrid NPU',
      ),
      stat('Serial full pipeline', `${fmtSec(msMed(piperNpu, 'client'))} s`, 'Hybrid · HTTP round trip'),
      stat(
        'MT dispatch reduction',
        `${n(100 * (1 - rowMed(after, (r) => r.mt_runs) / rowMed(before, (r) => r.mt_runs)), 1)}%`,
        'Matched 21-step translation',
      ),
    ].join('');
    function compare(id, left, right, headings, metrics) {
      table(
        id,
        ['Metric', ...headings, 'Change'],
        metrics.map(([label, getter, digits]) => {
          const a = rowMed(left, getter),
            b = rowMed(right, getter);
          return [text(label), cell(a, digits), cell(b, digits), text(change(a, b))];
        }),
      );
    }
    const timing = (label, key, digits = 1) => [label, (r) => r.ms[key], digits];
    compare(
      'optimization-table',
      before,
      after,
      ['Original (n=5)', 'Optimized (n=5)'],
      [
        timing('STT wall (ms)', 'stt'),
        timing('MT wall (ms)', 'mt'),
        timing('Prefill (ms)', 'prefill'),
        timing('Decode (ms)', 'decode'),
        timing('STT + MT wall (ms)', 'translation'),
        ['MT NNRt calls', (r) => r.mt_runs, 0],
        timing('Piper CPU wall (ms)', 'piper'),
        ['Piper RTF', (r) => r.rtf, 3],
        timing('Client total (ms)', 'client'),
        ['Combined process CPU time (ms)', (r) => r.ms.cpu + r.ms.piper_cpu, 1],
      ],
    );
    compare(
      'piper-ab-table',
      piperCpu,
      piperNpu,
      ['Tuned CPU (n=3)', 'Hybrid NPU (n=3)'],
      [
        timing('Piper wall (ms)', 'piper'),
        timing('Piper CPU time (ms)', 'piper_cpu'),
        ['Piper RTF', (r) => r.rtf, 4],
        ['Piper NNRt calls', (r) => r.piper_runs, 0],
        timing('Piper NNRt sync (ms)', 'piper_sync'),
        ['Generated audio (s)', (r) => r.seconds, 3],
        timing('STT + MT wall (ms)', 'translation'),
        timing('Client total (ms)', 'client'),
      ],
    );
    table(
      'ffn-table',
      ['Active rows', 'Split wall (µs)', 'Fused wall (µs)', 'Speedup', 'Split CPU (µs)', 'Fused CPU (µs)'],
      opt.ffn.rows.map((r) => [
        cell(r.active_rows),
        cell(r.split_us),
        cell(r.fused_us),
        text(improvement(r.split_us, r.fused_us)),
        cell(r.split_cpu_us),
        cell(r.fused_cpu_us),
      ]),
    );
    table(
      'step-table',
      ['Build', 'Decode steps', 'Prefill (ms)', 'Decode (ms)', 'Decode steps/s', 'MT NNRt calls'],
      [
        ['Original split FFN', before],
        ['Optimized fused FFN', after],
      ].map(([label, rows]) => [
        text(label),
        cell(rowMed(rows, (r) => r.decode_steps)),
        cell(msMed(rows, 'prefill'), 2),
        cell(msMed(rows, 'decode'), 2),
        cell(
          rowMed(rows, (r) => (1000 * r.decode_steps) / r.ms.decode),
          2,
        ),
        cell(rowMed(rows, (r) => r.mt_runs)),
      ]),
    );
    const legend = `<div class="legend"><span><i class="legend-dot omni"></i>Omni ${t('端到端', 'end-to-end')}</span><span><i class="legend-dot lfm3"></i>LFM3 ${t('级联', 'cascade')}</span><span><i class="legend-dot"></i>MarianMT ${t('级联', 'cascade')}</span></div>`;
    function latency(mode = 'seconds') {
      const isRtf = mode === 'rtf';
      chart(
        'latency-chart',
        translationWithRetest.map((s) => ({ ...s, value: isRtf ? rtf(s) : sec(wall(s)) })),
        'Median request latency · lower is better',
        isRtf ? 'RTF' : 'seconds',
        3,
        legend,
      );
    }
    latency();
    switchButtons('latency', latency);
    table(
      'translation-table',
      ['Pipeline', 'Runs', 'Wall (ms)', 'STT (ms)', 'MT (ms)', 'Audio encoder (ms)', 'RTF', 'NNRt runs'],
      translationWithRetest.map((s) => [
        rich(
          `${modelLabel(s)}${s === fastest ? ' ' + badge('FASTEST') : ''}${s === opt.translation ? ' ' + badge('OPTIMIZED') : ''}`,
        ),
        cell(count(s)),
        cell(wall(s)),
        cell(stage(s, 'stt')),
        cell(stage(s, 'mt')),
        cell(stage(s, 'audio_encoder')),
        cell(rtf(s), 3),
        cell(med(s, 'npu_runs')),
      ]),
    );
    table(
      'smoke-table',
      ['Test', 'Wall (ms)', 'NNRt runs', 'Evidence'],
      [
        ...data.smoke.map((s) => [modelCell(s), cell(s.ms), cell(s.npu_runs), text(s.source + ' · single run')]),
        ...data.historical.map((s) => [
          modelCell(s),
          cell(wall(s)),
          cell(med(s, 'npu_runs')),
          text(t(`${count(s)} 次中位数 · 历史版本与负载`, `${count(s)}-run median · older build/workload`)),
        ]),
      ],
    );
    table(
      'run-table',
      ['Pipeline', 'Run', 'Wall (ms)', 'CPU time (ms)', 'NNRt sync (ms)', 'NNRt runs'],
      translationWithRetest.flatMap((s) =>
        measured(s).map((r) => [
          modelCell(s),
          cell(r.iteration),
          cell(r.profile.wall_ms, 1),
          cell(r.profile.cpu_ms, 1),
          cell(r.profile.nnrt_sync_ms, 1),
          cell(r.npu_runs),
        ]),
      ),
    );
    function tps(metric = 'output_tps') {
      const titles = {
        output_tps: 'Final output tokens',
        prefill_tps: 'Prefill input tokens',
        decode_tps: 'Decoder compute tokens (all beams)',
        combined_tps: 'Prefill + decode compute tokens',
      };
      const ranked = [...translation].sort((a, b) => med(b, metric) - med(a, metric));
      chart(
        'tps-chart',
        ranked.map((s) => ({ ...s, value: med(s, metric) })),
        tr(titles[metric]) + t(' · 越高越好', ' · higher is better'),
        'tokens/s',
        2,
        legend,
      );
    }
    tps();
    switchButtons('tps', tps);
    table(
      'tps-table',
      [
        'Pipeline',
        'Prefill TPS',
        'Decode TPS',
        'Output TPS',
        'Combined TPS',
        'Prefill (ms)',
        'Decode (ms)',
        'Input tokens',
        'Decode tokens',
        'Output tokens',
      ],
      translation.map((s) => [
        modelCell(s),
        ...['prefill_tps', 'decode_tps', 'output_tps', 'combined_tps'].map((k) => cell(med(s, k), 2)),
        cell(stage(s, 'prefill')),
        cell(stage(s, 'decode')),
        ...['prefill_tokens', 'decode_tokens', 'output_tokens'].map((k) => cell(med(s, k))),
      ]),
    );
    table(
      'resource-table',
      [
        'Pipeline',
        'Process CPU %',
        'System CPU %',
        'NNRt sync %',
        'CPU time (ms)',
        'NNRt sync (ms)',
        'NNRt runs',
        'HW NPU %',
      ],
      [...translationWithRetest, ...tts].map((s) => [
        modelCell(s),
        cell(med(s, 'profile.cpu_pct'), 1),
        cell(med(s, 'profile.system_cpu_pct'), 1),
        cell(med(s, 'profile.nnrt_sync_pct'), 1),
        cell(med(s, 'profile.cpu_ms')),
        cell(med(s, 'profile.nnrt_sync_ms')),
        cell(med(s, 'npu_runs')),
        cell(med(s, 'profile.npu_hw_pct'), 1),
      ]),
    );
    table(
      'model-table',
      ['Model', 'Type', 'Parameters', 'Architecture', 'Count basis'],
      Object.entries(data.models).map(([k, m]) => [
        text(m.name),
        text(m.role),
        text(m.size.replace(' class', t(' 级', ' class'))),
        text(t(zhModels[k][0], m.architecture)),
        text(t(zhModels[k][1], m.basis)),
      ]),
    );
    table(
      'coverage',
      ['Model', 'NPU', 'CPU'],
      coverage.map(([model, npu, cpu]) => [text(model), text(t(...npu)), text(t(...cpu))]),
    );
    chart(
      'tts-chart',
      tts.map((s) => ({ ...s, label: s.label + (count(s) === 1 ? ' (single run)' : ''), value: med(s, 'rtf') })),
      'Real-time factor · below 1.0 is faster than playback',
      'RTF',
      3,
    );
    table(
      'tts-table',
      ['Model', 'Runs', 'Weights', 'Execution', 'Wall (s)', 'Audio (s)', 'RTF', 'Load (ms)', 'NNRt runs'],
      tts.map((s) => [
        modelCell(s),
        cell(count(s)),
        text(s.weights),
        text(s.execution),
        cell(sec(wall(s)), 3),
        cell(med(s, 'audio_seconds'), 3),
        cell(med(s, 'rtf'), 3),
        cell(Math.max(...s.runs.map((r) => r.profile.load_ms ?? 0))),
        cell(med(s, 'npu_runs')),
      ]),
    );
    table(
      'pipeline-table',
      ['Pipeline', 'Runs', 'Translation (s)', 'Piper (s)', 'Client total (s)', 'RTF', 'Cold first request (s)'],
      [
        ['Original CPU', before],
        ['Optimized CPU', after],
        ['Tuned CPU (A/B)', piperCpu],
        ['Hybrid NPU (A/B)', piperNpu],
        ['Optimized CPU · ZH → EN', opt.reverse],
      ].map(([label, rows]) => [
        modelCell({ label, components: ['whisper-small', 'marian', 'piper'] }),
        cell(warm(rows).length),
        cell(sec(msMed(rows, 'translation')), 3),
        cell(sec(msMed(rows, 'piper')), 3),
        cell(sec(msMed(rows, 'client')), 3),
        cell(
          rowMed(rows, (r) => r.rtf),
          3,
        ),
        cell(sec(rows.find((r) => r.warmup)?.ms.client), 3),
      ]),
    );
    const serial = opt.schedule.pairs.filter((r) => !r.overlap),
      overlap = opt.schedule.pairs.filter((r) => r.overlap);
    const pairMed = (rows, key) => median(rows.map((r) => r[key]));
    table(
      'schedule-table',
      ['Previous TTS + next translation', 'Runs', 'Client pair (ms)', 'TTS worker (ms)', 'Translation (ms)'],
      [
        ['Serial', serial],
        ['Overlapped', overlap],
      ].map(([label, rows]) => [
        text(label),
        cell(rows.length),
        cell(pairMed(rows, 'client_ms')),
        cell(pairMed(rows, 'tts_ms')),
        cell(pairMed(rows, 'translate_ms')),
      ]),
    );
    $('schedule-summary').innerHTML = [
      stat('Concurrent preload', `${fmtSec(opt.schedule.preload_ms)} s`, 'One cold load observation'),
      stat(
        'First audio chunk',
        `${n(pairMed(opt.schedule.chunks, 'first_ms'), 0)} ms`,
        'From submitted text · n=3',
      ),
      stat(
        'Both chunks complete',
        `${n(pairMed(opt.schedule.chunks, 'total_ms'), 0)} ms`,
        'First chunk ≈ ' + n(pairMed(opt.schedule.chunks, 'first_s'), 1) + ' s of audio',
      ),
    ].join('');
    const notes = {
      'omni-direct-translate': 'Mistranslation: “brothels” rendered as a name',
      'sensevoice-marian-translate': 'Repeated wording in translation',
      'whisper-base-zh-en-translate': 'Repeated / incorrect transcription',
      'whisper-small-zh-en-translate': 'Correct on this clip',
    };
    function quality(direction = 'zh') {
      const series = direction === 'zh' ? translation : data.reverse;
      const reference =
        direction === 'zh'
          ? 'AFTER EARLY NIGHTFALL THE YELLOW LAMPS WOULD LIGHT UP HERE AND THERE THE SQUALID QUARTER OF THE BROTHELS'
          : '开放时间早上9点至下午5点';
      $('reference').innerHTML =
        `<strong>${t('参考原文', 'REFERENCE')} / ${direction === 'zh' ? 'EN · 6.625 s' : 'ZH · 5.592 s'}</strong>${esc(reference)}`;
      $('quality-results').innerHTML = series
        .map((s) => {
          const r = measured(s)[0];
          const note = notes[s.id];
          return `<div class="quality-row"><div class="model">${modelLabel(s)}${badge(`${fmtSec(wall(s))} s · n=${count(s)}`)}${note ? `<p class="note">${esc(tr(note))}</p>` : ''}</div><div><small>${t('识别原文', 'TRANSCRIPTION')}</small><p>${esc(r.source_text ?? t('直接翻译模式无原文', 'Not emitted in direct mode'))}</p></div><div><small>${t('译文', 'TRANSLATION')}</small><p>${esc(r.text)}</p></div></div>`;
        })
        .join('');
      $('reverse-table').hidden = direction !== 'en';
      if (direction === 'en')
        table(
          'reverse-table',
          ['Pipeline', 'Runs', 'STT (ms)', 'MT (ms)', 'Total (ms)', 'Decode steps', 'Output tokens', 'NNRt runs'],
          [
            ...series.map((s) => [
              modelCell(s),
              cell(count(s)),
              cell(stage(s, 'stt')),
              cell(stage(s, 'mt')),
              cell(wall(s)),
              cell(med(s, 'decode_steps')),
              cell(med(s, 'output_tokens')),
              cell(med(s, 'npu_runs')),
            ]),
            [
              modelCell({
                label: 'Whisper Small + MarianMT (optimized)',
                components: ['whisper-small', 'marian'],
              }),
              cell(warm(opt.reverse).length),
              cell(msMed(opt.reverse, 'stt')),
              cell(msMed(opt.reverse, 'mt')),
              cell(msMed(opt.reverse, 'translation')),
              cell(rowMed(opt.reverse, (r) => r.decode_steps)),
              cell(null),
              cell(rowMed(opt.reverse, (r) => r.stt_runs + r.mt_runs)),
            ],
          ],
        );
    }
    quality();
    switchButtons('direction', quality);
    const cohorts = {
      before: { label: 'Original', rows: data.corpus },
      after: { label: 'Optimized', rows: opt.corpus_after },
      qkv: { label: 'Experimental QKV', rows: opt.corpus_qkv },
    };
    table(
      'corpus-comparison',
      [
        'Build',
        'Clips',
        'Median STT (ms)',
        'Median MT (ms)',
        'Median translation (ms)',
        'Worst translation (ms)',
        'Median STT NNRt calls',
      ],
      Object.values(cohorts).map(({ label, rows }) => [
        text(label),
        cell(rows.length),
        cell(msMed(rows, 'stt')),
        cell(msMed(rows, 'mt')),
        cell(msMed(rows, 'translation')),
        cell(Math.max(...rows.map((r) => r.ms.translation))),
        cell(
          rowMed(rows, (r) => r.stt_runs),
          1,
        ),
      ]),
    );
    const failClip = 'libri_1272_1';
    const failBefore = data.corpus.find((r) => r.clip === failClip);
    const repaired = opt.repetition.filter((r) => r.clip === failClip);
    const repairedExample = repaired[0];
    const qkvSlower = opt.corpus_qkv.filter(
      (r) => r.ms.stt > data.corpus.find((b) => b.clip === r.clip).ms.stt,
    ).length;
    $('failure').innerHTML =
      `<div class="notice"><strong>${t('重复听写修复复测', 'Repetition regression check')} · ${failClip}</strong>
    <span>STT + MT: ${fmtSec(failBefore.ms.translation)} s → ${fmtSec(msMed(repaired, 'translation'))} s · ${t('解码步数', 'Decoder steps')}: ${failBefore.decode_steps} → ${rowMed(repaired, (r) => r.decode_steps)} · STT NNRt: ${failBefore.stt_runs} → ${rowMed(repaired, (r) => r.stt_runs)}</span></div>
    <details><summary>${t('对比原文与译文', 'Compare transcripts and translations')}</summary>${[failBefore, repairedExample].map((r, i) => `<h3>${i ? t('修复后', 'After') : t('修复前', 'Before')}</h3><div class="failure-output">${esc(r.source_text)}<br><br>${esc(r.text)}</div>`).join('')}</details>
    <p class="note">${t(`QKV 实验有 ${qkvSlower}/${data.corpus.length} 条录音的识别耗时增加，默认关闭。`, `QKV slowed recognition on ${qkvSlower}/${data.corpus.length} clips and stays off by default.`)}</p>`;
    function renderCorpus(mode = 'after') {
      const cohort = cohorts[mode];
      const corpus = [...cohort.rows].sort((a, b) => b.ms.translation - a.ms.translation);
      const worst = corpus[0];
      $('corpus-summary').innerHTML = [
        stat('Measured clips', String(corpus.length), cohort.label),
        stat('Median latency', `${fmtSec(msMed(corpus, 'translation'))} s`, 'Mixed audio lengths'),
        stat('Worst case', `${fmtSec(worst.ms.translation)} s`, worst.clip),
      ].join('');
      chart(
        'corpus-chart',
        corpus.map((r) => ({
          label: r.clip,
          value: sec(r.ms.translation),
          family: r.clip === failClip && mode === 'before' ? 'warning' : 'marian',
        })),
        t('逐条翻译耗时', 'Per-clip translation time') + ' · ' + tr(cohort.label),
        'seconds',
        3,
      );
      table(
        'corpus-table',
        ['Clip', 'STT (ms)', 'MT (ms)', 'Total (ms)', 'Decoder steps', 'NNRt runs'],
        corpus.map((r) => [
          rich(
            `${esc(tr(r.clip))} ${r.clip === failClip ? badge(mode === 'before' ? 'REPETITION' : 'RECOVERED', mode === 'before') : ''}${r.source_text ? `<details><summary>${t('查看输出', 'Output')}</summary><div class="failure-output">${esc(r.source_text)}<br><br>${esc(r.text)}</div></details>` : ''}`,
          ),
          cell(r.ms.stt),
          cell(r.ms.mt),
          cell(r.ms.translation),
          cell(r.decode_steps),
          cell(r.stt_runs + r.mt_runs),
        ]),
      );
    }
    renderCorpus();
    switchButtons('corpus', renderCorpus);
  }
  $('download').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `translation-benchmarks-${data.as_of}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  function currentSection() {
    return (
      [...document.querySelectorAll('main section')].filter((s) => s.getBoundingClientRect().top <= 155).pop() ||
      $('overview')
    );
  }
  function highlight() {
    const active = currentSection();
    document.querySelectorAll('nav a').forEach((a) => a.classList.toggle('active', a.hash === '#' + active.id));
  }
  function activate(scroll = true) {
    const tabs = [...document.querySelectorAll('#tabs a')];
    const tab = tabs.find((a) => a.hash === location.hash) || tabs[0];
    for (const a of tabs) {
      $(a.hash.slice(1)).hidden = a !== tab;
      a.setAttribute('aria-current', String(a === tab));
    }
    const target = $(location.hash.slice(1));
    if (scroll && target) (target.closest('section') || target).scrollIntoView({ behavior: 'instant' });
    highlight();
  }
  $('language').onclick = () => {
    const section = currentSection();
    const offset = section.getBoundingClientRect().top;
    en = !en;
    const url = new URL(location.href);
    if (en) url.searchParams.set('lang', 'en');
    else url.searchParams.delete('lang');
    history.replaceState(null, '', url);
    render();
    activate(false);
    window.scrollBy({ top: $(section.id).getBoundingClientRect().top - offset, behavior: 'instant' });
  };
  window.addEventListener('hashchange', () => activate());
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (link && link.hash === location.hash && !event.ctrlKey && !event.metaKey && !event.shiftKey) {
      event.preventDefault();
      activate();
    }
  });
  window.addEventListener('scroll', highlight, { passive: true });
  render();
  activate();
})();
