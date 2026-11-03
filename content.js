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
    "eyebrow": {
      "ko": "KENTECH 재학생",
      "en": "Student at KENTECH"
    },
    "headline": {
      "ko": "컴퓨터비전과 VLM을 연구하고, AI 에이전트와 함께 일하는 도구를 만듭니다.",
      "en": "I research computer vision and vision-language models, and build tools for working with AI agents."
    },
    "lead": {
      "ko": "가설과 판정 기준을 결과보다 먼저 정해 두고(사전 등록), 기대와 다른 결과도 그대로 보고합니다. 구현은 Claude Code·Codex 같은 AI 코딩 에이전트에게 맡기고, 문제 정의·설계·검토·실험 운영은 직접 맡습니다.",
      "en": "I fix hypotheses and decision rules before I see results (pre-registration) and report what I find, even when it is not what I hoped for. I hand implementation to AI coding agents such as Claude Code and Codex, and own the problem framing, design, review and experiment runs myself."
    },
    "github": "https://github.com/son2240",
    "email": "sondong0422@kentech.ac.kr",
    "cv": "",
    "linkedin": ""
  },
  "highlights": [
    {
      "num": "3",
      "label": {
        "ko": "결과를 보기 전에 사전 등록한 실험",
        "en": "experiments pre-registered before seeing results"
      }
    },
    {
      "num": "2",
      "label": {
        "ko": "MIT 라이선스로 공개한 도구",
        "en": "open-source tools under the MIT license"
      }
    },
    {
      "num": "290+",
      "label": {
        "ko": "네 프로젝트의 오프라인 테스트",
        "en": "offline tests across four projects"
      }
    }
  ],
  "about": {
    "paragraphs": [
      {
        "ko": "KENTECH(한국에너지공과대학교)에서 공부하고 있습니다. 거울 한 장으로 3D를 복원하는 컴퓨터비전 연구와 VLM으로 현장 안전 규칙 위반을 판정하는 팀 캡스톤을 했고, 여러 AI 코딩 에이전트가 Slack에서 함께 일하는 환경을 직접 설계해 매일 씁니다.",
        "en": "I study at KENTECH (Korea Institute of Energy Technology). I have worked on single-mirror 3D reconstruction in computer vision and on a team capstone that checks on-site safety rules with a VLM, and I designed the multi-agent setup I use every day, where several AI coding agents work together through Slack."
      },
      {
        "ko": "연구에서는 평가부터 의심합니다. 거울 평면 연구에서는 첫 평가 지표가 각 방법의 평면으로 스스로를 채점하는 순환 구조라는 것을 찾아 지표를 바꿨고, 제 방법이 기존 방법보다 나아지지 않았을 때는 정답 평면 실험으로 그 이유(평면 정확도가 병목이 아님)를 확인해 그대로 보고했습니다.",
        "en": "In research, I start by doubting the evaluation. In the mirror-plane study I found that the first metric was circular, with each method's own plane feeding its score, and replaced it. When my method did not beat the baseline, I ran a ground-truth-plane experiment to find out why (plane accuracy was not the bottleneck) and reported that as the result."
      },
      {
        "ko": "도구를 만들 때는 실수해도 망가지지 않는 구조를 먼저 둡니다. 에이전트끼리 끝없이 서로를 깨우지 못하게 하는 '깊이 1' 규칙, 공개 전에 변경 비교·비밀값 검사·백업을 거치고 한 번에 되돌릴 수 있는 사이트 편집기가 그 예입니다. 이 사이트도 그 편집기로 고칩니다.",
        "en": "When I build tools, I design for mistakes first: the depth-1 rule that stops agents from waking each other forever, and a site editor that runs a diff review, a secret scan and a backup before publishing and can roll back in one step. This site is edited with it."
      }
    ],
    "facts": [
      {
        "k": {
          "ko": "소속",
          "en": "School"
        },
        "v": {
          "ko": "KENTECH (한국에너지공과대학교)",
          "en": "KENTECH (Korea Institute of Energy Technology)"
        }
      },
      {
        "k": {
          "ko": "관심 분야",
          "en": "Interests"
        },
        "v": {
          "ko": "컴퓨터비전 · 3D 복원 · VLM · AI 에이전트",
          "en": "Computer vision · 3D reconstruction · VLMs · AI agents"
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
          "ko": "son2240",
          "en": "son2240"
        },
        "href": "https://github.com/son2240"
      }
    ]
  },
  "projects": [
    {
      "featured": true,
      "kind": {
        "ko": "연구",
        "en": "Research"
      },
      "period": "2026.10",
      "title": {
        "ko": "거울 3D 복원(Reflect3r)의 거울 평면을 소실점으로 구하기 — 사전 등록 검증",
        "en": "Mirror Planes from Vanishing Points for Reflect3r — a Pre-registered Test"
      },
      "summary": {
        "ko": "거울에 비친 모습을 두 번째 시점으로 써서 사진 한 장으로 3D를 복원하는 Reflect3r에서, 거울 평면을 예측 깊이 대신 소실점으로 구해 원래 방식(PCA)과 비교했습니다. 법선은 더 정확해졌지만 3D 복원은 나아지지 않았고, 이 결과를 사전 등록 실험으로 확인해 그대로 보고했습니다.",
        "en": "Reflect3r rebuilds 3D from a single photo by treating a mirror reflection as a second view. I replaced its depth-based mirror plane with one computed from a vanishing point and compared the two. The normals became more accurate, but 3D reconstruction did not improve; I confirmed this with pre-registered experiments and reported it as the result."
      },
      "problem": {
        "ko": "Reflect3r는 DUSt3R가 예측한 거울 속 깊이에 PCA를 적용해 거울 평면을 구합니다. 거울 속 깊이가 틀리면 평면도, 그 평면으로 정하는 두 번째 카메라도 함께 틀어집니다.",
        "en": "Reflect3r fits the mirror plane with PCA on the depth DUSt3R predicts inside the mirror, so depth errors there corrupt the plane and the second camera placed by it."
      },
      "role": [
        {
          "ko": "깊이 없이 평면 추정: 사진과 좌우 반전한 거울 영역을 ASIFT·RootSIFT로 매칭하고, 대응선이 모이는 소실점 v를 RANSAC으로 찾아 법선 n = K⁻¹v를 계산. Reflect3r의 평면 계산 두 곳만 바꾸는 플러그인으로 연결(재학습 없음)",
          "en": "Depth-free plane estimation: matched the photo against its flipped mirror region (ASIFT + RootSIFT), found the vanishing point v where the match lines meet with RANSAC, and took the normal n = K⁻¹v; plugged into Reflect3r by swapping only its two plane computations (no retraining)"
        },
        {
          "ko": "논문 평가 코드가 공개되지 않아 평가를 직접 구현. 첫 지표가 각 방법의 평면으로 정렬과 채점을 함께 하는 순환 구조임을 찾아내, 거울 유리면을 뺀 지표로 바꿈",
          "en": "Wrote the evaluation because the paper's was not released; found that the first metric was circular (each method's own plane drove both alignment and scoring) and switched to one that leaves out the mirror glass"
        },
        {
          "ko": "실험 3개를 결과 전에 사전 등록(가설·주 지표·판정 규칙을 커밋으로 고정): 장면 쌍 Wilcoxon 검정, 부트스트랩 95% CI, Holm 보정, 빠진 run이 있으면 결과 표를 만들지 않는 완결성 검사",
          "en": "Pre-registered three experiments before seeing results, fixing hypotheses, primary metric and decision rules in commits: paired Wilcoxon tests over scenes, bootstrap 95% CIs, Holm correction, and an integrity check that refuses to build result tables if any run is missing"
        },
        {
          "ko": "정답 평면을 넣어도 이득이 없음을 보여 이 설정에서는 평면 정확도가 병목이 아님을 확인하고, VP가 맞는 장면과 실패하는 장면, 앞서 과장했던 주장의 정정까지 문서로 남김",
          "en": "Showed that even the ground-truth plane brings no gain, so plane accuracy is not the bottleneck in this setup, and documented where VP works, where it fails, and which of my earlier claims were overstated"
        },
        {
          "ko": "컴퓨터비전 수업 팀 프로젝트에서 구현·실험·분석을 맡아 학교 GPU 클러스터에서 16장면 배치를 돌림. 구현은 AI 코딩 에이전트(Claude Code)와 함께하고 설계·검토·실험 운영을 직접 담당",
          "en": "My part of a Computer Vision course team project: implementation, experiments and analysis, with 16-scene batches run on the school GPU cluster; built with an AI coding agent (Claude Code) while I owned design, review and experiment runs"
        }
      ],
      "metrics": [
        {
          "value": "+0.02 %p",
          "label": {
            "ko": "VP − PCA 복원 F1 차이 (사전 등록, 유의하지 않음 p = 0.67)",
            "en": "VP − PCA reconstruction F1 (pre-registered, not significant, p = 0.67)"
          }
        },
        {
          "value": "0.74° / 2.05°",
          "label": {
            "ko": "법선 오차 중앙값 VP / PCA (VP가 맞은 10/16장면)",
            "en": "median normal error, VP / PCA (10 of 16 scenes where VP held)"
          }
        },
        {
          "value": "6 / 16",
          "label": {
            "ko": "VP 법선이 10° 넘게 틀린 장면",
            "en": "scenes where the VP normal was off by more than 10°"
          }
        }
      ],
      "links": [
        {
          "href": "https://github.com/jingwu2121/reflect3r",
          "label": {
            "ko": "원 논문 코드 (Reflect3r)",
            "en": "Original Reflect3r code"
          }
        }
      ],
      "tags": [
        "Computer Vision",
        "3D Reconstruction",
        "DUSt3R",
        "OpenCV",
        "PyTorch",
        "Pre-registration"
      ],
      "image": {
        "src": "assets/img/reflect3r-vp.jpg",
        "alt": {
          "ko": "거울이 있는 거실 합성 이미지. 실제 점과 거울 속 점을 잇는 초록 대응선들이 왼쪽 바깥의 소실점 한 곳으로 모이고, 빨간 선은 RANSAC이 버린 매칭이다 (장면: Reflect3r 합성 데이터셋)",
          "en": "Synthetic living room with a mirror: green lines joining points to their reflections meet at one vanishing point outside the image on the left, and red lines are matches rejected by RANSAC (scene from the Reflect3r synthetic dataset)"
        }
      }
    },
    {
      "featured": true,
      "kind": {
        "ko": "개발",
        "en": "Engineering"
      },
      "period": "2026",
      "title": {
        "ko": "Slack 기반 AI 코딩 에이전트 협업 시스템",
        "en": "Slack Orchestration for AI Coding Agents"
      },
      "summary": {
        "ko": "Claude Code·Codex 세션 여러 개가 Slack 하나로 협업하도록 직접 설계·운영한 환경에서 핵심 구조를 떼어 공개한 도구입니다.",
        "en": "Core mechanisms extracted from a multi-agent setup I designed and run, where many Claude Code and Codex sessions coordinate through one Slack workspace."
      },
      "problem": {
        "ko": "에이전트끼리 서로 깨우며 끝없이 대화하면 한 번의 요청이 모델 호출 수십 번으로 불어나고, 채팅만으로는 작업 소유·검토 상태를 믿을 수 없습니다.",
        "en": "Agents that wake each other can turn one request into dozens of paid model turns, and chat history is not a reliable record of who owns or reviewed a task."
      },
      "role": [
        {
          "ko": "'깊이 1' 규칙 설계: 사람 메시지 1건당 에이전트 간 전달은 최대 1단계. 깊이 정보가 없거나 맞지 않는 글은 보류해(fail-closed) 프롬프트 주입으로도 다른 에이전트를 깨울 수 없음. 여기에 핑퐁 감지, 시간·일 단위 상한, 긴급 정지, 부재 시 정지, shadow 모드를 더함",
          "en": "Designed the depth-1 rule: one human message allows at most one agent-to-agent hop, and posts with missing or mismatched depth metadata are held (fail-closed), so even a prompt-injected post cannot wake another agent; added ping-pong detection, hourly/daily caps, a kill switch, an absent pause and shadow mode on top"
        },
        {
          "ko": "봇 하나로 에이전트별 이름·아이콘 게시, 일이 있을 때만 세션을 깨우는 감시기 (스레드 답글·빈 구간 메우기·꺼진 감시 대신 받기·코드 변경 시 자동 재시작)",
          "en": "One bot posting as many personas; a watcher that wakes a session only when there is work (thread replies, gap backfill, offline cover, auto-restart on code change)"
        },
        {
          "ko": "받은편지함 라우팅: 대표 감시 하나만 Slack을 읽고, inbox 전용 에이전트는 원자적 파일 전달로 받아 토큰·API 호출이 필요 없음",
          "en": "File-inbox routing: one router reads Slack, and inbox-only agents receive posts by atomic file delivery with no token and no API calls"
        },
        {
          "ko": "Codex·Claude 공용 SQLite 작업 대장: 낙관적 동시성, 파일 범위 잠금, 해시 고정 보고서, 자기 검토 금지",
          "en": "Shared SQLite task ledger: optimistic concurrency, file-scope locks, hash-pinned reports, no self-review"
        },
        {
          "ko": "구현은 Claude Code·Codex 에이전트에게 맡기고 설계·검토·운영을 지휘",
          "en": "Directed AI coding agents for implementation while owning design, review and operation"
        }
      ],
      "metrics": [
        {
          "value": "≤ 1 hop",
          "label": {
            "ko": "사람 요청당 에이전트 연쇄 깊이 (긴급 예외는 별도 상한)",
            "en": "agent chain depth per human request (urgent escape hatch capped separately)"
          }
        },
        {
          "value": "56",
          "label": {
            "ko": "오프라인 테스트 (CI)",
            "en": "offline tests (CI)"
          }
        },
        {
          "value": "0",
          "label": {
            "ko": "외부 의존성",
            "en": "runtime dependencies"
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
        "Claude Code",
        "Codex",
        "Multi-agent",
        "Slack API",
        "Python",
        "SQLite"
      ],
      "image": {
        "src": "assets/img/agent-orchestration.svg",
        "alt": {
          "ko": "'깊이 1' 규칙 도식. 사람 메시지가 리드 에이전트를, 리드가 구현 에이전트를 깨우지만 구현 에이전트의 답글은 보류되어 아무도 깨우지 않는다",
          "en": "Depth-1 rule diagram: a human message wakes the lead agent and the lead wakes the implementer, but the implementer's reply is held and wakes no one"
        }
      }
    },
    {
      "featured": false,
      "kind": {
        "ko": "연구",
        "en": "Research"
      },
      "period": "2026.09 – 2026.10",
      "title": {
        "ko": "VLM 안전 규칙 판정 파이프라인 — 스마트 글래스 HUD 팀 캡스톤",
        "en": "VLM Safety-Rule Checker for a Smart-Glasses HUD (team capstone)"
      },
      "summary": {
        "ko": "사람이 쓴 안전 규칙마다 사진이 그 규칙을 어기는지 VLM에게 묻고, 'Yes'라고 답할 확률로 판정하는 파이프라인입니다. 학습이나 박스 라벨 없이 규칙 문장만 바꿔 현장에 맞추며, 팀 캡스톤에서 제가 맡아 팀원이 만든 스마트 글래스 HUD 데모에 연결했습니다.",
        "en": "A pipeline that asks a vision-language model whether a photo breaks each human-written safety rule and decides from the probability of a 'Yes'. It needs no training or box labels; a new site only needs new rule sentences. This was my part of a team capstone, connected to the smart-glasses HUD demo a teammate built."
      },
      "problem": {
        "ko": "현장마다 안전 규칙이 다른데, 위험 탐지 모델은 보통 박스 라벨과 학습이 필요하고 규칙이 바뀌면 다시 학습해야 합니다.",
        "en": "Safety rules differ from site to site, but hazard detectors usually need box labels and training, and every rule change means retraining."
      },
      "role": [
        {
          "ko": "규칙마다 '위반' 문장과 '안전' 문장을 두고, gpt-4o가 첫 토큰으로 정확히 'Yes'라고 답할 확률(VQAScore)을 기준값 0.7과 비교해 판정. 'Yes'가 상위 후보에 없으면 0 대신 증명 가능한 상한을 기록",
          "en": "For each rule, scored a violation claim and a safe claim by gpt-4o's probability of answering exactly 'Yes' as the first token (VQAScore) against a 0.7 threshold; when 'Yes' is missing from the top candidates, recorded a provable upper bound instead of 0"
        },
        {
          "ko": "규칙(사무실 10개)과 프롬프트를 JSON으로 분리하고, 리포트에 점수·후보 토큰·설정과 이미지 해시를 남겨 결과를 추적할 수 있게 함. 실패는 0이 아닌 null로 기록하고, 중단된 실행은 설정이 같을 때만 이어서 처리",
          "en": "Kept rules (10 office rules) and prompts in JSON; reports record scores, candidate tokens and config/image hashes so each result is traceable; failures stay null rather than 0, and interrupted runs resume only if nothing in the setup changed"
        },
        {
          "ko": "공개 데이터셋 ConstructionSite 10k 테스트 split(3,004장)에서 228장을 층화 추출해 가중 추정과 부트스트랩 구간으로 평가. 후속 실험은 API를 돌리기 전에 사전 등록",
          "en": "Evaluated on a 228-image stratified sample of the ConstructionSite 10k test split (3,004 images) with weighted estimates and bootstrap intervals; pre-registered follow-up experiments before any API run"
        },
        {
          "ko": "팀 HUD 서버에 모델을 붙이는 어댑터, 실제 API 결과와 더미 결과를 구분하는 표시, 상황별 사진 폴더를 한 번에 분석하고 HUD 화면을 캡처하는 실험 도구 작성",
          "en": "Wrote the adapter that plugs the model into the team's HUD server, a badge that tells real-API results from dummy ones, and a batch tool that analyzes per-situation photo folders and captures the HUD"
        },
        {
          "ko": "구현은 AI 코딩 에이전트(Claude Code)와 함께하고, 실험 계획·채택 기준 결정과 평가 실행은 직접 맡음",
          "en": "Built with an AI coding agent (Claude Code); I set the experiment plan and adoption criteria and ran the evaluations"
        }
      ],
      "metrics": [
        {
          "value": "32.4",
          "label": {
            "ko": "macro F1 · 학습 없이, 건설 현장 4개 규칙 (95% CI 26.3–47.9)",
            "en": "macro F1 · no training, 4 construction-site rules (95% CI 26.3–47.9)"
          }
        },
        {
          "value": "10",
          "label": {
            "ko": "사무실 안전 규칙 (JSON으로 수정)",
            "en": "office safety rules (editable JSON)"
          }
        },
        {
          "value": "89",
          "label": {
            "ko": "오프라인 테스트 (모의 API)",
            "en": "offline tests (mocked API)"
          }
        }
      ],
      "links": [],
      "tags": [
        "Python",
        "VLM",
        "gpt-4o",
        "VQAScore",
        "FastAPI",
        "Claude Code"
      ],
      "image": {
        "src": "assets/img/safety-hud.jpg",
        "alt": {
          "ko": "Safety HUD 데모 화면. 예시 시나리오에서 '위험(DANGEROUS)' 판정과 위반 규칙 2개를 보여 준다",
          "en": "Safety HUD demo screen: an example scenario showing a DANGEROUS verdict with two violated rules"
        }
      }
    },
    {
      "featured": false,
      "kind": {
        "ko": "개발",
        "en": "Engineering"
      },
      "period": "2026",
      "title": {
        "ko": "사이트 편집기 — 클릭해서 고치고, 확인한 뒤 공개하는 웹사이트 편집 도구",
        "en": "Site Editor — click-to-edit websites, published after review"
      },
      "summary": {
        "ko": "HTML을 몰라도 이미 있는 웹사이트를 마우스로 고치고, 바뀐 내용을 확인한 뒤 GitHub Pages·SFTP·FTP 서버에 올리는 로컬 앱입니다. 화면은 한국어·영어를 지원합니다.",
        "en": "A local app that lets anyone edit an existing website with the mouse and publish it to GitHub Pages, SFTP or FTP after reviewing the changes. Interface in English and Korean."
      },
      "problem": {
        "ko": "웹페이지를 처음 다루는 사람은 글자나 여백 하나를 바꾸려 해도 HTML·CSS와 배포 명령을 알아야 하고, 실수하면 공개 사이트가 바로 깨집니다.",
        "en": "Changing one word or margin usually requires HTML/CSS and deploy commands, and a mistake breaks the live site immediately."
      },
      "role": [
        {
          "ko": "Google Docs 같은 홈 화면: 예시 사이트, PC 폴더 열기, 폴더·zip 업로드, 인터넷 주소로 가져오기(같은 사이트의 링크를 따라가며 복사하고 링크를 상대 경로로 변환)",
          "en": "Docs-like home screen: example site, open a folder, upload folder/zip, import a live site by URL (same-site crawl with links rewritten to relative paths)"
        },
        {
          "ko": "블록식 시각 편집: 손잡이로 크기 조정(스냅·가이드선), 끌어서 순서 바꾸기, 제자리 글자 편집과 떠 있는 서식 막대. 원본 HTML은 바뀐 부분만 고치고 디자인은 CSS 규칙 파일로",
          "en": "Block-style visual editing: resize handles with snapping and guides, drag to reorder, in-place text with a floating format bar. Only the edited bytes of the HTML change; design goes into one CSS rule file"
        },
        {
          "ko": "안전한 공개 과정: 변경 비교 → 비밀값 검사 → 사용자 확인 → 백업 → 업로드 → 공개 주소 바이트 대조 → 한 단계 되돌리기. 확인한 뒤 파일이 바뀌면 공개를 거부",
          "en": "Safe publishing: diff review → secret scan → explicit confirmation → backup → upload → byte-for-byte live check → one-step rollback; publishing is refused if files changed after the review"
        },
        {
          "ko": "자동 저장과 저장 뒤에도 되는 실행 취소. 비밀번호는 프로젝트·브라우저에 남기지 않고(keyring이 있으면 OS 자격 증명 저장소), 127.0.0.1 전용 + 세션 토큰",
          "en": "Autosave with undo across saves; passwords never go into the project or the browser (OS credential store when keyring is installed); localhost-only with a session token"
        },
        {
          "ko": "AI 코딩 에이전트(Claude Code)와 함께 설계·구현하고 테스트로 검증",
          "en": "Designed and built together with an AI coding agent (Claude Code), verified with tests"
        }
      ],
      "metrics": [
        {
          "value": "67",
          "label": {
            "ko": "오프라인 테스트 (CI)",
            "en": "offline tests (CI)"
          }
        },
        {
          "value": "4",
          "label": {
            "ko": "공개 방식 (GitHub Pages·SFTP·FTP·폴더)",
            "en": "publish targets (GitHub Pages · SFTP · FTP · folder)"
          }
        },
        {
          "value": "0",
          "label": {
            "ko": "외부 의존성",
            "en": "runtime dependencies"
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
        "Visual editor",
        "GitHub Pages",
        "SFTP",
        "i18n"
      ],
      "image": {
        "src": "assets/img/site-editor.jpg",
        "alt": {
          "ko": "사이트 편집기 화면. 예시 카페 사이트의 제목을 골라 크기 조절 손잡이와 서식 막대가 떠 있고, 왼쪽에 글자 꾸미기 패널이 있다",
          "en": "Site Editor: a heading on a sample café site is selected, showing resize handles and a format bar, with the design panel on the left"
        }
      }
    }
  ],
  "skills": [
    {
      "group": {
        "ko": "컴퓨터비전 · 3D",
        "en": "Computer vision & 3D"
      },
      "items": [
        "PyTorch",
        "OpenCV",
        "DUSt3R",
        "Open3D",
        "NumPy · SciPy"
      ]
    },
    {
      "group": {
        "ko": "VLM · 평가",
        "en": "VLMs & evaluation"
      },
      "items": [
        "gpt-4o logprobs",
        "VQAScore",
        "Pre-registration",
        "Bootstrap CI",
        "Wilcoxon · Holm"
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
        "Slack API",
        "pytest",
        "GitHub Actions"
      ]
    },
    {
      "group": {
        "ko": "AI 에이전트 협업",
        "en": "Working with AI agents"
      },
      "items": [
        "Claude Code",
        "Codex",
        "Multi-agent workflows"
      ]
    }
  ],
  "timeline": [
    {
      "when": "2026.10",
      "what": {
        "ko": "오픈소스 도구 2종 공개",
        "en": "Open-sourced two tools"
      },
      "desc": {
        "ko": "slack-agent-orchestration · site-editor (MIT, CI 테스트)",
        "en": "slack-agent-orchestration and site-editor (MIT, CI-tested)"
      }
    },
    {
      "when": "2026.10",
      "what": {
        "ko": "컴퓨터비전 수업 팀 프로젝트",
        "en": "Computer Vision course team project"
      },
      "desc": {
        "ko": "Reflect3r 거울 평면 연구: 사전 등록 실험 3개를 돌리고 결과 보고",
        "en": "Mirror-plane study on Reflect3r: ran three pre-registered experiments and reported the results"
      }
    },
    {
      "when": "2026.09 – 2026.10",
      "what": {
        "ko": "KENTECH 팀 캡스톤",
        "en": "KENTECH team capstone"
      },
      "desc": {
        "ko": "VLM 기반 현장 안전 HUD: 안전 규칙 판정 파이프라인 담당",
        "en": "VLM-based on-site safety HUD: owned the safety-rule checking pipeline"
      }
    }
  ]
};
