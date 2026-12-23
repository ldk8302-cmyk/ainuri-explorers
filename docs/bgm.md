# 배경음악·효과음 (mp3 파일 방식)

기존 WebAudio 단음 방식이 8비트처럼 들려서, 풍성하게 편곡한 mp3 파일로 교체합니다.
파일은 zip으로 전달됩니다. `public/audio/` 폴더에 넣어 주세요.

## BGM 9곡

| 파일 | 화면 | 분위기 |
|---|---|---|
| bgm-home1.mp3 | 홈 | 밝은 키즈팝 (C장조 124BPM) |
| bgm-home2.mp3 | 홈 | 소풍 느낌 키즈팝 (D장조 118BPM) |
| bgm-home3.mp3 | 홈 | 회전목마 바운스 (F장조 126BPM) |
| bgm-adventure.mp3 | 탐험 지도 | 씩씩한 행진 (G장조 128BPM) |
| bgm-study.mp3 | 학습·문제 풀기 | 차분한 피아노 (F장조 92BPM) |
| bgm-playroom.mp3 | 놀이방·미니게임 | 가장 신남 (C장조 140BPM) |
| bgm-story.mp3 | 영어 명작방 | 오르골 동화 (C장조 3/4) |
| bgm-shop.mp3 | 상점 | 경쾌한 마림바 (G장조 122BPM) |
| bgm-sticker.mp3 | 스티커북 | 반짝이는 글로켄 (C장조 112BPM) |

홈은 3곡을 번갈아 재생(한 곡 끝나면 다음 곡), 나머지는 화면마다 해당 곡 루프 재생.
모든 곡은 이음매 없이 루프되도록 만들어졌습니다.

## 효과음 6종

| 파일 | 용도 |
|---|---|
| sfx-tap.mp3 | 기본 버튼 탭 |
| sfx-select.mp3 | 선택·입장 |
| sfx-back.mp3 | 뒤로·닫기 |
| sfx-success.mp3 | 정답·성공 |
| sfx-wrong.mp3 | 오답 (부드럽게) |
| sfx-reward.mp3 | 보상·스티커 획득 |

## 클로드코드 적용 프롬프트

docs/bgm.md를 보고 배경음악을 mp3 파일 방식으로 교체해줘.
1. 전달받은 mp3 15개를 public/audio/에 넣어줘.
2. src/core/sound.ts의 WebAudio 단음 TRACKS 재생을 <audio> 또는 WebAudio 버퍼 재생으로 바꿔줘. 화면별 곡: 홈은 home1·home2·home3 순환, 탐험 adventure, 학습 study, 놀이 playroom, 영어명작 story, 상점 shop, 스티커북 sticker. 화면이 바뀌면 곡도 바뀌고, 같은 화면에서는 끊기지 않게 해줘.
3. 기존 동작 유지: 배경음악 켜기/끄기 설정, TTS가 말할 때 음악 볼륨 줄이기(duck), 첫 터치 후 재생 시작, 백그라운드에서 일시정지.
4. 효과음: 버튼 탭 sfx-tap, 선택·입장 sfx-select, 뒤로·닫기 sfx-back, 정답 sfx-success, 오답 sfx-wrong, 보상·스티커 획득 sfx-reward. 효과음 켜기/끄기 설정과 연동해줘.
5. 모든 화면 오른쪽 위에 작은 소리 켜기/끄기 버튼을 넣어줘 (탐험 지도 포함).
