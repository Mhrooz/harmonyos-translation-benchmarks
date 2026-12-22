(() => {
  'use strict';
  const data = window.BENCHMARK_DATA;
  const $ = id => document.getElementById(id);
  const esc = value => String(value ?? 'N/A').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const n = (value, digits = 2) => Number.isFinite(value) ? value.toLocaleString('en-US', {minimumFractionDigits: digits, maximumFractionDigits: digits}) : 'N/A';
  const median = values => {
    const sorted = values.filter(Number.isFinite).sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    return sorted.length ? (sorted[mid] + sorted[Math.floor((sorted.length - 1) / 2)]) / 2 : null;
  };
  const measured = s => s.runs.filter(r => !r.warmup);
  const med = (s, path) => median(measured(s).map(r => path.split('.').reduce((value, key) => value?.[key], r)));
  const wall = s => med(s, 'profile.wall_ms');
  const stage = (s, name) => med(s, `profile.stages.${name}.wall_ms`);
  const sec = ms => Number.isFinite(ms) ? ms / 1000 : null;
  const fmtSec = ms => n(sec(ms), 3);
  const count = s => measured(s).length;
  const rtf = s => wall(s) / 1000 / s.input_seconds;
  const badge = (text, warn = false) => `<span class="tag${warn ? ' warn' : ''}">${esc(text)}</span>`;
  const stat = (label, value, context) => `<div class="stat"><div class="stat-label">${esc(label)}</div><div class="stat-value">${esc(value)}</div><div class="stat-context">${esc(context)}</div></div>`;
  const cell = (value, digits = 0) => ({html: n(value, digits), numeric: true});
  const text = value => ({html: esc(value), numeric: false});
  const rich = html => ({html, numeric: false});
  const modelMeta = s => (s.components || []).map(key => data.models[key]).map(m => `${m.role} · ${m.size}`).join(' + ');
  const modelLabel = s => `${esc(s.label)}${s.components?.length ? `<span class="model-meta" title="${esc(s.components.map(key => data.models[key].architecture).join(' + '))}">${esc(modelMeta(s))}</span>` : ''}`;
  const modelCell = s => rich(modelLabel(s));
  const opt = data.optimization;
  const warm = rows => rows.filter(r => !r.warmup);
  const rowMed = (rows, getter) => median(warm(rows).map(getter));
  const msMed = (rows, key) => rowMed(rows, r => r.ms[key]);
  function table(id, headers, rows) {
    $(id).innerHTML = `<div class="table-scroll" tabindex="0" role="region" aria-label="${esc(headers.join(', '))}"><table><thead><tr>${headers.map(h => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(row => `<tr>${row.map((c,i) => {const tag = i === 0 ? 'th' : 'td'; return `<${tag}${i === 0 ? ' scope="row"' : ''}${c.numeric ? ' class="num"' : ''}>${c.html}</${tag}>`;}).join('')}</tr>`).join('')}</tbody></table></div>`;
  }
  function chart(id, rows, caption, unit, digits = 2, legend = '') {
    const max = Math.max(...rows.map(r => r.value), 0.00001);
    $(id).innerHTML = `<div class="chart-caption"><span>${esc(caption)}</span><span>${esc(unit)}</span></div><div class="bar-grid">${rows.map(r => `<div class="bar-row"><span class="bar-label">${modelLabel(r)}</span><div class="bar-track" role="img" aria-label="${esc(`${r.label}: ${n(r.value, digits)} ${unit}`)}"><div class="bar-fill ${esc(r.family || 'marian')}" style="width:${100*r.value/max}%"></div></div><span class="bar-value">${n(r.value, digits)}</span></div>`).join('')}</div>${legend}`;
  }
  function switchButtons(attribute, callback) {
    document.querySelectorAll(`[data-${attribute}]`).forEach(button => button.addEventListener('click', () => {
      document.querySelectorAll(`[data-${attribute}]`).forEach(b => b.setAttribute('aria-pressed', String(b === button)));
      callback(button.dataset[attribute]);
    }));
  }
  const translation = [...data.translation].sort((a,b) => wall(a) - wall(b));
  const translationWithRetest = [...translation,opt.translation].sort((a,b)=>wall(a)-wall(b));
  const tts = [...data.tts,...opt.piper_ab].sort((a,b)=>med(a,'rtf')-med(b,'rtf'));
  const fastest = translationWithRetest[0];
  const omni = data.translation.find(s => s.family === 'omni');
  const piper = tts[0];
  $('summary').innerHTML = [stat('Fastest recorded translation', `${n(sec(wall(fastest)), 2)} s`, `${fastest.label} (${modelMeta(fastest)})`), stat('Speedup vs Omni', `${n(wall(omni)/wall(fastest), 1)}x`, 'Same 6.62 s English clip'), stat('Fastest synthesis', `${n(med(piper,'rtf'), 3)} RTF`, `${piper.label} (${modelMeta(piper)})`), stat('NPU utilization', 'N/A', 'Successful NNRt calls recorded')].join('');
  const [piperCpu,piperNpu] = opt.piper_pipeline;
  const before = opt.before, after = opt.after;
  const change = (a,b) => a ? `${b>a?'+':''}${n(100*(b-a)/a,1)}%` : 'N/A';
  const improvement = (a,b) => n(a/b,2)+'x';
  $('optimization-summary').innerHTML = [
    stat('MarianMT speedup',improvement(msMed(before,'mt'),msMed(after,'mt')),'FFN fusion + scheduling'),
    stat('Piper speedup',improvement(msMed(piperCpu,'piper'),msMed(piperNpu,'piper')),'Tuned CPU → hybrid NPU'),
    stat('Serial full pipeline',`${fmtSec(msMed(piperNpu,'client'))} s`,'Hybrid · HTTP round trip'),
    stat('MT dispatch reduction',`${n(100*(1-rowMed(after,r=>r.mt_runs)/rowMed(before,r=>r.mt_runs)),1)}%`,'Matched 21-step translation')
  ].join('');
  function compare(id, left, right, headings, metrics) {
    table(id,['Metric',...headings,'Change'],metrics.map(([label,getter,digits])=>{
      const a=rowMed(left,getter),b=rowMed(right,getter);
      return [text(label),cell(a,digits),cell(b,digits),text(change(a,b))];
    }));
  }
  const timing = (label,key,digits=1) => [label,r=>r.ms[key],digits];
  compare('optimization-table',before,after,['Original (n=5)','Optimized (n=5)'],[
    timing('STT wall (ms)','stt'),timing('MT wall (ms)','mt'),timing('Prefill (ms)','prefill'),timing('Decode (ms)','decode'),
    timing('STT + MT wall (ms)','translation'),['MT NNRt calls',r=>r.mt_runs,0],
    timing('Piper CPU wall (ms)','piper'),['Piper RTF',r=>r.rtf,3],timing('Client total (ms)','client'),
    ['Combined process CPU time (ms)',r=>r.ms.cpu+r.ms.piper_cpu,1]
  ]);
  compare('piper-ab-table',piperCpu,piperNpu,['Tuned CPU (n=3)','Hybrid NPU (n=3)'],[
    timing('Piper wall (ms)','piper'),timing('Piper CPU time (ms)','piper_cpu'),['Piper RTF',r=>r.rtf,4],
    ['Piper NNRt calls',r=>r.piper_runs,0],timing('Piper NNRt sync (ms)','piper_sync'),
    ['Generated audio (s)',r=>r.seconds,3],timing('STT + MT wall (ms)','translation'),timing('Client total (ms)','client')
  ]);
  table('ffn-table',['Active rows','Split wall (µs)','Fused wall (µs)','Speedup','Split CPU (µs)','Fused CPU (µs)'],opt.ffn.rows.map(r=>[cell(r.active_rows),cell(r.split_us),cell(r.fused_us),text(improvement(r.split_us,r.fused_us)),cell(r.split_cpu_us),cell(r.fused_cpu_us)]));
  table('step-table',['Build','Decode steps','Prefill (ms)','Decode (ms)','Decode steps/s','MT NNRt calls'],[['Original split FFN',before],['Optimized fused FFN',after]].map(([label,rows])=>[text(label),cell(rowMed(rows,r=>r.decode_steps)),cell(msMed(rows,'prefill'),2),cell(msMed(rows,'decode'),2),cell(rowMed(rows,r=>1000*r.decode_steps/r.ms.decode),2),cell(rowMed(rows,r=>r.mt_runs))]));
  const legend = '<div class="legend"><span><i class="legend-dot omni"></i>Omni end-to-end</span><span><i class="legend-dot lfm3"></i>LFM3 cascade</span><span><i class="legend-dot"></i>MarianMT cascade</span></div>';
  function latency(mode = 'seconds') {
    const isRtf = mode === 'rtf';
    chart('latency-chart', translationWithRetest.map(s => ({...s, value:isRtf ? rtf(s) : sec(wall(s))})), 'Median request latency · lower is better', isRtf ? 'RTF' : 'seconds', 3, legend);
  }
  latency(); switchButtons('latency', latency);
  table('translation-table', ['Pipeline', 'Runs', 'Wall (ms)', 'STT (ms)', 'MT (ms)', 'Audio encoder (ms)', 'RTF', 'NNRt runs'], translationWithRetest.map(s => [rich(`${modelLabel(s)}${s===fastest?' '+badge('FASTEST'):''}${s===opt.translation?' '+badge('OPTIMIZED'):''}`),cell(count(s)),cell(wall(s)),cell(stage(s,'stt')),cell(stage(s,'mt')),cell(stage(s,'audio_encoder')),cell(rtf(s),3),cell(med(s,'npu_runs'))]));
  table('smoke-table',['Test','Wall (ms)','NNRt runs','Evidence'],[...data.smoke.map(s=>[modelCell(s),cell(s.ms),cell(s.npu_runs),text(s.source+' · single run')]),...data.historical.map(s=>[modelCell(s),cell(wall(s)),cell(med(s,'npu_runs')),text(`${count(s)}-run median · older build/workload`)])]);
  table('run-table',['Pipeline','Run','Wall (ms)','CPU time (ms)','NNRt sync (ms)','NNRt runs'],translationWithRetest.flatMap(s=>measured(s).map(r=>[modelCell(s),cell(r.iteration),cell(r.profile.wall_ms,1),cell(r.profile.cpu_ms,1),cell(r.profile.nnrt_sync_ms,1),cell(r.npu_runs)])));
  function tps(metric = 'output_tps') {
    const titles = {output_tps:'Final output tokens',prefill_tps:'Prefill input tokens',decode_tps:'Decoder compute tokens (all beams)',combined_tps:'Prefill + decode compute tokens'};
    const ranked = [...translation].sort((a,b)=>med(b,metric)-med(a,metric));
    chart('tps-chart',ranked.map(s=>({...s,value:med(s,metric)})),titles[metric]+' · higher is better','tokens/s',2,legend);
  }
  tps(); switchButtons('tps',tps);
  table('tps-table',['Pipeline','Prefill TPS','Decode TPS','Output TPS','Combined TPS','Prefill (ms)','Decode (ms)','Input tokens','Decode tokens','Output tokens'],translation.map(s=>[modelCell(s),...['prefill_tps','decode_tps','output_tps','combined_tps'].map(k=>cell(med(s,k),2)),cell(stage(s,'prefill')),cell(stage(s,'decode')),...['prefill_tokens','decode_tokens','output_tokens'].map(k=>cell(med(s,k)))]));
  table('resource-table',['Pipeline','Process CPU %','System CPU %','NNRt sync %','CPU time (ms)','NNRt sync (ms)','NNRt runs','HW NPU %'],[...translationWithRetest,...tts].map(s=>[modelCell(s),cell(med(s,'profile.cpu_pct'),1),cell(med(s,'profile.system_cpu_pct'),1),cell(med(s,'profile.nnrt_sync_pct'),1),cell(med(s,'profile.cpu_ms')),cell(med(s,'profile.nnrt_sync_ms')),cell(med(s,'npu_runs')),cell(med(s,'profile.npu_hw_pct'),1)]));
  table('model-table',['Model','Type','Parameters','Architecture','Count basis'],Object.values(data.models).map(m=>[text(m.name),text(m.role),text(m.size),text(m.architecture),text(m.basis)]));
  document.querySelectorAll('[data-models]').forEach(el => {el.innerHTML = modelLabel({label:el.textContent, components:el.dataset.models.split(' ')});});
  chart('tts-chart',tts.map(s=>({...s,label:s.label+(count(s)===1?' (single run)':''),value:med(s,'rtf')})),'Real-time factor · below 1.0 is faster than playback','RTF',3);
  table('tts-table',['Model','Runs','Weights','Execution','Wall (s)','Audio (s)','RTF','Load (ms)','NNRt runs'],tts.map(s=>[modelCell(s),cell(count(s)),text(s.weights),text(s.execution),cell(sec(wall(s)),3),cell(med(s,'audio_seconds'),3),cell(med(s,'rtf'),3),cell(Math.max(...s.runs.map(r=>r.profile.load_ms??0))),cell(med(s,'npu_runs'))]));
  table('pipeline-table',['Pipeline','Runs','Translation (s)','Piper (s)','Client total (s)','RTF','Cold first request (s)'],[['Original CPU',before],['Optimized CPU',after],['Tuned CPU (A/B)',piperCpu],['Hybrid NPU (A/B)',piperNpu],['Optimized CPU · ZH → EN',opt.reverse]].map(([label,rows])=>[modelCell({label,components:['whisper-small','marian','piper']}),cell(warm(rows).length),cell(sec(msMed(rows,'translation')),3),cell(sec(msMed(rows,'piper')),3),cell(sec(msMed(rows,'client')),3),cell(rowMed(rows,r=>r.rtf),3),cell(sec(rows.find(r=>r.warmup)?.ms.client),3)]));
  const serial = opt.schedule.pairs.filter(r=>!r.overlap), overlap=opt.schedule.pairs.filter(r=>r.overlap);
  const pairMed = (rows,key)=>median(rows.map(r=>r[key]));
  table('schedule-table',['Previous TTS + next translation','Runs','Client pair (ms)','TTS worker (ms)','Translation (ms)'],[['Serial',serial],['Overlapped',overlap]].map(([label,rows])=>[text(label),cell(rows.length),cell(pairMed(rows,'client_ms')),cell(pairMed(rows,'tts_ms')),cell(pairMed(rows,'translate_ms'))]));
  $('schedule-summary').innerHTML=[stat('Concurrent preload',`${fmtSec(opt.schedule.preload_ms)} s`,'One cold load observation'),stat('First audio chunk',`${n(pairMed(opt.schedule.chunks,'first_ms'),0)} ms`,'From submitted text · n=3'),stat('Both chunks complete',`${n(pairMed(opt.schedule.chunks,'total_ms'),0)} ms`,'First chunk ≈ '+n(pairMed(opt.schedule.chunks,'first_s'),1)+' s of audio')].join('');
  const notes = {'omni-direct-translate':'Mistranslation: “brothels” rendered as a name', 'sensevoice-marian-translate':'Repeated wording in translation', 'whisper-base-zh-en-translate':'Repeated / incorrect transcription', 'whisper-small-zh-en-translate':'Correct on this clip'};
  function quality(direction='zh') {
    const series = direction==='zh' ? translation : data.reverse;
    const reference = direction==='zh' ? 'AFTER EARLY NIGHTFALL THE YELLOW LAMPS WOULD LIGHT UP HERE AND THERE THE SQUALID QUARTER OF THE BROTHELS' : '开放时间早上9点至下午5点';
    $('reference').innerHTML=`<strong>REFERENCE / ${direction==='zh'?'ENGLISH · 6.625 S':'CHINESE · 5.592 S'}</strong>${esc(reference)}`;
    $('quality-results').innerHTML=series.map(s=>{const r=measured(s)[0];const note=notes[s.id];return `<div class="quality-row"><div class="model">${modelLabel(s)}${badge(`${fmtSec(wall(s))} s · n=${count(s)}`)}${note?`<p class="note">${esc(note)}</p>`:''}</div><div><small>TRANSCRIPTION</small><p>${esc(r.source_text??'Not emitted in direct mode')}</p></div><div><small>TRANSLATION</small><p>${esc(r.text)}</p></div></div>`;}).join('');
    $('reverse-table').hidden = direction !== 'en';
    if (direction === 'en') table('reverse-table',['Pipeline','Runs','STT (ms)','MT (ms)','Total (ms)','Decode steps','Output tokens','NNRt runs'],[...series.map(s=>[modelCell(s),cell(count(s)),cell(stage(s,'stt')),cell(stage(s,'mt')),cell(wall(s)),cell(med(s,'decode_steps')),cell(med(s,'output_tokens')),cell(med(s,'npu_runs'))]),[modelCell({label:'Whisper Small + MarianMT (optimized)',components:['whisper-small','marian']}),cell(warm(opt.reverse).length),cell(msMed(opt.reverse,'stt')),cell(msMed(opt.reverse,'mt')),cell(msMed(opt.reverse,'translation')),cell(rowMed(opt.reverse,r=>r.decode_steps)),cell(null),cell(rowMed(opt.reverse,r=>r.stt_runs+r.mt_runs))]]);
  }
  quality(); switchButtons('direction',quality);
  const cohorts = {before:{label:'Original',rows:data.corpus},after:{label:'Optimized',rows:opt.corpus_after},qkv:{label:'Experimental QKV',rows:opt.corpus_qkv}};
  table('corpus-comparison',['Build','Clips','Median STT (ms)','Median MT (ms)','Median translation (ms)','Worst translation (ms)','Median STT NNRt calls'],Object.values(cohorts).map(({label,rows})=>[text(label),cell(rows.length),cell(msMed(rows,'stt')),cell(msMed(rows,'mt')),cell(msMed(rows,'translation')),cell(Math.max(...rows.map(r=>r.ms.translation))),cell(rowMed(rows,r=>r.stt_runs),1)]));
  const failClip = 'libri_1272_1';
  const failBefore = data.corpus.find(r=>r.clip===failClip);
  const repaired = opt.repetition.filter(r=>r.clip===failClip);
  const repairedExample = repaired[0];
  const qkvSlower = opt.corpus_qkv.filter(r=>r.ms.stt>data.corpus.find(b=>b.clip===r.clip).ms.stt).length;
  $('failure').innerHTML=`<div class="notice"><strong>Repetition mitigation verified on the original failure</strong><span>${esc(failClip)}: translation ${fmtSec(failBefore.ms.translation)} s → ${fmtSec(msMed(repaired,'translation'))} s across ${repaired.length} deployed regression runs; MT ${n(failBefore.decode_steps,0)} → ${n(rowMed(repaired,r=>r.decode_steps),0)} steps. STT retried with extra silence (NNRt calls ${n(failBefore.stt_runs,0)} → ${n(rowMed(repaired,r=>r.stt_runs),0)}). The issue did not recur on these runs; this is not a comprehensive accuracy evaluation.</span></div><details><summary>Inspect the before/after transcripts and translations</summary><h3>Before: repeated output</h3><div class="failure-output">${esc(failBefore.source_text)}<br><br>${esc(failBefore.text)}</div><h3>After: recovered single sentence</h3><div class="failure-output">${esc(repairedExample.source_text)}<br><br>${esc(repairedExample.text)}</div></details><p class="note">Experimental QKV projection increases STT NNRt calls but slowed STT on ${qkvSlower}/${data.corpus.length} clips relative to the original build. The optimized non-QKV build remains the default. The optimized corpus retained 11/12 exact source transcriptions and 10/12 exact translations; repetition recovery and an FP16 fusion wording change account for observed differences, not a measured accuracy improvement.</p>`;
  function renderCorpus(mode='after') {
    const cohort=cohorts[mode];
    const corpus=[...cohort.rows].sort((a,b)=>b.ms.translation-a.ms.translation);
    const worst=corpus[0];
    $('corpus-summary').innerHTML=[stat('Measured clips',String(corpus.length),cohort.label),stat('Median latency',`${fmtSec(msMed(corpus,'translation'))} s`,'Mixed audio lengths'),stat('Worst case',`${fmtSec(worst.ms.translation)} s`,worst.clip)].join('');
    chart('corpus-chart',corpus.map(r=>({label:r.clip,value:sec(r.ms.translation),family:r.clip===failClip&&mode==='before'?'warning':'marian'})),'Per-clip translation time · '+cohort.label,'seconds',3);
    table('corpus-table',['Clip','STT (ms)','MT (ms)','Total (ms)','Decoder steps','NNRt runs'],corpus.map(r=>[rich(`${esc(r.clip)} ${r.clip===failClip?badge(mode==='before'?'REPETITION':'RECOVERED',mode==='before'):''}${r.source_text?`<details><summary>Output</summary><div class="failure-output">${esc(r.source_text)}<br><br>${esc(r.text)}</div></details>`:''}`),cell(r.ms.stt),cell(r.ms.mt),cell(r.ms.translation),cell(r.decode_steps),cell(r.stt_runs+r.mt_runs)]));
  }
  renderCorpus(); switchButtons('corpus',renderCorpus);
  $('download').addEventListener('click',()=>{const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=`translation-benchmarks-${data.as_of}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
  const links=[...document.querySelectorAll('nav a')];
  if ('IntersectionObserver' in window) {
    const observer=new IntersectionObserver(entries=>{const visible=entries.filter(e=>e.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top)[0];if(visible)links.forEach(l=>l.classList.toggle('active',l.hash===`#${visible.target.id}`));},{rootMargin:'-18% 0px -65% 0px'});
    document.querySelectorAll('main section').forEach(section=>observer.observe(section));
  }
})();
