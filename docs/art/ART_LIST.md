# 세계 명작·옛이야기 그림 목록 (중요한 순서) — 모두 250장

지금 앱의 세계 명작 7권(`src/data/stories.ts`의 `cat: "world"`)에서 쓰는 그림을 모두 모았어요.

- **장면 그림**: 쪽마다 한 장(`src/art/tales.ts`의 `TALE_SCENES`). 책꽂이 표지는 지금 각 책의 2쪽 장면을 같이 써요.
- **동그라미 그림**: 장면 오른쪽 위에 뜨는 작은 그림(쪽마다 한 친구나 물건).
- **퀴즈 그림**: 다 읽고 푸는 질문의 그림 보기.

화풍은 [`docs/STYLE.md`](../STYLE.md), 프롬프트는 [`docs/art/prompts/`](prompts/)에 있어요.

| 순서 | 무엇 | 장수 | 파일 이름 | 넣을 곳 | 프롬프트 |
|---|---|---|---|---|---|
| 1 | ⭐ 주인공 캐릭터 설정화(장면을 그릴 때 첨부해 얼굴을 맞춰요) | 13 | `ch-cinder.png`, `ch-cinderball.png`, `ch-prince.png`, `ch-snow.png`, `ch-aladdin.png`, `ch-pig1.png`, `ch-pig2.png`, `ch-pig3.png`, `ch-wolf.png`, `ch-redhood.png`, `ch-jack.png`, `ch-bunny.png`, `ch-turtle.png` | `public/art/chars/` | [characters.md](prompts/characters.md) |
| 2 | 📕 표지 겸용 장면(각 책 2쪽) | 12 | `cinderella-p02.png`, `snowwhite-p02.png`, `aladdin-p02.png`, `pigs-p02.png`, `redhood-p02.png`, `jack-p02.png`, `race-p02.png`, `sunmoon-p02.png`, `heungbu-p02.png`, `axe-p02.png`, `kongjwi-p02.png`, `jara-p02.png` | `public/art/tales/<책>/` | 각 책 파일의 2쪽 |
| 3 | 「신데렐라」 나머지 장면 | 11 | `cinderella-p01.png` ~ `cinderella-p12.png` (2쪽 빼고) | `public/art/tales/cinderella/` | [cinderella.md](prompts/cinderella.md) |
| 4 | 「백설공주」 나머지 장면 | 11 | `snowwhite-p01.png` ~ `snowwhite-p12.png` (2쪽 빼고) | `public/art/tales/snowwhite/` | [snowwhite.md](prompts/snowwhite.md) |
| 5 | 「알라딘과 요술 램프」 나머지 장면 | 11 | `aladdin-p01.png` ~ `aladdin-p12.png` (2쪽 빼고) | `public/art/tales/aladdin/` | [aladdin.md](prompts/aladdin.md) |
| 6 | 「아기 돼지 삼형제」 나머지 장면 | 9 | `pigs-p01.png` ~ `pigs-p10.png` (2쪽 빼고) | `public/art/tales/pigs/` | [pigs.md](prompts/pigs.md) |
| 7 | 「빨간 모자」 나머지 장면 | 9 | `redhood-p01.png` ~ `redhood-p10.png` (2쪽 빼고) | `public/art/tales/redhood/` | [redhood.md](prompts/redhood.md) |
| 8 | 「잭과 콩나무」 나머지 장면 | 10 | `jack-p01.png` ~ `jack-p11.png` (2쪽 빼고) | `public/art/tales/jack/` | [jack.md](prompts/jack.md) |
| 9 | 「토끼와 거북이」 나머지 장면 | 8 | `race-p01.png` ~ `race-p09.png` (2쪽 빼고) | `public/art/tales/race/` | [race.md](prompts/race.md) |
| 10 | 「해님 달님」 나머지 장면 | 10 | `sunmoon-p01.png` ~ `sunmoon-p11.png` (2쪽 빼고) | `public/art/tales/sunmoon/` | [sunmoon.md](prompts/sunmoon.md) |
| 11 | 「흥부와 놀부」 나머지 장면 | 10 | `heungbu-p01.png` ~ `heungbu-p11.png` (2쪽 빼고) | `public/art/tales/heungbu/` | [heungbu.md](prompts/heungbu.md) |
| 12 | 「금도끼 은도끼」 나머지 장면 | 8 | `axe-p01.png` ~ `axe-p09.png` (2쪽 빼고) | `public/art/tales/axe/` | [axe.md](prompts/axe.md) |
| 13 | 「콩쥐 팥쥐」 나머지 장면 | 9 | `kongjwi-p01.png` ~ `kongjwi-p10.png` (2쪽 빼고) | `public/art/tales/kongjwi/` | [kongjwi.md](prompts/kongjwi.md) |
| 14 | 「토끼와 자라」 나머지 장면 | 8 | `jara-p01.png` ~ `jara-p09.png` (2쪽 빼고) | `public/art/tales/jara/` | [jara.md](prompts/jara.md) |
| 15 | 조연 캐릭터 설정화 | 43 | `ch-stepmom.png`, `ch-sis1.png`, `ch-mouse.png`, `ch-sis2.png`, `ch-fairygm.png`, `ch-bird.png`, `ch-queen.png`, `ch-hunter.png`, `ch-dwarf.png`, `ch-hag.png`, `ch-aladmom.png`, `ch-magician.png`, `ch-genie.png`, `ch-princessA.png`, `ch-pigmom.png`, `ch-redmom.png`, `ch-grandma.png`, `ch-jackmom.png`, `ch-cow.png`, `ch-oldman.png`, `ch-giant.png`, `ch-hen.png`, `ch-bear.png`, `ch-fox.png`, `ch-hmom.png`, `ch-brother.png`, `ch-sister.png`, `ch-tiger.png`, `ch-nolbu.png`, `ch-heungbu.png`, `ch-hwife.png`, `ch-swallow.png`, `ch-villager.png`, `ch-woodcutter.png`, `ch-spirit.png`, `ch-greedy.png`, `ch-kongjwi.png`, `ch-smom.png`, `ch-patjwi.png`, `ch-seonnyeo.png`, `ch-kongjwi2.png`, `ch-magistrate.png`, `ch-dragonking.png` | `public/art/chars/` | [characters.md](prompts/characters.md) |
| 16 | 이야기 속 물건(동그라미 그림·퀴즈 정답) | 56 | `it-slipper.png`, `it-coach.png`, `it-clock.png`, `it-letter.png`, `it-broom.png`, `it-castle.png`, `it-mirror.png`, `it-apple.png`, `it-bed.png`, `it-flower.png`, `it-lamp.png`, `it-coins.png`, `it-jewels.png`, `it-rock.png`, `it-palace2.png`, `it-basket.png`, `it-hstraw.png`, `it-hstick.png`, `it-hbrick.png`, `it-house.png`, `it-pot.png`, `it-nightcap.png`, `it-bread.png`, `it-tree.png`, `it-beans.png`, `it-beanstalk.png`, `it-goldegg.png`, `it-axeiron.png`, `it-flag.png`, `it-ricecake.png`, `it-choga.png`, `it-giwa.png`, `it-tigerdoor.png`, `it-well.png`, `it-rope.png`, `it-rope2.png`, `it-sorghum.png`, `it-sun.png`, `it-moon.png`, `it-star.png`, `it-gourd.png`, `it-gourdgold.png`, `it-sack.png`, `it-axegold.png`, `it-axesilver.png`, `it-hoe.png`, `it-jar.png`, `it-jarhole.png`, `it-kshoe.png`, `it-palanquin.png`, `it-blackcow.png`, `it-toad.png`, `it-fish.png`, `it-cat.png`, `it-crab.png`, `it-sock.png` | `public/art/items/` | [items.md](prompts/items.md) |
| 17 | 퀴즈 보기에만 나오는 물건(그림책 퀴즈 전용 — 다른 놀이 그림은 그대로) | 12 | `it-crown.png`, `it-umbrella.png`, `it-ball.png`, `it-cake.png`, `it-banana.png`, `it-goblin.png`, `it-sheep.png`, `it-duck.png`, `it-pizza.png`, `it-candy.png`, `it-carrot.png`, `it-cookie.png` | `public/art/items/` | [items.md](prompts/items.md) |

## 쪽마다 쓰는 그림

| 책 | 쪽 | 장면 파일 | 나오는 캐릭터 |
|---|---|---|---|
| 신데렐라 | 1 | `cinderella-p01.png` | 신데렐라(일하는 옷), 새엄마, 첫째 언니 |
| 신데렐라 | 2 (표지) | `cinderella-p02.png` | 신데렐라(일하는 옷), 생쥐 친구들 |
| 신데렐라 | 3 | `cinderella-p03.png` | 새엄마, 첫째 언니, 둘째 언니 |
| 신데렐라 | 4 | `cinderella-p04.png` | 신데렐라(일하는 옷) |
| 신데렐라 | 5 | `cinderella-p05.png` | 신데렐라(일하는 옷), 요정 할머니 |
| 신데렐라 | 6 | `cinderella-p06.png` | 신데렐라(무도회 드레스), 생쥐 친구들 |
| 신데렐라 | 7 | `cinderella-p07.png` | 신데렐라(무도회 드레스), 요정 할머니 |
| 신데렐라 | 8 | `cinderella-p08.png` | 신데렐라(무도회 드레스), 왕자님 |
| 신데렐라 | 9 | `cinderella-p09.png` | 신데렐라(무도회 드레스) |
| 신데렐라 | 10 | `cinderella-p10.png` | 왕자님, 첫째 언니, 둘째 언니 |
| 신데렐라 | 11 | `cinderella-p11.png` | 왕자님, 신데렐라(일하는 옷) |
| 신데렐라 | 12 | `cinderella-p12.png` | 왕자님, 신데렐라(무도회 드레스), 생쥐 친구들 |
| 백설공주 | 1 | `snowwhite-p01.png` | 백설공주, 파랑새 |
| 백설공주 | 2 (표지) | `snowwhite-p02.png` | 왕비 |
| 백설공주 | 3 | `snowwhite-p03.png` | 왕비, 사냥꾼 |
| 백설공주 | 4 | `snowwhite-p04.png` | 백설공주, 사냥꾼 |
| 백설공주 | 5 | `snowwhite-p05.png` | 백설공주 |
| 백설공주 | 6 | `snowwhite-p06.png` | 백설공주, 일곱 난쟁이 |
| 백설공주 | 7 | `snowwhite-p07.png` | 백설공주, 일곱 난쟁이 |
| 백설공주 | 8 | `snowwhite-p08.png` | 할머니로 변장한 왕비 |
| 백설공주 | 9 | `snowwhite-p09.png` | 할머니로 변장한 왕비, 백설공주 |
| 백설공주 | 10 | `snowwhite-p10.png` | 백설공주, 일곱 난쟁이 |
| 백설공주 | 11 | `snowwhite-p11.png` | 백설공주, 왕자님, 일곱 난쟁이 |
| 백설공주 | 12 | `snowwhite-p12.png` | 백설공주, 왕자님, 일곱 난쟁이 |
| 알라딘과 요술 램프 | 1 | `aladdin-p01.png` | 알라딘, 알라딘 엄마 |
| 알라딘과 요술 램프 | 2 (표지) | `aladdin-p02.png` | 알라딘, 나쁜 마법사 |
| 알라딘과 요술 램프 | 3 | `aladdin-p03.png` | 알라딘 |
| 알라딘과 요술 램프 | 4 | `aladdin-p04.png` | 알라딘, 나쁜 마법사 |
| 알라딘과 요술 램프 | 5 | `aladdin-p05.png` | 알라딘, 램프의 요정 지니 |
| 알라딘과 요술 램프 | 6 | `aladdin-p06.png` | 알라딘, 알라딘 엄마, 램프의 요정 지니 |
| 알라딘과 요술 램프 | 7 | `aladdin-p07.png` | 알라딘, 공주님(알라딘) |
| 알라딘과 요술 램프 | 8 | `aladdin-p08.png` | 알라딘, 공주님(알라딘), 램프의 요정 지니 |
| 알라딘과 요술 램프 | 9 | `aladdin-p09.png` | 나쁜 마법사 |
| 알라딘과 요술 램프 | 10 | `aladdin-p10.png` | 나쁜 마법사, 램프의 요정 지니 |
| 알라딘과 요술 램프 | 11 | `aladdin-p11.png` | 알라딘, 공주님(알라딘), 나쁜 마법사 |
| 알라딘과 요술 램프 | 12 | `aladdin-p12.png` | 알라딘, 공주님(알라딘), 램프의 요정 지니 |
| 아기 돼지 삼형제 | 1 | `pigs-p01.png` | 엄마 돼지, 첫째 돼지, 둘째 돼지, 셋째 돼지 |
| 아기 돼지 삼형제 | 2 (표지) | `pigs-p02.png` | 첫째 돼지 |
| 아기 돼지 삼형제 | 3 | `pigs-p03.png` | 둘째 돼지 |
| 아기 돼지 삼형제 | 4 | `pigs-p04.png` | 셋째 돼지 |
| 아기 돼지 삼형제 | 5 | `pigs-p05.png` | 늑대, 첫째 돼지 |
| 아기 돼지 삼형제 | 6 | `pigs-p06.png` | 늑대, 첫째 돼지, 둘째 돼지 |
| 아기 돼지 삼형제 | 7 | `pigs-p07.png` | 늑대 |
| 아기 돼지 삼형제 | 8 | `pigs-p08.png` | 첫째 돼지, 둘째 돼지, 셋째 돼지 |
| 아기 돼지 삼형제 | 9 | `pigs-p09.png` | 늑대, 첫째 돼지 |
| 아기 돼지 삼형제 | 10 | `pigs-p10.png` | 첫째 돼지, 둘째 돼지, 셋째 돼지 |
| 빨간 모자 | 1 | `redhood-p01.png` | 빨간 모자 |
| 빨간 모자 | 2 (표지) | `redhood-p02.png` | 빨간 모자 엄마, 빨간 모자 |
| 빨간 모자 | 3 | `redhood-p03.png` | 빨간 모자, 늑대 |
| 빨간 모자 | 4 | `redhood-p04.png` | 빨간 모자, 늑대 |
| 빨간 모자 | 5 | `redhood-p05.png` | 늑대 |
| 빨간 모자 | 6 | `redhood-p06.png` | 늑대, 빨간 모자 |
| 빨간 모자 | 7 | `redhood-p07.png` | 늑대, 빨간 모자 |
| 빨간 모자 | 8 | `redhood-p08.png` | 늑대, 사냥꾼 |
| 빨간 모자 | 9 | `redhood-p09.png` | 할머니, 빨간 모자, 사냥꾼 |
| 빨간 모자 | 10 | `redhood-p10.png` | 빨간 모자 엄마, 빨간 모자, 할머니, 늑대 |
| 잭과 콩나무 | 1 | `jack-p01.png` | 잭의 엄마, 잭, 늙은 소 |
| 잭과 콩나무 | 2 (표지) | `jack-p02.png` | 잭, 늙은 소, 콩 할아버지 |
| 잭과 콩나무 | 3 | `jack-p03.png` | 잭, 콩 할아버지 |
| 잭과 콩나무 | 4 | `jack-p04.png` | 잭의 엄마, 잭 |
| 잭과 콩나무 | 5 | `jack-p05.png` | 잭 |
| 잭과 콩나무 | 6 | `jack-p06.png` | 잭 |
| 잭과 콩나무 | 7 | `jack-p07.png` | 거인, 잭 |
| 잭과 콩나무 | 8 | `jack-p08.png` | 거인, 황금 알을 낳는 암탉 |
| 잭과 콩나무 | 9 | `jack-p09.png` | 거인, 잭, 황금 알을 낳는 암탉 |
| 잭과 콩나무 | 10 | `jack-p10.png` | 잭, 잭의 엄마 |
| 잭과 콩나무 | 11 | `jack-p11.png` | 잭, 잭의 엄마, 황금 알을 낳는 암탉 |
| 토끼와 거북이 | 1 | `race-p01.png` | 토끼, 거북이 |
| 토끼와 거북이 | 2 (표지) | `race-p02.png` | 토끼, 거북이 |
| 토끼와 거북이 | 3 | `race-p03.png` | 토끼, 거북이, 곰(구경꾼), 여우(구경꾼) |
| 토끼와 거북이 | 4 | `race-p04.png` | 토끼, 거북이 |
| 토끼와 거북이 | 5 | `race-p05.png` | 토끼 |
| 토끼와 거북이 | 6 | `race-p06.png` | 토끼, 거북이 |
| 토끼와 거북이 | 7 | `race-p07.png` | 토끼, 거북이 |
| 토끼와 거북이 | 8 | `race-p08.png` | 토끼, 거북이, 곰(구경꾼) |
| 토끼와 거북이 | 9 | `race-p09.png` | 토끼, 거북이 |
| 해님 달님 | 1 | `sunmoon-p01.png` | 오누이 엄마, 오빠, 동생 |
| 해님 달님 | 2 (표지) | `sunmoon-p02.png` | 오누이 엄마, 호랑이 |
| 해님 달님 | 3 | `sunmoon-p03.png` | 호랑이 |
| 해님 달님 | 4 | `sunmoon-p04.png` | 호랑이 |
| 해님 달님 | 5 | `sunmoon-p05.png` | 오빠, 동생 |
| 해님 달님 | 6 | `sunmoon-p06.png` | 오빠, 동생 |
| 해님 달님 | 7 | `sunmoon-p07.png` | 오빠, 동생, 호랑이 |
| 해님 달님 | 8 | `sunmoon-p08.png` | 오빠, 동생, 호랑이 |
| 해님 달님 | 9 | `sunmoon-p09.png` | 오빠, 동생, 호랑이 |
| 해님 달님 | 10 | `sunmoon-p10.png` | 호랑이 |
| 해님 달님 | 11 | `sunmoon-p11.png` | 오빠, 동생 |
| 흥부와 놀부 | 1 | `heungbu-p01.png` | 놀부, 흥부 |
| 흥부와 놀부 | 2 (표지) | `heungbu-p02.png` | 흥부, 흥부 아내, 오빠, 동생 |
| 흥부와 놀부 | 3 | `heungbu-p03.png` | 흥부, 제비 |
| 흥부와 놀부 | 4 | `heungbu-p04.png` | 흥부, 제비 |
| 흥부와 놀부 | 5 | `heungbu-p05.png` | 흥부, 흥부 아내 |
| 흥부와 놀부 | 6 | `heungbu-p06.png` | 흥부, 마을 이웃 |
| 흥부와 놀부 | 7 | `heungbu-p07.png` | 놀부, 제비 |
| 흥부와 놀부 | 8 | `heungbu-p08.png` | 놀부 |
| 흥부와 놀부 | 9 | `heungbu-p09.png` | 놀부 |
| 흥부와 놀부 | 10 | `heungbu-p10.png` | 놀부, 흥부 |
| 흥부와 놀부 | 11 | `heungbu-p11.png` | 놀부, 흥부, 흥부 아내, 동생 |
| 금도끼 은도끼 | 1 | `axe-p01.png` | 나무꾼 |
| 금도끼 은도끼 | 2 (표지) | `axe-p02.png` | 나무꾼 |
| 금도끼 은도끼 | 3 | `axe-p03.png` | 나무꾼 |
| 금도끼 은도끼 | 4 | `axe-p04.png` | 산신령님, 나무꾼 |
| 금도끼 은도끼 | 5 | `axe-p05.png` | 산신령님, 나무꾼 |
| 금도끼 은도끼 | 6 | `axe-p06.png` | 산신령님, 나무꾼 |
| 금도끼 은도끼 | 7 | `axe-p07.png` | 나무꾼 |
| 금도끼 은도끼 | 8 | `axe-p08.png` | 산신령님, 욕심쟁이 이웃 |
| 금도끼 은도끼 | 9 | `axe-p09.png` | 욕심쟁이 이웃 |
| 콩쥐 팥쥐 | 1 | `kongjwi-p01.png` | 콩쥐, 새어머니, 팥쥐 |
| 콩쥐 팥쥐 | 2 (표지) | `kongjwi-p02.png` | 콩쥐 |
| 콩쥐 팥쥐 | 3 | `kongjwi-p03.png` | 콩쥐, 새어머니, 팥쥐 |
| 콩쥐 팥쥐 | 4 | `kongjwi-p04.png` | 콩쥐 |
| 콩쥐 팥쥐 | 5 | `kongjwi-p05.png` | 콩쥐 |
| 콩쥐 팥쥐 | 6 | `kongjwi-p06.png` | 콩쥐 |
| 콩쥐 팥쥐 | 7 | `kongjwi-p07.png` | 콩쥐, 선녀님 |
| 콩쥐 팥쥐 | 8 | `kongjwi-p08.png` | 고운 옷 콩쥐 |
| 콩쥐 팥쥐 | 9 | `kongjwi-p09.png` | 원님, 팥쥐 |
| 콩쥐 팥쥐 | 10 | `kongjwi-p10.png` | 원님, 고운 옷 콩쥐 |
| 토끼와 자라 | 1 | `jara-p01.png` | 용왕님, 거북이 |
| 토끼와 자라 | 2 (표지) | `jara-p02.png` | 거북이 |
| 토끼와 자라 | 3 | `jara-p03.png` | 거북이, 토끼 |
| 토끼와 자라 | 4 | `jara-p04.png` | 거북이, 토끼 |
| 토끼와 자라 | 5 | `jara-p05.png` | 용왕님, 토끼, 거북이 |
| 토끼와 자라 | 6 | `jara-p06.png` | 토끼, 용왕님 |
| 토끼와 자라 | 7 | `jara-p07.png` | 거북이, 토끼 |
| 토끼와 자라 | 8 | `jara-p08.png` | 거북이, 토끼 |
| 토끼와 자라 | 9 | `jara-p09.png` | 토끼, 거북이 |

## 그림을 다 만든 뒤

- 파일을 위 이름 그대로 `public/art/...` 폴더에 넣어 주세요(또는 채팅에 올려 주세요).
- 초록 배경 지우기, 크기 줄이기(장면 1024→720px webp, 캐릭터·물건 512px 투명 webp), 앱 코드 연결은 Claude가 해요.
- 그림이 없는 쪽은 지금 그림이 그대로 나와요(조금씩 바꿔도 괜찮아요).

## 첫 시계 수업(`public/art/clock/`)
- 누리 몸짓 5장(`n-*` · `nt-point`), 노란 시계 테두리(`ring`), 선물 상자(`gift`): 모두 사용자가 뮤즈로 만든 그림을 잘라 썼어요. 시계의 종 · 발 · 바늘은 코드로 그려요(`src/art/alarmClock.ts`).
