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
      "ko": "KENTECH · AI for X 연구자",
      "en": "KENTECH · AI for X researcher"
    },
    "headline": {
      "ko": "<strong>AI for X</strong> — AI로 다른 분야의 문제를 풉니다.",
      "en": "<strong>AI for X</strong>: using AI to solve problems in other fields."
    },
    "lead": {
      "ko": "지금은 글을 그림으로 바꾸는 Diffusion 모델과, 그림을 보고 이해하는 VLM(비전-언어 모델)을 연구합니다. 가설과 판단 기준을 결과보다 먼저 정해 두고, 기대와 다른 결과도 그대로 보고합니다.",
      "en": "Right now I research diffusion models, which turn text into images, and vision-language models (VLMs), which understand images. I set hypotheses and decision rules before I see results, and report what I find even when it is not what I expected."
    },
    "github": "https://github.com/son2240",
    "email": "sondong0422@kentech.ac.kr",
    "cv": "",
    "linkedin": ""
  },
  "highlights": [],
  "about": {
    "paragraphs": [
      {
        "ko": "'AI for X'는 AI 자체를 위한 연구보다, AI로 다른 분야(X)의 실제 문제를 푸는 연구를 뜻합니다. KENTECH(한국에너지공과대학교)에서 이 주제로 연구하고 있고, 지금은 Diffusion 모델과 VLM을 다룹니다.",
        "en": "'AI for X' means research that uses AI to solve real problems in another field, the X, rather than studying AI for its own sake. That is what I work on at KENTECH (Korea Institute of Energy Technology), and right now my focus is diffusion models and VLMs."
      },
      {
        "ko": "두 모델은 그림과 글을 서로 반대 방향으로 잇습니다. Diffusion 모델은 글을 그림으로, VLM은 그림을 글로 옮깁니다. 두 방향을 함께 다루며, 이 모델들이 이미 배운 지식을 새로운 분야의 문제에 쓰는 방법을 찾고 있습니다.",
        "en": "The two connect images and text in opposite directions: a diffusion model turns text into an image, and a VLM turns an image into text. Working with both, I look for ways to put what these models have already learned to work on problems in new fields."
      },
      {
        "ko": "연구와 개발을 빠르게 하려고 AI 코딩 에이전트 여러 개가 팀처럼 일하는 환경을 직접 설계해 매일 쓰고 있습니다. 아래는 직접 만들어 오픈소스로 공개한 도구이고, 연구 프로젝트는 정리되는 대로 추가하겠습니다.",
        "en": "To move faster in research and development, I designed a setup where several AI coding agents work together like a team, and I use it every day. Below are tools I built and released as open source; research projects will be added as they are written up."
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
          "ko": "연구 주제",
          "en": "Theme"
        },
        "v": {
          "ko": "AI for X",
          "en": "AI for X"
        }
      },
      {
        "k": {
          "ko": "현재 연구",
          "en": "Focus"
        },
        "v": {
          "ko": "Diffusion 모델 · VLM",
          "en": "Diffusion models · VLMs"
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
        "ko": "도구",
        "en": "Tool"
      },
      "period": "2026",
      "title": {
        "ko": "AI 코딩 에이전트 여러 개를 Slack에서 팀처럼 일하게 하는 도구",
        "en": "Running Several AI Coding Agents as a Team in Slack"
      },
      "summary": {
        "ko": "Claude Code·Codex 같은 AI 코딩 에이전트 여러 개가 한 Slack 채널에서 사람과 함께 일하도록 직접 설계해 매일 쓰는 환경이 있습니다. 그 핵심 구조를 떼어 누구나 쓸 수 있게 공개한 도구입니다.",
        "en": "I designed a setup where several AI coding agents, such as Claude Code and Codex, work alongside me in one Slack workspace, and I use it every day. This open-source tool is its core, extracted so anyone can use it."
      },
      "problem": {
        "ko": "에이전트끼리 서로 말을 걸 수 있으면 '부탁해' → '끝났어' → '고마워'처럼 대화가 끝없이 이어지고, 한 번의 요청이 유료 모델 호출 수십 번으로 불어납니다. 채팅 기록만으로는 누가 어떤 일을 맡았고 검토가 끝났는지 믿고 확인하기도 어렵습니다.",
        "en": "When agents can message each other, 'please do this' → 'done' → 'thanks' can go on forever, and one request turns into dozens of paid model calls. Chat history alone also can't reliably tell who owns a task or whether it was reviewed."
      },
      "role": [
        {
          "ko": "'깊이 1' 규칙 설계: 사람 메시지 하나로는 에이전트 사이 전달이 한 번까지만 일어납니다. 사람 → 리드 에이전트 → 구현 에이전트까지는 깨우지만, 구현 에이전트의 답장은 아무도 깨우지 않고 다음에 읽을 자료로만 남습니다. 깊이 표시가 없거나 위조된 글도 아무도 깨우지 못해, 악의적인 글로 연쇄를 일으킬 수 없습니다.",
          "en": "Designed the depth-1 rule: one human message allows at most one hand-off between agents. Human → lead agent → implementer works, but the implementer's reply wakes no one and waits to be read later. Posts with a missing or forged depth tag wake no one either, so a malicious post cannot start a chain."
        },
        {
          "ko": "안전장치: 시간·하루 단위 호출 상한, 'STOP' 파일 하나로 에이전트끼리 깨우기를 모두 멈춤, 사람이 3시간 동안 글을 쓰지 않으면 자동으로 멈춤, 실제로 막기 전에 무엇을 막을지 기록만 해 보는 시험 모드",
          "en": "Safety rails: hourly and daily caps, a single STOP file that holds every agent-to-agent wake-up, an automatic pause when no human has posted for 3 hours, and a trial mode that only logs what it would block before blocking anything"
        },
        {
          "ko": "봇 하나로 에이전트마다 다른 이름·아이콘을 달아 글을 올리고, 할 일이 생긴 에이전트만 깨워 기다리는 동안에는 모델 호출 비용이 들지 않게 함",
          "en": "One bot posts under each agent's own name and icon, and only an agent with work to do is woken, so waiting costs no model calls"
        },
        {
          "ko": "작업 대장(SQLite): 누가 어떤 작업을 맡았는지, 어떤 버전의 보고서를 누가 검토했는지 기록. 두 에이전트가 같은 파일을 동시에 고치지 못하게 잠그고, 자기 작업을 스스로 승인하지 못하게 함",
          "en": "Task ledger (SQLite): records who owns each task and who reviewed which version of a report; it locks files so two agents can't edit the same one at once, and no agent can approve its own work"
        },
        {
          "ko": "구현은 Claude Code·Codex 에이전트에게 맡기고, 설계·검토·운영은 직접 맡음",
          "en": "AI coding agents wrote the implementation; I owned the design, review and day-to-day operation"
        }
      ],
      "metrics": [
        {
          "value": "≤ 1",
          "label": {
            "ko": "사람 메시지 하나당 에이전트 사이 전달 (긴급 예외는 별도 상한)",
            "en": "agent-to-agent hand-offs per human message (urgent exception capped separately)"
          }
        },
        {
          "value": "56",
          "label": {
            "ko": "자동 테스트 (인터넷 없이 실행, CI)",
            "en": "automated tests (run offline, in CI)"
          }
        },
        {
          "value": "0",
          "label": {
            "ko": "필요한 외부 라이브러리 (파이썬 기본 기능만 사용)",
            "en": "third-party dependencies (Python standard library only)"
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
          "ko": "'깊이 1' 규칙 도식. 사람 메시지가 리드 에이전트를, 리드가 구현 에이전트를 깨우지만, 구현 에이전트의 답장은 보류되어 아무도 깨우지 않는다",
          "en": "Depth-1 rule diagram: a human message wakes the lead agent and the lead wakes the implementer, but the implementer's reply is held and wakes no one"
        }
      }
    },
    {
      "featured": true,
      "kind": {
        "ko": "도구",
        "en": "Tool"
      },
      "period": "2026",
      "title": {
        "ko": "사이트 편집기 — 코드를 몰라도 웹사이트를 클릭해서 고치고, 확인한 뒤 공개",
        "en": "Site Editor: fix a website by clicking, publish after a check"
      },
      "summary": {
        "ko": "HTML을 몰라도 이미 있는 웹사이트를 문서 고치듯 클릭해서 수정하고, 바뀐 부분을 확인한 뒤 공개하는 프로그램입니다. 내 컴퓨터에서 실행되고, 이 포트폴리오도 이 편집기로 관리합니다.",
        "en": "A program that lets anyone edit an existing website by clicking on it, like editing a document, and publish only after reviewing what changed. It runs on your own computer, and this portfolio is maintained with it."
      },
      "problem": {
        "ko": "웹사이트의 글자 하나, 여백 하나를 바꾸려 해도 HTML·CSS와 배포 명령을 알아야 합니다. 실수하면 공개 사이트가 바로 깨지고, 비밀번호 같은 값이 파일에 섞여 함께 올라갈 위험도 있습니다.",
        "en": "Changing one word or margin on a website usually means knowing HTML/CSS and deploy commands. A mistake breaks the live site at once, and values such as passwords can slip into an upload."
      },
      "role": [
        {
          "ko": "시작 화면: 예시 사이트로 바로 연습하거나, 내 컴퓨터의 폴더·zip 파일·인터넷 주소로 기존 사이트를 불러옴. 주소로 불러오면 같은 사이트 안의 페이지를 따라가며 복사",
          "en": "Start screen: practice on a sample site, or open an existing site from a folder, a zip file or a web address; importing by address follows links within the same site and copies its pages"
        },
        {
          "ko": "보이는 그대로 편집: 글자는 그 자리에서 고치고, 손잡이를 끌어 크기를, 블록을 끌어 순서를 바꿈. 원본 HTML은 고친 부분만 바뀌고, 디자인 변경은 CSS 파일 하나에 모임",
          "en": "Edit what you see: change text in place, drag handles to resize and blocks to reorder; only the edited parts of the HTML change, and design changes collect in one CSS file"
        },
        {
          "ko": "실수해도 안전한 공개: 바뀐 내용 비교 → 비밀번호 같은 값 검사 → 사용자 확인 → 백업 → 업로드 → 실제 사이트가 올린 파일과 같은지 대조 → 필요하면 한 번에 되돌리기. 확인한 뒤 파일이 또 바뀌면 공개를 멈춤",
          "en": "Publishing that forgives mistakes: compare changes → scan for values such as passwords → confirm → back up → upload → check the live site matches the upload → roll back in one step if needed; publishing stops if files changed after the review"
        },
        {
          "ko": "자동 저장, 저장한 뒤에도 되는 실행 취소. 내 컴퓨터(127.0.0.1)에서만 열리고 접속 토큰으로 보호",
          "en": "Autosave, with undo that still works after saving; it only opens on your own computer (127.0.0.1) and is protected by a session token"
        },
        {
          "ko": "AI 코딩 에이전트(Claude Code)와 함께 설계·구현하고 자동 테스트로 검증",
          "en": "Designed and built with an AI coding agent (Claude Code) and checked with automated tests"
        }
      ],
      "metrics": [
        {
          "value": "67",
          "label": {
            "ko": "자동 테스트 (인터넷 없이 실행, CI)",
            "en": "automated tests (run offline, in CI)"
          }
        },
        {
          "value": "4",
          "label": {
            "ko": "공개 방법 (GitHub Pages·SFTP·FTP·폴더)",
            "en": "ways to publish (GitHub Pages, SFTP, FTP, folder)"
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
        "Visual editor",
        "GitHub Pages",
        "SFTP",
        "i18n"
      ],
      "image": {
        "src": "assets/img/site-editor.jpg",
        "alt": {
          "ko": "사이트 편집기 화면. 예시 카페 사이트의 제목을 클릭해 고른 모습으로, 제목 둘레에 크기 조절 손잡이와 작은 도구 막대가 뜨고 왼쪽에 글꼴·크기·색을 바꾸는 꾸미기 패널이 있다",
          "en": "Site Editor: the heading of a sample café site is selected by clicking, showing resize handles and a small toolbar around it, with the design panel for font, size and color on the left"
        }
      }
    }
  ],
  "skills": [
    {
      "group": {
        "ko": "Diffusion · VLM",
        "en": "Diffusion & VLMs"
      },
      "items": [
        "PyTorch",
        "Diffusers",
        "Transformers",
        "GPT-4o API",
        "VQAScore"
      ]
    },
    {
      "group": {
        "ko": "실험 · 평가",
        "en": "Experiments & evaluation"
      },
      "items": [
        "Pre-registration",
        "Bootstrap CI",
        "Wilcoxon · Holm",
        "GPU batch jobs"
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
  "timeline": []
};
