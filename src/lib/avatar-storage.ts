import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { createAdminSupabaseClient } from "./supabase/server";

export const AVATAR_BUCKET = "creator-avatars";
export const MAX_AVATAR_BYTES = 2 * 1024 * 1024; // 2 MB

const DEV_AVATAR_DIR = path.join(process.cwd(), ".data", "avatars");
const AVATAR_KEY_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(png|jpg|webp)$/;

interface DetectedImageType {
  ext: "png" | "jpg" | "webp";
  contentType: "image/png" | "image/jpeg" | "image/webp";
}

/**
 * Inspects file magic bytes instead of trusting client-provided MIME type headers.
 */
function detectImageType(bytes: Uint8Array): DetectedImageType | null {
  if (bytes.length < 12) return null;

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a
  ) {
    return { ext: "png", contentType: "image/png" };
  }

  // JPEG: FF D8 FF
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return { ext: "jpg", contentType: "image/jpeg" };
  }

  // WebP: "RIFF" (0..3) + "WEBP" (8..11)
  if (
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  ) {
    return { ext: "webp", contentType: "image/webp" };
  }

  return null;
}

function contentTypeFromKey(key: string): string {
  if (key.endsWith(".png")) return "image/png";
  if (key.endsWith(".webp")) return "image/webp";
  return "image/jpeg";
}

export function isValidAvatarPath(value: unknown): value is string {
  return typeof value === "string" && AVATAR_KEY_REGEX.test(value);
}

export interface ValidatedAvatarUpload {
  bytes: Uint8Array;
  ext: "png" | "jpg" | "webp";
  contentType: "image/png" | "image/jpeg" | "image/webp";
}

export function validateAvatarBytes(
  bytes: Uint8Array
): { data?: ValidatedAvatarUpload; error?: string } {
  if (bytes.length === 0) {
    return { error: "Selected profile photo is empty." };
  }
  if (bytes.length > MAX_AVATAR_BYTES) {
    return { error: "Profile photo must be under 2 MB." };
  }

  const detected = detectImageType(bytes);
  if (!detected) {
    return { error: "Image must be a valid PNG, JPG, or WebP file." };
  }

  return {
    data: {
      bytes,
      ext: detected.ext,
      contentType: detected.contentType,
    },
  };
}

export async function saveValidatedAvatar(
  upload: ValidatedAvatarUpload
): Promise<{ avatarPath: string | null; warning?: string }> {
  const key = `${crypto.randomUUID()}.${upload.ext}`;
  const supabase = createAdminSupabaseClient();

  if (supabase) {
    const { error } = await supabase.storage
      .from(AVATAR_BUCKET)
      .upload(key, upload.bytes, {
        contentType: upload.contentType,
        upsert: false,
      });

    if (!error) {
      return { avatarPath: key };
    }

    console.warn(
      "[Signal & Ko. Avatar] Storage upload skipped:",
      error.message
    );
    return {
      avatarPath: null,
      warning:
        "Profile saved without photo (run migration 0002_creator_avatar.sql in Supabase to enable photo storage).",
    };
  }

  if (process.env.NODE_ENV === "production") {
    return {
      avatarPath: null,
      warning: "Profile saved without photo (storage provider not configured).",
    };
  }

  await fs.mkdir(DEV_AVATAR_DIR, { recursive: true });
  await fs.writeFile(path.join(DEV_AVATAR_DIR, key), upload.bytes);
  return { avatarPath: key };
}

export async function readCreatorAvatarBytes(
  avatarPath: string
): Promise<{ bytes: Uint8Array; contentType: string } | null> {
  if (!isValidAvatarPath(avatarPath)) {
    return null;
  }

  const supabase = createAdminSupabaseClient();
  if (supabase) {
    const { data, error } = await supabase.storage
      .from(AVATAR_BUCKET)
      .download(avatarPath);
    if (!error && data) {
      const arrayBuffer = await data.arrayBuffer();
      return {
        bytes: new Uint8Array(arrayBuffer),
        contentType: contentTypeFromKey(avatarPath),
      };
    }
  }

  if (process.env.NODE_ENV !== "production") {
    try {
      const filePath = path.join(DEV_AVATAR_DIR, avatarPath);
      const buffer = await fs.readFile(filePath);
      return {
        bytes: new Uint8Array(buffer),
        contentType: contentTypeFromKey(avatarPath),
      };
    } catch {
      return null;
    }
  }

  return null;
}
