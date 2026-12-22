"use client";

import { useEffect } from "react";

export default function BookPage() {
  useEffect(() => {
    const search = window.location.search;
    window.location.replace(`/${search}#book`);
  }, []);

  return (
    <p className="px-6 py-24 text-center text-sm text-neutral-600">Opening the calendar…</p>
  );
}
