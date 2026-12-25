// =====================================================================
//  Site content. Edit it with the site editor (https://github.com/son2240/site-editor),
//  or by hand: it is plain JSON after `window.SITE =`.
//  Text is written as { "ko": "...", "en": "..." } for both languages.
//  Sections whose list is empty ([]) are hidden on the site.
// =====================================================================
window.SITE = {
  "notice": {
    "ko": "지금은 예시 · 실험용 사이트",
    "en": "For now, a sample site for testing"
  },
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
      "ko": "<strong>AI for X</strong> AI로 푸는 다른 분야의 문제",
      "en": "<strong>AI for X</strong> Using AI to solve problems in other fields"
    },
    "lead": {
      "ko": "이미지를 만드는 Diffusion 모델과 이미지를 보고 답하는 VLM을 KENTECH에서 연구. 지금까지 다룬 X는 현장 안전과 3D 복원.",
      "en": "Research at KENTECH on diffusion models, which generate images, and vision-language models, which look at images and answer in words. X so far: workplace safety and 3D reconstruction."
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
        "ko": "LENS: 안전 규칙 위반을 스마트 글래스로 알리는 AI",
        "en": "LENS: AI that flags safety violations on smart glasses"
      },
      "summary": {
        "ko": "별도 카메라가 15초마다 사진 한 장 촬영. 이미지를 보고 답하는 AI(VLM)가 안전 규칙마다 위반 여부를 확인하고, 어긴 것으로 보이는 규칙은 안경에 카드로 표시. 규칙이 바뀌어도 재학습 불필요.",
        "en": "A separate camera takes one photo every 15 seconds. An AI model that understands images (a vision-language model, or VLM) checks it against each safety rule, and a rule that looks broken appears as a card on the glasses. Changing a rule needs no retraining."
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
              "ko": "통로가 막혔을 때: 위치(사진을 나눈 칸 번호 B3), 거리, 할 일 표시",
              "en": "It says: walkway or exit blocked, floor hazard. Grid cell B3 of the photo, 2.1 m from the camera. Clear the objects and cables."
            }
          },
          {
            "idle": "? 렌즈 가림",
            "note": {
              "ko": "카메라 렌즈가 가려졌을 때: '위반 없음'으로 표시하지 않음",
              "en": "Camera lens covered: it says so instead of “no violations”."
            }
          }
        ],
        "caption": {
          "ko": "안경 화면 예시. 앱 코드대로 옮겨 그린 그림",
          "en": "Example screens, redrawn from the app's own code. The app's text is in Korean."
        }
      },
      "metrics": [
        {
          "value": {
            "ko": "+5.1%p",
            "en": "+5.1 points"
          },
          "label": {
            "ko": "규칙 네 개 중 두 개를 따로 조정해 오른 판정 점수(macro F1, 만점 100%). 건설 현장 사진 3,004장, 95% 신뢰구간 3.9–6.4%p",
            "en": "gain in detection score (macro F1, out of 100%) from tuning two of the four rules; 3,004 construction-site photos, 95% CI 3.9–6.4"
          }
        },
        {
          "value": {
            "ko": "8.8초",
            "en": "8.8 s"
          },
          "label": {
            "ko": "촬영부터 판정까지 걸린 시간. 실제 장비로 찍은 사진 3장의 중앙값",
            "en": "from capture to verdict, median of 3 photos taken by the real device"
          }
        },
        {
          "value": {
            "ko": "약 $0.02",
            "en": "about $0.02"
          },
          "label": {
            "ko": "사진 한 장을 판정하는 비용. 같은 사진 3장의 평균",
            "en": "to judge one photo, average of the same 3 photos"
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
      "problem": [
        {
          "ko": "안전 규칙은 현장마다 다름. 보통의 위험 탐지 모델은 규칙이 바뀔 때마다 사진 수집과 재학습 필요",
          "en": "Safety rules differ from site to site. A typical hazard detector needs new photos and retraining every time a rule changes."
        },
        {
          "ko": "사진을 그대로 외부 AI에 보내면 얼굴 같은 개인정보도 함께 전송",
          "en": "Sending raw photos to an outside AI also sends personal data such as people's faces."
        }
      ],
      "story": [
        {
          "title": {
            "ko": "얼굴 감지기가 멈추면 전송도 중단",
            "en": "No working face detector, no upload"
          },
          "body": [
            {
              "ko": "소형 컴퓨터 Jetson에 연결한 RealSense 카메라로 촬영. 렌즈가 가려졌는지 깊이 센서로 먼저 확인",
              "en": "A RealSense camera on a Jetson, a small computer, takes the photo. Its depth sensor first checks whether the lens is blocked."
            },
            {
              "ko": "얼굴은 흐리게, 위치나 시각 같은 촬영 정보는 삭제. 얼굴 감지기가 동작하지 않으면 그 사진은 전송하지 않음",
              "en": "Faces are blurred and metadata such as time and location is removed. If the face detector isn't working, the photo isn't sent."
            },
            {
              "ko": "감지기가 놓친 얼굴은 흐려지지 않은 채 나갈 수 있음",
              "en": "A face the detector misses can still go out unblurred."
            },
            {
              "ko": "판정 결과는 400바이트 이하의 카드. MQTT와 Wi-Fi로 Rokid 안경에 전송, 중간에 휴대폰 없음",
              "en": "The verdict is a card of at most 400 bytes, sent to the Rokid glasses over MQTT and Wi-Fi with no phone in between."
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
                  "ko": "얼굴 가리기",
                  "en": "Blur faces"
                },
                "note": {
                  "ko": "촬영 정보도 삭제",
                  "en": "Metadata removed too"
                },
                "stop": {
                  "ko": "감지기가 멈추면 중단",
                  "en": "Stop if the detector fails"
                }
              },
              {
                "label": {
                  "ko": "규칙 판정",
                  "en": "Judge rules"
                },
                "note": {
                  "ko": "VLM이 사무실 규칙 8개 확인",
                  "en": "The VLM checks 8 office rules"
                }
              },
              {
                "label": {
                  "ko": "안경 알림",
                  "en": "Alert"
                },
                "note": {
                  "ko": "위반, 애매함, 판정 실패",
                  "en": "Violation, unclear, check failed"
                }
              }
            ],
            "caption": {
              "ko": "사진 한 장이 지나는 길. 중단된 사진은 장비 밖으로 나가지 않음",
              "en": "The path of one photo. A stopped photo never leaves the device."
            }
          }
        },
        {
          "title": {
            "ko": "점수는 'Yes'라고 답할 확률",
            "en": "The score is the probability of a “Yes”"
          },
          "body": [
            {
              "ko": "규칙마다 '이 사진에 이런 모습이 보이는가?'라고 질문. 점수가 0.7 이상이면 위반",
              "en": "Each rule becomes a question: does this photo show this situation? At a score of 0.7 or above, the rule counts as violated."
            },
            {
              "ko": "규칙 8개 중 4개는 문장 하나씩 따로 질문, 나머지 4개는 한 번에 묶어 질문",
              "en": "Four of the 8 rules are asked one statement at a time; the other four are asked together in a single call."
            },
            {
              "ko": "규칙 3개는 위반이 의심되면 조건을 한 번 더 확인. 확실하지 않으면 위반 대신 '?'(애매함)로 표시",
              "en": "For three rules, a suspected violation triggers a follow-up question about a condition. If that isn't confirmed, the card shows “?” (unclear) instead of a violation."
            },
            {
              "ko": "점수를 얻지 못하면 0점이 아니라 '판정 실패'로 표시. 확인하지 못한 규칙이 '안전'으로 바뀌는 일 방지",
              "en": "A missing score is shown as “check failed”, not filled in as zero, so a rule that wasn't checked never turns into “safe”."
            }
          ]
        },
        {
          "title": {
            "ko": "두 규칙만 따로 조정해 점수 상승",
            "en": "Tuning two of the rules raised the score"
          },
          "body": [
            {
              "ko": "건설 현장 사진과 규칙 네 개(장비의 8개와 별개)로 두 방식 비교. 첫 번째는 네 규칙을 한 번에 묻기, 두 번째는 그중 두 규칙만 따로 조정",
              "en": "Two ways of asking, compared on construction-site photos and four rules (separate from the device's 8). The first asks all four in a single call; the second tunes two of them."
            },
            {
              "ko": "바꾼 내용: 보호구 규칙은 문장 네 개로 나눠 질문, 구덩이 가장자리 난간 규칙은 더 엄격한 판정 기준",
              "en": "The changes: the protective-gear rule is split into four separate questions, and the rule on guardrails at excavation edges gets a stricter threshold."
            },
            {
              "ko": "두 번째 방식의 조합과 시험할 기준값 네 개는 1차 시험(테스트 사진 228장)의 결과를 보고 정함. 그중 하나를 고르는 데는 훈련용 사진만 사용",
              "en": "The idea for the second way, and the four threshold values to try, came from the results of a first round on 228 of the test photos. Choosing among four candidate methods and those values used training photos only."
            },
            {
              "ko": "계획을 Git에 기록해 고정한 뒤 테스트 사진 3,004장 전체에서 한 번 실행. 두 번째 방식이 5.1%p 높음",
              "en": "I recorded the plan in Git, then ran the comparison once on all 3,004 test photos. The second way scored 5.1 points higher."
            },
            {
              "ko": "macro F1: 놓친 위반과 잘못된 경보를 함께 따진 규칙별 점수의 평균",
              "en": "Macro F1 scores each rule on both missed violations and false alarms, then averages the rules."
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
                  "ko": "두 번째 방식 − 첫 번째 방식",
                  "en": "Second way − first way"
                },
                "value": 5.1,
                "lo": 3.9,
                "hi": 6.4
              }
            ],
            "caption": {
              "ko": "macro F1 차이와 95% 신뢰구간, p < 0.001. ConstructionSite 10k 테스트 사진 전체에서 측정",
              "en": "Difference in macro F1 with its 95% interval, p < 0.001, on the full ConstructionSite 10k test split."
            }
          }
        },
        {
          "title": {
            "ko": "5.1%p를 읽을 때 주의할 점",
            "en": "Caveats on the 5.1-point gain"
          },
          "body": [
            {
              "ko": "3,004장에는 1차에서 이미 본 228장 포함. 드물게 어기는 세 규칙의 위반 사진 108장도 모두 그 228장 안에 있어, 새로운 증거는 주로 나머지 2,776장",
              "en": "The 3,004 photos include the 228 already used in round one. All 108 photos that break one of the three rarely broken rules were among those, so the new evidence comes mostly from the other 2,776."
            },
            {
              "ko": "5.1%p는 질문을 나눈 효과와 기준을 바꾼 효과의 합. 기준값을 고른 훈련 사진 593장에서 macro F1은 원래 방식 24.0%, 기준만 바꾸면 27.6%, 질문까지 나누면 30.6%",
              "en": "The gain combines two changes, splitting a question and moving a threshold. On the 593 training photos used to pick the threshold, moving it alone took macro F1 from 24.0% to 27.6%; splitting the question as well took it to 30.6%."
            },
            {
              "ko": "점수 자체는 아직 낮음. 확인용으로 따로 둔 훈련 사진 592장에서 macro F1 23.5% → 28.7%",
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
              "ko": "사무실 사진에서의 정확도. 위 비교는 gpt-4.1로 건설 현장 사진을 판정한 결과이고, 지금 장비는 다른 모델로 사무실 규칙을 판정",
              "en": "Accuracy on office photos. The comparison above used construction-site photos and gpt-4.1; the device now judges office rules with a different model."
            },
            {
              "ko": "위반 사진을 만났을 때의 시간과 비용. 실제 장비로 판정한 사진은 3장이고 모두 '보이는 위반 없음'. 위반이 의심되면 질문이 늘어 더 들 수 있음",
              "en": "Time and cost on a photo with a violation. The real device has judged three photos so far and found no visible violation in any of them; a suspected violation triggers extra questions, so it can take longer and cost more."
            },
            {
              "ko": "실제 판정이 안경에 뜨는지. 지금까지 안경에는 시험용 카드만 표시",
              "en": "Whether a live judgement shows up on the glasses. Only test cards have been shown there so far."
            },
            {
              "ko": "얼굴 감지기가 얼굴을 놓치는 비율. 모니터 화면, 문서, 명찰은 아직 자동으로 가리지 못함",
              "en": "How often the face detector misses a face. Screens, documents and name tags are not blurred automatically yet."
            }
          ]
        }
      ],
      "role": [
        {
          "ko": "팀 캡스톤 프로젝트. 판정 방법, 평가, 장비 프로그램 담당",
          "en": "A team capstone. I worked on the judging method, the evaluation and the device software."
        },
        {
          "ko": "사무실 규칙을 질문으로 나누는 방식은 팀과 함께 설계",
          "en": "How the office rules become questions was designed with the team."
        },
        {
          "ko": "구현은 AI 코딩 에이전트와 함께. 실험 계획과 채택 기준은 직접 결정하고, 마지막 시험 전에 고정",
          "en": "I built it with AI coding agents. The experiment plan and the acceptance criteria were my decision, locked in before the final test run."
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
      "period": "2026.10 – 2026.12",
      "title": {
        "ko": "거울 방향을 더 정확히 알면 3D 복원도 좋아질까?",
        "en": "Does a more accurate mirror plane improve 3D reconstruction?"
      },
      "summary": {
        "ko": "거울을 두 번째 카메라로 쓰면 사진 한 장으로 3D 복원 가능. 거울 방향을 구하는 새 방법은 합성 장면 16개 중 9개에서 더 정확했지만 3D 결과는 개선 없음. 정답 방향을 넣어도 마찬가지. 12월에 초점 거리를 보정하자 합성 장면의 3D 점수 상승.",
        "en": "Treat a mirror as a second camera and one photo is enough to rebuild a scene in 3D. My new way to find the mirror's direction was more accurate in 9 of 16 synthetic scenes, yet the 3D result didn't improve. Even the true direction didn't help. In December, correcting the focal length did raise the 3D score on synthetic scenes."
      },
      "cover": {
        "type": "image",
        "src": "assets/img/mirror-vanishing-point.jpg",
        "w": 1409,
        "h": 604,
        "alt": {
          "ko": "거울이 있는 거실. 실제 물체와 거울에 비친 모습을 이은 초록 선들이 사진 왼쪽 바깥의 한 점에서 만나는 그림. 빨간 선은 걸러 낸 틀린 짝",
          "en": "A living room with a mirror. Green lines joining objects to their reflections meet at one point outside the photo on the left; red lines are wrong matches that were filtered out."
        },
        "caption": {
          "ko": "실제 물체와 거울 속 모습을 이은 초록 선이 모이는 점으로 거울 방향 계산. 빨간 선은 잘못 이어 걸러 낸 선. 장면: Reflect3r 합성 데이터셋(컴퓨터 그래픽)",
          "en": "Green lines join objects to their reflections; the point where they meet gives the mirror's direction. Red lines are wrong matches that were filtered out. Scene: Reflect3r synthetic dataset (computer graphics)."
        }
      },
      "metrics": [
        {
          "value": "0.74°",
          "label": {
            "ko": "거울 방향 오차의 중앙값(기존 방법 2.05°). 새 방법이 성공한 10장면 기준. 나머지 6장면은 10° 넘게 틀림",
            "en": "median error in the mirror's direction; the original method had 2.05°. Covers the 10 scenes where mine worked; in the other 6 it was off by more than 10°"
          }
        },
        {
          "value": {
            "ko": "+0.02%p",
            "en": "+0.02 points"
          },
          "label": {
            "ko": "새 거울 방향을 넣었을 때 3D 복원 점수 변화(16장면 중앙값). p = 0.67로 의미 있는 차이를 찾지 못함",
            "en": "median change in the 3D reconstruction score over 16 scenes with the new mirror direction; p = 0.67, no significant difference found"
          }
        },
        {
          "value": "3.1 → 6.3%",
          "label": {
            "ko": "초점 거리 보정 전후의 3D 복원 점수. 개발에 쓴 합성 장면 13개의 평균이라 새 장면에서는 덜 오를 수 있음",
            "en": "3D reconstruction score before and after correcting the focal length; mean of 13 synthetic scenes also used during development, so new ones may gain less"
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
      "problem": [
        {
          "ko": "기존 방법인 Reflect3r는 AI가 추정한 거울 속 깊이로 거울 방향을 계산",
          "en": "Reflect3r, the existing method, works out the mirror's direction from the depth an AI model predicts inside the mirror."
        },
        {
          "ko": "깊이 추정이 틀리면 거울 방향도 틀어지고, 그 방향에 맞추는 두 번째 카메라까지 어긋날 수 있음",
          "en": "When that depth is wrong, so is the mirror's direction, and the second camera, which is fitted to that direction, can drift too."
        }
      ],
      "story": [
        {
          "title": {
            "ko": "깊이 대신 선이 모이는 점 사용",
            "en": "Use the point where the lines meet, not depth"
          },
          "body": [
            {
              "ko": "실제 물체와 거울에 비친 모습을 이은 선은 모두 한 점에서 만남. 이 소실점만 찾으면 깊이를 몰라도 거울 방향 계산 가능",
              "en": "Lines from each object to its reflection all meet at one point. Find that vanishing point and you can compute the mirror's direction without knowing any depth."
            },
            {
              "ko": "원본 사진과 좌우로 뒤집은 거울 부분에서 같은 지점끼리 짝짓기. 틀린 짝은 RANSAC으로 제거",
              "en": "Points are matched between the photo and its flipped mirror region; RANSAC removes the wrong matches."
            },
            {
              "ko": "Reflect3r에서 바꾼 것은 거울 평면을 계산하는 두 곳뿐. 재학습 없음",
              "en": "In Reflect3r I replaced only the two places that compute the mirror plane, with no retraining."
            }
          ]
        },
        {
          "title": {
            "ko": "맞을 때는 더 정확, 틀릴 때는 크게 빗나감",
            "en": "Better when it worked, badly off when it didn't"
          },
          "body": [
            {
              "ko": "16장면 중 10장면에서 거울 방향을 제대로 찾음. 그중 9장면에서 기존 방법보다 정확",
              "en": "In 10 of 16 scenes it found the mirror's direction, and in 9 of those it beat the original method."
            },
            {
              "ko": "나머지 6장면에서는 10° 넘게 틀림",
              "en": "In the other 6 it was off by more than 10°."
            },
            {
              "ko": "16장면 전체의 오차 중앙값은 1.52°(기존 방법 2.10°). 평균은 크게 틀린 장면 때문에 15.7°(기존 방법 2.9°)",
              "en": "Across all 16 scenes its median error is 1.52° against 2.10° for the original. The scenes it got badly wrong push its mean to 15.7° against 2.9°."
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
              "ko": "장면별 거울 방향 오차. 왼쪽일수록 정확, 로그 눈금, 점선은 실패로 본 10°. 미리 정해 둔 검정이 아니라 나중에 살펴본 분석",
              "en": "Error in the mirror's direction for each scene; further left is better. Log scale; the dashed line marks 10°, which I counted as failure. This chart is a follow-up analysis, not one of the pre-registered tests."
            }
          }
        },
        {
          "title": {
            "ko": "그런데 3D는 개선 없음",
            "en": "But the 3D didn't get better"
          },
          "body": [
            {
              "ko": "본 실험 결과를 보기 전에 가설과 판정 기준을 Git에 기록해 고정. 두 방법의 3D 복원 점수(정답과 1cm 안이면 맞은 것으로 본 F1)에서 의미 있는 차이를 찾지 못함",
              "en": "I recorded the hypothesis and the decision rule in Git before seeing the results of the main experiments. I found no significant difference between the two methods' 3D scores (F1, where a point within 1 cm of the truth counts as correct)."
            },
            {
              "ko": "정답 거울 방향을 넣어도 점수는 오르지 않음. 기존 방법 정도의 오차라면, 3D 품질의 걸림돌은 거울 방향의 정확도가 아닌 것으로 보임",
              "en": "Even feeding in the mirror's true direction didn't raise the score. At the original method's level of error, the accuracy of the direction doesn't seem to be what holds the 3D quality back."
            },
            {
              "ko": "정답 방향을 일부러 기울이는 실험도 계획을 미리 고정하고 진행. 많이 기울일수록 점수 하락. 보조 지표(5cm 기준)로는 2°까지 거의 그대로, 5°와 10°에서는 하락",
              "en": "Another test, also fixed in advance, tilted the true direction on purpose. The more tilt, the lower the score. On the secondary 5 cm score, tilts of up to 2° changed almost nothing; 5° and 10° lowered it."
            },
            {
              "ko": "기존 방법의 오차가 이미 16장면 중 13장면에서 3° 이내. 방향을 더 정확히 구해도 얻을 것이 거의 없었던 것으로 보임",
              "en": "The original method was already within 3° in 13 of 16 scenes, so a more accurate direction probably had little left to gain."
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
              "ko": "1cm 기준 F1의 차이(%p)와 95% 신뢰구간. 모든 구간이 0을 포함. 첫 줄: 거울 유리를 뺀 장면 전체의 점수. 아래 두 줄: 두 번째 카메라를 거울 평면에 맞춰 고정했을 때, 거울로만 보이는 공간의 점수",
              "en": "Difference in F1 at 1 cm, in percentage points, with 95% intervals. Every interval includes zero. The first row scores the whole scene without the mirror glass. The lower two use a variant that fixes the second camera to the mirror plane, and score the space seen only through the mirror."
            }
          }
        },
        {
          "title": {
            "ko": "자기 답을 스스로 채점하던 초기 평가 방식",
            "en": "An early metric was grading its own answers"
          },
          "body": [
            {
              "ko": "논문의 평가 코드가 공개되지 않아 직접 구현",
              "en": "The paper's evaluation code isn't public, so I wrote my own."
            },
            {
              "ko": "초기의 한 방식은 각 방법이 계산한 거울 평면으로 3D 결과의 위치를 맞추고, 같은 평면으로 채점까지 하는 구조",
              "en": "One early version aligned the result using each method's own mirror plane and then scored it with that same plane."
            },
            {
              "ko": "이 문제를 확인한 뒤 거울 유리면을 뺀 점수로 바꿔 다시 측정",
              "en": "Once this was clear, I switched to a score that leaves out the mirror glass and measured again."
            }
          ]
        },
        {
          "title": {
            "ko": "초점 거리 보정으로 점수 상승",
            "en": "Correcting the focal length raised the score"
          },
          "body": [
            {
              "ko": "초점 거리는 사진에 담기는 범위를 정하는 카메라 값. 위 실험에는 모두 정답을 넣었지만, 사진만으로는 보통 알 수 없어 기존 방법은 AI의 추정값 사용",
              "en": "The focal length sets how wide a view the camera takes in. All the experiments above were given the true value, but with only a photo it usually isn't known, so the original method uses an AI model's estimate."
            },
            {
              "ko": "이 값이 틀리면 방의 폭과 깊이의 비율이 달라져, 전체 크기를 맞춰도 정답과 어긋남. 한 장면에서는 AI가 16% 짧게 추정",
              "en": "With a wrong focal length the room comes out too wide or too narrow for its depth, and resizing the whole room can't fix that. In one scene the estimate was 16% too short."
            },
            {
              "ko": "12월에는 방의 곧은 선으로 초점 거리를 계산해 기존 방법의 결과에서 그 값만 교체. 재학습 없이 합성 장면 13개의 평균 점수가 3.1%에서 6.3%로 상승(11장면 상승, 2장면 하락)",
              "en": "In December, the focal length in the original output was replaced with one computed from the straight lines in the room. With no retraining, the mean score over 13 synthetic scenes rose from 3.1% to 6.3%; 11 scenes improved and 2 got worse."
            },
            {
              "ko": "1cm 기준에서는 거울에 비친 점으로 깊이 배율까지 보정해도 6.1%로 비슷. 거울 방향과 두 번째 카메라까지 모두 보정해 다시 계산하면 2.3%로 기존(3.1%)보다 낮음",
              "en": "At 1 cm, also correcting the depth scale with points seen in the mirror gave about the same (6.1%). Recomputing with every correction, mirror direction and second camera included, gave 2.3%, below the original's 3.1%."
            },
            {
              "ko": "각 방법이 구한 거울까지의 거리를 1로 놓고 그 1%(2.8–7.9cm)까지 맞은 것으로 보면 모두 기존(25.7%)보다 높음. 초점 거리만 31.8%(차이의 신뢰구간이 0을 포함), 깊이 배율까지 40.9%, 전부 44.3%",
              "en": "A looser measure takes each method's own distance to the mirror as the unit and accepts points within 1% of it (2.8–7.9 cm). There every version beat the original's 25.7%: 31.8% for the focal length alone (the interval of that gain includes zero), 40.9% with the depth scale, 44.3% with every correction."
            }
          ],
          "figure": {
            "type": "interval",
            "unit": "%p",
            "min": -4,
            "max": 6,
            "ticks": [
              -4,
              -2,
              0,
              2,
              4,
              6
            ],
            "rows": [
              {
                "label": {
                  "ko": "초점 거리 보정",
                  "en": "Focal length"
                },
                "value": 3.2,
                "lo": 1.13,
                "hi": 5.63
              },
              {
                "label": {
                  "ko": "초점 거리 + 깊이 배율",
                  "en": "Focal length + depth scale"
                },
                "value": 2.99,
                "lo": 0.82,
                "hi": 5.51
              },
              {
                "label": {
                  "ko": "모든 보정",
                  "en": "All corrections"
                },
                "value": -0.83,
                "lo": -3.43,
                "hi": 2.39
              }
            ],
            "caption": {
              "ko": "기존 방법과의 차이(%p). 합성 장면 16개 중 앞 단계를 통과한 13개, 1cm 기준 F1의 평균과 95% 신뢰구간. 크기는 장면마다 정답에 맞춘 배율 하나로 통일. 위 그림(중앙값)과는 장면 수와 평가 방식도 달라 숫자끼리 비교 불가. 단위나 좌표가 불확실한 3장면을 더 빼도 차이의 부호는 같음",
              "en": "Difference from the original method in mean F1 at 1 cm, in percentage points, with 95% intervals. Covers 13 of the 16 synthetic scenes; 3 failed an earlier step. Every method uses the same scale per scene, set from the truth. The chart above shows medians, and its scenes and scoring differ too, so the numbers can't be compared. Leaving out 3 more scenes with uncertain units or coordinates doesn't change the sign of any difference."
            }
          }
        },
        {
          "title": {
            "ko": "실제 사진에서는 다른 보정으로 작은 향상, 약한 근거",
            "en": "On real photos, another fix: small gain, weak evidence"
          },
          "body": [
            {
              "ko": "고친 값은 초점 거리가 아니라 거울까지의 거리. 거울 바로 바깥의 벽이나 틀로 다시 계산. 방의 모양은 그대로, 이 거리에 대한 상대적인 크기만 변경",
              "en": "Here the corrected value was not the focal length but the distance to the mirror, recomputed from the wall or frame just outside it. This changes only the size of the room relative to that distance, not its shape."
            },
            {
              "ko": "공개 데이터 NYUv2의 거울 사진 37장(33곳) 중 두 번째 카메라가 거울 방향과 10° 넘게 어긋나고 거울 둘레가 평평한 8장에만 적용. 이 조건은 다른 12곳의 사진으로 미리 결정",
              "en": "Of 37 mirror photos from 33 places in the public NYUv2 dataset, only 8 were corrected: those where the second camera disagreed with the mirror's direction by more than 10° and the mirror's surroundings were flat. These conditions were fixed beforehand on photos of 12 other places."
            },
            {
              "ko": "위의 1% 기준으로 33곳 평균이 10.5%에서 11.9%로 상승(차이의 95% 신뢰구간 +0.3 ~ +2.8%p). 거울 속 공간은 정답이 없어 직접 보이는 표면만 채점",
              "en": "On the 1% measure above, the mean score over the 33 places rose from 10.5% to 11.9% (95% interval of the gain: 0.3 to 2.8 points). Only surfaces seen directly were scored, because the space in the mirror has no ground truth."
            },
            {
              "ko": "조건 없이 적용하면 평균은 12.3%지만 차이의 신뢰구간이 0을 포함하고, 한 곳에서는 46%p 하락. 조건의 역할은 큰 손실 방지",
              "en": "Without the conditions the mean was 12.3%, but the interval of that gain includes zero and one place's score fell by 46 points. The benefit of the conditions was avoiding large losses."
            },
            {
              "ko": "무작위로 8장을 골라 적용해도 다섯 번에 한 번 이상(22.6%)은 같거나 더 좋은 결과",
              "en": "Correcting 8 photos picked at random did as well or better in more than one draw in five (22.6%)."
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
              "ko": "위의 거울 방향 실험은 합성 장면 16개와 정답 초점 거리만 사용. 새 방법은 초점 거리가 틀리면 방향도 틀리고, 실제 사진에서는 미확인",
              "en": "The mirror-direction experiments above used only 16 synthetic scenes and the true focal length. A wrong focal length makes my method's direction wrong too, and the method is untested on real photos."
            },
            {
              "ko": "새 방법의 설정도 같은 16장면을 보며 선택. 정확도가 실제보다 좋게 나왔을 수 있음",
              "en": "I also chose the new method's settings while looking at the same 16 scenes, so its accuracy may look better than it really is."
            },
            {
              "ko": "12월의 합성 장면 결과도 개발하며 여러 번 본 장면으로 잰 탐색적 결과. 새 장면에서도 점수가 오를지는 미확인",
              "en": "The December results on synthetic scenes are exploratory too: the same scenes were used during development. Whether the score also rises on new scenes is untested."
            },
            {
              "ko": "실제 사진의 정답 거울 위치는 거울 둘레의 깊이 센서 값에서 출발해 만든 것. 마찬가지로 둘레에서 거리를 구하는 위 보정에 유리했을 수 있음",
              "en": "On the real photos, the mirror position used as the truth was itself built from depth sensor values around the mirror's edge, which may favor a distance computed from that same edge."
            },
            {
              "ko": "평가 방식을 직접 만들어 논문 수치와 바로 비교 불가",
              "en": "I wrote the evaluation myself, so the scores can't be compared directly with the paper's."
            }
          ]
        }
      ],
      "role": [
        {
          "ko": "컴퓨터비전 수업 팀 프로젝트. 새 방법의 구현, 실험, 분석 담당",
          "en": "A team project in a computer vision course. I implemented the new method and did its experiments and analysis."
        },
        {
          "ko": "스스로 채점하는 초기 평가 방식을 교체. 가설과 판정 기준을 고정한 다음 본 실험 실행",
          "en": "I replaced the early metric that graded its own answers, then locked in the hypotheses and decision rules before running the main experiments."
        },
        {
          "ko": "구현은 AI 코딩 에이전트와 함께, 검정할 가설과 규칙의 결정과 결과 판단은 직접",
          "en": "I built it with AI coding agents. I decided which hypotheses and rules to register, and the judgement of results is mine."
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
        "ko": "AI 코딩 에이전트를 Slack에서 한 팀으로",
        "en": "Several AI coding agents, one team in Slack"
      },
      "summary": {
        "ko": "Claude Code, Codex 같은 AI 코딩 에이전트를 여러 개 띄우고 Slack으로 일을 맡기고 넘겨받는 도구. 핵심은 에이전트끼리 서로를 끝없이 깨워 실행시키는 일을 막는 규칙.",
        "en": "Run several AI coding agents, such as Claude Code and Codex, and hand work back and forth in Slack. At its core is a rule that keeps agents from endlessly waking each other up."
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
              "ko": "답장해도 아무도 안 깨어남",
              "en": "Its reply wakes no one"
            }
          }
        ],
        "caption": {
          "ko": "사람이 깨운 에이전트는 다른 에이전트를 깨울 수 있음. 에이전트가 깨운 에이전트는 다른 에이전트를 깨울 수 없고, 답장은 다음에 읽을 자료로 보관",
          "en": "An agent woken by a person can wake other agents, but an agent woken by another agent can wake no one. Its reply waits to be read later."
        }
      },
      "metrics": [
        {
          "value": {
            "ko": "최대 1단계",
            "en": "1 step"
          },
          "label": {
            "ko": "에이전트가 에이전트를 깨우는 연쇄의 길이. 긴급 글은 따로 상한이 있음",
            "en": "longest chain of agents waking agents; urgent posts have their own cap"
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
      "problem": [
        {
          "ko": "에이전트가 서로 말을 걸 수 있으면 '부탁해', '끝났어', '고마워'가 끝없이 반복",
          "en": "Once agents can message each other, “please do this”, “done” and “thanks” never end."
        },
        {
          "ko": "글 하나마다 유료 모델 호출. 요청 한 번이 호출 수십 번으로 불어날 수 있음",
          "en": "Every message is a paid model call, so one request can grow into dozens of calls."
        },
        {
          "ko": "채팅 기록만으로는 누가 무엇을 맡았는지, 검토가 끝났는지 알기 어려움",
          "en": "Chat history alone doesn't tell you who owns what, or whether it was reviewed."
        }
      ],
      "story": [
        {
          "title": {
            "ko": "글 내용만으로는 연쇄를 시작할 수 없음",
            "en": "What a post says can't start a chain"
          },
          "body": [
            {
              "ko": "에이전트가 쓴 글마다, 그 글이 나오기까지 에이전트끼리 일을 몇 번 넘겼는지 표시. 글 내용이 아니라, Slack을 지켜보는 감시 프로그램의 기록에서 나오는 값",
              "en": "Every agent post carries a mark saying how many hand-offs led to it. The mark comes from the records of the watcher, the program that follows Slack, not from the text."
            },
            {
              "ko": "표시가 없거나 맞지 않는 글은 아무도 깨우지 못함. 누군가 가짜 글을 섞어 넣어도 연쇄는 시작되지 않음",
              "en": "A post with a missing or mismatched mark wakes no one, so slipping in a fake post can't start a chain."
            }
          ]
        },
        {
          "title": {
            "ko": "기다리는 동안 비용은 거의 0",
            "en": "Waiting costs next to nothing"
          },
          "body": [
            {
              "ko": "감시 프로그램은 할 일이 생긴 에이전트만 깨움",
              "en": "The watcher wakes only the agent that has work."
            },
            {
              "ko": "에이전트끼리 깨우는 횟수에 시간당, 하루당 상한. STOP 파일을 만들면 에이전트끼리는 전혀 깨우지 못함",
              "en": "Wakes between agents have hourly and daily caps, and creating a STOP file blocks them all."
            },
            {
              "ko": "사람이 3시간 동안 글을 쓰지 않으면 긴급 글 말고는 자동 정지",
              "en": "If no person has posted for three hours, everything except urgent posts pauses by itself."
            }
          ]
        },
        {
          "title": {
            "ko": "채팅과 따로 남기는 작업 기록",
            "en": "A task record kept outside the chat"
          },
          "body": [
            {
              "ko": "누가 어떤 작업을 맡았고 어떤 버전의 보고서를 누가 검토했는지 SQLite에 기록",
              "en": "SQLite records who owns each task and who reviewed which version of a report."
            },
            {
              "ko": "두 에이전트가 같은 파일을 동시에 맡을 수 없고, 자기 작업을 스스로 승인할 수도 없음",
              "en": "Two agents can't claim the same file at once, and no agent can approve its own work."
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
              "ko": "0.1.0 공개 전에 AI 에이전트로 코드 전체를 재검토. 다른 Slack 앱이 에이전트 이름을 흉내 내면 통과하는 구멍 발견",
              "en": "Before releasing 0.1.0 I had AI agents review the whole codebase again. They found a hole: another Slack app could get through by copying an agent's name."
            },
            {
              "ko": "에이전트들이 함께 쓰는 봇이 직접 올린 글만 믿도록 수정. 테스트는 56개에서 119개로 증가",
              "en": "Now only posts made by the bot the agents share are trusted. The tests grew from 56 to 119."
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
              "ko": "실수로 생기는 연쇄와 밖에서 섞여 든 글은 막지만, 일부러 규칙을 우회하는 에이전트는 막지 못함. 모든 에이전트가 같은 봇 토큰을 쓰기 때문",
              "en": "It stops accidental loops and injected posts, but not an agent that deliberately works around the rules, because every agent holds the same bot token."
            }
          ]
        }
      ],
      "role": [
        {
          "ko": "매일 쓰던 개인 개발 환경의 핵심 구조를 독립된 도구로 다시 만들어 공개",
          "en": "I took the core of the development setup I used every day, rebuilt it as a standalone tool and released it."
        },
        {
          "ko": "구현은 Claude Code와 Codex, 설계와 검토와 운영은 직접",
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
        "ko": "HTML을 몰라도 이미 있는 웹사이트를 문서처럼 클릭해서 고치고, 바뀐 곳을 확인한 다음 공개하는 프로그램. 이 사이트도 이 편집기로 관리.",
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
          "ko": "사이트 편집기 화면. 예시 카페 사이트의 제목을 클릭해 고른 모습. 제목 둘레에는 크기 조절 손잡이, 왼쪽에는 글꼴과 색을 바꾸는 패널",
          "en": "The editor with a heading of a sample café site selected: resize handles around it, and a panel for font and color on the left."
        },
        "caption": {
          "ko": "편집기에 들어 있는 예시 카페 사이트에서 제목을 클릭한 화면",
          "en": "A heading selected by clicking, on the example café site that comes with the editor."
        }
      },
      "metrics": [
        {
          "value": "110",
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
      "problem": [
        {
          "ko": "웹사이트의 글자 하나를 바꾸는 데도 HTML과 CSS, 배포 명령을 알아야 함",
          "en": "Changing one word on a website means knowing HTML, CSS and deploy commands."
        },
        {
          "ko": "실수하면 공개된 사이트가 바로 깨지고, 비밀번호 같은 값이 섞여 올라갈 수도 있음",
          "en": "A mistake breaks the live site at once, and something like a password can slip into the upload."
        }
      ],
      "story": [
        {
          "title": {
            "ko": "공개하기 전과 후에 확인",
            "en": "Checked before and after publishing"
          },
          "body": [
            {
              "ko": "공개 전: 바뀐 내용을 보여 주고, 비밀번호 같은 값이 섞였는지 검사. 사용자가 확인해야 업로드",
              "en": "Before: it shows what changed, scans for values such as passwords, and uploads only after you confirm."
            },
            {
              "ko": "확인한 뒤 파일이 또 바뀌면 업로드 중단",
              "en": "If files change after you confirm, it refuses to upload."
            },
            {
              "ko": "공개 후: 바뀐 파일을 실제 사이트에서 모두 다시 받아, 올린 파일과 같은지 대조",
              "en": "After: it downloads every changed file from the live site and compares it with what was uploaded."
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
                  "ko": "바뀐 파일만",
                  "en": "Changed files only"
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
              "ko": "문제가 있으면 한 번에 이전 상태로 복구 가능",
              "en": "If something is wrong, one step brings the previous state back."
            }
          }
        },
        {
          "title": {
            "ko": "고친 곳 말고는 그대로",
            "en": "Only what you edit changes"
          },
          "body": [
            {
              "ko": "글자를 고치면 HTML에서 그 부분만 변경. 크기나 색 같은 디자인은 CSS 파일 하나에 따로 저장",
              "en": "Editing text changes only that part of the HTML. Design changes such as size and color go into one separate CSS file."
            },
            {
              "ko": "손으로 쓴 코드의 줄바꿈과 주석은 그대로 유지",
              "en": "The formatting and comments of hand-written code stay as they were."
            }
          ]
        },
        {
          "title": {
            "ko": "내 컴퓨터에서만 열리는 편집기",
            "en": "It only opens on your computer"
          },
          "body": [
            {
              "ko": "편집기 주소는 127.0.0.1(내 컴퓨터 전용). 요청마다 토큰 확인",
              "en": "The editor listens only on 127.0.0.1, your own computer, and checks a token on every request."
            },
            {
              "ko": "사이트를 올릴 때 쓰는 비밀번호는 프로젝트 폴더나 브라우저에 저장하지 않음",
              "en": "Publishing passwords are never stored in the project folder or the browser."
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
              "ko": "0.1.0 공개 전에 AI 에이전트로 코드 전체를 재검토. SFTP로 올리면 성공해도 실패로 표시되고 공개 기록이 남지 않는 문제 발견. 기존 테스트가 잡지 못한 문제",
              "en": "Before releasing 0.1.0 I had AI agents review the whole codebase again. They found that SFTP uploads were reported as failed even when they succeeded, and that the publish was never recorded; the existing tests had missed it."
            },
            {
              "ko": "이런 문제들을 고치면서 테스트가 67개에서 110개로 증가",
              "en": "Fixing problems like this took the tests from 67 to 110."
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
              "ko": "고치는 사이트의 JavaScript가 편집 화면 안에서 함께 실행. 내 사이트나 믿을 수 있는 사이트만 열어야 함",
              "en": "The JavaScript of the site you are editing also runs inside the editor, so open only your own site or one you trust."
            }
          ]
        }
      ],
      "role": [
        {
          "ko": "AI 코딩 에이전트와 함께 설계하고 구현. 자동 테스트로 확인",
          "en": "I designed and built it with an AI coding agent and checked it with automated tests."
        }
      ]
    }
  ],
  "about": {
    "paragraphs": [],
    "facts": [
      {
        "k": {
          "ko": "학교",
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
          "ko": "관심사",
          "en": "Interest"
        },
        "v": {
          "ko": "이미 학습된 모델을 새로운 분야에 쓰는 방법",
          "en": "How to use already trained models in new fields"
        }
      },
      {
        "k": {
          "ko": "실험",
          "en": "Experiments"
        },
        "v": {
          "ko": "본 실험 전에 가설과 판정 기준을 Git에 기록해 고정(사전 등록)",
          "en": "Hypothesis and decision rule recorded in Git before each main experiment (pre-registration)"
        }
      },
      {
        "k": {
          "ko": "구현",
          "en": "Implementation"
        },
        "v": {
          "ko": "AI 코딩 에이전트와 함께. 문제 정의, 실험 계획 결정, 결과 판단은 직접",
          "en": "With AI coding agents; framing the problem, deciding the experiment plan and judging the result are my part"
        }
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
          "ko": "부트스트랩 신뢰구간",
          "en": "Bootstrap intervals"
        },
        {
          "ko": "대응표본 검정",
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
      "when": "2026.12",
      "what": {
        "ko": "거울 3D 복원 연구 마무리",
        "en": "Finished the mirror 3D reconstruction study"
      },
      "desc": {
        "ko": "컴퓨터비전 수업 팀 프로젝트. 10월에 사전 등록 실험, 12월에 초점 거리와 거울까지의 거리 보정",
        "en": "A team project for a computer vision course: pre-registered experiments in October, corrections to the focal length and the distance to the mirror in December"
      }
    },
    {
      "when": "2026.11",
      "what": {
        "ko": "LENS 최종 평가와 장비 시험",
        "en": "LENS final evaluation and device test"
      },
      "desc": {
        "ko": "테스트 사진 3,004장 전체에서 사전 등록한 비교 완료. 실제 장비로 사진 3장 판정, 안경에 시험용 카드 표시",
        "en": "The pre-registered comparison on all 3,004 test photos, 3 photos judged on the real device, and test cards shown on the glasses"
      }
    },
    {
      "when": "2026.10",
      "what": {
        "ko": "오픈소스 도구 2개 공개",
        "en": "Released two open-source tools"
      },
      "desc": {
        "ko": "slack-agent-orchestration과 site-editor, MIT 라이선스",
        "en": "slack-agent-orchestration and site-editor, MIT license"
      }
    }
  ]
};
