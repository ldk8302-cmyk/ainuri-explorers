# 🎙️ 학습방 · 탐험지도 목소리(구글)

- 목소리: Google Cloud Text-to-Speech `ko-KR-Chirp3-HD-Sulafat` · 보통 빠르기. 미리 만든 녹음 파일만 앱에 넣고, 앱이 구글에 연결하지는 않아요.
- 쓰는 곳: 학습방(단계 문제 · 보기 · 힌트 · 칭찬 · 주제 카드 · 주제 퀴즈)과 탐험지도(이야기 모험 · 섬 이야기)에서만. 파일은 `public/voice/st/`.
- 사용량: 모두 합쳐 **90만 글자까지**(사용자가 정한 한도). `scripts/voice/google_usage.json`(학습방)과 `google_usage_map.json`(탐험지도, 그중 10만까지)에 쌓이고, 닿으면 도구가 멈춰요.
- 실제 반 친구 이름은 보내지 않아요(문제에 나오는 이름은 모두 지어낸 이름이에요).

## ⚠️ 정식으로 쓰기 전에 확인할 것
[구글 클라우드 서비스 약관](https://cloud.google.com/terms/service-terms) 20(d)는 생성형 AI 서비스를 18세 미만이 쓰는 앱에 쓰지 못하게 해요. 이 목소리가 거기에 들어가는지, 미리 만든 녹음도 안 되는지는 아직 확인하지 못했어요(2026-12-27). 그래서 개발하며 시험하는 동안만 쓰기로 했어요.

## 되돌리기
`public/voice/st/index.json`을 `[]`로 바꾸면 예전 녹음(`voice/ko/`) → 기기 목소리 차례로 돌아가요. 주제 카드에서만 쓰던 예전 녹음은 앱 용량을 줄이려고 지웠어요(2026-12-27). 필요하면 GitHub 기록에서 되살려요: `git checkout ed4d2c95 -- public/voice/ko` 와 같이 지우기 바로 앞 커밋에서 꺼내요.

## 새로 만들기
```
LEARN_OUT=learn.json npx vitest run learnVoice     # 학습방 문제 글(자주 나오는 차례)
TOPIC_OUT=topic.json npx vitest run topicCards     # 주제 카드 글
QUEST_OUT=q.json npx vitest run quest             # 탐험지도 글(ko/index.json 을 잠깐 []로 두면 모두 모아요)
RAW=<작업 폴더> python3 scripts/voice/google_tts.py need.json   # {열쇠: 글} · 탐험지도는 USAGE=google_usage_map.json
```

## 소리 없는 파일 조심
한 글자 낱말(벼 · 피 · 이 · 뿔 …)은 구글이 가끔 **소리가 거의 없는 파일**을 보내요. 그대로 소리를 키우면 잡음만 나요. 12,036개 가운데 31개가 그랬고 모두 다시 만들었어요. 이제 `google_tts.py`가 받을 때 알아보고 다시 받아요. 그래도 안 되면 "실패"로 알려 주니, 느낌표를 붙여(`그!`) 다시 받아요.
