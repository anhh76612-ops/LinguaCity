#!/usr/bin/env bash
# Chạy các bước index_scene bằng Blender ngầm (không làm đứng Blender đang mở).
#   ./bg.sh terrain_test2,fit_walls_tt2_all          -> mở cache (nếu có), chạy lần lượt, lưu lại cache
#   NOCACHE=1 ./bg.sh ...                            -> bắt đầu từ Blender trống
# Log: out/bg_<giờ>.log ; cache: assets/cache/scenes.blend (chứa các scene nguồn đã dựng: AssetKit, RockReview, ...)
cd "$(dirname "$0")"
BL="/c/Program Files/Blender Foundation/Blender 5.3/blender.exe"
CACHE="assets/cache/scenes.blend"; LOG="out/bg_$(date +%H%M%S).log"
ARGS=(-b)
[ -z "$NOCACHE" ] && [ -f "$CACHE" ] && ARGS+=("$CACHE")
LI_STEPS="$1" LI_SAVE="$(pwd -W)/$CACHE" "$BL" "${ARGS[@]}" --python index_scene/bg_run.py > "$LOG" 2>&1
rc=$?; echo "log: $LOG  exit: $rc"; grep -E "^\[bg\]|Error|Traceback" "$LOG" | tail -20; exit $rc
