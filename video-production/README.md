# 🎬 동화책 애니메이션 만들기

책 그림과 녹음을 **그대로** 써서 영상을 만들어요. 앱(`src/` · `public/`)은 읽기만 하고 고치지 않아요.
만든 영상(`out/`)과 복사한 그림 · 녹음(`media/`)은 저장소가 공개라서 올리지 않아요. 아래 명령으로 언제든 다시 만들 수 있어요.

> **지금 방식(사용자가 정함)**: 책 그림을 오려 움직이지 않아요. 캐릭터와 주요 배경만 참고로 주고 장면은 영상 AI가 새로 만들어요 → [`prompts/pu3-p20.md`](prompts/pu3-p20.md)
> ⛔ **유료 AI는 쓰지 않아요(사용자가 정함).** 돈이 드는 것은 금액을 알리는 데서 그치지 않고, 꼭 "써도 돼요"라는 답을 받은 뒤에만 써요. 첫 30초에 약 $4.5를 썼고(`film_usage.json`) 한도는 0으로 잠갔어요.
> - 올릴 그림: `.venv/bin/python tools/refs.py`(책 그림에서 오리기 · 무료) · 프롬프트: `python3 tools/prompts.py` · 이어 붙이기: `.venv/bin/python tools/edit.py`(녹음 · 자막 · 소리 · 무료)
> - 구글 플로에서 직접 만들 때(무료 크레딧): [`prompts/pu3-p20-flow.md`](prompts/pu3-p20-flow.md)
> - 배경 지우기: [BiRefNet_lite](https://huggingface.co/onnx-community/BiRefNet_lite-ONNX)(MIT)
>
> 아래는 처음 시험한 "그림 오려 움직이기" 방식이에요. 그림이 깨지고 움직임이 적어서 더 쓰지 않아요. 녹음 · 소리 모으기와 `finish.sh`만 계속 써요.

## 새 클라우드에서 시작하기
```bash
cd video-production
npm run setup     # givemotion · 주아체 · OpenCV (FFmpeg 와 크롬은 클라우드에 이미 있어요)
npm run assets    # 녹음 · 소리 복사, 그림을 층으로 나누기
npm run render    # out/pu3-p20-test30.mp4 (3~4분)
```
- 문제 찾기 `npm run check` · 한 장만 보기 `npm run still -- -t 12.5 -o out/a.png` · 여러 장 모아 보기 `tools/sheet.sh 영상 결과.jpg 시작 끝 초당장수 가로칸`
- 책 한 권의 글 · 그림 · 녹음 목록: `python3 tools/collect.py --book pu3` → `out/pu3.json`

## 들어 있는 것
| 파일 | 하는 일 |
|---|---|
| `tools/collect.py` | 글 → 녹음 파일 찾기(앱과 같은 방식), 소리 · 글꼴 복사 |
| `tools/layers.py` | 그림에서 캐릭터를 오려 층으로 나누기, 뒤 배경 채우기, 눈꺼풀 살색 |
| `scenes/lib/puppet.js` | 그림 인형 엔진: 카메라 · 몸짓(뼈대) · 눈 깜빡임 · 등불 · 바람 |
| `scenes/pu3-p20/` | 「푸동이와 초록 단추」 19~20쪽, 30초 |
| `tools/finish.sh` | 휴대폰용 MP4(-14 LUFS) |

## 새 장면을 만들 때
1. **얼굴은 다시 그리지 않아요.** 원본 픽셀을 옮기고 기울이기만 해요. 새로 그리는 것은 눈꺼풀(0.2초) · 비 · 물방울 · 꽃잎뿐이에요.
2. 같은 장소의 그림끼리는 배경이 픽셀까지 같은 때가 많아요(3권 19 · 20쪽). 캐릭터 뒤는 먼저 옆 쪽의 진짜 배경으로 채우고, 없을 때만 둘레 색으로 메워요.
3. 몸짓은 작게(머리 3도 · 팔다리 10도 안팎). 크게 돌리면 소매나 벤치가 늘어나요. 걷기 · 뒤돌기는 새 그림이 있어야 해요.
4. 인형의 단추 눈은 `bead: 1`(⌒ 모양으로 감겨요). 위에서만 감기면 화난 눈처럼 보여요.
5. 달리는 장면처럼 발이 아래까지 오면 자막을 옆으로(`.sub.r`). 머리와 발이 화면 밖으로 잘리지 않게 확인해요.

## 소리
- 대사: 앱의 녹음 그대로 · 음악 `bgm-story.mp3`(**영상을 공개하려면 곡의 사용 조건을 먼저 확인해요**)
- 비: `public/audio/ani/rain.mp3`(CC0, `docs/ani.md`)
- 첨벙: ezwa 「[6 short water splashes](https://opengameart.org/content/6-short-water-splashes)」(CC0, 진짜 녹음)
- 글꼴: 주아체(OFL) · 영상 도구: [givemotion](https://github.com/givemotion/givemotion) 0.1.9(MIT)
