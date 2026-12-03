"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/v1");
  }, [router]);

  return (
    <main
      style={{
        minHeight: "50vh",
        display: "grid",
        placeItems: "center",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <p>
        <a href="./v1">Continue to Splendidseller</a>
      </p>
    </main>
  );
}
