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
  const fastest = translation[0];
  const omni = data.translation.find(s => s.family === 'omni');
  const piper = data.tts[0];
  $('summary').innerHTML = [stat('Fastest translation', `${n(sec(wall(fastest)), 2)} s`, `${fastest.label} (${modelMeta(fastest)})`), stat('Speedup vs Omni', `${n(wall(omni)/wall(fastest), 1)}x`, 'Same 6.62 s English clip'), stat('Fastest synthesis', `${n(med(piper,'rtf'), 2)} RTF`, `${piper.label} (${modelMeta(piper)}) · CPU`), stat('NPU utilization', 'N/A', 'Successful NNRt calls recorded')].join('');
  const legend = '<div class="legend"><span><i class="legend-dot omni"></i>Omni end-to-end</span><span><i class="legend-dot lfm3"></i>LFM3 cascade</span><span><i class="legend-dot"></i>MarianMT cascade</span></div>';
  function latency(mode = 'seconds') {
    const isRtf = mode === 'rtf';
    chart('latency-chart', translation.map(s => ({...s, value:isRtf ? rtf(s) : sec(wall(s))})), 'Median request latency · lower is better', isRtf ? 'RTF' : 'seconds', 3, legend);
  }
  latency(); switchButtons('latency', latency);
  table('translation-table', ['Pipeline', 'Wall (ms)', 'STT (ms)', 'MT (ms)', 'Audio encoder (ms)', 'RTF', 'NNRt runs'], translation.map(s => [rich(`${modelLabel(s)}${s===fastest?' '+badge('FASTEST'):''}`), cell(wall(s)),cell(stage(s,'stt')),cell(stage(s,'mt')),cell(stage(s,'audio_encoder')),cell(rtf(s),3),cell(med(s,'npu_runs'))]));
  table('smoke-table',['Test','Wall (ms)','NNRt runs','Evidence'],[...data.smoke.map(s=>[modelCell(s),cell(s.ms),cell(s.npu_runs),text(s.source+' · single run')]),...data.historical.map(s=>[modelCell(s),cell(wall(s)),cell(med(s,'npu_runs')),text(`${count(s)}-run median · older build/workload`)])]);
  table('run-table',['Pipeline','Run','Wall (ms)','CPU time (ms)','NNRt sync (ms)','NNRt runs'],translation.flatMap(s=>measured(s).map(r=>[modelCell(s),cell(r.iteration),cell(r.profile.wall_ms,1),cell(r.profile.cpu_ms,1),cell(r.profile.nnrt_sync_ms,1),cell(r.npu_runs)])));
  function tps(metric = 'output_tps') {
    const titles = {output_tps:'Final output tokens',prefill_tps:'Prefill input tokens',decode_tps:'Decoder compute tokens (all beams)',combined_tps:'Prefill + decode compute tokens'};
    const ranked = [...translation].sort((a,b)=>med(b,metric)-med(a,metric));
    chart('tps-chart',ranked.map(s=>({...s,value:med(s,metric)})),titles[metric]+' · higher is better','tokens/s',2,legend);
  }
  tps(); switchButtons('tps',tps);
  table('tps-table',['Pipeline','Prefill TPS','Decode TPS','Output TPS','Combined TPS','Prefill (ms)','Decode (ms)','Input tokens','Decode tokens','Output tokens'],translation.map(s=>[modelCell(s),...['prefill_tps','decode_tps','output_tps','combined_tps'].map(k=>cell(med(s,k),2)),cell(stage(s,'prefill')),cell(stage(s,'decode')),...['prefill_tokens','decode_tokens','output_tokens'].map(k=>cell(med(s,k)))]));
  table('resource-table',['Pipeline','Process CPU %','System CPU %','NNRt sync %','CPU time (ms)','NNRt sync (ms)','NNRt runs','HW NPU %'],[...translation,...data.tts].map(s=>[modelCell(s),cell(med(s,'profile.cpu_pct'),1),cell(med(s,'profile.system_cpu_pct'),1),cell(med(s,'profile.nnrt_sync_pct'),1),cell(med(s,'profile.cpu_ms')),cell(med(s,'profile.nnrt_sync_ms')),cell(med(s,'npu_runs')),cell(med(s,'profile.npu_hw_pct'),1)]));
  table('model-table',['Model','Type','Parameters','Architecture','Count basis'],Object.values(data.models).map(m=>[text(m.name),text(m.role),text(m.size),text(m.architecture),text(m.basis)]));
  document.querySelectorAll('[data-models]').forEach(el => {el.innerHTML = modelLabel({label:el.textContent, components:el.dataset.models.split(' ')});});
  chart('tts-chart',data.tts.map(s=>({...s,label:s.label+(count(s)===1?' (single run)':''),value:med(s,'rtf')})),'Real-time factor · below 1.0 is faster than playback','RTF',3);
  table('tts-table',['Model','Runs','Weights','Execution','Wall (s)','Audio (s)','RTF','Load (ms)','NNRt runs'],data.tts.map(s=>[modelCell(s),cell(count(s)),text(s.weights),text(s.execution),rich(`<span class="num">${fmtSec(wall(s))}</span>`),cell(med(s,'audio_seconds'),3),cell(med(s,'rtf'),3),cell(Math.max(...s.runs.map(r=>r.profile.load_ms??0))),cell(med(s,'npu_runs'))]));
  const pm = name => median(data.pipeline.map(r=>r.ms[name]));
  table('pipeline-table',['Pipeline','Runs','Translation (s)','Piper (s)','Client total (s)','RTF'],[[modelCell({label:'Whisper Small + Marian + Piper',components:['whisper-small','marian','piper']}),cell(data.pipeline.length),cell(sec(pm('translation')),3),cell(sec(pm('piper')),3),cell(sec(pm('client')),3),cell(median(data.pipeline.map(r=>r.rtf)),3)]]);
  const notes = {'omni-direct-translate':'Mistranslation: “brothels” rendered as a name', 'sensevoice-marian-translate':'Repeated wording in translation', 'whisper-base-zh-en-translate':'Repeated / incorrect transcription', 'whisper-small-zh-en-translate':'Correct on this clip'};
  function quality(direction='zh') {
    const series = direction==='zh' ? translation : data.reverse;
    const reference = direction==='zh' ? 'AFTER EARLY NIGHTFALL THE YELLOW LAMPS WOULD LIGHT UP HERE AND THERE THE SQUALID QUARTER OF THE BROTHELS' : '开放时间早上9点至下午5点';
    $('reference').innerHTML=`<strong>REFERENCE / ${direction==='zh'?'ENGLISH · 6.625 S':'CHINESE · 5.592 S'}</strong>${esc(reference)}`;
    $('quality-results').innerHTML=series.map(s=>{const r=measured(s)[0];const note=notes[s.id];return `<div class="quality-row"><div class="model">${modelLabel(s)}${badge(`${fmtSec(wall(s))} s · n=${count(s)}`)}${note?`<p class="note">${esc(note)}</p>`:''}</div><div><small>TRANSCRIPTION</small><p>${esc(r.source_text??'Not emitted in direct mode')}</p></div><div><small>TRANSLATION</small><p>${esc(r.text)}</p></div></div>`;}).join('');
    $('reverse-table').hidden = direction !== 'en';
    if (direction === 'en') table('reverse-table',['Pipeline (single run)','STT (ms)','MT (ms)','Total (ms)','Decode steps','Output tokens','NNRt runs'],series.map(s=>[modelCell(s),cell(stage(s,'stt')),cell(stage(s,'mt')),cell(wall(s)),cell(med(s,'decode_steps')),cell(med(s,'output_tokens')),cell(med(s,'npu_runs'))]));
  }
  quality(); switchButtons('direction',quality);
  const corpus = [...data.corpus].sort((a,b)=>b.ms.translation-a.ms.translation);
  const worst = corpus[0];
  const corpusMedian = median(corpus.map(r=>r.ms.translation));
  $('corpus-summary').innerHTML=[stat('Measured clips',String(corpus.length),'One request per clip'),stat('Median latency',`${fmtSec(corpusMedian)} s`,'Mixed audio lengths'),stat('Worst case',`${fmtSec(worst.ms.translation)} s`,'Repeated transcription')].join('');
  chart('corpus-chart',corpus.map(r=>({label:r.clip,value:sec(r.ms.translation),family:r===worst?'warning':'marian'})),'Per-clip translation time · descending','seconds',3);
  $('failure').innerHTML=`<div class="notice"><strong>Repetition reproduced on Whisper Small</strong><span>${esc(worst.clip)} · STT ${fmtSec(worst.ms.stt)} s + MT ${fmtSec(worst.ms.mt)} s · ${n(worst.decode_steps,0)} decoder steps. The repeated source expands the translation workload. This is a baseline failure, not a measured post-fix result.</span></div><details><summary>Inspect the complete failing transcription and translation</summary><h3>STT output</h3><div class="failure-output">${esc(worst.source_text)}</div><h3>MT output</h3><div class="failure-output">${esc(worst.text)}</div></details>`;
  table('corpus-table',['Clip','STT (ms)','MT (ms)','Total (ms)','Decoder steps','NNRt runs'],corpus.map(r=>[rich(`${esc(r.clip)} ${r===worst?badge('REPETITION',true):''}${r.source_text?`<details><summary>Output</summary><div class="failure-output">${esc(r.source_text)}<br><br>${esc(r.text)}</div></details>`:''}`),cell(r.ms.stt),cell(r.ms.mt),cell(r.ms.translation),cell(r.decode_steps),cell(r.stt_runs+r.mt_runs)]));
  $('download').addEventListener('click',()=>{const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=`translation-benchmarks-${data.as_of}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
  const links=[...document.querySelectorAll('nav a')];
  if ('IntersectionObserver' in window) {
    const observer=new IntersectionObserver(entries=>{const visible=entries.filter(e=>e.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top)[0];if(visible)links.forEach(l=>l.classList.toggle('active',l.hash===`#${visible.target.id}`));},{rootMargin:'-18% 0px -65% 0px'});
    document.querySelectorAll('main section').forEach(section=>observer.observe(section));
  }
})();
