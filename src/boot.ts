import { inFrame, isWide, openFrame } from "./wide";
// 맨 바깥: 가로 틀만 열어요 · 틀 안쪽(또는 세로 시험): 진짜 앱을 시작해요
if (isWide() && !inFrame()) openFrame();
else { if (isWide()) document.documentElement.classList.add("wide"); import("./main"); }
