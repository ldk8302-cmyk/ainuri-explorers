# 🎻 악기 소리(72단계)

예체능에서 듣고 연주하는 악기는 모두 **실제 악기 녹음**이에요. `scripts/audio/instruments.py`가 녹음을 다듬어 `public/audio/inst/`에 넣고 `src/data/instSamples.ts`를 만들어요.

| 소리 | 받은 곳 | 허가 |
|---|---|---|
| 피아노(Steinway B) · 리코더(바로크 소프라노) · 실로폰 · 북(프레임 드럼) · 손뼉 · 탬버린 · 트라이앵글 | [Versilian Community Sample Library](https://github.com/sgossner/VCSL) | CC0 1.0 |
| 바이올린(독주) · 트럼펫 | [VSCO 2 Community Edition](https://github.com/sgossner/VSCO-2-CE) | CC0 1.0 |
| 통기타 | [tonejs-instruments](https://github.com/nbrosowsky/tonejs-instruments) (N. P. Brosowsky, 원래 녹음: University of Iowa Electronic Music Studios) | CC BY 3.0 |
| 캐스터네츠 · 마라카스 | FluidR3 GM SoundFont (Frank Wen, 데비안 `fluid-soundfont-gm`) | MIT |

- 고친 점: 앞의 빈 소리 자르기 · 길이 줄이기 · 소리 크기 맞추기 · mp3로 바꾸기.
- 가장 가까운 음의 녹음을 반음~두 음 안에서만 조금 빠르게 · 느리게 틀어 음을 맞춰요(`real1`).
- 음악 문제에서는 배경음악이 완전히 쉬어요(`quietBgm`).
