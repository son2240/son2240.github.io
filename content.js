// =====================================================================
//  Site content. Edit it with the site editor (projects/site_editor),
//  or by hand: it is plain JSON after `window.SITE =`.
//  Text is written as { "ko": "...", "en": "..." } for both languages.
//  Sections whose list is empty ([]) are hidden on the site.
// =====================================================================
window.SITE = {
  "profile": {
    "name": {
      "ko": "son2240",
      "en": "son2240"
    },
    "photo": {
      "src": "",
      "alt": {
        "ko": "",
        "en": ""
      }
    },
    "headline": {
      "ko": "<strong>AI for X</strong> AI로 다른 분야의 문제를 풉니다",
      "en": "<strong>AI for X</strong> Using AI to solve problems in other fields"
    },
    "lead": {
      "ko": "KENTECH에서 Diffusion 모델과 VLM(이미지를 이해하는 언어 모델)을 연구합니다. 현장 안전이나 3D 복원 같은 문제에 AI를 적용하고, 잘 안 된 결과도 그대로 공개합니다.",
      "en": "I research diffusion models and vision-language models at KENTECH. I apply AI to problems such as workplace safety and 3D reconstruction, and I publish the results that didn't work too."
    },
    "github": "https://github.com/son2240",
    "email": "sondong0422@kentech.ac.kr",
    "cv": "",
    "linkedin": ""
  },
  "projects": [
    {
      "slug": "safety-lens",
      "x": {
        "ko": "안전",
        "en": "Safety"
      },
      "kind": {
        "ko": "연구",
        "en": "Research"
      },
      "period": "2026.09 – 2026.11",
      "title": {
        "ko": "LENS: 안전 규칙 위반을 스마트 글래스로 알려 주는 AI",
        "en": "LENS: AI that flags safety violations on smart glasses"
      },
      "summary": {
        "ko": "카메라가 15초마다 사진을 찍으면 VLM이 안전 규칙을 하나씩 확인하고, 어긴 규칙을 안경에 카드로 띄웁니다. 모델을 따로 학습시키지 않아서 규칙 문장만 고치면 됩니다.",
        "en": "A camera takes a photo every 15 seconds, a vision-language model checks it against each safety rule, and any violation appears as a card on the glasses. Nothing is trained, so changing a rule means editing a sentence."
      },
      "cover": {
        "type": "hud",
        "cards": [
          {
            "head": "! R004",
            "body": "통행로·비상구 막힘, 바닥 위험",
            "where": "B3 · 2.1 m",
            "action": "통로의 물건·전선을 치우세요",
            "note": {
              "ko": "통로가 막힌 것을 찾았을 때. 위치와 거리, 할 일을 알려 줍니다.",
              "en": "A blocked walkway: where it is, how far away, and what to do."
            }
          },
          {
            "idle": "? 렌즈 가림",
            "note": {
              "ko": "렌즈가 가려졌을 때. '위반 없음'이라고 하지 않습니다.",
              "en": "The lens is covered. It doesn't claim there are no violations."
            }
          }
        ],
        "caption": {
          "ko": "안경에 뜨는 화면을 앱 코드대로 옮겨 그린 예시입니다.",
          "en": "What the wearer sees, redrawn from the app's own code. The app speaks Korean."
        }
      },
      "metrics": [
        {
          "value": "+5.1%p",
          "label": {
            "ko": "규칙마다 질문과 기준을 맞춰 오른 macro F1. 건설 현장 사진 3,004장, 95% 구간 3.9–6.4",
            "en": "macro F1 gained by fitting questions and thresholds to each rule, on 3,004 construction-site photos (95% CI 3.9–6.4)"
          }
        },
        {
          "value": {
            "ko": "8.8초",
            "en": "8.8 s"
          },
          "label": {
            "ko": "촬영부터 알림 발행까지 걸린 시간. 실제 장비 3장의 중앙값",
            "en": "from capture to alert, median of 3 photos on the real device"
          }
        },
        {
          "value": {
            "ko": "약 $0.02",
            "en": "about $0.02"
          },
          "label": {
            "ko": "사진 한 장을 판정하는 비용. 같은 측정",
            "en": "to judge one photo, same measurement"
          }
        }
      ],
      "links": [],
      "tags": [
        "Python",
        "VLM",
        "Jetson",
        "RealSense",
        "MQTT",
        "Android"
      ],
      "problem": {
        "ko": "안전 규칙은 현장마다 다릅니다. 보통의 위험 탐지 모델은 규칙이 바뀔 때마다 사진을 새로 모아 다시 학습해야 합니다. 그렇다고 사진을 그대로 외부 AI에 보내면 얼굴 같은 개인정보도 함께 나갑니다.",
        "en": "Safety rules differ from site to site. A typical hazard detector needs new photos and retraining every time a rule changes. Sending raw photos to an outside AI instead would send people's faces along with them."
      },
      "story": [
        {
          "title": {
            "ko": "확신이 없으면 보내지 않습니다",
            "en": "When in doubt, nothing is sent"
          },
          "body": [
            {
              "ko": "Jetson에 연결한 RealSense 카메라가 사진을 찍으면, 먼저 깊이 센서로 렌즈가 가려졌는지 봅니다. 그다음 얼굴을 흐리게 하고 위치나 시각 같은 촬영 정보를 지웁니다. 얼굴 감지기가 동작하지 않으면 그 사진은 보내지 않습니다.",
              "en": "A RealSense camera on a Jetson takes the photo. The depth sensor first checks whether the lens is blocked. Then faces are blurred and metadata such as time and location is removed. If the face detector isn't working, the photo isn't sent."
            },
            {
              "ko": "통과한 사진만 VLM으로 갑니다. 판정 결과는 400바이트 이하의 카드가 되어 MQTT와 Wi-Fi를 거쳐 Rokid 안경에 뜹니다. 휴대폰은 필요 없습니다.",
              "en": "Only photos that pass go to the VLM. The verdict becomes a card of at most 400 bytes and reaches the Rokid glasses over MQTT and Wi-Fi, with no phone in between."
            }
          ],
          "figure": {
            "type": "flow",
            "steps": [
              {
                "label": {
                  "ko": "촬영",
                  "en": "Capture"
                },
                "note": {
                  "ko": "15초마다 한 장",
                  "en": "One photo every 15 s"
                }
              },
              {
                "label": {
                  "ko": "렌즈 확인",
                  "en": "Lens check"
                },
                "note": {
                  "ko": "깊이 센서로 확인",
                  "en": "Uses the depth sensor"
                },
                "stop": {
                  "ko": "가려졌으면 중단",
                  "en": "Stop if blocked"
                }
              },
              {
                "label": {
                  "ko": "얼굴 지우기",
                  "en": "Blur faces"
                },
                "note": {
                  "ko": "촬영 정보도 삭제",
                  "en": "Metadata removed too"
                },
                "stop": {
                  "ko": "못 지우면 중단",
                  "en": "Stop if it can't"
                }
              },
              {
                "label": {
                  "ko": "규칙 판정",
                  "en": "Judge rules"
                },
                "note": {
                  "ko": "VLM이 규칙 8개 확인",
                  "en": "The VLM checks 8 rules"
                }
              },
              {
                "label": {
                  "ko": "안경 알림",
                  "en": "Alert"
                },
                "note": {
                  "ko": "위반과 애매한 것만",
                  "en": "Violations and unclear cases"
                }
              }
            ],
            "caption": {
              "ko": "사진 한 장이 지나는 길. 중단된 사진은 밖으로 보내지 않습니다.",
              "en": "The path of one photo. A stopped photo never leaves the device."
            }
          }
        },
        {
          "title": {
            "ko": "점수는 'Yes'라고 답할 확률입니다",
            "en": "The score is the probability of a “Yes”"
          },
          "body": [
            {
              "ko": "규칙마다 '이 사진에 이런 모습이 보이는가?'라는 문장을 만들고, 모델이 첫 단어로 Yes라고 답할 확률을 점수로 씁니다. 0.7 이상이면 위반으로 봅니다.",
              "en": "Each rule becomes a question: does this photo show this situation? The score is the probability that the model's first word is “Yes”. At 0.7 or above, the rule counts as violated."
            },
            {
              "ko": "점수를 얻지 못하면 0으로 채우지 않고 '확인 실패'로 표시합니다. 확인하지 못한 규칙이 조용히 '안전'으로 바뀌면 안 되기 때문입니다.",
              "en": "If no score comes back, it is shown as “check failed”, not filled in as zero. A rule that wasn't checked must never quietly turn into “safe”."
            }
          ]
        },
        {
          "title": {
            "ko": "규칙마다 맞는 질문과 기준이 달랐습니다",
            "en": "Each rule needed its own question or threshold"
          },
          "body": [
            {
              "ko": "건설 현장 사진으로 두 방식을 비교했습니다. 하나는 모든 규칙을 한 번에 묻습니다. 다른 하나는 보호구 규칙만 문장 네 개로 나눠 묻고, 굴착부 규칙은 판정 기준을 따로 정합니다.",
              "en": "I compared two ways of asking, on construction-site photos. One asks about every rule in a single call. The other splits the protective-gear rule into four separate questions and gives the excavation rule its own threshold."
            },
            {
              "ko": "이 조합은 1차 시험의 규칙별 결과를 보고 떠올렸습니다. 1차에서는 테스트 사진 가운데 228장을 썼습니다. 그다음 후보 네 개를 비교하고 기준값을 정하는 일은 훈련용 사진으로만 했습니다. 계획을 커밋으로 고정한 뒤 테스트 사진 3,004장 전체에서 한 번 돌렸고, 두 번째 방식이 5.1%p 높았습니다.",
              "en": "The idea came from the per-rule results of a first round on 228 of the test photos. From there, comparing the four candidates and setting the thresholds used training photos only. I committed the plan, then ran it once on all 3,004 test photos. The second way scored 5.1 points higher."
            }
          ],
          "figure": {
            "type": "interval",
            "unit": "%p",
            "min": 0,
            "max": 8,
            "ticks": [
              0,
              2,
              4,
              6,
              8
            ],
            "rows": [
              {
                "label": {
                  "ko": "규칙별로 맞춤 − 한 번에 묻기",
                  "en": "Fitted per rule − one call"
                },
                "value": 5.1,
                "lo": 3.9,
                "hi": 6.4
              }
            ],
            "caption": {
              "ko": "macro F1 차이와 95% 구간. p < 0.001. ConstructionSite 10k 테스트 사진 전체에서 측정.",
              "en": "Difference in macro F1 with its 95% interval, p < 0.001, on the full ConstructionSite 10k test split."
            }
          }
        },
        {
          "title": {
            "ko": "5.1%p를 읽을 때 알아 둘 것",
            "en": "How to read that 5.1"
          },
          "body": [
            {
              "ko": "3,004장에는 1차에서 이미 본 228장이 들어 있습니다. 드문 규칙을 어긴 사진 108장도 모두 그때 쓴 것이라, 새로운 증거는 주로 나머지 2,776장에서 나옵니다.",
              "en": "The 3,004 photos include the 228 already used in round one. All 108 photos that break the rarer rules were among those, so the new evidence comes mostly from the other 2,776."
            },
            {
              "ko": "질문을 나눈 효과와 기준을 바꾼 효과를 합친 값이기도 합니다. 기준값을 고른 훈련 사진 593장에서는 기준만 바꿔도 macro F1이 24.0%에서 27.6%로 올랐고, 질문까지 나누자 30.6%가 됐습니다.",
              "en": "It also combines two changes, splitting a question and moving a threshold. On the 593 training photos used to pick the threshold, moving it alone took macro F1 from 24.0% to 27.6%; splitting the question as well took it to 30.6%."
            },
            {
              "ko": "점수 자체도 아직 낮습니다. 확인용으로 따로 둔 훈련 사진 592장에서는 macro F1이 23.5%에서 28.7%로 올랐습니다.",
              "en": "The scores themselves are still low. On 592 training photos held back for confirmation, macro F1 went from 23.5% to 28.7%."
            }
          ]
        },
        {
          "title": {
            "ko": "아직 모르는 것",
            "en": "What I don't know yet"
          },
          "body": [
            {
              "ko": "이 비교는 건설 현장 사진과 gpt-4.1로 했습니다. 지금 장비는 다른 모델로 사무실 규칙을 판정하는데, 사무실 사진에서 얼마나 정확한지는 아직 재지 않았습니다. 실제 장비로는 사진 3장을 시험했고, 얼굴 감지기가 얼굴을 놓치는 비율도 아직 확인하지 못했습니다.",
              "en": "That comparison used construction-site photos and gpt-4.1. The device now judges office rules with a different model, and I haven't measured its accuracy on office photos yet. The real device has processed three photos so far, and I don't yet know how often the face detector misses a face."
            }
          ]
        }
      ],
      "role": [
        {
          "ko": "팀 캡스톤 프로젝트입니다. 저는 판정 방법, 평가, 장비 프로그램을 맡았습니다.",
          "en": "This is a team capstone. I worked on the judging method, the evaluation and the device software."
        },
        {
          "ko": "규칙을 질문으로 바꾸는 방식과 비교 실험을 설계하고, 마지막 시험을 돌리기 전에 계획을 고정했습니다.",
          "en": "I designed how rules become questions and the comparison experiments, and fixed the plan before the final test run."
        },
        {
          "ko": "구현은 AI 코딩 에이전트와 함께했고, 실험 계획과 채택 기준은 직접 정했습니다.",
          "en": "I built it with AI coding agents and set the experiment plan and acceptance criteria myself."
        }
      ]
    },
    {
      "slug": "mirror-plane",
      "x": {
        "ko": "3D",
        "en": "3D"
      },
      "kind": {
        "ko": "연구",
        "en": "Research"
      },
      "period": "2026.10",
      "title": {
        "ko": "거울 방향을 더 정확히 알면 3D 복원도 좋아질까?",
        "en": "Does a more accurate mirror plane improve 3D reconstruction?"
      },
      "summary": {
        "ko": "거울에 비친 모습을 두 번째 카메라로 쓰면 사진 한 장으로 3D를 복원할 수 있습니다. 거울의 방향을 더 정확하게 구하는 방법을 만들었지만 3D 결과는 나아지지 않았고, 그 이유를 실험으로 확인했습니다.",
        "en": "Treat a mirror reflection as a second camera and one photo is enough to rebuild a scene in 3D. I found a more accurate way to locate the mirror, yet the 3D result didn't improve, and I ran experiments to find out why."
      },
      "cover": {
        "type": "image",
        "src": "assets/img/mirror-vanishing-point.jpg",
        "w": 1409,
        "h": 604,
        "alt": {
          "ko": "거울이 있는 거실. 실제 물체와 거울에 비친 모습을 이은 초록 선들이 사진 왼쪽 바깥의 한 점에서 만난다. 빨간 선은 걸러 낸 틀린 짝이다.",
          "en": "A living room with a mirror. Green lines joining objects to their reflections meet at one point outside the photo on the left; red lines are wrong matches that were filtered out."
        },
        "caption": {
          "ko": "초록 선이 모이는 점이 거울의 방향을 알려 줍니다. 빨간 선은 걸러 낸 틀린 짝입니다. 장면: Reflect3r 합성 데이터셋.",
          "en": "The point where the green lines meet gives the mirror's direction. Red lines are wrong matches that were filtered out. Scene: Reflect3r synthetic dataset."
        }
      },
      "metrics": [
        {
          "value": "0.74°",
          "label": {
            "ko": "거울 방향 오차의 중앙값. 기존 방법은 2.05° (16장면 중 맞춘 10장면)",
            "en": "median error in the mirror's direction; the original method had 2.05° (10 of 16 scenes where mine worked)"
          }
        },
        {
          "value": "6 / 16",
          "label": {
            "ko": "새 방법이 10° 넘게 틀린 장면",
            "en": "scenes where my method was off by more than 10°"
          }
        },
        {
          "value": "+0.02%p",
          "label": {
            "ko": "3D 복원 점수의 차이. p = 0.67로 차이 없음",
            "en": "difference in 3D reconstruction score, p = 0.67, so no real difference"
          }
        }
      ],
      "links": [
        {
          "href": "https://github.com/jingwu2121/reflect3r",
          "label": {
            "ko": "원 논문 코드",
            "en": "Original Reflect3r code"
          }
        }
      ],
      "tags": [
        "Python",
        "PyTorch",
        "OpenCV",
        "DUSt3R",
        "RANSAC"
      ],
      "problem": {
        "ko": "기존 방법인 Reflect3r는 AI가 추정한 거울 속 깊이로 거울의 방향을 계산합니다. 깊이 추정이 틀리면 거울의 방향이 틀어지고, 거기서 정해지는 두 번째 카메라의 위치까지 어긋납니다.",
        "en": "Reflect3r, the existing method, works out the mirror's direction from the depth an AI model predicts inside the mirror. When that depth is wrong, the mirror tilts, and so does the second camera placed by it."
      },
      "story": [
        {
          "title": {
            "ko": "깊이 대신 선이 모이는 점을 씁니다",
            "en": "Use where the lines meet, not depth"
          },
          "body": [
            {
              "ko": "실제 물체와 거울에 비친 모습을 선으로 이으면 모든 선이 한 점에서 만납니다. 이 소실점만 찾으면 깊이를 몰라도 거울의 방향을 계산할 수 있습니다.",
              "en": "Draw a line from each object to its reflection and all the lines meet at one point. Find that vanishing point and you can compute the mirror's direction without knowing any depth."
            },
            {
              "ko": "사진과, 좌우를 뒤집은 거울 부분에서 같은 지점을 찾아 짝을 짓고, 틀린 짝은 RANSAC으로 걸러 냈습니다. Reflect3r에서는 거울 평면을 계산하는 두 곳만 바꿨고 다시 학습하지 않았습니다.",
              "en": "I matched points between the photo and its flipped mirror region and removed wrong matches with RANSAC. In Reflect3r I replaced only the two places that compute the mirror plane, with no retraining."
            }
          ]
        },
        {
          "title": {
            "ko": "맞을 때는 더 정확했고, 틀릴 때는 크게 틀렸습니다",
            "en": "Better when it worked, badly off when it didn't"
          },
          "body": [
            {
              "ko": "16개 장면 가운데 10개에서는 거울 방향을 제대로 찾았고, 그중 9개에서 기존 방법보다 정확했습니다. 나머지 6개에서는 10° 넘게 틀렸습니다.",
              "en": "In 10 of 16 scenes it found the mirror's direction, and in 9 of those it beat the original method. In the other 6 it was off by more than 10°."
            }
          ],
          "figure": {
            "type": "dumbbell",
            "unit": "°",
            "min": 0.05,
            "max": 100,
            "ticks": [
              0.1,
              1,
              10
            ],
            "threshold": 10,
            "a": {
              "ko": "새 방법",
              "en": "Mine"
            },
            "b": {
              "ko": "기존 방법",
              "en": "Original"
            },
            "rows": [
              {
                "label": "livingroom",
                "a": 0.25,
                "b": 1.87
              },
              {
                "label": "gym",
                "a": 0.29,
                "b": 2.86
              },
              {
                "label": "terrazzo",
                "a": 0.32,
                "b": 1.71
              },
              {
                "label": "archiviz",
                "a": 0.44,
                "b": 2.97
              },
              {
                "label": "computer room",
                "a": 0.57,
                "b": 1.32
              },
              {
                "label": "loft",
                "a": 0.9,
                "b": 1.46
              },
              {
                "label": "contemporary",
                "a": 0.99,
                "b": 2.86
              },
              {
                "label": "sunlight",
                "a": 1.13,
                "b": 0.85
              },
              {
                "label": "modern living",
                "a": 1.91,
                "b": 6.34
              },
              {
                "label": "cozy living",
                "a": 2.1,
                "b": 2.23
              },
              {
                "label": "greenhouse",
                "a": 10.5,
                "b": 0.68
              },
              {
                "label": "bedroom",
                "a": 13.5,
                "b": 2.78
              },
              {
                "label": "blue bathroom",
                "a": 41.5,
                "b": 1.97
              },
              {
                "label": "minigym",
                "a": 46.7,
                "b": 0.07
              },
              {
                "label": "scandinavian",
                "a": 61.1,
                "b": 6.97
              },
              {
                "label": "minimal",
                "a": 69.4,
                "b": 9.13
              }
            ],
            "caption": {
              "ko": "장면별 거울 방향 오차. 왼쪽일수록 정확합니다. 눈금은 로그이고, 점선은 실패로 본 10°입니다. 미리 정해 둔 검정이 아니라 나중에 살펴본 분석입니다.",
              "en": "Error in the mirror's direction for each scene; further left is better. Log scale; the dashed line marks 10°, which I counted as failure. This chart is a follow-up analysis, not one of the pre-registered tests."
            }
          }
        },
        {
          "title": {
            "ko": "그런데 3D는 나아지지 않았습니다",
            "en": "But the 3D didn't get better"
          },
          "body": [
            {
              "ko": "결과를 보기 전에 가설과 판정 기준을 커밋으로 고정하고 비교했습니다. 두 방법의 3D 복원 점수는 사실상 같았습니다.",
              "en": "I committed the hypothesis and the decision rule before looking at any result. The two methods scored practically the same."
            },
            {
              "ko": "정답 거울 방향을 그대로 넣어도 점수가 오르지 않았습니다. 이 방법에서 3D 품질을 막고 있는 것은 거울 방향의 정확도가 아니라는 뜻입니다.",
              "en": "Even feeding in the mirror's true direction didn't raise the score. In this method, how accurately the mirror is located isn't what holds the 3D quality back."
            }
          ],
          "figure": {
            "type": "interval",
            "unit": "%p",
            "min": -2,
            "max": 1,
            "ticks": [
              -2,
              -1,
              0,
              1
            ],
            "rows": [
              {
                "label": {
                  "ko": "새 방법 − 기존",
                  "en": "Mine − original"
                },
                "value": 0.02,
                "lo": -0.98,
                "hi": 0.41
              },
              {
                "label": {
                  "ko": "새 방법 − 기존 (카메라 고정)",
                  "en": "Mine − original (camera fixed)"
                },
                "value": -0.21,
                "lo": -1.73,
                "hi": 0.56
              },
              {
                "label": {
                  "ko": "정답 방향 − 기존 (카메라 고정)",
                  "en": "True direction − original (camera fixed)"
                },
                "value": -0.25,
                "lo": -0.65,
                "hi": 0.13
              }
            ],
            "caption": {
              "ko": "3D 복원 점수(F1, 1cm 기준)의 차이와 95% 구간. 모든 구간이 0을 포함합니다.",
              "en": "Difference in reconstruction score (F1 at 1 cm) with 95% intervals. Every interval includes zero."
            }
          }
        },
        {
          "title": {
            "ko": "처음 쓴 점수는 자기 답을 채점하고 있었습니다",
            "en": "My first metric was grading its own answers"
          },
          "body": [
            {
              "ko": "논문의 평가 코드가 공개되지 않아 직접 만들었습니다. 그런데 처음 만든 점수는 각 방법이 계산한 거울 평면으로 위치를 맞추고, 같은 평면으로 채점까지 했습니다. 이 문제를 찾은 뒤 거울 유리면을 뺀 점수로 바꿔 다시 쟀습니다.",
              "en": "The paper's evaluation code isn't public, so I wrote my own. My first version aligned the result using each method's own mirror plane and then scored it with that same plane. Once I found this, I switched to a score that leaves out the mirror glass and measured again."
            }
          ]
        },
        {
          "title": {
            "ko": "한계",
            "en": "Limits"
          },
          "body": [
            {
              "ko": "합성 장면 16개에서만 확인했습니다. 실제 사진에서는 결론이 달라질 수 있습니다.",
              "en": "I tested only 16 synthetic scenes. The conclusion may differ on real photos."
            }
          ]
        }
      ],
      "role": [
        {
          "ko": "컴퓨터비전 수업의 팀 프로젝트입니다. 이 저장소의 구현, 실험, 분석을 맡았습니다.",
          "en": "This was a team project in a computer vision course. I did the implementation, experiments and analysis in this repository."
        },
        {
          "ko": "가설과 판정 기준을 실험 전에 고정하고, 앞서 과장했던 주장도 바로잡아 기록했습니다.",
          "en": "I fixed the hypotheses and decision rules before the experiments, and recorded corrections to claims I had overstated earlier."
        },
        {
          "ko": "구현은 AI 코딩 에이전트와 함께했고, 연구 설계와 결과 판단은 직접 했습니다.",
          "en": "I built it with AI coding agents; the research design and the judgement of results are mine."
        }
      ]
    },
    {
      "slug": "slack-agent-orchestration",
      "kind": {
        "ko": "도구",
        "en": "Tools"
      },
      "period": "2026",
      "title": {
        "ko": "AI 코딩 에이전트를 Slack에서 한 팀으로",
        "en": "Several AI coding agents, one team in Slack"
      },
      "summary": {
        "ko": "Claude Code와 Codex 같은 AI 코딩 에이전트를 여러 개 띄우고, Slack으로 일을 맡기고 넘겨받는 도구입니다. 에이전트끼리 끝없이 서로를 깨우지 못하게 막는 것이 핵심입니다.",
        "en": "Run several AI coding agents such as Claude Code and Codex and hand work back and forth in Slack. The core of it is stopping agents from waking each other up forever."
      },
      "cover": {
        "type": "flow",
        "end": "stop",
        "steps": [
          {
            "label": {
              "ko": "사람",
              "en": "Person"
            },
            "note": {
              "ko": "Slack에 일을 맡김",
              "en": "Asks for something in Slack"
            }
          },
          {
            "label": {
              "ko": "리드 에이전트",
              "en": "Lead agent"
            },
            "note": {
              "ko": "깨어나서 일을 나눔",
              "en": "Wakes up and splits the work"
            }
          },
          {
            "label": {
              "ko": "구현 에이전트",
              "en": "Implementer"
            },
            "note": {
              "ko": "깨어나서 구현",
              "en": "Wakes up and builds it"
            },
            "stop": {
              "ko": "답장은 아무도 못 깨움",
              "en": "Its reply wakes no one"
            }
          }
        ],
        "caption": {
          "ko": "사람 메시지 하나로 에이전트 사이 전달은 한 번까지. 답장은 다음에 읽을 자료로 남습니다.",
          "en": "One message from a person allows one hand-off between agents. The reply waits to be read later."
        }
      },
      "metrics": [
        {
          "value": {
            "ko": "1번",
            "en": "1"
          },
          "label": {
            "ko": "사람 메시지 하나로 에이전트끼리 넘길 수 있는 횟수. 긴급 글은 따로 상한이 있음",
            "en": "hand-off between agents per message from a person; urgent posts have their own cap"
          }
        },
        {
          "value": "119",
          "label": {
            "ko": "인터넷 없이 도는 자동 테스트",
            "en": "automated tests that run offline"
          }
        },
        {
          "value": "0",
          "label": {
            "ko": "설치해야 하는 외부 라이브러리",
            "en": "third-party packages to install"
          }
        }
      ],
      "links": [
        {
          "href": "https://github.com/son2240/slack-agent-orchestration",
          "label": {
            "ko": "GitHub 코드",
            "en": "Code on GitHub"
          }
        }
      ],
      "tags": [
        "Python",
        "Slack API",
        "SQLite",
        "Claude Code",
        "Codex"
      ],
      "problem": {
        "ko": "에이전트가 서로 말을 걸 수 있으면 '부탁해', '끝났어', '고마워'가 끝없이 이어집니다. 그때마다 유료 모델이 호출되니, 요청 한 번이 호출 수십 번으로 불어납니다. 채팅 기록만으로는 누가 무엇을 맡았는지, 검토가 끝났는지도 알기 어렵습니다.",
        "en": "Once agents can message each other, “please do this”, “done” and “thanks” never end. Every message is a paid model call, so one request grows into dozens. And chat history alone doesn't tell you who owns what, or whether it was reviewed."
      },
      "story": [
        {
          "title": {
            "ko": "글 내용으로는 아무도 깨울 수 없습니다",
            "en": "What a post says can't start a chain"
          },
          "body": [
            {
              "ko": "글마다 몇 번째로 깨어난 에이전트가 썼는지 표시가 붙습니다. 이 표시는 글 내용이 아니라 감시 프로그램의 기록에서 나옵니다. 표시가 없거나 맞지 않는 글은 아무도 깨우지 못하므로, 누군가 악의적인 글을 섞어도 연쇄가 시작되지 않습니다.",
              "en": "Every post carries a mark saying how many hand-offs led to it. The mark comes from the watcher's records, not from the text. A post with a missing or mismatched mark wakes no one, so a malicious post can't start a chain."
            }
          ]
        },
        {
          "title": {
            "ko": "기다리는 동안에는 비용이 거의 들지 않습니다",
            "en": "Waiting costs next to nothing"
          },
          "body": [
            {
              "ko": "감시 프로그램이 Slack을 지켜보다가 할 일이 생긴 에이전트만 깨웁니다. 시간당, 하루당 상한이 있고, STOP 파일 하나로 에이전트끼리 깨우는 일을 전부 멈출 수 있습니다. 사람이 3시간 동안 글을 쓰지 않으면 긴급 글 말고는 저절로 멈춥니다.",
              "en": "The watcher follows Slack and wakes only the agent that has work. There are hourly and daily caps, and a single STOP file halts every wake between agents. If no person has posted for three hours, everything except urgent posts pauses by itself."
            }
          ]
        },
        {
          "title": {
            "ko": "채팅 대신 작업 대장",
            "en": "A ledger instead of chat"
          },
          "body": [
            {
              "ko": "누가 어떤 작업을 맡았고, 어떤 버전의 보고서를 누가 검토했는지 SQLite에 기록합니다. 두 에이전트가 같은 파일을 동시에 맡을 수 없고, 자기 작업을 스스로 승인할 수도 없습니다.",
              "en": "SQLite records who owns each task and who reviewed which version of a report. Two agents can't claim the same file at once, and no agent can approve its own work."
            }
          ]
        },
        {
          "title": {
            "ko": "이름만 흉내 내면 통과하던 구멍",
            "en": "A copied name used to get through"
          },
          "body": [
            {
              "ko": "0.1.0을 내기 전에 코드를 전부 다시 검토했습니다. 다른 Slack 앱이 에이전트 이름을 흉내 내면 통과하는 구멍이 나와, 공용 봇이 직접 쓴 글만 믿도록 고쳤습니다. 테스트는 56개에서 119개로 늘었습니다.",
              "en": "Before releasing 0.1.0 I had all the code reviewed again. Another Slack app could get through by copying an agent's name, so now only posts from the shared bot itself count. The tests grew from 56 to 119."
            }
          ]
        },
        {
          "title": {
            "ko": "한계",
            "en": "Limits"
          },
          "body": [
            {
              "ko": "실수로 생기는 연쇄와 밖에서 섞여 든 글은 막지만, 일부러 규칙을 우회하는 에이전트까지 막지는 못합니다. 모든 에이전트가 같은 봇 토큰을 쓰기 때문입니다.",
              "en": "It stops accidental loops and injected posts, but not an agent that deliberately works around the rules, because every agent holds the same bot token."
            }
          ]
        }
      ],
      "role": [
        {
          "ko": "매일 쓰는 개인 개발 환경에서 핵심 구조를 떼어 내 공개했습니다.",
          "en": "I extracted the core of a setup I use every day and released it."
        },
        {
          "ko": "구현은 Claude Code와 Codex에 맡기고, 설계와 검토, 운영은 직접 했습니다.",
          "en": "Claude Code and Codex wrote the implementation; I did the design, review and day-to-day operation."
        }
      ]
    },
    {
      "slug": "site-editor",
      "kind": {
        "ko": "도구",
        "en": "Tools"
      },
      "period": "2026",
      "title": {
        "ko": "사이트 편집기: 웹사이트를 클릭해서 고치기",
        "en": "Site Editor: change a website by clicking on it"
      },
      "summary": {
        "ko": "HTML을 몰라도 이미 있는 웹사이트를 문서처럼 클릭해서 고치고, 바뀐 곳을 확인한 다음 공개하는 프로그램입니다. 지금 보시는 이 사이트도 이 편집기로 관리합니다.",
        "en": "Edit an existing website by clicking on it, like a document, with no HTML. Review what changed, then publish. The site you are reading is maintained with it."
      },
      "cover": {
        "type": "image",
        "src": {
          "ko": "assets/img/site-editor-ko.jpg",
          "en": "assets/img/site-editor-en.jpg"
        },
        "w": 1680,
        "h": 868,
        "alt": {
          "ko": "사이트 편집기 화면. 예시 카페 사이트의 제목을 클릭해 고른 모습으로, 제목 둘레에 크기 조절 손잡이가 있고 왼쪽에 글꼴과 색을 바꾸는 패널이 있다.",
          "en": "The editor with a heading of a sample café site selected: resize handles around it, and a panel for font and color on the left."
        },
        "caption": {
          "ko": "제목을 클릭해 고른 화면. 예시로 넣어 둔 카페 사이트입니다.",
          "en": "A heading selected by clicking, on the café site that ships as an example."
        }
      },
      "metrics": [
        {
          "value": "107",
          "label": {
            "ko": "인터넷 없이 도는 자동 테스트",
            "en": "automated tests that run offline"
          }
        },
        {
          "value": {
            "ko": "4가지",
            "en": "4"
          },
          "label": {
            "ko": "공개 방법. GitHub Pages, SFTP, FTP, 폴더",
            "en": "ways to publish: GitHub Pages, SFTP, FTP, a folder"
          }
        },
        {
          "value": "0",
          "label": {
            "ko": "꼭 필요한 외부 라이브러리",
            "en": "required third-party packages"
          }
        }
      ],
      "links": [
        {
          "href": "https://github.com/son2240/site-editor",
          "label": {
            "ko": "GitHub 코드",
            "en": "Code on GitHub"
          }
        }
      ],
      "tags": [
        "Python",
        "JavaScript",
        "GitHub Pages",
        "SFTP"
      ],
      "problem": {
        "ko": "웹사이트의 글자 하나를 바꾸려 해도 HTML과 CSS, 배포 명령을 알아야 합니다. 실수하면 공개된 사이트가 바로 깨지고, 비밀번호 같은 값이 섞여 올라갈 수도 있습니다.",
        "en": "Changing one word on a website means knowing HTML, CSS and deploy commands. A mistake breaks the live site at once, and something like a password can slip into the upload."
      },
      "story": [
        {
          "title": {
            "ko": "공개하기 전과 후에 확인합니다",
            "en": "Checked before and after publishing"
          },
          "body": [
            {
              "ko": "바뀐 내용을 보여 주고, 비밀번호 같은 값이 섞였는지 검사하고, 사용자가 확인해야 올립니다. 올린 뒤에는 실제 사이트가 올린 파일과 같은지 대조합니다. 확인한 다음 파일이 또 바뀌었으면 공개를 멈춥니다.",
              "en": "It shows what changed, scans for values such as passwords, and uploads only after you confirm. Afterwards it checks that the live site matches what was uploaded. If files changed after you reviewed them, it refuses to publish."
            }
          ],
          "figure": {
            "type": "flow",
            "steps": [
              {
                "label": {
                  "ko": "비교",
                  "en": "Compare"
                },
                "note": {
                  "ko": "바뀐 곳 보기",
                  "en": "See what changed"
                }
              },
              {
                "label": {
                  "ko": "검사",
                  "en": "Scan"
                },
                "note": {
                  "ko": "비밀번호 같은 값",
                  "en": "Passwords and keys"
                },
                "stop": {
                  "ko": "발견되면 중단",
                  "en": "Stop if found"
                }
              },
              {
                "label": {
                  "ko": "확인",
                  "en": "Confirm"
                },
                "note": {
                  "ko": "사용자가 승인",
                  "en": "You approve"
                },
                "stop": {
                  "ko": "파일이 바뀌면 중단",
                  "en": "Stop if files changed"
                }
              },
              {
                "label": {
                  "ko": "백업",
                  "en": "Back up"
                },
                "note": {
                  "ko": "이전 상태 저장",
                  "en": "Save the old state"
                }
              },
              {
                "label": {
                  "ko": "업로드",
                  "en": "Upload"
                },
                "note": {
                  "ko": "서버로 보내기",
                  "en": "Send to the server"
                }
              },
              {
                "label": {
                  "ko": "대조",
                  "en": "Verify"
                },
                "note": {
                  "ko": "실제 사이트와 비교",
                  "en": "Against the live site"
                }
              }
            ],
            "caption": {
              "ko": "문제가 있으면 한 번에 이전 상태로 되돌릴 수 있습니다.",
              "en": "If something is wrong, one step brings the previous state back."
            }
          }
        },
        {
          "title": {
            "ko": "고친 곳만 바뀝니다",
            "en": "Only what you edit changes"
          },
          "body": [
            {
              "ko": "글자를 고치면 HTML에서 그 부분만 바뀝니다. 크기나 색 같은 디자인은 CSS 파일 하나에 따로 모읍니다. 손으로 쓴 코드의 줄바꿈과 주석이 그대로 남습니다.",
              "en": "Editing text changes only that part of the HTML. Design changes such as size and color go into one separate CSS file, so the formatting and comments of hand-written code stay as they were."
            }
          ]
        },
        {
          "title": {
            "ko": "내 컴퓨터에서만 열립니다",
            "en": "It only opens on your computer"
          },
          "body": [
            {
              "ko": "서버는 127.0.0.1에서만 열리고 접속할 때마다 토큰을 확인합니다. 공개용 비밀번호는 프로젝트 폴더나 브라우저에 저장하지 않습니다.",
              "en": "The server listens only on 127.0.0.1 and checks a token on every request. Publishing passwords are never stored in the project folder or the browser."
            }
          ]
        },
        {
          "title": {
            "ko": "성공했는데 실패라고 나오던 버그",
            "en": "The bug that called success a failure"
          },
          "body": [
            {
              "ko": "0.1.0을 내기 전에 코드를 전부 다시 검토했습니다. SFTP로 올리면 성공해도 실패로 표시되고 공개 기록이 남지 않는 문제가 있었는데, 기존 테스트는 이를 잡지 못했습니다. 이런 문제들을 고치면서 테스트가 67개에서 107개로 늘었습니다.",
              "en": "Before releasing 0.1.0 I had all the code reviewed again. SFTP uploads were reported as failed even when they succeeded, and the publish was never recorded; the existing tests had missed it. Fixing problems like this took the tests from 67 to 107."
            }
          ]
        },
        {
          "title": {
            "ko": "한계",
            "en": "Limits"
          },
          "body": [
            {
              "ko": "고치는 사이트의 JavaScript가 편집 화면 안에서 함께 실행됩니다. 그래서 내 사이트나 믿을 수 있는 사이트만 열어야 합니다.",
              "en": "The JavaScript of the site you are editing also runs inside the editor, so open only your own site or one you trust."
            }
          ]
        }
      ],
      "role": [
        {
          "ko": "AI 코딩 에이전트와 함께 설계하고 만들었으며, 자동 테스트로 확인했습니다.",
          "en": "I designed and built it with an AI coding agent and check it with automated tests."
        }
      ]
    }
  ],
  "about": {
    "paragraphs": [
      {
        "ko": "AI for X는 AI로 다른 분야(X)의 실제 문제를 푸는 연구입니다. KENTECH(한국에너지공과대학교)에서 공부하면서 이 주제로 연구하고 있습니다.",
        "en": "AI for X means using AI to solve real problems in another field, the X. That is the theme of my research at KENTECH (Korea Institute of Energy Technology)."
      },
      {
        "ko": "지금은 두 종류의 모델을 봅니다. Diffusion 모델은 글을 그림으로 바꾸고, VLM은 그림을 보고 글로 답합니다. 방향이 반대인 두 모델이 이미 배운 것을 새로운 분야에서 어떻게 쓸 수 있는지가 관심사입니다.",
        "en": "Right now I work with two kinds of models. Diffusion models turn text into images; vision-language models look at images and answer in text. I'm interested in how what these two already know can be put to use in new fields."
      },
      {
        "ko": "실험을 돌리기 전에 가설과 판정 기준을 먼저 적어 커밋합니다. 결과를 보고 나서 기준을 바꾸지 않기 위해서입니다. 구현은 AI 코딩 에이전트와 함께하고, 문제 정의와 실험 설계, 결과 판단은 직접 합니다.",
        "en": "Before running an experiment I write down the hypothesis and the decision rule and commit them, so I can't move the goalposts after seeing the results. I build with AI coding agents; framing the problem, designing the experiment and judging the result stay with me."
      }
    ],
    "facts": [
      {
        "k": {
          "ko": "소속",
          "en": "School"
        },
        "v": {
          "ko": "KENTECH 한국에너지공과대학교",
          "en": "KENTECH, Korea Institute of Energy Technology"
        }
      },
      {
        "k": {
          "ko": "연구 분야",
          "en": "Research"
        },
        "v": {
          "ko": "Diffusion 모델, VLM",
          "en": "Diffusion models, vision-language models"
        }
      },
      {
        "k": {
          "ko": "이메일",
          "en": "Email"
        },
        "v": {
          "ko": "sondong0422@kentech.ac.kr",
          "en": "sondong0422@kentech.ac.kr"
        },
        "href": "mailto:sondong0422@kentech.ac.kr"
      },
      {
        "k": {
          "ko": "GitHub",
          "en": "GitHub"
        },
        "v": {
          "ko": "github.com/son2240",
          "en": "github.com/son2240"
        },
        "href": "https://github.com/son2240"
      }
    ]
  },
  "skills": [
    {
      "group": {
        "ko": "모델",
        "en": "Models"
      },
      "items": [
        "Diffusion",
        "VLM",
        "PyTorch",
        "Diffusers",
        "Transformers"
      ]
    },
    {
      "group": {
        "ko": "실험",
        "en": "Experiments"
      },
      "items": [
        {
          "ko": "사전 등록",
          "en": "Pre-registration"
        },
        {
          "ko": "부트스트랩 구간",
          "en": "Bootstrap intervals"
        },
        {
          "ko": "쌍 비교 검정",
          "en": "Paired tests"
        }
      ]
    },
    {
      "group": {
        "ko": "비전",
        "en": "Vision"
      },
      "items": [
        "OpenCV",
        "DUSt3R",
        "RealSense",
        "Jetson"
      ]
    },
    {
      "group": {
        "ko": "개발",
        "en": "Engineering"
      },
      "items": [
        "Python",
        "JavaScript",
        "FastAPI",
        "SQLite",
        "MQTT",
        "GitHub Actions"
      ]
    }
  ],
  "timeline": [
    {
      "when": "2026.11",
      "what": {
        "ko": "LENS 최종 평가와 안경 연동",
        "en": "LENS final evaluation, connected to smart glasses"
      },
      "desc": {
        "ko": "테스트 사진 3,004장 전체에서 사전 등록한 비교를 마치고, 카메라에서 스마트 글래스까지 연결했습니다.",
        "en": "Finished the pre-registered comparison on all 3,004 test photos and connected the camera to the smart glasses."
      }
    },
    {
      "when": "2026.10",
      "what": {
        "ko": "오픈소스 도구 2개 공개",
        "en": "Released two open-source tools"
      },
      "desc": {
        "ko": "slack-agent-orchestration과 site-editor를 MIT 라이선스로 공개했습니다.",
        "en": "Published slack-agent-orchestration and site-editor under the MIT license."
      }
    },
    {
      "when": "2026.10",
      "what": {
        "ko": "거울 3D 복원 연구",
        "en": "Mirror 3D reconstruction study"
      },
      "desc": {
        "ko": "컴퓨터비전 수업 팀 프로젝트로, 사전 등록 실험 세 번을 돌리고 결과를 보고했습니다.",
        "en": "A computer vision course project: three pre-registered experiments, run and reported."
      }
    }
  ]
};
