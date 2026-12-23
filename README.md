# 韩蓓蓓 · AI 产品经理作品集

React + TypeScript + Vite 多页面静态网站。使用 npm ci 安装依赖，npm run dev 本地开发。npm run build 先检查类型再生成 dist，npm run preview 可本地预览生产构建。部署时将 dist 作为站点根目录，并开启目录默认 index.html。

| 页面 | 路径 |
| --- | --- |
| 个人介绍、项目、教育与联系方式 | / |
| 知据 | /work/zhiju/ |
| 知据产品需求文档 | /work/zhiju/prd/ |
| CodeMate | /work/codemate/ |
| CodeMate 产品需求文档 | /work/codemate/prd/ |
| GAZE | /research/gaze/ |
| 生产者消费者项目介绍 | /work/producer-consumer/ |
| 独立微课播放器 | /work/producer-consumer/video/ |

项目资料、图注和链接集中在 src/projects.ts。两个 PRD 为独立编写的网页精编版，原始 Word 不随站点发布。知据的离线回放使用预设结果。CodeMate 的静态分析、人工验收与产品外的结账函数实验分别说明。GAZE 链接至站内论文 /media/GAZE.pdf。

旧地址 /work/producer-consumer/#video 会跳转到独立播放器。原始视频 public/media/线程同步的奥秘——生产者消费者问题探索.mp4 约 266 MB，截图取自生产者消费者模拟平台使用说明，部署时检查单文件大小限制及 MP4 字节范围请求支持。站点含个人联系方式和证书图片。
