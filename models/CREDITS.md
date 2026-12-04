# 모델 출처

## RobotExpressive.glb
- 제작: Tomás Laulhé (Quaternius) — https://quaternius.com/
- 수정: Don McCurdy (표정 morph target 3개 추가, FBX2GLTF 변환, 재질 정리)
- 라이선스: **CC0 1.0** (퍼블릭 도메인) — 출처 표기 의무는 없지만 감사의 뜻으로 적는다.
- 받은 곳: https://github.com/mrdoob/three.js/tree/dev/examples/models/gltf/RobotExpressive (2026-12-01)
- 들어 있는 애니메이션: Dance, Death, Idle, Jump, No, Punch, Running, Sitting, Standing, ThumbsUp, Walking, WalkJump, Wave, Yes

## cast/*.glb (주인공 · 마을 사람 · 적, 21~22단계)
- 몸 · 뼈대 · 동작 76개: **KayKit Adventurers** — 제작 Kay Lousberg, https://kaylousberg.com/ · 라이선스 **CC0 1.0**
- 동물 머리 · 귀 · 꼬리 · 앞발 · 가시, 옷 색 바꾸기, 망토 줄이기, 할머니 머릿수건 · 백발: 이 프로젝트의 Blender 스크립트 `tools/blender/animalize.py`로 만듦
- `anims.glb`: KayKit 동작만 담은 공용 파일(`tools/blender/make_anims.py`)
- 모든 파일은 meshopt로 압축(`@gltf-transform/cli meshopt`). 만드는 법은 `docs/기획/02-캐릭터-제작-파이프라인.md`
- `RobotExpressive.glb`는 배역표에 없는 NPC가 생길 때의 대체 모델로 남겨 둔다
- `wolf.glb`(23단계): 잿빛을 털어낸 늑대 — 같은 방식으로 만듦
