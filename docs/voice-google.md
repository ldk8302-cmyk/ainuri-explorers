# 🎙️ 한국어 목소리(구글)

- 목소리: Google Cloud Text-to-Speech. 책 밖은 모두 `ko-KR-Chirp3-HD-Sulafat`(보통 빠르기 · `public/voice/st/`), 책을 여는 동안은 `ko-KR-Chirp3-HD-Leda`(빠르기 0.9 · `public/voice/ko/`). 미리 만든 녹음 파일만 앱에 넣고, 앱이 구글에 연결하지는 않아요.
- Sulafat: 학습방 · 탐험지도 · 놀이방 · 놀이 상자 · 홈 · 상점 · 스티커 · 미션 · 누리 알 · 칭찬("정답이에요!"). Leda: 그림책과 소리 내어 읽기의 설명 · 질문 · 보기 · 칭찬 · 안내.
- 구글 목소리가 아닌 것: 그림책 인물 대사(사용자가 고른 목소리)와 누리의 아기 목소리(`voice/nuri/`), 영어(F1).
- 앱은 `bookVoice(true/false)`(src/core/speech.ts)로 책을 펴고 덮을 때만 묶음을 바꿔요. 이름 · 수처럼 바뀌는 말은 말풍선에만 보여 주고, 소리는 녹음이 있는 말로 읽어요(`idleSay` · `boxSay` · `growSay`).
- 사용량: 모두 합쳐 **90만 글자까지**(사용자가 정한 한도). `scripts/voice/google_usage.json`(학습방)과 `google_usage_map.json`(탐험지도, 그중 10만까지)에 쌓이고, 닿으면 도구가 멈춰요.
- 실제 반 친구 이름은 보내지 않아요(문제에 나오는 이름은 모두 지어낸 이름이에요).

## ⚠️ 정식으로 쓰기 전에 확인할 것
[구글 클라우드 서비스 약관](https://cloud.google.com/terms/service-terms) 20(d)는 생성형 AI 서비스를 18세 미만이 쓰는 앱에 쓰지 못하게 해요. 이 목소리가 거기에 들어가는지, 미리 만든 녹음도 안 되는지는 아직 확인하지 못했어요(2026-12-27). 그래서 개발하며 시험하는 동안만 쓰기로 했어요.

## 되돌리기
- 학습방 · 탐험지도에서만 쓰던 예전 녹음(`voice/ko/`, 8천여 개)은 앱 용량 때문에 지웠어요. 그래서 `public/voice/st/`를 비우면 그 글들은 기기 목소리로 나와요. 되돌리려면 지우기 바로 앞 커밋에서 `public/voice/ko`와 `public/voice/tm.json`을 꺼내요(문제 · 이야기 글은 `468c3b06`, 주제 카드 글은 `ed4d2c95`). 놀이방 · 칭찬 · 책 보기의 예전 녹음도 사용자 요청으로 구글 목소리로 바꾸며 지웠어요(`voice/ko`에는 이제 책에서 들리는 것만 있어요 · 되돌리려면 `4c388779`).

## 새로 만들기
```
LEARN_OUT=learn.json npx vitest run learnVoice     # 학습방 문제 글(자주 나오는 차례)
TOPIC_OUT=topic.json npx vitest run topicCards     # 주제 카드 글
APP_OUT=a.json npx vitest run koVoice         # 홈 · 놀이방 · 상점 · 누리 · 칭찬(없는 것만)
BOX_OUT=b.json npx vitest run playbox         # 놀이 상자(없는 것만)
HEAR_N=60 HEAR_OUT=h.json npx vitest run learnVoice -t 실제로   # 문제를 풀 때 실제로 들리는데 없는 말 {열쇠: [글, 횟수]}
BOOKUI_OUT=k.json npx vitest run koVoice      # 책 안의 보기 · 칭찬 → LEDA=1 FORCE=1 RAW=<폴더> python3 scripts/voice/google_tts.py k.json
QUEST_OUT=q.json npx vitest run quest             # 탐험지도 글(ko/index.json 을 잠깐 []로 두면 모두 모아요)
RAW=<작업 폴더> python3 scripts/voice/google_tts.py need.json   # {열쇠: 글} · 탐험지도는 USAGE=google_usage_map.json
```

## 소리 없는 파일 조심
한 글자 낱말(벼 · 피 · 이 · 뿔 …)은 구글이 가끔 **소리가 거의 없는 파일**을 보내요. 그대로 소리를 키우면 잡음만 나요. 12,036개 가운데 31개가 그랬고 모두 다시 만들었어요. 이제 `google_tts.py`가 받을 때 알아보고 다시 받아요. 그래도 안 되면 "실패"로 알려 주니, 느낌표를 붙여(`그!`) 다시 받아요.

## 🗜️ 녹음 용량 줄이기
- 모든 녹음은 같은 소리를 더 작은 mp3(가변 음질 `-q:a 7`)로 다시 저장했어요: 544.9MB → 약 394MB. 새 녹음(`google_tts.py` · `polish.py`)은 처음부터 이렇게 저장돼요.
- `python3 scripts/voice/shrink.py public/voice/st …` 는 파일마다 원본과 견줘 길이 · 크기(0.3dB 이하) · 파형이 같을 때만 바꾸고, 다르면 원본을 둬요. 이미 줄인 것은 건너뛰어요.
- 되돌리려면 커밋 `e5b4330c`의 `public/voice`를 꺼내 쓰면 돼요.
- 이때 전체를 다시 재 보니 예전 영어 녹음 531개가 너무 작거나 커서(-28 ~ -11 LUFS) `level.py`로 -14에 맞췄어요. 지금은 영어 · 한국어 · 학습방 28,946개 모두 벗어난 것 0이에요.

## ✂️ 있는 녹음에서 잘라 쓴 것 · 돈 바꾸기 녹음
- `9fe01a4d`(이제 쉬는 시간이에요. 물도 마시고…)는 `efa4fa6f`의 뒷부분, `ec734ea9`(새로운 소식이 있어요!)는 `6ee117db`의 앞부분을 잘라 만들었어요(새로 쓴 글자 0).
- 돈 바꾸기 문제의 "…몇 장과 같을까요?" 네 문장(오천 원·만 원 → 천 원짜리, 만 원 → 오천 원짜리, 오만 원 → 만 원짜리)은 `google_tts.py`로 녹음을 마쳤어요(`ee213d15` · `5f106293` · `b8bc9575` · `0b84b1b5`, 2026-12-30). 이제 화면 글과 소리가 같아요. 예전 "장와" 녹음은 다른 곳에서 쓰는지 확실하지 않아 그대로 뒀어요.
