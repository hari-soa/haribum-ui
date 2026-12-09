import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { fetchMediaBlob } from "../media_api";

type AuthenticatedMediaProps = {
  source: string;
  kind: "image" | "video";
  alt?: string;
  fallback?: ReactNode;
  className?: string;
};

export const AuthenticatedMedia = ({ source, kind, alt = "", fallback = null, className }: AuthenticatedMediaProps) => {
  const [objectUrl, setObjectUrl] = useState("");
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!source) return;
    const controller = new AbortController();
    let createdUrl = "";
    setFailed(false);
    fetchMediaBlob(source, controller.signal)
      .then((blob) => {
        createdUrl = URL.createObjectURL(blob);
        setObjectUrl(createdUrl);
      })
      .catch(() => { if (!controller.signal.aborted) setFailed(true); });
    return () => {
      controller.abort();
      if (createdUrl) URL.revokeObjectURL(createdUrl);
      setObjectUrl("");
    };
  }, [source]);

  if (failed || !source) return <>{fallback}</>;
  if (!objectUrl) return null;
  return kind === "video"
    ? <video className={className} src={objectUrl} controls autoPlay />
    : <img className={className} src={objectUrl} alt={alt} loading="lazy" />;
};
