window.BENCHMARK_DATA = {
  "as_of": "2026-12-22",
  "models": {
    "omni": {
      "name": "LFM3-Omni 2B",
      "role": "Omni",
      "size": "2B class",
      "architecture": "Multimodal autoregressive LM (hybrid attention / short convolution)",
      "basis": "GGUF: 1.73B text backbone + ~115M audio encoder/projector tensor elements used by the speech-to-text path; unused vision and speech generation weights excluded from the active path."
    },
    "lfm3": {
      "name": "LFM3 text backbone",
      "role": "MT / LLM",
      "size": "~1.73B",
      "architecture": "Autoregressive hybrid attention / short-convolution LM",
      "basis": "1,728,801,600 stored tensor elements in omni.gguf; same backbone as Omni, no audio encoder used."
    },
    "sensevoice": {
      "name": "SenseVoice Small",
      "role": "STT",
      "size": "~234M",
      "architecture": "Non-autoregressive SANM encoder / CTC (70 layers)",
      "basis": "Approximate count from 234.0M initializer elements in the deployed quantized ONNX; includes quantization metadata."
    },
    "whisper-base": {
      "name": "Whisper Base",
      "role": "STT",
      "size": "74M class",
      "architecture": "Autoregressive encoder-decoder Transformer (6/6 layers)",
      "basis": "Nominal Whisper model size; local multilingual safetensors contain 72.6M stored tensor elements."
    },
    "whisper-small": {
      "name": "Whisper Small",
      "role": "STT",
      "size": "244M class",
      "architecture": "Autoregressive encoder-decoder Transformer (12/12 layers)",
      "basis": "Nominal Whisper model size; local multilingual safetensors contain 241.7M stored tensor elements."
    },
    "marian": {
      "name": "MarianMT / OPUS-MT",
      "role": "MT",
      "size": "~77M",
      "architecture": "Dedicated encoder-decoder Transformer (6/6 layers)",
      "basis": "Both pinned EN-ZH and ZH-EN safetensors contain 77.48M stored elements including fixed position embeddings and bias; one direction loaded at a time."
    },
    "piper": {
      "name": "Piper INT8",
      "role": "TTS",
      "size": "~15.6M",
      "architecture": "VITS-based neural TTS (medium voice)",
      "basis": "~15.65M initializer elements per deployed voice ONNX (Chinese Xiao Ya / English Lessac), an estimate for the inference graph, not the training model."
    },
    "kokoro": {
      "name": "Kokoro 82M INT8",
      "role": "TTS",
      "size": "82M class",
      "architecture": "StyleTTS2-based neural TTS",
      "basis": "Nominal Kokoro 82M model size; exported INT8 ONNX includes additional constants/quantization metadata and the voice pack is separate."
    },
    "qwen": {
      "name": "Qwen3-TTS 0.6B",
      "role": "TTS",
      "size": "0.6B class",
      "architecture": "Autoregressive speech-code LM + neural audio codec",
      "basis": "602.3M backbone GGUF tensor elements; 306.5M additional exported elements for code predictor and codec/reference encoder (some shared or unused). 0.6B is the backbone/model class, not total deployed weights."
    }
  },
  "translation": [
    {
      "id": "omni-direct-translate",
      "label": "LFM3-Omni 2B",
      "family": "omni",
      "components": [
        "omni"
      ],
      "source": "omni-direct.json",
      "input_seconds": 6.625,
      "target": "zh",
      "runs": [
        {
          "iteration": 1,
          "warmup": true,
          "ms": 6495,
          "npu_runs": 6656,
          "prefill_runs": 1152,
          "decode_runs": 5504,
          "prefill_tokens": 119,
          "decode_tokens": 32,
          "output_tokens": 31,
          "decode_steps": 32,
          "prefill_tps": 118.703,
          "decode_tps": 7.773,
          "output_tps": 7.53,
          "combined_tps": 29.496,
          "decode_step_tps": 7.773,
          "text": "夜晚很早的时候，黄色的灯会点亮这里和那里，布罗弗尔的拥挤小区。",
          "profile": {
            "wall_ms": 6495.072,
            "cpu_ms": 22930.1,
            "cpu_pct": 353.038,
            "system_cpu_pct": 34.533,
            "nnrt_sync_ms": 4791.452,
            "nnrt_sync_pct": 73.771,
            "npu_hw_pct": null,
            "stages": {
              "audio_encoder": {
                "wall_ms": 1367.868,
                "cpu_ms": 5043.685,
                "cpu_pct": 368.726,
                "nnrt_sync_ms": 0.0,
                "nnrt_sync_pct": 0.0
              },
              "prefill": {
                "wall_ms": 1002.5,
                "cpu_ms": 3553.641,
                "cpu_pct": 354.478,
                "nnrt_sync_ms": 853.811,
                "nnrt_sync_pct": 85.168
              },
              "decode": {
                "wall_ms": 4116.823,
                "cpu_ms": 14322.996,
                "cpu_pct": 347.914,
                "nnrt_sync_ms": 3937.64,
                "nnrt_sync_pct": 95.648
              }
            }
          }
        },
        {
          "iteration": 2,
          "warmup": false,
          "ms": 6424,
          "npu_runs": 6656,
          "prefill_runs": 1152,
          "decode_runs": 5504,
          "prefill_tokens": 119,
          "decode_tokens": 32,
          "output_tokens": 31,
          "decode_steps": 32,
          "prefill_tps": 124.679,
          "decode_tps": 7.834,
          "output_tps": 7.589,
          "combined_tps": 29.964,
          "decode_step_tps": 7.834,
          "text": "夜晚很早的时候，黄色的灯会点亮这里和那里，布罗弗尔的拥挤小区。",
          "profile": {
            "wall_ms": 6423.85,
            "cpu_ms": 22655.932,
            "cpu_pct": 352.685,
            "system_cpu_pct": 34.063,
            "nnrt_sync_ms": 4760.582,
            "nnrt_sync_pct": 74.108,
            "npu_hw_pct": null,
            "stages": {
              "audio_encoder": {
                "wall_ms": 1376.725,
                "cpu_ms": 5106.532,
                "cpu_pct": 370.919,
                "nnrt_sync_ms": 0.0,
                "nnrt_sync_pct": 0.0
              },
              "prefill": {
                "wall_ms": 954.449,
                "cpu_ms": 3336.12,
                "cpu_pct": 349.534,
                "nnrt_sync_ms": 831.397,
                "nnrt_sync_pct": 87.108
              },
              "decode": {
                "wall_ms": 4084.913,
                "cpu_ms": 14203.434,
                "cpu_pct": 347.705,
                "nnrt_sync_ms": 3929.185,
                "nnrt_sync_pct": 96.188
              }
            }
          }
        },
        {
          "iteration": 3,
          "warmup": false,
          "ms": 6407,
          "npu_runs": 6656,
          "prefill_runs": 1152,
          "decode_runs": 5504,
          "prefill_tokens": 119,
          "decode_tokens": 32,
          "output_tokens": 31,
          "decode_steps": 32,
          "prefill_tps": 124.303,
          "decode_tps": 7.851,
          "output_tps": 7.605,
          "combined_tps": 29.999,
          "decode_step_tps": 7.851,
          "text": "夜晚很早的时候，黄色的灯会点亮这里和那里，布罗弗尔的拥挤小区。",
          "profile": {
            "wall_ms": 6407.378,
            "cpu_ms": 22566.999,
            "cpu_pct": 352.203,
            "system_cpu_pct": 34.26,
            "nnrt_sync_ms": 4754.016,
            "nnrt_sync_pct": 74.196,
            "npu_hw_pct": null,
            "stages": {
              "audio_encoder": {
                "wall_ms": 1366.28,
                "cpu_ms": 5073.347,
                "cpu_pct": 371.326,
                "nnrt_sync_ms": 0.0,
                "nnrt_sync_pct": 0.0
              },
              "prefill": {
                "wall_ms": 957.336,
                "cpu_ms": 3352.93,
                "cpu_pct": 350.235,
                "nnrt_sync_ms": 832.044,
                "nnrt_sync_pct": 86.912
              },
              "decode": {
                "wall_ms": 4076.086,
                "cpu_ms": 14131.8,
                "cpu_pct": 346.7,
                "nnrt_sync_ms": 3921.972,
                "nnrt_sync_pct": 96.219
              }
            }
          }
        },
        {
          "iteration": 4,
          "warmup": false,
          "ms": 6422,
          "npu_runs": 6656,
          "prefill_runs": 1152,
          "decode_runs": 5504,
          "prefill_tokens": 119,
          "decode_tokens": 32,
          "output_tokens": 31,
          "decode_steps": 32,
          "prefill_tps": 125.133,
          "decode_tps": 7.827,
          "output_tps": 7.582,
          "combined_tps": 29.962,
          "decode_step_tps": 7.827,
          "text": "夜晚很早的时候，黄色的灯会点亮这里和那里，布罗弗尔的拥挤小区。",
          "profile": {
            "wall_ms": 6421.846,
            "cpu_ms": 22674.95,
            "cpu_pct": 353.091,
            "system_cpu_pct": 34.164,
            "nnrt_sync_ms": 4762.708,
            "nnrt_sync_pct": 74.164,
            "npu_hw_pct": null,
            "stages": {
              "audio_encoder": {
                "wall_ms": 1374.66,
                "cpu_ms": 5088.997,
                "cpu_pct": 370.2,
                "nnrt_sync_ms": 0.0,
                "nnrt_sync_pct": 0.0
              },
              "prefill": {
                "wall_ms": 950.99,
                "cpu_ms": 3348.445,
                "cpu_pct": 352.101,
                "nnrt_sync_ms": 830.518,
                "nnrt_sync_pct": 87.332
              },
              "decode": {
                "wall_ms": 4088.665,
                "cpu_ms": 14227.459,
                "cpu_pct": 347.973,
                "nnrt_sync_ms": 3932.19,
                "nnrt_sync_pct": 96.173
              }
            }
          }
        }
      ]
    },
    {
      "id": "lfm3-cascade-translate",
      "label": "SenseVoice + LFM3",
      "family": "lfm3",
      "components": [
        "sensevoice",
        "lfm3"
      ],
      "source": "lfm3-cascade.json",
      "input_seconds": 6.625,
      "target": "zh",
      "runs": [
        {
          "iteration": 1,
          "warmup": true,
          "ms": 4706,
          "npu_runs": 5752,
          "stt_runs": 32,
          "mt_runs": 5720,
          "prefill_runs": 732,
          "decode_runs": 4988,
          "prefill_tokens": 70,
          "decode_tokens": 29,
          "output_tokens": 28,
          "decode_steps": 29,
          "prefill_tps": 108.545,
          "decode_tps": 7.828,
          "output_tps": 7.558,
          "combined_tps": 22.762,
          "decode_step_tps": 7.828,
          "source_text": "after early nightfall the yellow lamps would light up here and there the squalid quarter of the brothels",
          "text": "夜幕降临后，黄色灯笼会点亮这里和那里，妓院的肮脏区。",
          "profile": {
            "wall_ms": 4706.185,
            "cpu_ms": 16207.215,
            "cpu_pct": 344.381,
            "system_cpu_pct": 33.887,
            "nnrt_sync_ms": 4155.682,
            "nnrt_sync_pct": 88.303,
            "npu_hw_pct": null,
            "load_ms": 3183,
            "stages": {
              "stt": {
                "wall_ms": 333.815,
                "cpu_ms": 1057.571,
                "cpu_pct": 316.813,
                "nnrt_sync_ms": 24.987,
                "nnrt_sync_pct": 7.485
              },
              "mt": {
                "wall_ms": 4355.159,
                "cpu_ms": 15132.681,
                "cpu_pct": 347.466,
                "nnrt_sync_ms": 4130.696,
                "nnrt_sync_pct": 94.846
              },
              "prefill": {
                "wall_ms": 644.895,
                "cpu_ms": 2253.079,
                "cpu_pct": 349.372,
                "nnrt_sync_ms": 567.643,
                "nnrt_sync_pct": 88.021
              },
              "decode": {
                "wall_ms": 3704.527,
                "cpu_ms": 12872.127,
                "cpu_pct": 347.47,
                "nnrt_sync_ms": 3563.053,
                "nnrt_sync_pct": 96.181
              }
            }
          }
        },
        {
          "iteration": 2,
          "warmup": false,
          "ms": 4678,
          "npu_runs": 5752,
          "stt_runs": 32,
          "mt_runs": 5720,
          "prefill_runs": 732,
          "decode_runs": 4988,
          "prefill_tokens": 70,
          "decode_tokens": 29,
          "output_tokens": 28,
          "decode_steps": 29,
          "prefill_tps": 115.605,
          "decode_tps": 7.819,
          "output_tps": 7.549,
          "combined_tps": 22.946,
          "decode_step_tps": 7.819,
          "source_text": "after early nightfall the yellow lamps would light up here and there the squalid quarter of the brothels",
          "text": "夜幕降临后，黄色灯笼会点亮这里和那里，妓院的肮脏区。",
          "profile": {
            "wall_ms": 4677.509,
            "cpu_ms": 16152.906,
            "cpu_pct": 345.331,
            "system_cpu_pct": 33.841,
            "nnrt_sync_ms": 4128.472,
            "nnrt_sync_pct": 88.262,
            "npu_hw_pct": null,
            "load_ms": 0,
            "stages": {
              "stt": {
                "wall_ms": 355.517,
                "cpu_ms": 1127.713,
                "cpu_pct": 317.204,
                "nnrt_sync_ms": 25.797,
                "nnrt_sync_pct": 7.256
              },
              "mt": {
                "wall_ms": 4320.224,
                "cpu_ms": 15022.558,
                "cpu_pct": 347.726,
                "nnrt_sync_ms": 4102.675,
                "nnrt_sync_pct": 94.964
              },
              "prefill": {
                "wall_ms": 605.511,
                "cpu_ms": 2134.64,
                "cpu_pct": 352.536,
                "nnrt_sync_ms": 533.902,
                "nnrt_sync_pct": 88.174
              },
              "decode": {
                "wall_ms": 3709.044,
                "cpu_ms": 12880.92,
                "cpu_pct": 347.284,
                "nnrt_sync_ms": 3568.773,
                "nnrt_sync_pct": 96.218
              }
            }
          }
        },
        {
          "iteration": 3,
          "warmup": false,
          "ms": 4684,
          "npu_runs": 5752,
          "stt_runs": 32,
          "mt_runs": 5720,
          "prefill_runs": 732,
          "decode_runs": 4988,
          "prefill_tokens": 70,
          "decode_tokens": 29,
          "output_tokens": 28,
          "decode_steps": 29,
          "prefill_tps": 116.151,
          "decode_tps": 7.822,
          "output_tps": 7.552,
          "combined_tps": 22.969,
          "decode_step_tps": 7.822,
          "source_text": "after early nightfall the yellow lamps would light up here and there the squalid quarter of the brothels",
          "text": "夜幕降临后，黄色灯笼会点亮这里和那里，妓院的肮脏区。",
          "profile": {
            "wall_ms": 4684.102,
            "cpu_ms": 16156.903,
            "cpu_pct": 344.931,
            "system_cpu_pct": 34.121,
            "nnrt_sync_ms": 4126.741,
            "nnrt_sync_pct": 88.101,
            "npu_hw_pct": null,
            "load_ms": 0,
            "stages": {
              "stt": {
                "wall_ms": 366.179,
                "cpu_ms": 1152.764,
                "cpu_pct": 314.809,
                "nnrt_sync_ms": 27.553,
                "nnrt_sync_pct": 7.525
              },
              "mt": {
                "wall_ms": 4315.817,
                "cpu_ms": 15002.436,
                "cpu_pct": 347.615,
                "nnrt_sync_ms": 4099.188,
                "nnrt_sync_pct": 94.981
              },
              "prefill": {
                "wall_ms": 602.662,
                "cpu_ms": 2120.905,
                "cpu_pct": 351.923,
                "nnrt_sync_ms": 530.764,
                "nnrt_sync_pct": 88.07
              },
              "decode": {
                "wall_ms": 3707.489,
                "cpu_ms": 12873.959,
                "cpu_pct": 347.242,
                "nnrt_sync_ms": 3568.423,
                "nnrt_sync_pct": 96.249
              }
            }
          }
        },
        {
          "iteration": 4,
          "warmup": false,
          "ms": 4689,
          "npu_runs": 5752,
          "stt_runs": 32,
          "mt_runs": 5720,
          "prefill_runs": 732,
          "decode_runs": 4988,
          "prefill_tokens": 70,
          "decode_tokens": 29,
          "output_tokens": 28,
          "decode_steps": 29,
          "prefill_tps": 118.173,
          "decode_tps": 7.804,
          "output_tps": 7.535,
          "combined_tps": 22.978,
          "decode_step_tps": 7.804,
          "source_text": "after early nightfall the yellow lamps would light up here and there the squalid quarter of the brothels",
          "text": "夜幕降临后，黄色灯笼会点亮这里和那里，妓院的肮脏区。",
          "profile": {
            "wall_ms": 4688.551,
            "cpu_ms": 16160.559,
            "cpu_pct": 344.681,
            "system_cpu_pct": 33.884,
            "nnrt_sync_ms": 4119.289,
            "nnrt_sync_pct": 87.858,
            "npu_hw_pct": null,
            "load_ms": 0,
            "stages": {
              "stt": {
                "wall_ms": 372.365,
                "cpu_ms": 1169.122,
                "cpu_pct": 313.972,
                "nnrt_sync_ms": 27.149,
                "nnrt_sync_pct": 7.291
              },
              "mt": {
                "wall_ms": 4314.103,
                "cpu_ms": 14989.088,
                "cpu_pct": 347.444,
                "nnrt_sync_ms": 4092.14,
                "nnrt_sync_pct": 94.855
              },
              "prefill": {
                "wall_ms": 592.35,
                "cpu_ms": 2067.121,
                "cpu_pct": 348.969,
                "nnrt_sync_ms": 520.116,
                "nnrt_sync_pct": 87.805
              },
              "decode": {
                "wall_ms": 3716.061,
                "cpu_ms": 12914.903,
                "cpu_pct": 347.543,
                "nnrt_sync_ms": 3572.025,
                "nnrt_sync_pct": 96.124
              }
            }
          }
        }
      ]
    },
    {
      "id": "sensevoice-marian-translate",
      "label": "SenseVoice + MarianMT",
      "family": "marian",
      "components": [
        "sensevoice",
        "marian"
      ],
      "source": "sensevoice-marian.json",
      "input_seconds": 6.625,
      "target": "zh",
      "runs": [
        {
          "iteration": 1,
          "warmup": true,
          "ms": 986,
          "npu_runs": 906,
          "stt_runs": 32,
          "mt_runs": 874,
          "prefill_runs": 60,
          "decode_runs": 814,
          "prefill_tokens": 25,
          "decode_tokens": 85,
          "output_tokens": 19,
          "decode_steps": 22,
          "prefill_tps": 1084.459,
          "decode_tps": 137.146,
          "output_tps": 30.656,
          "combined_tps": 171.118,
          "decode_step_tps": 35.497,
          "source_text": "after early nightfall the yellow lamps would light up here and there the squalid quarter of the brothels",
          "text": "黄灯在天黑后,黄灯照亮了这里 还有妓院的肮脏街区",
          "profile": {
            "wall_ms": 985.723,
            "cpu_ms": 1649.855,
            "cpu_pct": 167.375,
            "system_cpu_pct": 22.525,
            "nnrt_sync_ms": 396.194,
            "nnrt_sync_pct": 40.193,
            "npu_hw_pct": null,
            "load_ms": 1849,
            "stages": {
              "stt": {
                "wall_ms": 341.545,
                "cpu_ms": 1076.172,
                "cpu_pct": 315.09,
                "nnrt_sync_ms": 24.805,
                "nnrt_sync_pct": 7.263
              },
              "mt": {
                "wall_ms": 642.848,
                "cpu_ms": 572.69,
                "cpu_pct": 89.086,
                "nnrt_sync_ms": 371.388,
                "nnrt_sync_pct": 57.772
              },
              "prefill": {
                "wall_ms": 23.053,
                "cpu_ms": 18.484,
                "cpu_pct": 80.182,
                "nnrt_sync_ms": 16.802,
                "nnrt_sync_pct": 72.882
              },
              "decode": {
                "wall_ms": 619.779,
                "cpu_ms": 554.196,
                "cpu_pct": 89.418,
                "nnrt_sync_ms": 354.587,
                "nnrt_sync_pct": 57.212
              }
            }
          }
        },
        {
          "iteration": 2,
          "warmup": false,
          "ms": 1026,
          "npu_runs": 906,
          "stt_runs": 32,
          "mt_runs": 874,
          "prefill_runs": 60,
          "decode_runs": 814,
          "prefill_tokens": 25,
          "decode_tokens": 85,
          "output_tokens": 19,
          "decode_steps": 22,
          "prefill_tps": 1060.038,
          "decode_tps": 141.166,
          "output_tps": 31.555,
          "combined_tps": 175.8,
          "decode_step_tps": 36.537,
          "source_text": "after early nightfall the yellow lamps would light up here and there the squalid quarter of the brothels",
          "text": "黄灯在天黑后,黄灯照亮了这里 还有妓院的肮脏街区",
          "profile": {
            "wall_ms": 1026.036,
            "cpu_ms": 1792.218,
            "cpu_pct": 174.674,
            "system_cpu_pct": 23.236,
            "nnrt_sync_ms": 386.335,
            "nnrt_sync_pct": 37.653,
            "npu_hw_pct": null,
            "load_ms": 0,
            "stages": {
              "stt": {
                "wall_ms": 398.609,
                "cpu_ms": 1237.859,
                "cpu_pct": 310.545,
                "nnrt_sync_ms": 29.796,
                "nnrt_sync_pct": 7.475
              },
              "mt": {
                "wall_ms": 625.727,
                "cpu_ms": 553.204,
                "cpu_pct": 88.41,
                "nnrt_sync_ms": 356.539,
                "nnrt_sync_pct": 56.98
              },
              "prefill": {
                "wall_ms": 23.584,
                "cpu_ms": 18.321,
                "cpu_pct": 77.682,
                "nnrt_sync_ms": 17.248,
                "nnrt_sync_pct": 73.134
              },
              "decode": {
                "wall_ms": 602.128,
                "cpu_ms": 534.876,
                "cpu_pct": 88.831,
                "nnrt_sync_ms": 339.291,
                "nnrt_sync_pct": 56.349
              }
            }
          }
        },
        {
          "iteration": 3,
          "warmup": false,
          "ms": 1008,
          "npu_runs": 906,
          "stt_runs": 32,
          "mt_runs": 874,
          "prefill_runs": 60,
          "decode_runs": 814,
          "prefill_tokens": 25,
          "decode_tokens": 85,
          "output_tokens": 19,
          "decode_steps": 22,
          "prefill_tps": 1035.706,
          "decode_tps": 147.508,
          "output_tps": 32.972,
          "combined_tps": 183.218,
          "decode_step_tps": 38.178,
          "source_text": "after early nightfall the yellow lamps would light up here and there the squalid quarter of the brothels",
          "text": "黄灯在天黑后,黄灯照亮了这里 还有妓院的肮脏街区",
          "profile": {
            "wall_ms": 1007.852,
            "cpu_ms": 1798.676,
            "cpu_pct": 178.466,
            "system_cpu_pct": 24.318,
            "nnrt_sync_ms": 380.202,
            "nnrt_sync_pct": 37.724,
            "npu_hw_pct": null,
            "load_ms": 0,
            "stages": {
              "stt": {
                "wall_ms": 405.763,
                "cpu_ms": 1266.247,
                "cpu_pct": 312.066,
                "nnrt_sync_ms": 30.238,
                "nnrt_sync_pct": 7.452
              },
              "mt": {
                "wall_ms": 600.394,
                "cpu_ms": 531.224,
                "cpu_pct": 88.479,
                "nnrt_sync_ms": 349.964,
                "nnrt_sync_pct": 58.289
              },
              "prefill": {
                "wall_ms": 24.138,
                "cpu_ms": 19.657,
                "cpu_pct": 81.435,
                "nnrt_sync_ms": 17.606,
                "nnrt_sync_pct": 72.938
              },
              "decode": {
                "wall_ms": 576.241,
                "cpu_ms": 511.559,
                "cpu_pct": 88.775,
                "nnrt_sync_ms": 332.358,
                "nnrt_sync_pct": 57.677
              }
            }
          }
        },
        {
          "iteration": 4,
          "warmup": false,
          "ms": 1041,
          "npu_runs": 906,
          "stt_runs": 32,
          "mt_runs": 874,
          "prefill_runs": 60,
          "decode_runs": 814,
          "prefill_tokens": 25,
          "decode_tokens": 85,
          "output_tokens": 19,
          "decode_steps": 22,
          "prefill_tps": 1060.361,
          "decode_tps": 138.004,
          "output_tps": 30.848,
          "combined_tps": 172.009,
          "decode_step_tps": 35.719,
          "source_text": "after early nightfall the yellow lamps would light up here and there the squalid quarter of the brothels",
          "text": "黄灯在天黑后,黄灯照亮了这里 还有妓院的肮脏街区",
          "profile": {
            "wall_ms": 1040.686,
            "cpu_ms": 1822.57,
            "cpu_pct": 175.132,
            "system_cpu_pct": 22.749,
            "nnrt_sync_ms": 398.375,
            "nnrt_sync_pct": 38.28,
            "npu_hw_pct": null,
            "load_ms": 0,
            "stages": {
              "stt": {
                "wall_ms": 399.478,
                "cpu_ms": 1251.053,
                "cpu_pct": 313.172,
                "nnrt_sync_ms": 29.188,
                "nnrt_sync_pct": 7.306
              },
              "mt": {
                "wall_ms": 639.515,
                "cpu_ms": 570.056,
                "cpu_pct": 89.139,
                "nnrt_sync_ms": 369.187,
                "nnrt_sync_pct": 57.729
              },
              "prefill": {
                "wall_ms": 23.577,
                "cpu_ms": 18.068,
                "cpu_pct": 76.636,
                "nnrt_sync_ms": 17.305,
                "nnrt_sync_pct": 73.397
              },
              "decode": {
                "wall_ms": 615.923,
                "cpu_ms": 551.979,
                "cpu_pct": 89.618,
                "nnrt_sync_ms": 351.883,
                "nnrt_sync_pct": 57.131
              }
            }
          }
        }
      ]
    },
    {
      "id": "whisper-base-translate",
      "label": "Whisper Base + MarianMT",
      "family": "marian",
      "components": [
        "whisper-base",
        "marian"
      ],
      "source": "whisper-base.json",
      "input_seconds": 6.625,
      "target": "zh",
      "runs": [
        {
          "iteration": 1,
          "warmup": true,
          "ms": 869,
          "npu_runs": 787,
          "stt_runs": 24,
          "mt_runs": 763,
          "prefill_runs": 60,
          "decode_runs": 703,
          "prefill_tokens": 28,
          "decode_tokens": 73,
          "output_tokens": 18,
          "decode_steps": 19,
          "prefill_tps": 752.028,
          "decode_tps": 129.243,
          "output_tps": 31.868,
          "combined_tps": 167.758,
          "decode_step_tps": 33.639,
          "source_text": "After early nightfall, the yellow lamps would light up here and there, the squalid quarter of the brothels.",
          "text": "黄灯在天黑后会照亮这里和那里 妓院的肮脏街区",
          "profile": {
            "wall_ms": 868.26,
            "cpu_ms": 1132.789,
            "cpu_pct": 130.467,
            "system_cpu_pct": 20.518,
            "nnrt_sync_ms": 371.311,
            "nnrt_sync_pct": 42.765,
            "npu_hw_pct": null,
            "load_ms": 3111,
            "stages": {
              "stt": {
                "wall_ms": 264.85,
                "cpu_ms": 591.643,
                "cpu_pct": 223.388,
                "nnrt_sync_ms": 19.753,
                "nnrt_sync_pct": 7.458
              },
              "mt": {
                "wall_ms": 602.075,
                "cpu_ms": 540.12,
                "cpu_pct": 89.71,
                "nnrt_sync_ms": 351.557,
                "nnrt_sync_pct": 58.391
              },
              "prefill": {
                "wall_ms": 37.233,
                "cpu_ms": 29.832,
                "cpu_pct": 80.125,
                "nnrt_sync_ms": 28.06,
                "nnrt_sync_pct": 75.363
              },
              "decode": {
                "wall_ms": 564.825,
                "cpu_ms": 510.278,
                "cpu_pct": 90.343,
                "nnrt_sync_ms": 323.498,
                "nnrt_sync_pct": 57.274
              }
            }
          }
        },
        {
          "iteration": 2,
          "warmup": false,
          "ms": 860,
          "npu_runs": 787,
          "stt_runs": 24,
          "mt_runs": 763,
          "prefill_runs": 60,
          "decode_runs": 703,
          "prefill_tokens": 28,
          "decode_tokens": 73,
          "output_tokens": 18,
          "decode_steps": 19,
          "prefill_tps": 966.428,
          "decode_tps": 139.923,
          "output_tps": 34.502,
          "combined_tps": 183.407,
          "decode_step_tps": 36.418,
          "source_text": "After early nightfall, the yellow lamps would light up here and there, the squalid quarter of the brothels.",
          "text": "黄灯在天黑后会照亮这里和那里 妓院的肮脏街区",
          "profile": {
            "wall_ms": 859.925,
            "cpu_ms": 1194.929,
            "cpu_pct": 138.957,
            "system_cpu_pct": 20.652,
            "nnrt_sync_ms": 338.736,
            "nnrt_sync_pct": 39.391,
            "npu_hw_pct": null,
            "load_ms": 0,
            "stages": {
              "stt": {
                "wall_ms": 307.661,
                "cpu_ms": 700.964,
                "cpu_pct": 227.836,
                "nnrt_sync_ms": 18.873,
                "nnrt_sync_pct": 6.134
              },
              "mt": {
                "wall_ms": 550.703,
                "cpu_ms": 492.974,
                "cpu_pct": 89.517,
                "nnrt_sync_ms": 319.864,
                "nnrt_sync_pct": 58.083
              },
              "prefill": {
                "wall_ms": 28.973,
                "cpu_ms": 25.163,
                "cpu_pct": 86.851,
                "nnrt_sync_ms": 19.86,
                "nnrt_sync_pct": 68.549
              },
              "decode": {
                "wall_ms": 521.714,
                "cpu_ms": 467.801,
                "cpu_pct": 89.666,
                "nnrt_sync_ms": 300.003,
                "nnrt_sync_pct": 57.503
              }
            }
          }
        },
        {
          "iteration": 3,
          "warmup": false,
          "ms": 900,
          "npu_runs": 787,
          "stt_runs": 24,
          "mt_runs": 763,
          "prefill_runs": 60,
          "decode_runs": 703,
          "prefill_tokens": 28,
          "decode_tokens": 73,
          "output_tokens": 18,
          "decode_steps": 19,
          "prefill_tps": 878.07,
          "decode_tps": 131.144,
          "output_tps": 32.337,
          "combined_tps": 171.614,
          "decode_step_tps": 34.133,
          "source_text": "After early nightfall, the yellow lamps would light up here and there, the squalid quarter of the brothels.",
          "text": "黄灯在天黑后会照亮这里和那里 妓院的肮脏街区",
          "profile": {
            "wall_ms": 899.909,
            "cpu_ms": 1241.039,
            "cpu_pct": 137.907,
            "system_cpu_pct": 20.611,
            "nnrt_sync_ms": 355.319,
            "nnrt_sync_pct": 39.484,
            "npu_hw_pct": null,
            "load_ms": 0,
            "stages": {
              "stt": {
                "wall_ms": 309.633,
                "cpu_ms": 704.186,
                "cpu_pct": 227.426,
                "nnrt_sync_ms": 18.596,
                "nnrt_sync_pct": 6.006
              },
              "mt": {
                "wall_ms": 588.546,
                "cpu_ms": 535.596,
                "cpu_pct": 91.003,
                "nnrt_sync_ms": 336.723,
                "nnrt_sync_pct": 57.213
              },
              "prefill": {
                "wall_ms": 31.888,
                "cpu_ms": 28.906,
                "cpu_pct": 90.649,
                "nnrt_sync_ms": 20.991,
                "nnrt_sync_pct": 65.827
              },
              "decode": {
                "wall_ms": 556.642,
                "cpu_ms": 506.68,
                "cpu_pct": 91.025,
                "nnrt_sync_ms": 315.732,
                "nnrt_sync_pct": 56.721
              }
            }
          }
        },
        {
          "iteration": 4,
          "warmup": false,
          "ms": 852,
          "npu_runs": 787,
          "stt_runs": 24,
          "mt_runs": 763,
          "prefill_runs": 60,
          "decode_runs": 703,
          "prefill_tokens": 28,
          "decode_tokens": 73,
          "output_tokens": 18,
          "decode_steps": 19,
          "prefill_tps": 940.485,
          "decode_tps": 138.948,
          "output_tps": 34.261,
          "combined_tps": 181.933,
          "decode_step_tps": 36.165,
          "source_text": "After early nightfall, the yellow lamps would light up here and there, the squalid quarter of the brothels.",
          "text": "黄灯在天黑后会照亮这里和那里 妓院的肮脏街区",
          "profile": {
            "wall_ms": 852.068,
            "cpu_ms": 1164.07,
            "cpu_pct": 136.617,
            "system_cpu_pct": 19.795,
            "nnrt_sync_ms": 338.008,
            "nnrt_sync_pct": 39.669,
            "npu_hw_pct": null,
            "load_ms": 0,
            "stages": {
              "stt": {
                "wall_ms": 294.827,
                "cpu_ms": 662.848,
                "cpu_pct": 224.826,
                "nnrt_sync_ms": 18.69,
                "nnrt_sync_pct": 6.339
              },
              "mt": {
                "wall_ms": 555.166,
                "cpu_ms": 500.193,
                "cpu_pct": 90.098,
                "nnrt_sync_ms": 319.318,
                "nnrt_sync_pct": 57.518
              },
              "prefill": {
                "wall_ms": 29.772,
                "cpu_ms": 25.928,
                "cpu_pct": 87.089,
                "nnrt_sync_ms": 20.095,
                "nnrt_sync_pct": 67.497
              },
              "decode": {
                "wall_ms": 525.377,
                "cpu_ms": 474.255,
                "cpu_pct": 90.27,
                "nnrt_sync_ms": 299.223,
                "nnrt_sync_pct": 56.954
              }
            }
          }
        }
      ]
    },
    {
      "id": "whisper-small-translate",
      "label": "Whisper Small + MarianMT",
      "family": "marian",
      "components": [
        "whisper-small",
        "marian"
      ],
      "source": "whisper-small.json",
      "input_seconds": 6.625,
      "target": "zh",
      "runs": [
        {
          "iteration": 1,
          "warmup": true,
          "ms": 1415,
          "npu_runs": 885,
          "stt_runs": 48,
          "mt_runs": 837,
          "prefill_runs": 60,
          "decode_runs": 777,
          "prefill_tokens": 26,
          "decode_tokens": 81,
          "output_tokens": 20,
          "decode_steps": 21,
          "prefill_tps": 695.341,
          "decode_tps": 126.086,
          "output_tps": 31.132,
          "combined_tps": 157.397,
          "decode_step_tps": 32.689,
          "source_text": "After early nightfall the yellow lamps would light up here and there the squalid quarter of the brothels.",
          "text": "黄灯在夜幕降临后 将点亮这里和那里 妓院的肮脏街区",
          "profile": {
            "wall_ms": 1414.94,
            "cpu_ms": 2487.163,
            "cpu_pct": 175.779,
            "system_cpu_pct": 22.507,
            "nnrt_sync_ms": 460.853,
            "nnrt_sync_pct": 32.571,
            "npu_hw_pct": null,
            "load_ms": 1433,
            "stages": {
              "stt": {
                "wall_ms": 733.601,
                "cpu_ms": 1879.496,
                "cpu_pct": 256.201,
                "nnrt_sync_ms": 70.749,
                "nnrt_sync_pct": 9.644
              },
              "mt": {
                "wall_ms": 679.826,
                "cpu_ms": 606.089,
                "cpu_pct": 89.153,
                "nnrt_sync_ms": 390.105,
                "nnrt_sync_pct": 57.383
              },
              "prefill": {
                "wall_ms": 37.392,
                "cpu_ms": 26.707,
                "cpu_pct": 71.426,
                "nnrt_sync_ms": 28.595,
                "nnrt_sync_pct": 76.474
              },
              "decode": {
                "wall_ms": 642.416,
                "cpu_ms": 579.371,
                "cpu_pct": 90.186,
                "nnrt_sync_ms": 361.51,
                "nnrt_sync_pct": 56.273
              }
            }
          }
        },
        {
          "iteration": 2,
          "warmup": false,
          "ms": 1396,
          "npu_runs": 885,
          "stt_runs": 48,
          "mt_runs": 837,
          "prefill_runs": 60,
          "decode_runs": 777,
          "prefill_tokens": 26,
          "decode_tokens": 81,
          "output_tokens": 20,
          "decode_steps": 21,
          "prefill_tps": 857.184,
          "decode_tps": 133.3,
          "output_tps": 32.914,
          "combined_tps": 167.716,
          "decode_step_tps": 34.559,
          "source_text": "After early nightfall the yellow lamps would light up here and there the squalid quarter of the brothels.",
          "text": "黄灯在夜幕降临后 将点亮这里和那里 妓院的肮脏街区",
          "profile": {
            "wall_ms": 1395.31,
            "cpu_ms": 2555.596,
            "cpu_pct": 183.156,
            "system_cpu_pct": 23.221,
            "nnrt_sync_ms": 415.905,
            "nnrt_sync_pct": 29.807,
            "npu_hw_pct": null,
            "load_ms": 0,
            "stages": {
              "stt": {
                "wall_ms": 755.612,
                "cpu_ms": 1976.741,
                "cpu_pct": 261.608,
                "nnrt_sync_ms": 52.518,
                "nnrt_sync_pct": 6.95
              },
              "mt": {
                "wall_ms": 638.002,
                "cpu_ms": 577.276,
                "cpu_pct": 90.482,
                "nnrt_sync_ms": 363.386,
                "nnrt_sync_pct": 56.957
              },
              "prefill": {
                "wall_ms": 30.332,
                "cpu_ms": 26.268,
                "cpu_pct": 86.6,
                "nnrt_sync_ms": 20.971,
                "nnrt_sync_pct": 69.139
              },
              "decode": {
                "wall_ms": 607.653,
                "cpu_ms": 550.999,
                "cpu_pct": 90.677,
                "nnrt_sync_ms": 342.415,
                "nnrt_sync_pct": 56.35
              }
            }
          }
        },
        {
          "iteration": 3,
          "warmup": false,
          "ms": 1360,
          "npu_runs": 885,
          "stt_runs": 48,
          "mt_runs": 837,
          "prefill_runs": 60,
          "decode_runs": 777,
          "prefill_tokens": 26,
          "decode_tokens": 81,
          "output_tokens": 20,
          "decode_steps": 21,
          "prefill_tps": 935.21,
          "decode_tps": 141.533,
          "output_tps": 34.946,
          "combined_tps": 178.302,
          "decode_step_tps": 36.694,
          "source_text": "After early nightfall the yellow lamps would light up here and there the squalid quarter of the brothels.",
          "text": "黄灯在夜幕降临后 将点亮这里和那里 妓院的肮脏街区",
          "profile": {
            "wall_ms": 1360.252,
            "cpu_ms": 2503.535,
            "cpu_pct": 184.049,
            "system_cpu_pct": 23.921,
            "nnrt_sync_ms": 394.606,
            "nnrt_sync_pct": 29.01,
            "npu_hw_pct": null,
            "load_ms": 0,
            "stages": {
              "stt": {
                "wall_ms": 758.455,
                "cpu_ms": 1971.929,
                "cpu_pct": 259.993,
                "nnrt_sync_ms": 52.361,
                "nnrt_sync_pct": 6.904
              },
              "mt": {
                "wall_ms": 600.122,
                "cpu_ms": 530.322,
                "cpu_pct": 88.369,
                "nnrt_sync_ms": 342.245,
                "nnrt_sync_pct": 57.029
              },
              "prefill": {
                "wall_ms": 27.801,
                "cpu_ms": 23.94,
                "cpu_pct": 86.113,
                "nnrt_sync_ms": 19.382,
                "nnrt_sync_pct": 69.717
              },
              "decode": {
                "wall_ms": 572.304,
                "cpu_ms": 506.372,
                "cpu_pct": 88.479,
                "nnrt_sync_ms": 322.863,
                "nnrt_sync_pct": 56.415
              }
            }
          }
        },
        {
          "iteration": 4,
          "warmup": false,
          "ms": 1366,
          "npu_runs": 885,
          "stt_runs": 48,
          "mt_runs": 837,
          "prefill_runs": 60,
          "decode_runs": 777,
          "prefill_tokens": 26,
          "decode_tokens": 81,
          "output_tokens": 20,
          "decode_steps": 21,
          "prefill_tps": 957.604,
          "decode_tps": 136.185,
          "output_tps": 33.626,
          "combined_tps": 172.044,
          "decode_step_tps": 35.307,
          "source_text": "After early nightfall the yellow lamps would light up here and there the squalid quarter of the brothels.",
          "text": "黄灯在夜幕降临后 将点亮这里和那里 妓院的肮脏街区",
          "profile": {
            "wall_ms": 1365.368,
            "cpu_ms": 2501.729,
            "cpu_pct": 183.227,
            "system_cpu_pct": 23.112,
            "nnrt_sync_ms": 410.333,
            "nnrt_sync_pct": 30.053,
            "npu_hw_pct": null,
            "load_ms": 0,
            "stages": {
              "stt": {
                "wall_ms": 741.843,
                "cpu_ms": 1940.251,
                "cpu_pct": 261.545,
                "nnrt_sync_ms": 53.084,
                "nnrt_sync_pct": 7.156
              },
              "mt": {
                "wall_ms": 621.949,
                "cpu_ms": 560.02,
                "cpu_pct": 90.043,
                "nnrt_sync_ms": 357.25,
                "nnrt_sync_pct": 57.44
              },
              "prefill": {
                "wall_ms": 27.151,
                "cpu_ms": 24.646,
                "cpu_pct": 90.773,
                "nnrt_sync_ms": 18.48,
                "nnrt_sync_pct": 68.065
              },
              "decode": {
                "wall_ms": 594.781,
                "cpu_ms": 535.366,
                "cpu_pct": 90.011,
                "nnrt_sync_ms": 338.769,
                "nnrt_sync_pct": 56.957
              }
            }
          }
        }
      ]
    }
  ],
  "reverse": [
    {
      "id": "whisper-base-zh-en-translate",
      "label": "Whisper Base + MarianMT",
      "family": "marian",
      "components": [
        "whisper-base",
        "marian"
      ],
      "source": "whisper-base-zh-en.json",
      "input_seconds": 5.592,
      "target": "en",
      "runs": [
        {
          "iteration": 1,
          "warmup": false,
          "ms": 8336,
          "npu_runs": 6487,
          "stt_runs": 24,
          "mt_runs": 6463,
          "prefill_runs": 210,
          "decode_runs": 6253,
          "prefill_tokens": 111,
          "decode_tokens": 1009,
          "output_tokens": 128,
          "decode_steps": 169,
          "prefill_tps": 792.487,
          "decode_tps": 140.224,
          "output_tps": 17.789,
          "combined_tps": 152.678,
          "decode_step_tps": 23.486,
          "source_text": "开放时间早上9点 醉下5点开放时间早上9点 醉下5点开放时间早上9点 醉下5点开放时间早上9点 醉下5点开放时间早上9点 醉下5点开放时间早上9点 醉下5点开放时间早上9点 醉下5点开放时间早上9点 醉下5点开放时间早上9点 醉下5点开放时间早上9点醉下5点开放时间早上9点醉下5点开放",
          "text": "Open hours are 9 a.m., drunk at 5 a.m., drunk at 9 a.m., drunk at 5 a.m., drunk at 9 a.m., drunk at 5 a.m., drunk at 9 a.m., drunk at 5 a.m., drunk at 9 a.m., drunk at 5 a.m., drunk at 9 a.m., drunk at 5 a.m., drunk at 9 a.m., drunk at 5 a.m., drunk at 5 a.m., drunk at 5 a.m.",
          "profile": {
            "wall_ms": 8336.203,
            "cpu_ms": 8845.453,
            "cpu_pct": 106.109,
            "system_cpu_pct": 18.219,
            "nnrt_sync_ms": 2687.048,
            "nnrt_sync_pct": 32.233,
            "npu_hw_pct": null,
            "load_ms": 3240,
            "stages": {
              "stt": {
                "wall_ms": 996.358,
                "cpu_ms": 2101.496,
                "cpu_pct": 210.918,
                "nnrt_sync_ms": 19.453,
                "nnrt_sync_pct": 1.952
              },
              "mt": {
                "wall_ms": 7335.723,
                "cpu_ms": 6738.093,
                "cpu_pct": 91.853,
                "nnrt_sync_ms": 2667.595,
                "nnrt_sync_pct": 36.364
              },
              "prefill": {
                "wall_ms": 140.065,
                "cpu_ms": 123.695,
                "cpu_pct": 88.312,
                "nnrt_sync_ms": 74.583,
                "nnrt_sync_pct": 53.249
              },
              "decode": {
                "wall_ms": 7195.641,
                "cpu_ms": 6614.39,
                "cpu_pct": 91.922,
                "nnrt_sync_ms": 2593.012,
                "nnrt_sync_pct": 36.036
              }
            }
          }
        }
      ]
    },
    {
      "id": "whisper-small-zh-en-translate",
      "label": "Whisper Small + MarianMT",
      "family": "marian",
      "components": [
        "whisper-small",
        "marian"
      ],
      "source": "whisper-small-zh-en.json",
      "input_seconds": 5.592,
      "target": "en",
      "runs": [
        {
          "iteration": 1,
          "warmup": false,
          "ms": 1126,
          "npu_runs": 670,
          "stt_runs": 48,
          "mt_runs": 622,
          "prefill_runs": 30,
          "decode_runs": 592,
          "prefill_tokens": 10,
          "decode_tokens": 91,
          "output_tokens": 13,
          "decode_steps": 16,
          "prefill_tps": 482.389,
          "decode_tps": 173.24,
          "output_tps": 24.749,
          "combined_tps": 184.977,
          "decode_step_tps": 30.46,
          "source_text": "开放时间早上9点至下午5点",
          "text": "Open from 9 a.m. to 5 p.m.",
          "profile": {
            "wall_ms": 1126.021,
            "cpu_ms": 1958.131,
            "cpu_pct": 173.898,
            "system_cpu_pct": 22.611,
            "nnrt_sync_ms": 363.632,
            "nnrt_sync_pct": 32.294,
            "npu_hw_pct": null,
            "load_ms": 1489,
            "stages": {
              "stt": {
                "wall_ms": 578.494,
                "cpu_ms": 1470.912,
                "cpu_pct": 254.266,
                "nnrt_sync_ms": 78.342,
                "nnrt_sync_pct": 13.542
              },
              "mt": {
                "wall_ms": 546.03,
                "cpu_ms": 485.938,
                "cpu_pct": 88.995,
                "nnrt_sync_ms": 285.29,
                "nnrt_sync_pct": 52.248
              },
              "prefill": {
                "wall_ms": 20.73,
                "cpu_ms": 11.967,
                "cpu_pct": 57.728,
                "nnrt_sync_ms": 17.096,
                "nnrt_sync_pct": 82.471
              },
              "decode": {
                "wall_ms": 525.283,
                "cpu_ms": 473.963,
                "cpu_pct": 90.23,
                "nnrt_sync_ms": 268.193,
                "nnrt_sync_pct": 51.057
              }
            }
          }
        }
      ]
    }
  ],
  "tts": [
    {
      "id": "whisper-small-marian-piper-speak",
      "label": "Piper INT8",
      "family": "cpu",
      "components": [
        "piper"
      ],
      "source": "whisper-small-marian-piper.json",
      "input_seconds": 6.625,
      "target": "zh",
      "runs": [
        {
          "iteration": 1,
          "warmup": true,
          "ms": 5673,
          "npu_runs": 0,
          "audio_seconds": 5.248,
          "rtf": 0.4063,
          "sample_rate": 22050,
          "profile": {
            "wall_ms": 2132.282,
            "cpu_ms": 4280.441,
            "cpu_pct": 200.745,
            "system_cpu_pct": 21.123,
            "nnrt_sync_ms": 0.0,
            "nnrt_sync_pct": 0.0,
            "npu_hw_pct": null,
            "load_ms": 3535,
            "stages": {}
          }
        },
        {
          "iteration": 2,
          "warmup": false,
          "ms": 2018,
          "npu_runs": 0,
          "audio_seconds": 5.039,
          "rtf": 0.3995,
          "sample_rate": 22050,
          "profile": {
            "wall_ms": 2012.946,
            "cpu_ms": 4080.016,
            "cpu_pct": 202.689,
            "system_cpu_pct": 21.253,
            "nnrt_sync_ms": 0.0,
            "nnrt_sync_pct": 0.0,
            "npu_hw_pct": null,
            "load_ms": 0,
            "stages": {}
          }
        },
        {
          "iteration": 3,
          "warmup": false,
          "ms": 2113,
          "npu_runs": 0,
          "audio_seconds": 5.123,
          "rtf": 0.4113,
          "sample_rate": 22050,
          "profile": {
            "wall_ms": 2107.187,
            "cpu_ms": 4232.284,
            "cpu_pct": 200.85,
            "system_cpu_pct": 21.079,
            "nnrt_sync_ms": 0.0,
            "nnrt_sync_pct": 0.0,
            "npu_hw_pct": null,
            "load_ms": 0,
            "stages": {}
          }
        },
        {
          "iteration": 4,
          "warmup": false,
          "ms": 2064,
          "npu_runs": 0,
          "audio_seconds": 4.967,
          "rtf": 0.4146,
          "sample_rate": 22050,
          "profile": {
            "wall_ms": 2059.185,
            "cpu_ms": 4167.689,
            "cpu_pct": 202.395,
            "system_cpu_pct": 21.073,
            "nnrt_sync_ms": 0.0,
            "nnrt_sync_pct": 0.0,
            "npu_hw_pct": null,
            "load_ms": 0,
            "stages": {}
          }
        }
      ],
      "weights": "18 MiB / voice",
      "execution": "CPU"
    },
    {
      "id": "whisper-small-marian-kokoro-speak",
      "label": "Kokoro 82M INT8",
      "family": "cpu",
      "components": [
        "kokoro"
      ],
      "source": "whisper-small-marian-kokoro.json",
      "input_seconds": 6.625,
      "target": "zh",
      "runs": [
        {
          "iteration": 1,
          "warmup": true,
          "ms": 17280,
          "npu_runs": 0,
          "audio_seconds": 5.589,
          "rtf": 2.3903,
          "profile": {
            "wall_ms": 13360.1,
            "cpu_ms": 30017.882,
            "cpu_pct": 224.683,
            "system_cpu_pct": 22.084,
            "nnrt_sync_ms": 0.0,
            "nnrt_sync_pct": 0.0,
            "npu_hw_pct": null,
            "load_ms": 3914,
            "stages": {}
          }
        },
        {
          "iteration": 2,
          "warmup": false,
          "ms": 13415,
          "npu_runs": 0,
          "audio_seconds": 5.592,
          "rtf": 2.3978,
          "profile": {
            "wall_ms": 13408.969,
            "cpu_ms": 30024.748,
            "cpu_pct": 223.915,
            "system_cpu_pct": 22.258,
            "nnrt_sync_ms": 0.0,
            "nnrt_sync_pct": 0.0,
            "npu_hw_pct": null,
            "load_ms": 0,
            "stages": {}
          }
        },
        {
          "iteration": 3,
          "warmup": false,
          "ms": 13414,
          "npu_runs": 0,
          "audio_seconds": 5.592,
          "rtf": 2.3978,
          "profile": {
            "wall_ms": 13408.781,
            "cpu_ms": 30045.248,
            "cpu_pct": 224.071,
            "system_cpu_pct": 21.638,
            "nnrt_sync_ms": 0.0,
            "nnrt_sync_pct": 0.0,
            "npu_hw_pct": null,
            "load_ms": 0,
            "stages": {}
          }
        },
        {
          "iteration": 4,
          "warmup": false,
          "ms": 13377,
          "npu_runs": 0,
          "audio_seconds": 5.592,
          "rtf": 2.3911,
          "profile": {
            "wall_ms": 13371.674,
            "cpu_ms": 30039.31,
            "cpu_pct": 224.649,
            "system_cpu_pct": 21.587,
            "nnrt_sync_ms": 0.0,
            "nnrt_sync_pct": 0.0,
            "npu_hw_pct": null,
            "load_ms": 0,
            "stages": {}
          }
        }
      ],
      "weights": "109 MiB ONNX",
      "execution": "CPU"
    },
    {
      "id": "qwen-smoke",
      "label": "Qwen3-TTS 0.6B",
      "family": "hybrid",
      "components": [
        "qwen"
      ],
      "source": "Dec 22 smoke response (recorded observation)",
      "target": "zh",
      "weights": "3.5 GiB GGUF",
      "execution": "CPU + NPU",
      "runs": [
        {
          "warmup": false,
          "iteration": 1,
          "ms": 20741,
          "npu_runs": 3456,
          "audio_seconds": 7.68,
          "sample_rate": 24000,
          "rtf": 2.3479,
          "profile": {
            "wall_ms": 18032.027,
            "cpu_ms": 71206.702,
            "cpu_pct": 394.89,
            "nnrt_sync_ms": 1539.448,
            "nnrt_sync_pct": 8.537,
            "system_cpu_pct": 32.813,
            "npu_hw_pct": null,
            "load_ms": 2704,
            "stages": {}
          }
        }
      ]
    }
  ],
  "historical": [
    {
      "id": "profile_results-translate",
      "label": "Omni direct (Dec 18)",
      "family": "omni",
      "components": [
        "omni"
      ],
      "source": "profile_results.json",
      "input_seconds": 6.625,
      "target": "zh",
      "runs": [
        {
          "iteration": 1,
          "warmup": true,
          "ms": 5933,
          "npu_runs": 6656,
          "prefill_runs": 1152,
          "decode_runs": 5504,
          "decode_steps": 32,
          "text": "夜晚很早的时候，黄色的灯会点亮这里和那里，布罗�尔的拥�小区。",
          "profile": {
            "wall_ms": 5933.023,
            "cpu_ms": 21340.956,
            "cpu_pct": 359.698,
            "system_cpu_pct": 33.765,
            "nnrt_sync_ms": 4247.97,
            "nnrt_sync_pct": 71.599,
            "npu_hw_pct": null,
            "stages": {
              "audio_encoder": {
                "wall_ms": 1354.861,
                "cpu_ms": 5075.885,
                "cpu_pct": 374.642,
                "nnrt_sync_ms": 0.0,
                "nnrt_sync_pct": 0.0
              },
              "prefill": {
                "wall_ms": 879.881,
                "cpu_ms": 3152.301,
                "cpu_pct": 358.265,
                "nnrt_sync_ms": 735.819,
                "nnrt_sync_pct": 83.627
              },
              "decode": {
                "wall_ms": 3690.364,
                "cpu_ms": 13103.528,
                "cpu_pct": 355.074,
                "nnrt_sync_ms": 3512.151,
                "nnrt_sync_pct": 95.171
              }
            }
          }
        },
        {
          "iteration": 2,
          "warmup": false,
          "ms": 5860,
          "npu_runs": 6656,
          "prefill_runs": 1152,
          "decode_runs": 5504,
          "decode_steps": 32,
          "text": "夜晚很早的时候，黄色的灯会点亮这里和那里，布罗�尔的拥�小区。",
          "profile": {
            "wall_ms": 5859.67,
            "cpu_ms": 21054.657,
            "cpu_pct": 359.315,
            "system_cpu_pct": 33.828,
            "nnrt_sync_ms": 4234.525,
            "nnrt_sync_pct": 72.266,
            "npu_hw_pct": null,
            "stages": {
              "audio_encoder": {
                "wall_ms": 1343.693,
                "cpu_ms": 5072.6,
                "cpu_pct": 377.512,
                "nnrt_sync_ms": 0.0,
                "nnrt_sync_pct": 0.0
              },
              "prefill": {
                "wall_ms": 857.027,
                "cpu_ms": 3065.97,
                "cpu_pct": 357.745,
                "nnrt_sync_ms": 734.104,
                "nnrt_sync_pct": 85.657
              },
              "decode": {
                "wall_ms": 3651.294,
                "cpu_ms": 12907.207,
                "cpu_pct": 353.497,
                "nnrt_sync_ms": 3500.421,
                "nnrt_sync_pct": 95.868
              }
            }
          }
        },
        {
          "iteration": 3,
          "warmup": false,
          "ms": 5870,
          "npu_runs": 6656,
          "prefill_runs": 1152,
          "decode_runs": 5504,
          "decode_steps": 32,
          "text": "夜晚很早的时候，黄色的灯会点亮这里和那里，布罗�尔的拥�小区。",
          "profile": {
            "wall_ms": 5869.651,
            "cpu_ms": 20970.937,
            "cpu_pct": 357.277,
            "system_cpu_pct": 33.741,
            "nnrt_sync_ms": 4244.937,
            "nnrt_sync_pct": 72.32,
            "npu_hw_pct": null,
            "stages": {
              "audio_encoder": {
                "wall_ms": 1344.051,
                "cpu_ms": 4957.728,
                "cpu_pct": 368.865,
                "nnrt_sync_ms": 0.0,
                "nnrt_sync_pct": 0.0
              },
              "prefill": {
                "wall_ms": 851.504,
                "cpu_ms": 3039.344,
                "cpu_pct": 356.939,
                "nnrt_sync_ms": 730.706,
                "nnrt_sync_pct": 85.814
              },
              "decode": {
                "wall_ms": 3666.327,
                "cpu_ms": 12964.745,
                "cpu_pct": 353.617,
                "nnrt_sync_ms": 3514.23,
                "nnrt_sync_pct": 95.852
              }
            }
          }
        },
        {
          "iteration": 4,
          "warmup": false,
          "ms": 5872,
          "npu_runs": 6656,
          "prefill_runs": 1152,
          "decode_runs": 5504,
          "decode_steps": 32,
          "text": "夜晚很早的时候，黄色的灯会点亮这里和那里，布罗�尔的拥�小区。",
          "profile": {
            "wall_ms": 5871.946,
            "cpu_ms": 21039.743,
            "cpu_pct": 358.31,
            "system_cpu_pct": 33.55,
            "nnrt_sync_ms": 4238.52,
            "nnrt_sync_pct": 72.183,
            "npu_hw_pct": null,
            "stages": {
              "audio_encoder": {
                "wall_ms": 1353.812,
                "cpu_ms": 5046.044,
                "cpu_pct": 372.729,
                "nnrt_sync_ms": 0.0,
                "nnrt_sync_pct": 0.0
              },
              "prefill": {
                "wall_ms": 855.607,
                "cpu_ms": 3059.694,
                "cpu_pct": 357.605,
                "nnrt_sync_ms": 733.92,
                "nnrt_sync_pct": 85.778
              },
              "decode": {
                "wall_ms": 3654.682,
                "cpu_ms": 12924.51,
                "cpu_pct": 353.643,
                "nnrt_sync_ms": 3504.6,
                "nnrt_sync_pct": 95.893
              }
            }
          }
        }
      ]
    },
    {
      "id": "profile_results-speak",
      "label": "Qwen TTS (Dec 18)",
      "family": "hybrid",
      "components": [
        "qwen"
      ],
      "source": "profile_results.json",
      "input_seconds": 6.625,
      "target": "zh",
      "runs": [
        {
          "iteration": 1,
          "warmup": true,
          "ms": 15578,
          "npu_runs": 2445,
          "profile": {
            "wall_ms": 12800.744,
            "cpu_ms": 50563.993,
            "cpu_pct": 395.008,
            "system_cpu_pct": 33.538,
            "nnrt_sync_ms": 1074.226,
            "nnrt_sync_pct": 8.392,
            "npu_hw_pct": null,
            "load_ms": 2773,
            "stages": {}
          }
        },
        {
          "iteration": 2,
          "warmup": false,
          "ms": 12599,
          "npu_runs": 2218,
          "profile": {
            "wall_ms": 12596.222,
            "cpu_ms": 49941.162,
            "cpu_pct": 396.477,
            "system_cpu_pct": 33.634,
            "nnrt_sync_ms": 980.537,
            "nnrt_sync_pct": 7.784,
            "npu_hw_pct": null,
            "load_ms": 0,
            "stages": {}
          }
        },
        {
          "iteration": 3,
          "warmup": false,
          "ms": 13817,
          "npu_runs": 2252,
          "profile": {
            "wall_ms": 13814.067,
            "cpu_ms": 54803.168,
            "cpu_pct": 396.72,
            "system_cpu_pct": 33.386,
            "nnrt_sync_ms": 995.751,
            "nnrt_sync_pct": 7.208,
            "npu_hw_pct": null,
            "load_ms": 0,
            "stages": {}
          }
        },
        {
          "iteration": 4,
          "warmup": false,
          "ms": 14856,
          "npu_runs": 2506,
          "profile": {
            "wall_ms": 14852.909,
            "cpu_ms": 58872.511,
            "cpu_pct": 396.37,
            "system_cpu_pct": 33.375,
            "nnrt_sync_ms": 1116.798,
            "nnrt_sync_pct": 7.519,
            "npu_hw_pct": null,
            "load_ms": 0,
            "stages": {}
          }
        }
      ]
    }
  ],
  "smoke": [
    {
      "label": "Omni bilingual",
      "components": [
        "omni"
      ],
      "ms": 10210,
      "npu_runs": 11752,
      "source": "Demo README, Dec 22"
    },
    {
      "label": "Whisper Base + LFM3",
      "components": [
        "whisper-base",
        "lfm3"
      ],
      "ms": 5067,
      "npu_runs": 6260,
      "source": "Dec 22 selectable-model smoke test"
    },
    {
      "label": "Whisper Small + LFM3",
      "components": [
        "whisper-small",
        "lfm3"
      ],
      "ms": 5081,
      "npu_runs": 5768,
      "source": "Dec 22 selectable-model smoke test"
    }
  ],
  "pipeline": [
    {
      "stt_runs": 48,
      "mt_runs": 837,
      "decode_steps": 21,
      "target": "zh",
      "rtf": 0.412,
      "seconds": 5.066,
      "warmup": false,
      "load_ms": 0,
      "piper_load_ms": 0,
      "clip": "0",
      "ms": {
        "stt": 782.003,
        "mt": 647.063,
        "prefill": 42.232,
        "decode": 604.814,
        "translation": 1430.779,
        "client": 3552.82,
        "cpu": 2596.283,
        "sync": 445.792,
        "piper": 2087.301,
        "piper_cpu": 4188.268
      },
      "source_text": "After early nightfall the yellow lamps would light up here and there the squalid quarter of the brothels.",
      "text": "黄灯在夜幕降临后 将点亮这里和那里 妓院的肮脏街区"
    },
    {
      "stt_runs": 48,
      "mt_runs": 837,
      "decode_steps": 21,
      "target": "zh",
      "rtf": 0.4017,
      "seconds": 5.364,
      "warmup": false,
      "load_ms": 0,
      "piper_load_ms": 0,
      "clip": "0",
      "ms": {
        "stt": 749.875,
        "mt": 635.424,
        "prefill": 32.58,
        "decode": 602.828,
        "translation": 1386.69,
        "client": 3583.42,
        "cpu": 2544.24,
        "sync": 422.707,
        "piper": 2154.443,
        "piper_cpu": 4306.795
      },
      "source_text": "After early nightfall the yellow lamps would light up here and there the squalid quarter of the brothels.",
      "text": "黄灯在夜幕降临后 将点亮这里和那里 妓院的肮脏街区"
    },
    {
      "stt_runs": 48,
      "mt_runs": 837,
      "decode_steps": 21,
      "target": "zh",
      "rtf": 0.4097,
      "seconds": 5.236,
      "warmup": false,
      "load_ms": 0,
      "piper_load_ms": 0,
      "clip": "0",
      "ms": {
        "stt": 745.994,
        "mt": 628.908,
        "prefill": 28.587,
        "decode": 600.304,
        "translation": 1376.631,
        "client": 3563.24,
        "cpu": 2511.234,
        "sync": 416.33,
        "piper": 2145.271,
        "piper_cpu": 4340.939
      },
      "source_text": "After early nightfall the yellow lamps would light up here and there the squalid quarter of the brothels.",
      "text": "黄灯在夜幕降临后 将点亮这里和那里 妓院的肮脏街区"
    },
    {
      "stt_runs": 48,
      "mt_runs": 837,
      "decode_steps": 21,
      "target": "zh",
      "rtf": 0.4013,
      "seconds": 5.341,
      "warmup": false,
      "load_ms": 0,
      "piper_load_ms": 0,
      "clip": "0",
      "ms": {
        "stt": 779.217,
        "mt": 620.53,
        "prefill": 28.344,
        "decode": 592.17,
        "translation": 1401.373,
        "client": 3587.71,
        "cpu": 2583.934,
        "sync": 416.548,
        "piper": 2143.153,
        "piper_cpu": 4310.076
      },
      "source_text": "After early nightfall the yellow lamps would light up here and there the squalid quarter of the brothels.",
      "text": "黄灯在夜幕降临后 将点亮这里和那里 妓院的肮脏街区"
    },
    {
      "stt_runs": 48,
      "mt_runs": 837,
      "decode_steps": 21,
      "target": "zh",
      "rtf": 0.4055,
      "seconds": 5.317,
      "warmup": false,
      "load_ms": 0,
      "piper_load_ms": 0,
      "clip": "0",
      "ms": {
        "stt": 756.502,
        "mt": 612.419,
        "prefill": 30.738,
        "decode": 581.662,
        "translation": 1370.594,
        "client": 3565.84,
        "cpu": 2500.333,
        "sync": 406.887,
        "piper": 2156.072,
        "piper_cpu": 4343.575
      },
      "source_text": "After early nightfall the yellow lamps would light up here and there the squalid quarter of the brothels.",
      "text": "黄灯在夜幕降临后 将点亮这里和那里 妓院的肮脏街区"
    }
  ],
  "corpus": [
    {
      "stt_runs": 48,
      "mt_runs": 837,
      "decode_steps": 21,
      "target": "zh",
      "warmup": false,
      "load_ms": 0,
      "clip": "0",
      "ms": {
        "stt": 767.177,
        "mt": 675.451,
        "prefill": 28.137,
        "decode": 647.298,
        "translation": 1444.225,
        "client": 1461.88,
        "cpu": 2602.14,
        "sync": 437.981
      },
      "source_text": "After early nightfall the yellow lamps would light up here and there the squalid quarter of the brothels.",
      "text": "黄灯在夜幕降临后 将点亮这里和那里 妓院的肮脏街区"
    },
    {
      "stt_runs": 48,
      "mt_runs": 763,
      "decode_steps": 19,
      "target": "zh",
      "warmup": false,
      "load_ms": 0,
      "clip": "libri_1272_0",
      "ms": {
        "stt": 687.174,
        "mt": 558.969,
        "prefill": 28.409,
        "decode": 530.543,
        "translation": 1247.629,
        "client": 1259.65,
        "cpu": 2283.803,
        "sync": 377.168
      },
      "source_text": "Mr. Quilter is the apostle of the middle classes, and we are glad to welcome his gospel.",
      "text": "Quilter先生是中产阶级的使者,我们高兴地欢迎他的福音。"
    },
    {
      "stt_runs": 48,
      "mt_runs": 6146,
      "decode_steps": 158,
      "target": "zh",
      "warmup": false,
      "load_ms": 0,
      "clip": "libri_1272_1",
      "ms": {
        "stt": 2214.181,
        "mt": 6092.395,
        "prefill": 212.267,
        "decode": 5880.112,
        "translation": 8309.482,
        "client": 8326.14,
        "cpu": 10987.218,
        "sync": 2690.082
      },
      "source_text": "Nor is Mr. Quilter's manner less interesting than his matter. Nor is Mr. Quilter's manner less interesting than his matter. Nor is Mr. Quilter's manner less interesting than his matter. Nor is Mr. Quilter's manner less interesting than his matter. Nor is Mr. Quilter's manner less interesting than his matter. Nor is Mr. Quilter's manner less interesting than his matter. Nor is Mr. Quilter's manner less interesting than his matter. Nor is Mr. Quilter's manner less interesting than his matter. Nor is Mr. Quilter's",
      "text": "Quilter先生的举止也与其事无关,Quilter先生的举止也与其事无关,Quilter先生的举止也与其事无关,Quilter先生的举止也与其事无关,Quilter先生的举止也与其事无关,Quilter先生的举止也与其事无关,Quilter先生的举止也与其事无关,Quilter先生的举止也与其事无关,Quilter先生的举止也与其事无关,Quilter先生的举止也与其事无关,Quilter先生的举止也与其事无关,Quilter先生的举止也与其事无关。"
    },
    {
      "stt_runs": 48,
      "mt_runs": 726,
      "decode_steps": 18,
      "target": "zh",
      "warmup": false,
      "load_ms": 0,
      "clip": "libri_1462_0",
      "ms": {
        "stt": 621.988,
        "mt": 556.444,
        "prefill": 28.34,
        "decode": 528.088,
        "translation": 1179.812,
        "client": 1192.57,
        "cpu": 2088.302,
        "sync": 378.118
      },
      "source_text": "I happened to have McConnell's box for tonight or there'd be no chance of our getting places.",
      "text": "今晚我碰巧有麦康纳的盒子 不然我们就没机会找到地方了"
    },
    {
      "stt_runs": 48,
      "mt_runs": 1059,
      "decode_steps": 27,
      "target": "zh",
      "warmup": false,
      "load_ms": 0,
      "clip": "libri_1462_1",
      "ms": {
        "stt": 997.838,
        "mt": 680.203,
        "prefill": 27.265,
        "decode": 652.926,
        "translation": 1679.76,
        "client": 1698.61,
        "cpu": 3200.001,
        "sync": 445.392
      },
      "source_text": "When they entered the stage box on the left, the first act was well underway, the scene being the interior of a cabin in the south of Ireland.",
      "text": "当他们进入左侧的舞台盒子时,第一次行动进展顺利,现场是爱尔兰南部一个小屋的内侧。"
    },
    {
      "stt_runs": 48,
      "mt_runs": 948,
      "decode_steps": 24,
      "target": "zh",
      "warmup": false,
      "load_ms": 0,
      "clip": "libri_1673_0",
      "ms": {
        "stt": 777.584,
        "mt": 699.119,
        "prefill": 27.278,
        "decode": 671.824,
        "translation": 1478.235,
        "client": 1491.29,
        "cpu": 2652.139,
        "sync": 450.695
      },
      "source_text": "Yet the most charitable criticism must refuse these sectaries any knowledge of the pure and proper divinity of Christ.",
      "text": "然而,最慈善的批评必须拒绝这些宗派任何关于基督纯洁和正当的神学的知识。"
    },
    {
      "stt_runs": 72,
      "mt_runs": 1422,
      "decode_steps": 36,
      "target": "zh",
      "warmup": false,
      "load_ms": 0,
      "clip": "libri_1673_1",
      "ms": {
        "stt": 1371.151,
        "mt": 1174.808,
        "prefill": 48.261,
        "decode": 1126.529,
        "translation": 2548.397,
        "client": 2576.12,
        "cpu": 4676.93,
        "sync": 718.438
      },
      "source_text": "His progress from infancy to youth and manhood was marked by a regular increase in stature and wisdom, and after a painful agony of mind and body, he expired on the cross.",
      "text": "他从婴儿到年轻人和男子气概的进步,其特点是地位和智慧不断提高,经过痛苦的心灵和身体痛苦之后,他在十字架上去世。"
    },
    {
      "stt_runs": 24,
      "mt_runs": 511,
      "decode_steps": 13,
      "target": "zh",
      "warmup": false,
      "load_ms": 0,
      "clip": "libri_174_0",
      "ms": {
        "stt": 444.558,
        "mt": 402.379,
        "prefill": 14.73,
        "decode": 387.632,
        "translation": 848.311,
        "client": 864.67,
        "cpu": 1529.987,
        "sync": 266.587
      },
      "source_text": "He had never been father, lover, husband, friend.",
      "text": "他从来就不是父亲 情人 丈夫 朋友"
    },
    {
      "stt_runs": 48,
      "mt_runs": 474,
      "decode_steps": 12,
      "target": "zh",
      "warmup": false,
      "load_ms": 0,
      "clip": "libri_174_1",
      "ms": {
        "stt": 546.997,
        "mt": 338.52,
        "prefill": 14.86,
        "decode": 323.644,
        "translation": 886.778,
        "client": 899.1,
        "cpu": 1721.929,
        "sync": 261.995
      },
      "source_text": "The heart of that X convict was full of virginity.",
      "text": "那个X罪犯的心脏充满了贞操"
    },
    {
      "stt_runs": 72,
      "mt_runs": 1237,
      "decode_steps": 31,
      "target": "zh",
      "warmup": false,
      "load_ms": 0,
      "clip": "libri_1919_0",
      "ms": {
        "stt": 1371.325,
        "mt": 972.208,
        "prefill": 50.349,
        "decode": 921.841,
        "translation": 2345.83,
        "client": 2367.71,
        "cpu": 4454.83,
        "sync": 615.945
      },
      "source_text": "Long pepper. This is the produce of a different plant from that which produces the black. It consisting of the half ripe flower heads of what naturalists call Piper Longum and Chaba.",
      "text": "长胡椒 长胡椒 这是一种与生产黑植物不同的植物的产物 由半成熟的花头组成"
    },
    {
      "stt_runs": 72,
      "mt_runs": 1089,
      "decode_steps": 27,
      "target": "zh",
      "warmup": false,
      "load_ms": 0,
      "clip": "libri_1919_1",
      "ms": {
        "stt": 1237.265,
        "mt": 854.741,
        "prefill": 46.838,
        "decode": 807.885,
        "translation": 2094.254,
        "client": 2119.0,
        "cpu": 4023.758,
        "sync": 554.268
      },
      "source_text": "Originally, the most valuable of these were found in the Spice Islands or Malukas of the Indian Ocean and were highly prized by the nations of antiquity.",
      "text": "其中最有价值的最初是在印度洋的斯皮斯群岛或马卢卡群岛发现的,并受到古代国家的高度珍视。"
    },
    {
      "stt_runs": 24,
      "mt_runs": 252,
      "decode_steps": 6,
      "target": "zh",
      "warmup": false,
      "load_ms": 0,
      "clip": "telephone sample",
      "ms": {
        "stt": 346.863,
        "mt": 156.93,
        "prefill": 11.492,
        "decode": 145.424,
        "translation": 504.91,
        "client": 514.71,
        "cpu": 1070.449,
        "sync": 129.171
      }
    }
  ],
  "optimization": {
    "source": "Demo README: X90 optimization, Piper NNRt vocoder, scheduling and first playback",
    "before": [
      {
        "stt_runs": 48,
        "mt_runs": 837,
        "decode_steps": 21,
        "target": "zh",
        "rtf": 0.3998,
        "seconds": 5.317,
        "warmup": true,
        "load_ms": 3848,
        "piper_load_ms": 3337,
        "clip": "0",
        "ms": {
          "stt": 753.411,
          "mt": 667.751,
          "prefill": 37.17,
          "decode": 630.563,
          "translation": 1422.681,
          "client": 10783.75,
          "cpu": 2564.106,
          "sync": 445.293,
          "piper": 2125.649,
          "piper_cpu": 4281.358
        },
        "source_text": "After early nightfall the yellow lamps would light up here and there the squalid quarter of the brothels.",
        "text": "黄灯在夜幕降临后 将点亮这里和那里 妓院的肮脏街区"
      },
      {
        "stt_runs": 48,
        "mt_runs": 837,
        "decode_steps": 21,
        "target": "zh",
        "rtf": 0.412,
        "seconds": 5.066,
        "warmup": false,
        "load_ms": 0,
        "piper_load_ms": 0,
        "clip": "0",
        "ms": {
          "stt": 782.003,
          "mt": 647.063,
          "prefill": 42.232,
          "decode": 604.814,
          "translation": 1430.779,
          "client": 3552.82,
          "cpu": 2596.283,
          "sync": 445.792,
          "piper": 2087.301,
          "piper_cpu": 4188.268
        },
        "source_text": "After early nightfall the yellow lamps would light up here and there the squalid quarter of the brothels.",
        "text": "黄灯在夜幕降临后 将点亮这里和那里 妓院的肮脏街区"
      },
      {
        "stt_runs": 48,
        "mt_runs": 837,
        "decode_steps": 21,
        "target": "zh",
        "rtf": 0.4017,
        "seconds": 5.364,
        "warmup": false,
        "load_ms": 0,
        "piper_load_ms": 0,
        "clip": "0",
        "ms": {
          "stt": 749.875,
          "mt": 635.424,
          "prefill": 32.58,
          "decode": 602.828,
          "translation": 1386.69,
          "client": 3583.42,
          "cpu": 2544.24,
          "sync": 422.707,
          "piper": 2154.443,
          "piper_cpu": 4306.795
        },
        "source_text": "After early nightfall the yellow lamps would light up here and there the squalid quarter of the brothels.",
        "text": "黄灯在夜幕降临后 将点亮这里和那里 妓院的肮脏街区"
      },
      {
        "stt_runs": 48,
        "mt_runs": 837,
        "decode_steps": 21,
        "target": "zh",
        "rtf": 0.4097,
        "seconds": 5.236,
        "warmup": false,
        "load_ms": 0,
        "piper_load_ms": 0,
        "clip": "0",
        "ms": {
          "stt": 745.994,
          "mt": 628.908,
          "prefill": 28.587,
          "decode": 600.304,
          "translation": 1376.631,
          "client": 3563.24,
          "cpu": 2511.234,
          "sync": 416.33,
          "piper": 2145.271,
          "piper_cpu": 4340.939
        },
        "source_text": "After early nightfall the yellow lamps would light up here and there the squalid quarter of the brothels.",
        "text": "黄灯在夜幕降临后 将点亮这里和那里 妓院的肮脏街区"
      },
      {
        "stt_runs": 48,
        "mt_runs": 837,
        "decode_steps": 21,
        "target": "zh",
        "rtf": 0.4013,
        "seconds": 5.341,
        "warmup": false,
        "load_ms": 0,
        "piper_load_ms": 0,
        "clip": "0",
        "ms": {
          "stt": 779.217,
          "mt": 620.53,
          "prefill": 28.344,
          "decode": 592.17,
          "translation": 1401.373,
          "client": 3587.71,
          "cpu": 2583.934,
          "sync": 416.548,
          "piper": 2143.153,
          "piper_cpu": 4310.076
        },
        "source_text": "After early nightfall the yellow lamps would light up here and there the squalid quarter of the brothels.",
        "text": "黄灯在夜幕降临后 将点亮这里和那里 妓院的肮脏街区"
      },
      {
        "stt_runs": 48,
        "mt_runs": 837,
        "decode_steps": 21,
        "target": "zh",
        "rtf": 0.4055,
        "seconds": 5.317,
        "warmup": false,
        "load_ms": 0,
        "piper_load_ms": 0,
        "clip": "0",
        "ms": {
          "stt": 756.502,
          "mt": 612.419,
          "prefill": 30.738,
          "decode": 581.662,
          "translation": 1370.594,
          "client": 3565.84,
          "cpu": 2500.333,
          "sync": 406.887,
          "piper": 2156.072,
          "piper_cpu": 4343.575
        },
        "source_text": "After early nightfall the yellow lamps would light up here and there the squalid quarter of the brothels.",
        "text": "黄灯在夜幕降临后 将点亮这里和那里 妓院的肮脏街区"
      }
    ],
    "after": [
      {
        "stt_runs": 48,
        "mt_runs": 699,
        "decode_steps": 21,
        "target": "zh",
        "rtf": 0.3166,
        "seconds": 5.213,
        "warmup": true,
        "load_ms": 3682,
        "piper_load_ms": 2958,
        "clip": "0",
        "ms": {
          "stt": 718.058,
          "mt": 340.514,
          "prefill": 26.418,
          "decode": 314.078,
          "translation": 1061.195,
          "client": 9408.91,
          "cpu": 2115.676,
          "sync": 328.965,
          "piper": 1650.441,
          "piper_cpu": 3163.371
        },
        "source_text": "After early nightfall the yellow lamps would light up here and there the squalid quarter of the brothels.",
        "text": "黄灯在夜幕降临后 将点亮这里和那里 妓院的肮脏街区"
      },
      {
        "stt_runs": 48,
        "mt_runs": 699,
        "decode_steps": 21,
        "target": "zh",
        "rtf": 0.3145,
        "seconds": 5.284,
        "warmup": false,
        "load_ms": 0,
        "piper_load_ms": 0,
        "clip": "0",
        "ms": {
          "stt": 783.117,
          "mt": 415.873,
          "prefill": 22.605,
          "decode": 393.25,
          "translation": 1201.278,
          "client": 2915.63,
          "cpu": 2352.837,
          "sync": 379.147,
          "piper": 1661.57,
          "piper_cpu": 3169.739
        },
        "source_text": "After early nightfall the yellow lamps would light up here and there the squalid quarter of the brothels.",
        "text": "黄灯在夜幕降临后 将点亮这里和那里 妓院的肮脏街区"
      },
      {
        "stt_runs": 48,
        "mt_runs": 699,
        "decode_steps": 21,
        "target": "zh",
        "rtf": 0.304,
        "seconds": 5.352,
        "warmup": false,
        "load_ms": 0,
        "piper_load_ms": 0,
        "clip": "0",
        "ms": {
          "stt": 766.544,
          "mt": 416.745,
          "prefill": 23.32,
          "decode": 393.409,
          "translation": 1185.479,
          "client": 2865.38,
          "cpu": 2333.223,
          "sync": 377.28,
          "piper": 1627.046,
          "piper_cpu": 3109.928
        },
        "source_text": "After early nightfall the yellow lamps would light up here and there the squalid quarter of the brothels.",
        "text": "黄灯在夜幕降临后 将点亮这里和那里 妓院的肮脏街区"
      },
      {
        "stt_runs": 48,
        "mt_runs": 699,
        "decode_steps": 21,
        "target": "zh",
        "rtf": 0.3035,
        "seconds": 5.445,
        "warmup": false,
        "load_ms": 0,
        "piper_load_ms": 0,
        "clip": "0",
        "ms": {
          "stt": 783.668,
          "mt": 403.356,
          "prefill": 20.415,
          "decode": 382.923,
          "translation": 1189.359,
          "client": 2900.84,
          "cpu": 2345.488,
          "sync": 366.477,
          "piper": 1652.464,
          "piper_cpu": 3136.372
        },
        "source_text": "After early nightfall the yellow lamps would light up here and there the squalid quarter of the brothels.",
        "text": "黄灯在夜幕降临后 将点亮这里和那里 妓院的肮脏街区"
      },
      {
        "stt_runs": 48,
        "mt_runs": 699,
        "decode_steps": 21,
        "target": "zh",
        "rtf": 0.3072,
        "seconds": 5.596,
        "warmup": false,
        "load_ms": 0,
        "piper_load_ms": 0,
        "clip": "0",
        "ms": {
          "stt": 790.569,
          "mt": 403.152,
          "prefill": 22.948,
          "decode": 380.186,
          "translation": 1195.939,
          "client": 2965.75,
          "cpu": 2359.599,
          "sync": 368.684,
          "piper": 1719.216,
          "piper_cpu": 3270.568
        },
        "source_text": "After early nightfall the yellow lamps would light up here and there the squalid quarter of the brothels.",
        "text": "黄灯在夜幕降临后 将点亮这里和那里 妓院的肮脏街区"
      },
      {
        "stt_runs": 48,
        "mt_runs": 699,
        "decode_steps": 21,
        "target": "zh",
        "rtf": 0.3163,
        "seconds": 5.312,
        "warmup": false,
        "load_ms": 0,
        "piper_load_ms": 0,
        "clip": "0",
        "ms": {
          "stt": 753.509,
          "mt": 413.72,
          "prefill": 24.164,
          "decode": 389.539,
          "translation": 1169.399,
          "client": 2893.6,
          "cpu": 2194.172,
          "sync": 373.589,
          "piper": 1680.27,
          "piper_cpu": 3215.57
        },
        "source_text": "After early nightfall the yellow lamps would light up here and there the squalid quarter of the brothels.",
        "text": "黄灯在夜幕降临后 将点亮这里和那里 妓院的肮脏街区"
      }
    ],
    "translation": {
      "id": "x90-after-translate",
      "label": "Whisper Small + MarianMT (optimized)",
      "family": "marian",
      "components": [
        "whisper-small",
        "marian"
      ],
      "source": "x90-after.json",
      "input_seconds": 6.625,
      "target": "zh",
      "runs": [
        {
          "iteration": 1,
          "warmup": true,
          "npu_runs": 747,
          "profile": {
            "wall_ms": 1061.195,
            "cpu_ms": 2115.676,
            "cpu_pct": 199.36731703409836,
            "nnrt_sync_ms": 328.965,
            "nnrt_sync_pct": 30.99948642803632,
            "system_cpu_pct": null,
            "npu_hw_pct": null,
            "load_ms": 3682,
            "stages": {
              "stt": {
                "wall_ms": 718.058
              },
              "mt": {
                "wall_ms": 340.514
              },
              "prefill": {
                "wall_ms": 26.418
              },
              "decode": {
                "wall_ms": 314.078
              }
            }
          },
          "source_text": "After early nightfall the yellow lamps would light up here and there the squalid quarter of the brothels.",
          "text": "黄灯在夜幕降临后 将点亮这里和那里 妓院的肮脏街区",
          "stt_runs": 48,
          "mt_runs": 699,
          "decode_steps": 21
        },
        {
          "iteration": 2,
          "warmup": false,
          "npu_runs": 747,
          "profile": {
            "wall_ms": 1201.278,
            "cpu_ms": 2352.837,
            "cpu_pct": 195.8611578668718,
            "nnrt_sync_ms": 379.147,
            "nnrt_sync_pct": 31.561969835458566,
            "system_cpu_pct": null,
            "npu_hw_pct": null,
            "load_ms": 0,
            "stages": {
              "stt": {
                "wall_ms": 783.117
              },
              "mt": {
                "wall_ms": 415.873
              },
              "prefill": {
                "wall_ms": 22.605
              },
              "decode": {
                "wall_ms": 393.25
              }
            }
          },
          "source_text": "After early nightfall the yellow lamps would light up here and there the squalid quarter of the brothels.",
          "text": "黄灯在夜幕降临后 将点亮这里和那里 妓院的肮脏街区",
          "stt_runs": 48,
          "mt_runs": 699,
          "decode_steps": 21
        },
        {
          "iteration": 3,
          "warmup": false,
          "npu_runs": 747,
          "profile": {
            "wall_ms": 1185.479,
            "cpu_ms": 2333.223,
            "cpu_pct": 196.81689848575974,
            "nnrt_sync_ms": 377.28,
            "nnrt_sync_pct": 31.825110356235747,
            "system_cpu_pct": null,
            "npu_hw_pct": null,
            "load_ms": 0,
            "stages": {
              "stt": {
                "wall_ms": 766.544
              },
              "mt": {
                "wall_ms": 416.745
              },
              "prefill": {
                "wall_ms": 23.32
              },
              "decode": {
                "wall_ms": 393.409
              }
            }
          },
          "source_text": "After early nightfall the yellow lamps would light up here and there the squalid quarter of the brothels.",
          "text": "黄灯在夜幕降临后 将点亮这里和那里 妓院的肮脏街区",
          "stt_runs": 48,
          "mt_runs": 699,
          "decode_steps": 21
        },
        {
          "iteration": 4,
          "warmup": false,
          "npu_runs": 747,
          "profile": {
            "wall_ms": 1189.359,
            "cpu_ms": 2345.488,
            "cpu_pct": 197.20605805311936,
            "nnrt_sync_ms": 366.477,
            "nnrt_sync_pct": 30.812984136833368,
            "system_cpu_pct": null,
            "npu_hw_pct": null,
            "load_ms": 0,
            "stages": {
              "stt": {
                "wall_ms": 783.668
              },
              "mt": {
                "wall_ms": 403.356
              },
              "prefill": {
                "wall_ms": 20.415
              },
              "decode": {
                "wall_ms": 382.923
              }
            }
          },
          "source_text": "After early nightfall the yellow lamps would light up here and there the squalid quarter of the brothels.",
          "text": "黄灯在夜幕降临后 将点亮这里和那里 妓院的肮脏街区",
          "stt_runs": 48,
          "mt_runs": 699,
          "decode_steps": 21
        },
        {
          "iteration": 5,
          "warmup": false,
          "npu_runs": 747,
          "profile": {
            "wall_ms": 1195.939,
            "cpu_ms": 2359.599,
            "cpu_pct": 197.3009492959089,
            "nnrt_sync_ms": 368.684,
            "nnrt_sync_pct": 30.82799373546644,
            "system_cpu_pct": null,
            "npu_hw_pct": null,
            "load_ms": 0,
            "stages": {
              "stt": {
                "wall_ms": 790.569
              },
              "mt": {
                "wall_ms": 403.152
              },
              "prefill": {
                "wall_ms": 22.948
              },
              "decode": {
                "wall_ms": 380.186
              }
            }
          },
          "source_text": "After early nightfall the yellow lamps would light up here and there the squalid quarter of the brothels.",
          "text": "黄灯在夜幕降临后 将点亮这里和那里 妓院的肮脏街区",
          "stt_runs": 48,
          "mt_runs": 699,
          "decode_steps": 21
        },
        {
          "iteration": 6,
          "warmup": false,
          "npu_runs": 747,
          "profile": {
            "wall_ms": 1169.399,
            "cpu_ms": 2194.172,
            "cpu_pct": 187.6324505151792,
            "nnrt_sync_ms": 373.589,
            "nnrt_sync_pct": 31.94709419111869,
            "system_cpu_pct": null,
            "npu_hw_pct": null,
            "load_ms": 0,
            "stages": {
              "stt": {
                "wall_ms": 753.509
              },
              "mt": {
                "wall_ms": 413.72
              },
              "prefill": {
                "wall_ms": 24.164
              },
              "decode": {
                "wall_ms": 389.539
              }
            }
          },
          "source_text": "After early nightfall the yellow lamps would light up here and there the squalid quarter of the brothels.",
          "text": "黄灯在夜幕降临后 将点亮这里和那里 妓院的肮脏街区",
          "stt_runs": 48,
          "mt_runs": 699,
          "decode_steps": 21
        }
      ]
    },
    "piper_ab": [
      {
        "id": "x90-piper-0-speak",
        "label": "Piper INT8 (tuned CPU)",
        "family": "cpu",
        "components": [
          "piper"
        ],
        "source": "x90-piper-0.json",
        "input_seconds": 6.625,
        "target": "zh",
        "runs": [
          {
            "iteration": 1,
            "warmup": true,
            "npu_runs": 0,
            "profile": {
              "wall_ms": 1649.371,
              "cpu_ms": 3157.003,
              "cpu_pct": 191.40648162238816,
              "nnrt_sync_ms": 0.0,
              "nnrt_sync_pct": 0.0,
              "system_cpu_pct": null,
              "npu_hw_pct": null,
              "load_ms": 2962,
              "stages": {}
            },
            "audio_seconds": 5.341,
            "rtf": 0.3088,
            "sample_rate": 22050
          },
          {
            "iteration": 2,
            "warmup": false,
            "npu_runs": 0,
            "profile": {
              "wall_ms": 1660.402,
              "cpu_ms": 3202.147,
              "cpu_pct": 192.85371855731324,
              "nnrt_sync_ms": 0.0,
              "nnrt_sync_pct": 0.0,
              "system_cpu_pct": null,
              "npu_hw_pct": null,
              "load_ms": 0,
              "stages": {}
            },
            "audio_seconds": 5.387,
            "rtf": 0.3082,
            "sample_rate": 22050
          },
          {
            "iteration": 3,
            "warmup": false,
            "npu_runs": 0,
            "profile": {
              "wall_ms": 1654.354,
              "cpu_ms": 3153.661,
              "cpu_pct": 190.62794299164506,
              "nnrt_sync_ms": 0.0,
              "nnrt_sync_pct": 0.0,
              "system_cpu_pct": null,
              "npu_hw_pct": null,
              "load_ms": 0,
              "stages": {}
            },
            "audio_seconds": 5.41,
            "rtf": 0.3058,
            "sample_rate": 22050
          },
          {
            "iteration": 4,
            "warmup": false,
            "npu_runs": 0,
            "profile": {
              "wall_ms": 1645.101,
              "cpu_ms": 3113.043,
              "cpu_pct": 189.23111711682137,
              "nnrt_sync_ms": 0.0,
              "nnrt_sync_pct": 0.0,
              "system_cpu_pct": null,
              "npu_hw_pct": null,
              "load_ms": 0,
              "stages": {}
            },
            "audio_seconds": 5.254,
            "rtf": 0.3131,
            "sample_rate": 22050
          }
        ],
        "weights": "18 MiB / voice",
        "execution": "CPU"
      },
      {
        "id": "x90-piper-1-speak",
        "label": "Piper INT8 (NPU vocoder)",
        "family": "hybrid",
        "components": [
          "piper"
        ],
        "source": "x90-piper-1.json",
        "input_seconds": 6.625,
        "target": "zh",
        "runs": [
          {
            "iteration": 1,
            "warmup": true,
            "npu_runs": 154,
            "profile": {
              "wall_ms": 438.192,
              "cpu_ms": 1022.418,
              "cpu_pct": 233.32648701938876,
              "nnrt_sync_ms": 167.771,
              "nnrt_sync_pct": 38.28709789316098,
              "system_cpu_pct": null,
              "npu_hw_pct": null,
              "load_ms": 2671,
              "stages": {}
            },
            "audio_seconds": 5.207,
            "rtf": 0.0841,
            "sample_rate": 22050
          },
          {
            "iteration": 2,
            "warmup": false,
            "npu_runs": 156,
            "profile": {
              "wall_ms": 541.87,
              "cpu_ms": 1082.623,
              "cpu_pct": 199.79386199641982,
              "nnrt_sync_ms": 191.905,
              "nnrt_sync_pct": 35.41532101795634,
              "system_cpu_pct": null,
              "npu_hw_pct": null,
              "load_ms": 0,
              "stages": {}
            },
            "audio_seconds": 5.284,
            "rtf": 0.1025,
            "sample_rate": 22050
          },
          {
            "iteration": 3,
            "warmup": false,
            "npu_runs": 157,
            "profile": {
              "wall_ms": 539.935,
              "cpu_ms": 1096.433,
              "cpu_pct": 203.06759146934357,
              "nnrt_sync_ms": 191.853,
              "nnrt_sync_pct": 35.53261040680823,
              "system_cpu_pct": null,
              "npu_hw_pct": null,
              "load_ms": 0,
              "stages": {}
            },
            "audio_seconds": 5.492,
            "rtf": 0.0983,
            "sample_rate": 22050
          },
          {
            "iteration": 4,
            "warmup": false,
            "npu_runs": 155,
            "profile": {
              "wall_ms": 536.342,
              "cpu_ms": 1162.328,
              "cpu_pct": 216.71396235983758,
              "nnrt_sync_ms": 192.392,
              "nnrt_sync_pct": 35.87114192064019,
              "system_cpu_pct": null,
              "npu_hw_pct": null,
              "load_ms": 0,
              "stages": {}
            },
            "audio_seconds": 5.399,
            "rtf": 0.0993,
            "sample_rate": 22050
          }
        ],
        "weights": "Split ONNX + vocoder weights",
        "execution": "CPU + NPU"
      }
    ],
    "piper_pipeline": [
      [
        {
          "stt_runs": 48,
          "mt_runs": 699,
          "decode_steps": 21,
          "target": "zh",
          "rtf": 0.3088,
          "seconds": 5.341,
          "warmup": true,
          "load_ms": 3715,
          "piper_load_ms": 2962,
          "piper_execution": "cpu",
          "piper_runs": 0,
          "clip": "0",
          "ms": {
            "stt": 752.843,
            "mt": 411.727,
            "prefill": 26.393,
            "decode": 385.316,
            "translation": 1166.776,
            "client": 9544.09,
            "cpu": 2297.625,
            "sync": 380.321,
            "piper": 1649.371,
            "piper_cpu": 3157.003,
            "piper_sync": 0.0
          },
          "source_text": "After early nightfall the yellow lamps would light up here and there the squalid quarter of the brothels.",
          "text": "黄灯在夜幕降临后 将点亮这里和那里 妓院的肮脏街区"
        },
        {
          "stt_runs": 48,
          "mt_runs": 699,
          "decode_steps": 21,
          "target": "zh",
          "rtf": 0.3082,
          "seconds": 5.387,
          "warmup": false,
          "load_ms": 0,
          "piper_load_ms": 0,
          "piper_execution": "cpu",
          "piper_runs": 0,
          "clip": "0",
          "ms": {
            "stt": 791.632,
            "mt": 418.226,
            "prefill": 23.035,
            "decode": 395.172,
            "translation": 1211.974,
            "client": 2924.83,
            "cpu": 2397.349,
            "sync": 377.484,
            "piper": 1660.402,
            "piper_cpu": 3202.147,
            "piper_sync": 0.0
          },
          "source_text": "After early nightfall the yellow lamps would light up here and there the squalid quarter of the brothels.",
          "text": "黄灯在夜幕降临后 将点亮这里和那里 妓院的肮脏街区"
        },
        {
          "stt_runs": 48,
          "mt_runs": 699,
          "decode_steps": 21,
          "target": "zh",
          "rtf": 0.3058,
          "seconds": 5.41,
          "warmup": false,
          "load_ms": 0,
          "piper_load_ms": 0,
          "piper_execution": "cpu",
          "piper_runs": 0,
          "clip": "0",
          "ms": {
            "stt": 790.627,
            "mt": 413.88,
            "prefill": 22.973,
            "decode": 390.887,
            "translation": 1206.832,
            "client": 2907.96,
            "cpu": 2383.546,
            "sync": 374.006,
            "piper": 1654.354,
            "piper_cpu": 3153.661,
            "piper_sync": 0.0
          },
          "source_text": "After early nightfall the yellow lamps would light up here and there the squalid quarter of the brothels.",
          "text": "黄灯在夜幕降临后 将点亮这里和那里 妓院的肮脏街区"
        },
        {
          "stt_runs": 48,
          "mt_runs": 699,
          "decode_steps": 21,
          "target": "zh",
          "rtf": 0.3131,
          "seconds": 5.254,
          "warmup": false,
          "load_ms": 0,
          "piper_load_ms": 0,
          "piper_execution": "cpu",
          "piper_runs": 0,
          "clip": "0",
          "ms": {
            "stt": 779.567,
            "mt": 383.142,
            "prefill": 20.169,
            "decode": 362.954,
            "translation": 1165.004,
            "client": 2855.57,
            "cpu": 2324.731,
            "sync": 353.174,
            "piper": 1645.101,
            "piper_cpu": 3113.043,
            "piper_sync": 0.0
          },
          "source_text": "After early nightfall the yellow lamps would light up here and there the squalid quarter of the brothels.",
          "text": "黄灯在夜幕降临后 将点亮这里和那里 妓院的肮脏街区"
        }
      ],
      [
        {
          "stt_runs": 48,
          "mt_runs": 699,
          "decode_steps": 21,
          "target": "zh",
          "rtf": 0.0841,
          "seconds": 5.207,
          "warmup": true,
          "load_ms": 3750,
          "piper_load_ms": 2671,
          "piper_execution": "hybrid",
          "piper_runs": 154,
          "clip": "0",
          "ms": {
            "stt": 731.003,
            "mt": 418.547,
            "prefill": 34.537,
            "decode": 383.993,
            "translation": 1151.357,
            "client": 8043.12,
            "cpu": 2221.939,
            "sync": 388.012,
            "piper": 438.192,
            "piper_cpu": 1022.418,
            "piper_sync": 167.771
          },
          "source_text": "After early nightfall the yellow lamps would light up here and there the squalid quarter of the brothels.",
          "text": "黄灯在夜幕降临后 将点亮这里和那里 妓院的肮脏街区"
        },
        {
          "stt_runs": 48,
          "mt_runs": 699,
          "decode_steps": 21,
          "target": "zh",
          "rtf": 0.1025,
          "seconds": 5.284,
          "warmup": false,
          "load_ms": 0,
          "piper_load_ms": 0,
          "piper_execution": "hybrid",
          "piper_runs": 156,
          "clip": "0",
          "ms": {
            "stt": 652.767,
            "mt": 357.65,
            "prefill": 20.874,
            "decode": 336.761,
            "translation": 1011.982,
            "client": 1584.27,
            "cpu": 1909.015,
            "sync": 341.095,
            "piper": 541.87,
            "piper_cpu": 1082.623,
            "piper_sync": 191.905
          },
          "source_text": "After early nightfall the yellow lamps would light up here and there the squalid quarter of the brothels.",
          "text": "黄灯在夜幕降临后 将点亮这里和那里 妓院的肮脏街区"
        },
        {
          "stt_runs": 48,
          "mt_runs": 699,
          "decode_steps": 21,
          "target": "zh",
          "rtf": 0.0983,
          "seconds": 5.492,
          "warmup": false,
          "load_ms": 0,
          "piper_load_ms": 0,
          "piper_execution": "hybrid",
          "piper_runs": 157,
          "clip": "0",
          "ms": {
            "stt": 771.808,
            "mt": 332.57,
            "prefill": 19.93,
            "decode": 312.628,
            "translation": 1105.651,
            "client": 1679.01,
            "cpu": 1964.755,
            "sync": 320.099,
            "piper": 539.935,
            "piper_cpu": 1096.433,
            "piper_sync": 191.853
          },
          "source_text": "After early nightfall the yellow lamps would light up here and there the squalid quarter of the brothels.",
          "text": "黄灯在夜幕降临后 将点亮这里和那里 妓院的肮脏街区"
        },
        {
          "stt_runs": 48,
          "mt_runs": 699,
          "decode_steps": 21,
          "target": "zh",
          "rtf": 0.0993,
          "seconds": 5.399,
          "warmup": false,
          "load_ms": 0,
          "piper_load_ms": 0,
          "piper_execution": "hybrid",
          "piper_runs": 155,
          "clip": "0",
          "ms": {
            "stt": 748.797,
            "mt": 370.632,
            "prefill": 23.437,
            "decode": 347.18,
            "translation": 1120.797,
            "client": 1687.55,
            "cpu": 2003.508,
            "sync": 346.727,
            "piper": 536.342,
            "piper_cpu": 1162.328,
            "piper_sync": 192.392
          },
          "source_text": "After early nightfall the yellow lamps would light up here and there the squalid quarter of the brothels.",
          "text": "黄灯在夜幕降临后 将点亮这里和那里 妓院的肮脏街区"
        }
      ]
    ],
    "corpus_after": [
      {
        "stt_runs": 48,
        "mt_runs": 699,
        "decode_steps": 21,
        "target": "zh",
        "warmup": false,
        "load_ms": 0,
        "clip": "0",
        "ms": {
          "stt": 768.125,
          "mt": 422.535,
          "prefill": 21.753,
          "decode": 400.765,
          "translation": 1192.912,
          "client": 1206.04,
          "cpu": 2338.959,
          "sync": 380.93
        },
        "source_text": "After early nightfall the yellow lamps would light up here and there the squalid quarter of the brothels.",
        "text": "黄灯在夜幕降临后 将点亮这里和那里 妓院的肮脏街区"
      },
      {
        "stt_runs": 48,
        "mt_runs": 637,
        "decode_steps": 19,
        "target": "zh",
        "warmup": false,
        "load_ms": 0,
        "clip": "libri_1272_0",
        "ms": {
          "stt": 723.34,
          "mt": 381.285,
          "prefill": 22.365,
          "decode": 358.903,
          "translation": 1106.909,
          "client": 1123.29,
          "cpu": 2155.22,
          "sync": 348.219
        },
        "source_text": "Mr. Quilter is the apostle of the middle classes, and we are glad to welcome his gospel.",
        "text": "Quilter先生是中产阶级的使者,我们高兴地欢迎他的福音。"
      },
      {
        "stt_runs": 96,
        "mt_runs": 544,
        "decode_steps": 16,
        "target": "zh",
        "warmup": false,
        "load_ms": 0,
        "clip": "libri_1272_1",
        "ms": {
          "stt": 1645.605,
          "mt": 315.724,
          "prefill": 20.509,
          "decode": 295.197,
          "translation": 1963.383,
          "client": 1977.05,
          "cpu": 4484.591,
          "sync": 357.838
        },
        "source_text": "Nor is Mr. Quilter's manner less interesting than his matter.",
        "text": "Quilter先生的举止也不像他的事那么有趣。"
      },
      {
        "stt_runs": 48,
        "mt_runs": 606,
        "decode_steps": 18,
        "target": "zh",
        "warmup": false,
        "load_ms": 0,
        "clip": "libri_1462_0",
        "ms": {
          "stt": 615.029,
          "mt": 353.345,
          "prefill": 19.746,
          "decode": 333.582,
          "translation": 970.257,
          "client": 985.28,
          "cpu": 1833.109,
          "sync": 327.092
        },
        "source_text": "I happened to have McConnell's box for tonight or there'd be no chance of our getting places.",
        "text": "今晚我碰巧有麦康纳的盒子 不然我们就没机会找到地方了"
      },
      {
        "stt_runs": 48,
        "mt_runs": 885,
        "decode_steps": 27,
        "target": "zh",
        "warmup": false,
        "load_ms": 0,
        "clip": "libri_1462_1",
        "ms": {
          "stt": 1022.502,
          "mt": 526.822,
          "prefill": 24.558,
          "decode": 502.247,
          "translation": 1551.816,
          "client": 1572.69,
          "cpu": 3074.69,
          "sync": 450.957
        },
        "source_text": "When they entered the stage box on the left, the first act was well underway, the scene being the interior of a cabin in the south of Ireland.",
        "text": "当他们进入左侧的舞台盒子时,第一次行动进展顺利,现场是爱尔兰南部一个小屋的内侧。"
      },
      {
        "stt_runs": 48,
        "mt_runs": 761,
        "decode_steps": 23,
        "target": "zh",
        "warmup": false,
        "load_ms": 0,
        "clip": "libri_1673_0",
        "ms": {
          "stt": 822.878,
          "mt": 451.014,
          "prefill": 25.74,
          "decode": 425.255,
          "translation": 1276.22,
          "client": 1293.36,
          "cpu": 2529.604,
          "sync": 401.679
        },
        "source_text": "Yet the most charitable criticism must refuse these sectaries any knowledge of the pure and proper divinity of Christ.",
        "text": "然而,最慈善的批评必须拒绝这些教派 任何关于基督纯洁和正当的神的知识。"
      },
      {
        "stt_runs": 72,
        "mt_runs": 1188,
        "decode_steps": 36,
        "target": "zh",
        "warmup": false,
        "load_ms": 0,
        "clip": "libri_1673_1",
        "ms": {
          "stt": 1360.167,
          "mt": 723.285,
          "prefill": 33.868,
          "decode": 689.399,
          "translation": 2086.424,
          "client": 2113.44,
          "cpu": 4181.856,
          "sync": 616.77
        },
        "source_text": "His progress from infancy to youth and manhood was marked by a regular increase in stature and wisdom, and after a painful agony of mind and body, he expired on the cross.",
        "text": "他从婴儿到年轻人和男子气概的进步,其特点是地位和智慧不断提高,经过痛苦的心灵和身体痛苦之后,他在十字架上去世。"
      },
      {
        "stt_runs": 24,
        "mt_runs": 427,
        "decode_steps": 13,
        "target": "zh",
        "warmup": false,
        "load_ms": 0,
        "clip": "libri_174_0",
        "ms": {
          "stt": 477.168,
          "mt": 241.834,
          "prefill": 12.448,
          "decode": 229.368,
          "translation": 721.72,
          "client": 735.15,
          "cpu": 1414.879,
          "sync": 220.563
        },
        "source_text": "He had never been father, lover, husband, friend.",
        "text": "他从来就不是父亲 情人 丈夫 朋友"
      },
      {
        "stt_runs": 48,
        "mt_runs": 396,
        "decode_steps": 12,
        "target": "zh",
        "warmup": false,
        "load_ms": 0,
        "clip": "libri_174_1",
        "ms": {
          "stt": 548.501,
          "mt": 220.411,
          "prefill": 10.018,
          "decode": 210.376,
          "translation": 770.817,
          "client": 785.32,
          "cpu": 1532.762,
          "sync": 228.258
        },
        "source_text": "The heart of that X convict was full of virginity.",
        "text": "那个X罪犯的心脏充满了贞操"
      },
      {
        "stt_runs": 72,
        "mt_runs": 1033,
        "decode_steps": 31,
        "target": "zh",
        "warmup": false,
        "load_ms": 0,
        "clip": "libri_1919_0",
        "ms": {
          "stt": 1365.548,
          "mt": 645.64,
          "prefill": 38.836,
          "decode": 606.783,
          "translation": 2014.249,
          "client": 2037.25,
          "cpu": 4092.168,
          "sync": 558.63
        },
        "source_text": "Long pepper. This is the produce of a different plant from that which produces the black. It consisting of the half ripe flower heads of what naturalists call Piper Longum and Chaba.",
        "text": "长胡椒 长胡椒 这是一种与生产黑植物不同的植物的产物 由半成熟的花头组成"
      },
      {
        "stt_runs": 72,
        "mt_runs": 909,
        "decode_steps": 27,
        "target": "zh",
        "warmup": false,
        "load_ms": 0,
        "clip": "libri_1919_1",
        "ms": {
          "stt": 1224.844,
          "mt": 559.958,
          "prefill": 38.105,
          "decode": 521.833,
          "translation": 1787.703,
          "client": 1810.5,
          "cpu": 3666.72,
          "sync": 500.255
        },
        "source_text": "Originally, the most valuable of these were found in the Spice Islands or Malukas of the Indian Ocean and were highly prized by the nations of antiquity.",
        "text": "其中最有价值的最初是在印度洋的斯皮斯群岛或马卢卡群岛发现的,并受到古代国家的高度珍视。"
      },
      {
        "stt_runs": 24,
        "mt_runs": 210,
        "decode_steps": 6,
        "target": "zh",
        "warmup": false,
        "load_ms": 0,
        "clip": "telephone sample",
        "ms": {
          "stt": 360.174,
          "mt": 112.081,
          "prefill": 9.147,
          "decode": 102.919,
          "translation": 473.853,
          "client": 486.51,
          "cpu": 1036.336,
          "sync": 120.066
        }
      }
    ],
    "corpus_qkv": [
      {
        "stt_runs": 72,
        "mt_runs": 699,
        "decode_steps": 21,
        "target": "zh",
        "warmup": false,
        "load_ms": 0,
        "clip": "0",
        "ms": {
          "stt": 773.805,
          "mt": 412.088,
          "prefill": 21.427,
          "decode": 390.643,
          "translation": 1188.388,
          "client": 1208.47,
          "cpu": 2235.328,
          "sync": 390.765
        },
        "source_text": "After early nightfall the yellow lamps would light up here and there the squalid quarter of the brothels.",
        "text": "黄灯在夜幕降临后 将点亮这里和那里 妓院的肮脏街区"
      },
      {
        "stt_runs": 72,
        "mt_runs": 637,
        "decode_steps": 19,
        "target": "zh",
        "warmup": false,
        "load_ms": 0,
        "clip": "libri_1272_0",
        "ms": {
          "stt": 755.844,
          "mt": 368.309,
          "prefill": 20.965,
          "decode": 347.324,
          "translation": 1126.545,
          "client": 1153.92,
          "cpu": 2110.994,
          "sync": 359.584
        },
        "source_text": "Mr. Quilter is the apostle of the middle classes, and we are glad to welcome his gospel.",
        "text": "Quilter先生是中产阶级的使者,我们高兴地欢迎他的福音。"
      },
      {
        "stt_runs": 144,
        "mt_runs": 544,
        "decode_steps": 16,
        "target": "zh",
        "warmup": false,
        "load_ms": 0,
        "clip": "libri_1272_1",
        "ms": {
          "stt": 1661.621,
          "mt": 312.863,
          "prefill": 18.993,
          "decode": 293.851,
          "translation": 1976.557,
          "client": 1989.56,
          "cpu": 4275.031,
          "sync": 396.55
        },
        "source_text": "Nor is Mr. Quilter's manner less interesting than his matter.",
        "text": "Quilter先生的举止也不像他的事那么有趣。"
      },
      {
        "stt_runs": 72,
        "mt_runs": 606,
        "decode_steps": 18,
        "target": "zh",
        "warmup": false,
        "load_ms": 0,
        "clip": "libri_1462_0",
        "ms": {
          "stt": 649.188,
          "mt": 352.928,
          "prefill": 20.067,
          "decode": 332.842,
          "translation": 1004.273,
          "client": 1024.46,
          "cpu": 1825.509,
          "sync": 350.455
        },
        "source_text": "I happen to have McConnell's box for tonight or there'd be no chance of our getting places.",
        "text": "今晚我碰巧有麦康纳的盒子 不然我们就没机会找到地方了"
      },
      {
        "stt_runs": 72,
        "mt_runs": 885,
        "decode_steps": 27,
        "target": "zh",
        "warmup": false,
        "load_ms": 0,
        "clip": "libri_1462_1",
        "ms": {
          "stt": 1045.246,
          "mt": 523.367,
          "prefill": 23.798,
          "decode": 499.55,
          "translation": 1571.152,
          "client": 1593.52,
          "cpu": 3033.5,
          "sync": 468.18
        },
        "source_text": "When they entered the stage box on the left, the first act was well underway, the scene being the interior of a cabin in the south of Ireland.",
        "text": "当他们进入左侧的舞台盒子时,第一次行动进展顺利,现场是爱尔兰南部一个小屋的内侧。"
      },
      {
        "stt_runs": 72,
        "mt_runs": 761,
        "decode_steps": 23,
        "target": "zh",
        "warmup": false,
        "load_ms": 0,
        "clip": "libri_1673_0",
        "ms": {
          "stt": 814.18,
          "mt": 444.883,
          "prefill": 21.828,
          "decode": 423.039,
          "translation": 1261.709,
          "client": 1276.6,
          "cpu": 2378.718,
          "sync": 413.734
        },
        "source_text": "Yet the most charitable criticism must refuse these sectaries any knowledge of the pure and proper divinity of Christ.",
        "text": "然而,最慈善的批评必须拒绝这些教派 任何关于基督纯洁和正当的神的知识。"
      },
      {
        "stt_runs": 108,
        "mt_runs": 1188,
        "decode_steps": 36,
        "target": "zh",
        "warmup": false,
        "load_ms": 0,
        "clip": "libri_1673_1",
        "ms": {
          "stt": 1355.19,
          "mt": 715.648,
          "prefill": 33.806,
          "decode": 681.824,
          "translation": 2073.874,
          "client": 2094.59,
          "cpu": 3994.95,
          "sync": 636.382
        },
        "source_text": "His progress from infancy to youth and manhood was marked by a regular increase in stature and wisdom, and after a painful agony of mind and body, he expired on the cross.",
        "text": "他从婴儿到年轻人和男子气概的进步,其特点是地位和智慧不断提高,经过痛苦的心灵和身体痛苦之后,他在十字架上去世。"
      },
      {
        "stt_runs": 36,
        "mt_runs": 427,
        "decode_steps": 13,
        "target": "zh",
        "warmup": false,
        "load_ms": 0,
        "clip": "libri_174_0",
        "ms": {
          "stt": 472.644,
          "mt": 247.49,
          "prefill": 10.993,
          "decode": 236.454,
          "translation": 722.101,
          "client": 732.62,
          "cpu": 1360.851,
          "sync": 235.561
        },
        "source_text": "He had never been father, lover, husband, friend.",
        "text": "他从来就不是父亲 情人 丈夫 朋友"
      },
      {
        "stt_runs": 72,
        "mt_runs": 396,
        "decode_steps": 12,
        "target": "zh",
        "warmup": false,
        "load_ms": 0,
        "clip": "libri_174_1",
        "ms": {
          "stt": 567.135,
          "mt": 232.757,
          "prefill": 10.42,
          "decode": 222.323,
          "translation": 801.781,
          "client": 815.74,
          "cpu": 1520.533,
          "sync": 260.699
        },
        "source_text": "The heart of that X convict was full of virginity.",
        "text": "那个X罪犯的心脏充满了贞操"
      },
      {
        "stt_runs": 108,
        "mt_runs": 1033,
        "decode_steps": 31,
        "target": "zh",
        "warmup": false,
        "load_ms": 0,
        "clip": "libri_1919_0",
        "ms": {
          "stt": 1407.218,
          "mt": 635.873,
          "prefill": 38.195,
          "decode": 597.66,
          "translation": 2045.95,
          "client": 2063.78,
          "cpu": 4053.984,
          "sync": 582.083
        },
        "source_text": "Long pepper. This is the produce of a different plant from that which produces the black. It consisting of the half ripe flower heads of what naturalists call Piper Longum and Chaba.",
        "text": "长胡椒 长胡椒 这是一种与生产黑植物不同的植物的产物 由半成熟的花头组成"
      },
      {
        "stt_runs": 108,
        "mt_runs": 909,
        "decode_steps": 27,
        "target": "zh",
        "warmup": false,
        "load_ms": 0,
        "clip": "libri_1919_1",
        "ms": {
          "stt": 1300.015,
          "mt": 549.964,
          "prefill": 32.242,
          "decode": 517.704,
          "translation": 1853.161,
          "client": 1878.54,
          "cpu": 3697.622,
          "sync": 524.298
        },
        "source_text": "Originally, the most valuable of these were found in the Spice Islands or Malukas of the Indian Ocean and were highly prized by the nations of antiquity.",
        "text": "其中最有价值的最初是在印度洋的斯皮斯群岛或马卢卡群岛发现的,并受到古代国家的高度珍视。"
      },
      {
        "stt_runs": 36,
        "mt_runs": 210,
        "decode_steps": 6,
        "target": "zh",
        "warmup": false,
        "load_ms": 0,
        "clip": "telephone sample",
        "ms": {
          "stt": 336.05,
          "mt": 111.68,
          "prefill": 9.506,
          "decode": 102.158,
          "translation": 449.533,
          "client": 464.44,
          "cpu": 893.664,
          "sync": 129.76
        }
      }
    ],
    "reverse": [
      {
        "stt_runs": 48,
        "mt_runs": 520,
        "decode_steps": 16,
        "target": "en",
        "rtf": 0.3208,
        "seconds": 2.09,
        "warmup": true,
        "load_ms": 2333,
        "piper_load_ms": 2484,
        "clip": "Chinese test clip",
        "ms": {
          "stt": 589.279,
          "mt": 344.606,
          "prefill": 16.416,
          "decode": 328.171,
          "translation": 936.615,
          "client": 6976.57,
          "cpu": 1792.747,
          "sync": 313.295,
          "piper": 670.443,
          "piper_cpu": 1628.771
        },
        "source_text": "开放时间早上9点至下午5点",
        "text": "Open from 9 a.m. to 5 p.m."
      },
      {
        "stt_runs": 48,
        "mt_runs": 520,
        "decode_steps": 16,
        "target": "en",
        "rtf": 0.3121,
        "seconds": 2.125,
        "warmup": false,
        "load_ms": 0,
        "piper_load_ms": 0,
        "clip": "Chinese test clip",
        "ms": {
          "stt": 582.039,
          "mt": 323.689,
          "prefill": 10.589,
          "decode": 313.084,
          "translation": 908.033,
          "client": 1614.49,
          "cpu": 1768.959,
          "sync": 291.723,
          "piper": 663.095,
          "piper_cpu": 1588.907
        },
        "source_text": "开放时间早上9点至下午5点",
        "text": "Open from 9 a.m. to 5 p.m."
      },
      {
        "stt_runs": 48,
        "mt_runs": 520,
        "decode_steps": 16,
        "target": "en",
        "rtf": 0.3114,
        "seconds": 2.078,
        "warmup": false,
        "load_ms": 0,
        "piper_load_ms": 0,
        "clip": "Chinese test clip",
        "ms": {
          "stt": 582.485,
          "mt": 321.046,
          "prefill": 9.737,
          "decode": 311.294,
          "translation": 905.999,
          "client": 1593.72,
          "cpu": 1770.197,
          "sync": 288.198,
          "piper": 647.215,
          "piper_cpu": 1581.394
        },
        "source_text": "开放时间早上9点至下午5点",
        "text": "Open from 9 a.m. to 5 p.m."
      },
      {
        "stt_runs": 48,
        "mt_runs": 520,
        "decode_steps": 16,
        "target": "en",
        "rtf": 0.3366,
        "seconds": 2.045,
        "warmup": false,
        "load_ms": 0,
        "piper_load_ms": 0,
        "clip": "Chinese test clip",
        "ms": {
          "stt": 594.017,
          "mt": 322.618,
          "prefill": 9.802,
          "decode": 312.801,
          "translation": 919.504,
          "client": 1642.25,
          "cpu": 1797.96,
          "sync": 289.541,
          "piper": 688.494,
          "piper_cpu": 1627.749
        },
        "source_text": "开放时间早上9点至下午5点",
        "text": "Open from 9 a.m. to 5 p.m."
      }
    ],
    "repetition": [
      {
        "stt_runs": 48,
        "mt_runs": 699,
        "decode_steps": 21,
        "target": "zh",
        "rtf": 0.3063,
        "seconds": 5.271,
        "warmup": false,
        "load_ms": 0,
        "piper_load_ms": 0,
        "clip": "0",
        "ms": {
          "stt": 777.066,
          "mt": 417.824,
          "prefill": 26.205,
          "decode": 391.599,
          "translation": 1197.273,
          "client": 2874.29,
          "cpu": 2356.787,
          "sync": 375.631,
          "piper": 1614.362,
          "piper_cpu": 3087.114
        },
        "source_text": "After early nightfall the yellow lamps would light up here and there the squalid quarter of the brothels.",
        "text": "黄灯在夜幕降临后 将点亮这里和那里 妓院的肮脏街区"
      },
      {
        "stt_runs": 96,
        "mt_runs": 544,
        "decode_steps": 16,
        "target": "zh",
        "rtf": 0.3082,
        "seconds": 3.228,
        "warmup": false,
        "load_ms": 0,
        "piper_load_ms": 0,
        "clip": "libri_1272_1",
        "ms": {
          "stt": 1654.968,
          "mt": 310.332,
          "prefill": 19.429,
          "decode": 290.885,
          "translation": 1967.759,
          "client": 3000.94,
          "cpu": 4499.594,
          "sync": 354.052,
          "piper": 994.694,
          "piper_cpu": 2166.691
        },
        "source_text": "Nor is Mr. Quilter's manner less interesting than his matter.",
        "text": "Quilter先生的举止也不像他的事那么有趣。"
      },
      {
        "stt_runs": 48,
        "mt_runs": 699,
        "decode_steps": 21,
        "target": "zh",
        "rtf": 0.3035,
        "seconds": 5.492,
        "warmup": false,
        "load_ms": 0,
        "piper_load_ms": 0,
        "clip": "0",
        "ms": {
          "stt": 763.803,
          "mt": 413.414,
          "prefill": 23.245,
          "decode": 390.15,
          "translation": 1179.453,
          "client": 2901.25,
          "cpu": 2311.505,
          "sync": 371.906,
          "piper": 1666.587,
          "piper_cpu": 3151.787
        },
        "source_text": "After early nightfall the yellow lamps would light up here and there the squalid quarter of the brothels.",
        "text": "黄灯在夜幕降临后 将点亮这里和那里 妓院的肮脏街区"
      },
      {
        "stt_runs": 96,
        "mt_runs": 544,
        "decode_steps": 16,
        "target": "zh",
        "rtf": 0.3071,
        "seconds": 3.216,
        "warmup": false,
        "load_ms": 0,
        "piper_load_ms": 0,
        "clip": "libri_1272_1",
        "ms": {
          "stt": 1624.458,
          "mt": 313.5,
          "prefill": 19.839,
          "decode": 293.643,
          "translation": 1939.908,
          "client": 2966.79,
          "cpu": 4403.283,
          "sync": 356.524,
          "piper": 987.636,
          "piper_cpu": 2131.16
        },
        "source_text": "Nor is Mr. Quilter's manner less interesting than his matter.",
        "text": "Quilter先生的举止也不像他的事那么有趣。"
      }
    ],
    "ffn": {
      "source": "Demo README, 200 alternating measurements per group",
      "relative_l2_pct": 0.21,
      "rows": [
        {
          "active_rows": 1,
          "split_us": 712,
          "fused_us": 405,
          "split_cpu_us": 704,
          "fused_cpu_us": 342
        },
        {
          "active_rows": 16,
          "split_us": 1080,
          "fused_us": 398,
          "split_cpu_us": 1063,
          "fused_cpu_us": 312
        }
      ]
    },
    "piper_l2_pct": {
      "zh": 1.981,
      "en": 1.878
    },
    "schedule": {
      "source": "x90-schedule.json",
      "preload_ms": 3461,
      "loads": [
        {
          "load_ms": 3431
        },
        {
          "load_ms": 2629
        }
      ],
      "pairs": [
        {
          "overlap": false,
          "client_ms": 1722,
          "tts_ms": 506.275,
          "translate_ms": 1184.701,
          "npu_runs": 157,
          "seconds": 5.294
        },
        {
          "overlap": true,
          "client_ms": 1398,
          "tts_ms": 679.093,
          "translate_ms": 1374,
          "npu_runs": 156,
          "seconds": 5.422
        },
        {
          "overlap": true,
          "client_ms": 1417,
          "tts_ms": 677.792,
          "translate_ms": 1400.132,
          "npu_runs": 155,
          "seconds": 5.233
        },
        {
          "overlap": false,
          "client_ms": 1747,
          "tts_ms": 522.553,
          "translate_ms": 1185.146,
          "npu_runs": 156,
          "seconds": 5.298
        },
        {
          "overlap": false,
          "client_ms": 1767,
          "tts_ms": 519.781,
          "translate_ms": 1198.655,
          "npu_runs": 157,
          "seconds": 5.341
        },
        {
          "overlap": true,
          "client_ms": 1409,
          "tts_ms": 642.496,
          "translate_ms": 1390.024,
          "npu_runs": 151,
          "seconds": 5.259
        }
      ],
      "chunks": [
        {
          "first_ms": 235,
          "total_ms": 602,
          "first_s": 1.927,
          "second_s": 3.448
        },
        {
          "first_ms": 232,
          "total_ms": 589,
          "first_s": 1.904,
          "second_s": 3.122
        },
        {
          "first_ms": 225,
          "total_ms": 583,
          "first_s": 1.997,
          "second_s": 3.205
        }
      ]
    },
    "streaming": {
      "window": {
        "Mean STT (ms)": [
          1186,
          593
        ],
        "Mean CPU time (ms)": [
          3106,
          1619
        ],
        "NNRt calls per replay": [
          336,
          192
        ],
        "Retries per replay": [
          5,
          0
        ]
      },
      "drafts": {
        "Final segments": [
          15,
          17
        ],
        "Draft requests": [
          24,
          12
        ],
        "Submitted audio (s)": [
          170.97,
          121.73
        ]
      },
      "prefix": [
        {
          "clip": "libri_1462_1",
          "lead_ms": 44,
          "wait_ms": 840,
          "early_ms": 820
        },
        {
          "clip": "libri_1673_1",
          "lead_ms": 264,
          "wait_ms": 1132,
          "early_ms": 822
        },
        {
          "clip": "libri_1919_0",
          "lead_ms": 273,
          "wait_ms": 832,
          "early_ms": 603
        }
      ],
      "replay": [
        {
          "clip": "Synthetic (5-utterance mean)",
          "default_ms": 2327,
          "adaptive_ms": 2112,
          "submitted_s": [
            23.92,
            23.92
          ]
        },
        {
          "clip": "libri_1462_1",
          "default_ms": 2701,
          "adaptive_ms": 1830,
          "submitted_s": [
            10.84,
            15.84
          ]
        },
        {
          "clip": "0",
          "default_ms": 3284,
          "adaptive_ms": 3261,
          "submitted_s": [
            8.76,
            8.76
          ]
        }
      ]
    }
  }
};
