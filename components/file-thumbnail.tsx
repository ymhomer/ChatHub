"use client";

import { useEffect, useRef, useState } from "react";
import { FileText, Film, Image as ImageIcon } from "lucide-react";
import { backendFetch } from "@/lib/site-urls";

const maxThumbnailBytes = 5 * 1024 * 1024;
const maxVideoBytes = 1024 * 1024;
const thumbnailSize = 240;
const pending = new Set<{ newest: number; load: () => Promise<void> }>();
let active = 0;
let frame = 0;

function scheduleThumbnails() {
  if (frame || !pending.size || active >= 2) return;
  frame = requestAnimationFrame(() => {
    frame = 0;
    const jobs = [...pending].sort((a, b) => b.newest - a.newest);
    for (const job of jobs.slice(0, 2 - active)) {
      pending.delete(job);
      active++;
      void job.load().finally(() => {
        active--;
        scheduleThumbnails();
      });
    }
  });
}

async function imageThumbnail(blob: Blob) {
  const bitmap = await createImageBitmap(blob);
  try {
    const scale = Math.min(1, thumbnailSize / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const context = canvas.getContext("2d");
    if (!context) return null;
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    return await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, "image/webp", 0.8));
  } finally {
    bitmap.close();
  }
}

export function FileThumbnail({ src, kind, bytes, newest }: {
  src: string;
  kind?: string;
  bytes: number;
  newest: number;
}) {
  const target = useRef<HTMLSpanElement>(null);
  const [thumbnail, setThumbnail] = useState<{ source: string; url: string }>();
  useEffect(() => {
    const limit = kind === "image" ? maxThumbnailBytes : kind === "video" ? maxVideoBytes : 0;
    if (!target.current || bytes <= 0 || bytes > limit) return;
    let controller: AbortController | undefined;
    let objectUrl: string | undefined;
    const job = {
      newest,
      async load() {
        const request = new AbortController();
        controller = request;
        try {
          const response = await backendFetch(src, { signal: request.signal, headers: { Range: `bytes=0-${limit - 1}` } });
          if (!response.ok) return;
          const total = Number(response.headers.get("Content-Range")?.split("/")[1] ?? response.headers.get("Content-Length"));
          if (total > limit) return;
          const blob = await response.blob();
          if (request.signal.aborted || blob.size > limit) return;
          const preview = kind === "image" ? await imageThumbnail(blob) : blob;
          if (!preview || request.signal.aborted) return;
          objectUrl = URL.createObjectURL(preview);
          setThumbnail({ source: src, url: objectUrl });
        } catch {
          // Keep the file type icon when the media cannot be loaded or decoded.
        }
      },
    };
    function queue() {
      if (objectUrl || (controller && !controller.signal.aborted)) return;
      pending.add(job);
      scheduleThumbnails();
    }
    const observer = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) queue();
      else {
        pending.delete(job);
        if (!objectUrl) controller?.abort();
      }
    });
    if (observer) observer.observe(target.current);
    else queue();
    return () => {
      observer?.disconnect();
      pending.delete(job);
      controller?.abort();
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [src, kind, bytes, newest]);

  const url = thumbnail?.source === src ? thumbnail.url : undefined;
  const Icon = kind === "image" ? ImageIcon : kind === "video" ? Film : FileText;
  return <span ref={target} className={kind === "image" || kind === "video" ? "file-icon file-thumbnail file-thumbnail-media" : "file-icon file-thumbnail"} aria-hidden="true">
    <Icon />
    {url && (kind === "image" ? <img src={url} alt="" /> :
      <video src={`${url}#t=0.1`} preload="metadata" muted playsInline
        onLoadedData={event => { event.currentTarget.style.visibility = "visible"; }}
        onError={event => { event.currentTarget.style.visibility = "hidden"; }} />)}
  </span>;
}
