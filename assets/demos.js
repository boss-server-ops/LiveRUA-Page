/**
 * LiveRUA Video Showcase Configuration
 * ------------------------------------
 * Hero Overview Reel combines all 3 real-robot demonstrations (Coffee -> Chess -> Block Sorting)
 * at 1x real-time; the 3-card Editorial Gallery provides direct access to each individual scenario.
 */

window.LIVERUA_HERO_VIDEO = {
  ready: true,
  videoSrc: "assets/videos/overview_real_robot_reel.mp4",
  posterSrc: "assets/videos/overview_reel_poster.jpg",
  label: "Overview Demonstration · 1× Real-Time",
  caption:
    "Three continuous real-robot demonstrations on a physical 6-degree-of-freedom (6-DoF) tabletop manipulator — (1) coffee bean dual-intervention amount control and anti-spill plate switch (229 ms holds, 0 spilled beans), (2) live voiced chess preemption, safe rollback, and capture (with original audio & English subtitles), and (3) mid-execution block sorting rule switch (shape to color) with basket recovery — all at 1× real-time with zero real-robot training frames."
};

window.LIVERUA_DEMOS = [
  {
    id: "demo1",
    index: "01",
    tag: "Real Robot · Dual Intervention",
    title: "Amount Control & Mid-Pour Plate Switch",
    caption:
      "Both the 2 Hz streaming monitor and frozen RUA planner online: halts in 229 ms to pour half a heaping scoop back into the bowl, then catches a pour above the blue plate in 229 ms (0 spilled beans) and redirects cleanly to the purple plate (0/34 false stops, 1× real-time).",
    ready: true,
    videoSrc: "assets/videos/demo1_coffee_scoop.mp4",
    posterSrc: "assets/videos/demo1_coffee_poster.jpg",
    dropInPath: "assets/videos/demo1_coffee_scoop.mp4"
  },
  {
    id: "demo2",
    index: "02",
    tag: "Real Robot · Live Voice",
    title: "Live Voice Stop, Safe Rollback & Capture",
    caption:
      "Interrupts a tabletop chess move mid-carry by live voice, freezes without dropping the black cannon, safely places it back on its starting square, and executes a two-step rook capture (1× real-time, original audio + English subtitles).",
    ready: true,
    videoSrc: "assets/videos/demo2_xiangqi_rollback.mp4",
    posterSrc: "assets/videos/demo2_poster.jpg",
    dropInPath: "assets/videos/demo2_xiangqi_rollback.mp4"
  },
  {
    id: "demo3",
    index: "03",
    tag: "Real Robot · Rule Switch",
    title: "Mid-Execution Rule Switch & Basket Recovery",
    caption:
      "Starts sorting wooden blocks by shape, halts mid-approach when instructed to switch to color sorting, reaches back into a basket to extract the mismatched green bar, and completes 6/6 first-try grasps into three single-color baskets (1× real-time).",
    ready: true,
    videoSrc: "assets/videos/demo3_sort_rule_switch.mp4",
    posterSrc: "assets/videos/demo3_poster.jpg",
    dropInPath: "assets/videos/demo3_sort_rule_switch.mp4"
  }
];
