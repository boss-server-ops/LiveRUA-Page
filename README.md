# LiveRUA — Project Website

Standalone static academic project webpage for **LiveRUA**: *Towards Real-Time, Physically Interactive Robot-Use Agents*.

- **Paper (arXiv)**: https://arxiv.org/abs/2612.34811
- **Live Page**: https://boss-server-ops.github.io/LiveRUA-Page/
- **Code Repository**: https://github.com/boss-server-ops/LiveRUA
- **Pre-trained LoRA Weights**: https://huggingface.co/heart666888/LiveRUA-JoyAI-VL-8B-LoRA
- **Full HD Demo Videos**: https://github.com/boss-server-ops/LiveRUA/releases/tag/v1.0-demos

Zero build tools required — works directly on **GitHub Pages** or by opening `index.html` locally.

---

## Swapping Hero Overview & 3-Card Real-Robot Gallery Videos

Both the top **Overview Reel** (`window.LIVERUA_HERO_VIDEO`) and the **3-Card Real-World Demonstrations Gallery** (`window.LIVERUA_DEMOS`) are configured in [`assets/demos.js`](assets/demos.js).

1. Transcode each clip to web-ready H.264 MP4 (`yuv420p` + `+faststart`):
   ```bash
   ffmpeg -i input.mp4 -c:v libx264 -pix_fmt yuv420p -crf 22 -preset medium \
     -movflags +faststart -c:a aac -b:a 128k assets/videos/demo_clip.mp4
   ```
2. Update `title`, `caption`, `videoSrc`, `posterSrc`, and `ready: true` in [`assets/demos.js`](assets/demos.js).
3. Refresh `index.html` — the overview player and 3-column gallery update automatically.

---

## Local Preview

```bash
python -m http.server 8080
# Open http://localhost:8080
```

## Directory Layout

```text
LiveRUA-Page/
├── index.html
├── README.md
└── assets/
    ├── styles.css
    ├── demos.js
    ├── script.js
    ├── logos/
    │   ├── onerobotics.svg
    │   └── hkust_gz.png
    ├── figures/
    │   ├── fig0_liverua_architecture.png
    │   ├── fig1_method_roadmap.png
    │   ├── fig2_results_overview.png
    │   ├── fig3_robodojo_zeroshot.png
    │   └── fig5_real_robot_demo.png
    └── videos/
        ├── overview_real_robot_reel.mp4
        ├── overview_reel_poster.jpg
        ├── demo1_coffee_scoop.mp4
        ├── demo1_coffee_poster.jpg
        ├── demo2_xiangqi_rollback.mp4
        ├── demo2_poster.jpg
        ├── demo3_sort_rule_switch.mp4
        └── demo3_poster.jpg
```
