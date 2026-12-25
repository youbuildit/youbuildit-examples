"""Builds banner.webp and the still, banner.png, from the frames render.mjs drew."""

import json
import sys
from pathlib import Path

from PIL import Image

brand = Path(__file__).parent
frames = json.loads((Path(sys.argv[1]) / "list.json").read_text())
images = [Image.open(f).convert("RGBA").resize((1600, 880), Image.LANCZOS) for f, _, _ in frames]
images[0].save(
    brand / "banner.webp",
    save_all=True,
    append_images=images[1:],
    duration=[ticks * 115 for _, ticks, _ in frames],
    loop=0,
    quality=82,
    method=3,
    allow_mixed=True,
)
# The still is the finished Test scene, the third one.
images[max(i for i, (_, _, scene) in enumerate(frames) if scene == 2)].save(brand / "banner.png")
