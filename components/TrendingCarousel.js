"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { photo } from "@/lib/images";
import { getPostHref } from "@/lib/data";

export default function TrendingCarousel({ posts }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (posts.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % posts.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [posts.length]);

  if (!posts.length) return null;

  return (
    <div className="sidebar-widget carousel">
      <div className="widget-title">Trending Now</div>
      <div className="carousel-viewport">
        <div
          className="carousel-track"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {posts.map((post, i) => (
            <Link href={getPostHref(post)} className="carousel-slide" key={post.slug}>
              <div className="carousel-slide-media">
                <Image src={photo(post.image, 480, 300)} alt={post.title} width={320} height={200} />
              </div>
              <div className="carousel-slide-body">
                <span className="carousel-slide-index">
                  {String(i + 1).padStart(2, "0")} / {String(posts.length).padStart(2, "0")}
                </span>
                <h4 className="carousel-slide-title">{post.title}</h4>
              </div>
            </Link>
          ))}
        </div>
      </div>
      <div className="carousel-dots">
        {posts.map((_, i) => (
          <button
            key={i}
            className={`carousel-dot${i === index ? " is-active" : ""}`}
            aria-label={`Show slide ${i + 1}`}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </div>
  );
}
