"use client";

import { useMemo, useState } from "react";
import TopicCard from "@/components/TopicCard";
import { getRandomTopics } from "@/lib/getRandomTopics";
import { Topic } from "@/lib/topics";

export default function Home() {
  const [selectedTopics, setSelectedTopics] = useState<Topic[]>([]);

  const hasTopics = useMemo(() => selectedTopics.length > 0, [selectedTopics]);

  const handlePickTopics = () => {
    const nextTopics = getRandomTopics(2);
    setSelectedTopics(nextTopics);
  };

  return (
    <main className="min-h-screen bg-zinc-50 px-6 py-12 text-zinc-900">
      <section className="mx-auto flex max-w-5xl flex-col gap-8">
        <header className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm">
          <p className="mb-3 text-sm font-semibold text-zinc-500">Illustration Helper</p>
          <h1 className="mb-3 text-4xl font-bold tracking-tight">일러스트 제작 도우미</h1>
          <p className="max-w-2xl text-sm leading-6 text-zinc-600">
            버튼을 누르면 오늘 그릴 일러스트 주제 2개를 랜덤으로 추천합니다.
            각 주제에는 바로 참고할 수 있는 이미지 검색 링크도 함께 제공합니다.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={handlePickTopics}
              className="rounded-2xl bg-zinc-900 px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
            >
              오늘의 주제 뽑기
            </button>

            {hasTopics && (
              <button
                onClick={handlePickTopics}
                className="rounded-2xl border border-zinc-300 bg-white px-5 py-3 text-sm font-semibold text-zinc-800 transition hover:bg-zinc-100"
              >
                다시 뽑기
              </button>
            )}
          </div>
        </header>

        <section>
          {!hasTopics ? (
            <div className="rounded-3xl border border-dashed border-zinc-300 bg-white p-10 text-center shadow-sm">
              <p className="text-base font-medium text-zinc-700">
                아직 오늘의 주제가 정해지지 않았습니다.
              </p>
              <p className="mt-2 text-sm text-zinc-500">
                위 버튼을 눌러 오늘 그릴 주제 2개를 추천받아 보세요.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {selectedTopics.map((topic) => (
                <TopicCard key={topic.id} topic={topic} />
              ))}
            </div>
          )}
        </section>
      </section>
    </main>
  );
}