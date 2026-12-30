import { PlayCircle } from "lucide-react";
import ChapterVideoManager from "./ChapterVideoManager";

export default function VideoPlayer() {
  return (
    <section className="rounded-3xl bg-white p-6 shadow-lg">
      <div className="mb-6 flex items-center gap-3">
        <PlayCircle className="text-blue-600" size={28} aria-hidden="true" />
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Introduction to Robotics
          </h2>
          <p className="text-slate-500">Chapter 1 • Reading lesson and assessment</p>
        </div>
      </div>
      <ChapterVideoManager chapter={1} />
    </section>
  );
}
