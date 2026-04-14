import { Topic, topics } from "@/lib/topics";

export function getRandomTopics(count: number): Topic[] {
  const uniqueTopics = [...topics];
  const shuffled = uniqueTopics.sort(() => Math.random() - 0.5);

  return shuffled.slice(0, count);
}