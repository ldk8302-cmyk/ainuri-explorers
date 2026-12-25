/** 🌟 첫 화면(73단계): 별빛 바다의 섬 위로 누리가 날아와 함께 가자고 불러요. 그림은 층층이 따로 움직여요 */
const im = (c: string, f: string) => `<img class="${c}" src="art/${f}.webp" alt="" draggable="false">`;
/** 별: [가로 %, 세로 %, 크기, 늦게 반짝이는 시간] */
const STARS = [[8, 7, 13, 0], [88, 5, 17, 1.1], [22, 29, 9, 0.6], [78, 27, 11, 1.8], [50, 4, 8, 2.2], [94, 37, 9, 0.3], [5, 42, 12, 1.5], [66, 33, 7, 2.6], [35, 36, 7, 0.9], [13, 18, 7, 2], [90, 17, 7, 0.7], [58, 25, 6, 1.3]];
export const startHtml = () => `<div class="stsky" aria-hidden="true">${STARS.map(([x, y, s, d]) => `<i style="left:${x}%;top:${y}%;width:${s}px;height:${s}px;animation-delay:${d}s"></i>`).join("")}<u></u></div>
  <div class="stland" aria-hidden="true">${im("stisle", "islands/is-6")}</div>
  <h1 class="stt"><span class="t1">아이누리</span> <span class="t2">탐험대</span></h1>
  <p class="stsub">별빛 섬으로 떠나는 신비한 모험!</p>
  <div class="stcast" aria-hidden="true"><b class="stglow"></b>${im("stnuri", "nuri/nu-4-happy")}${im("stf f1", "items/it-shop-e_puppy")}${im("stf f2", "code/cr-cheer")}${im("stf f3", "items/it-shop-d_dino")}</div>
  <div class="stgo"><div class="stfeat"><span>🏝️<b>여섯 섬 탐험</b></span><span>🥚<b>누리 키우기</b></span><span>📚<b>그림책 놀이</b></span></div>
  <button type="button" class="stbtn">모험 시작하기!</button></div>`;
