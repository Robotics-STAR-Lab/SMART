<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/smart-dark.svg">
    <img src="assets/smart-light.svg" width="278" alt="SMART">
  </picture>
</p>

<h2 align="center">Self-Refining Scene Memory toward<br>Open-World Robot Autonomy</h2>

<p align="center">
  <a href="https://zager-zhang.github.io/">Mingjie&nbsp;Zhang</a><sup>1∗</sup>, <a href="https://tengkaiz.github.io/">Tengkai&nbsp;Zhuang</a><sup>1∗</sup>, <a href="https://tracylucia.github.io/">Xinlu&nbsp;Yan</a><sup>3</sup>, <a href="https://chengkaiwu.me/">Chengkai&nbsp;Wu</a><sup>1</sup>, <a href="https://gy920.github.io/">Guiyong&nbsp;Zheng</a><sup>4</sup>,<br>
  Jinni&nbsp;Zhou<sup>1</sup>, Jie&nbsp;Mei<sup>3</sup>, <a href="https://personal.hkust-gz.edu.cn/junma/people-page.html">Jun&nbsp;Ma</a><sup>1</sup>, <a href="https://robotics-star.com/people">Boyu&nbsp;Zhou</a><sup>2†</sup>
</p>

<p align="center">
  <sup>1</sup> HKUST (Guangzhou) &nbsp; <sup>2</sup> SUSTech<br>
  <sup>3</sup> HIT Shenzhen &nbsp; <sup>4</sup> Sun Yat-sen University<br>
  <sub>∗ Equal contribution &nbsp;&nbsp; † Corresponding author</sub>
</p>

<p align="center">
  <a href="https://arxiv.org/abs/2612.09451"><img src="assets/paper.svg" alt="Paper on arXiv"></a>
  <a href="https://robotics-star.com/SMART/"><img src="assets/homepage.svg" alt="SMART project page"></a>
  <a href="#citation"><img src="assets/citation.svg" alt="Cite with BibTeX"></a>
  <a href="#license"><img src="assets/license.svg" alt="Content license: CC BY-NC 4.0"></a>
</p>

<p align="center">
  <em>SMART uses gaps in its <strong>3D scene memory</strong> to decide where to look next.<br>Each observation refines the same memory the robot uses to navigate.</em>
</p>

## Open-Plan Home

<p align="center">
  <img src="assets/home.jpg" width="720" alt="Open-plan home showing the robot's exploration path and 3D scene memory">
</p>
<p align="center">
  <em>SMART maps 80 objects to four regions, distinguishing the kitchen and living area without a wall.</em>
</p>

<p align="center">
  <img src="assets/home-navigation.jpg" width="720" alt="Sixteen navigation requests and their target locations, including three tissue boxes in different rooms">
</p>
<p align="center">
  <em>The robot completed 16 requests, including finding tissue boxes in three different rooms.</em>
</p>

## Workspace Environment

<p align="center">
  <img src="assets/workspace-exploration.jpg" width="720" alt="Six snapshots of the growing workspace map from 44 to 448 seconds">
</p>
<p align="center">
  <em>In 448 seconds, the robot mapped 380 objects across nine functional regions.</em>
</p>

<p align="center">
  <img src="assets/workspace.jpg" width="720" alt="Routes through the workspace and navigation targets grouped by room">
</p>
<p align="center">
  <em>The robot used the same memory to complete all 21 navigation requests.</em>
</p>

## 1-Hour Stress Test in a Changing Environment

<p align="center">
  <img src="assets/changes.jpg" width="720" alt="Scene memory updates after a first-aid kit was removed and a jar was moved">
</p>
<p align="center">
  <em>During a one-hour run, SMART revised its memory as people moved, removed and returned objects.</em>
</p>

## Citation

```bibtex
@misc{zhang2026smart,
  title         = {{Self-Refining Scene Memory toward Open-World Robot Autonomy}},
  author        = {Zhang, Mingjie and Zhuang, Tengkai and Yan, Xinlu and
                   Wu, Chengkai and Zheng, Guiyong and Zhou, Jinni and
                   Mei, Jie and Ma, Jun and Zhou, Boyu},
  year          = {2026},
  archivePrefix = {arXiv},
  eprint        = {2612.09451},
  url           = {https://arxiv.org/abs/2612.09451}
}
```

*Code will come soon.*

## License

Unless otherwise noted, the SMART team's original documentation, figures, and videos in this repository and on the [project website](https://robotics-star.com/SMART/) are licensed under [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/).

You may share and adapt these materials for noncommercial purposes. Please credit the SMART authors, link to the source and the [license](LICENSE), and indicate any changes.

This license excludes the paper itself, third-party materials, and all software, including the website code. The SMART source code will be released separately under its own license.
