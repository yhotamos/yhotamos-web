"use client";

import { Button } from "@/components/ui/button";

export default function EmbedError({ reset }: { reset: () => void }) {
  return (
    <main className="p-4 text-sm">
      <p className="mb-3">プロダクトを読み込めませんでした。</p>
      <Button type="button" variant="outline" onClick={reset}>再読み込み</Button>
    </main>
  );
}
