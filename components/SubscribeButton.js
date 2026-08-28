"use client";

import { useSubscribe } from "@/lib/SubscribeContext";

export default function SubscribeButton({ children = "Sign Up Now", className = "" }) {
  const { open } = useSubscribe();
  return (
    <button type="button" className={className} onClick={open}>
      {children}
    </button>
  );
}
