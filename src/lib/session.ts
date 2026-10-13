// Simulated sign-in for the prototype. The session lives in localStorage and
// always belongs to the mock viewer in `data/users.ts`; only the list of
// followed readers changes.

import { useSyncExternalStore } from "react";
import { viewerDefaultFollowing } from "@data/users";

export type Session =
  | { status: "loading" }
  | { status: "signedOut" }
  | { status: "signedIn"; following: string[] };

const STORAGE_KEY = "session";
const CHANGE_EVENT = "shelfwise:session";

const LOADING: Session = { status: "loading" };
const SIGNED_OUT: Session = { status: "signedOut" };

// Fallback when storage is unavailable (private mode): the session lasts
// until the page reloads.
let memory: string | null = null;
let cachedRaw: string | null | undefined;
let cached: Session = SIGNED_OUT;

function readRaw() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return memory;
  }
}

function writeRaw(value: string | null) {
  memory = value;
  try {
    if (value === null) localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // Kept in memory only.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function parse(raw: string | null): Session {
  if (!raw) return SIGNED_OUT;
  try {
    const data: unknown = JSON.parse(raw);
    const following = (data as { following?: unknown }).following;
    if (Array.isArray(following)) {
      return {
        status: "signedIn",
        following: following.filter((id) => typeof id === "string"),
      };
    }
  } catch {
    // Corrupt value: treat it as signed out.
  }
  return SIGNED_OUT;
}

/** Same object while the stored value is unchanged, as useSyncExternalStore needs. */
function getSnapshot() {
  const raw = readRaw();
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cached = parse(raw);
  }
  return cached;
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

/** "loading" during server rendering and hydration, then the stored session. */
export function useSession() {
  return useSyncExternalStore(subscribe, getSnapshot, () => LOADING);
}

export function signIn(following: string[] = viewerDefaultFollowing) {
  writeRaw(JSON.stringify({ following }));
}

export function signOut() {
  writeRaw(null);
}

/** Follows or unfollows a reader. Does nothing when signed out. */
export function setFollowing(userId: string, follow: boolean) {
  const session = getSnapshot();
  if (session.status !== "signedIn") return;
  const rest = session.following.filter((id) => id !== userId);
  signIn(follow ? [...rest, userId] : rest);
}
