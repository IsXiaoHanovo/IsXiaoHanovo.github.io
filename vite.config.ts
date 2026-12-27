import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const root = process.cwd();
export default defineConfig({
  plugins: [react()],
  build: { rollupOptions: { input: {
    home: resolve(root, "index.html"),
    ideaTanjoo: resolve(root, "ideas/tanjoo/index.html"),
    ideaNianjia: resolve(root, "ideas/nianjia/index.html"),
    ideaSalesgym: resolve(root, "ideas/salesgym/index.html"),
    ideaRuchu: resolve(root, "ideas/ruchu/index.html"),
    ideaFlowfit: resolve(root, "ideas/flowfit/index.html"),
    codemate: resolve(root, "work/codemate/index.html"),
    zhiju: resolve(root, "work/zhiju/index.html"),
    zhijuPrd: resolve(root, 'work/zhiju/prd/index.html'),
    codematePrd: resolve(root, 'work/codemate/prd/index.html'),
    producerConsumer: resolve(root, "work/producer-consumer/index.html"),
    lessonVideo: resolve(root, 'work/producer-consumer/video/index.html'),
    gaze: resolve(root, "research/gaze/index.html"),
  } } },
});
