"use client";

import { useEffect, useState } from "react";
import { Icon } from "./Icon";
import {
  extractDriveFileId,
  fetchDriveImageDataUri,
  normalizeDriveImageUrl,
} from "@/lib/products";

interface DriveImageProps {
  localPhoto?: string | null;
  remoteUrl?: string | null;
  alt: string;
  fallbackIcon?: string;
  loading?: "eager" | "lazy";
  style?: React.CSSProperties;
  className?: string;
}

/**
 * Renders product or blog imagery using the PSC pipeline:
 * 1. Fast local bundled asset (/img/...) when available.
 * 2. Direct Google Drive thumbnail CDN (drive.google.com/thumbnail?id=...&sz=w1000).
 * 3. Automatic fallback to the PSC Apps Script image proxy (?type=image&id=...)
 *    which reads the file as base64 using the script owner's Google Drive access.
 */
export function DriveImage({
  localPhoto,
  remoteUrl,
  alt,
  fallbackIcon = "package",
  loading = "lazy",
  style,
  className,
}: DriveImageProps) {
  const initialSrc = localPhoto
    ? `/img/${localPhoto}`
    : normalizeDriveImageUrl(remoteUrl);

  const [src, setSrc] = useState<string | null>(initialSrc);
  const [triedProxy, setTriedProxy] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setSrc(localPhoto ? `/img/${localPhoto}` : normalizeDriveImageUrl(remoteUrl));
    setTriedProxy(false);
    setFailed(false);
  }, [localPhoto, remoteUrl]);

  const handleError = async () => {
    const fileId = extractDriveFileId(remoteUrl);
    if (fileId && !triedProxy) {
      setTriedProxy(true);
      const dataUri = await fetchDriveImageDataUri(fileId);
      if (dataUri) {
        setSrc(dataUri);
        return;
      }
    }
    setFailed(true);
  };

  if (!src || failed) {
    return (
      <div className="ph">
        <Icon name={fallbackIcon} className="ps-icon ph__i" size={32} />
        <span className="ph__t">Custom made to order</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={handleError}
      style={style}
      className={className}
    />
  );
}
