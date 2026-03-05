"use client";

import { useEffect, useRef, useCallback } from "react";
import { usePlaygroundStore } from "@/stores/playground-store";
import type { EngineResult, MatchResult } from "@/types/results";

const TIMEOUT_MS = 500;

export function useRegexWorker() {
  const workerRef = useRef<Worker | null>(null);
  const requestIdRef = useRef(0);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  const { setResults, setIsRunning } = usePlaygroundStore();

  useEffect(() => {
    workerRef.current = new Worker(
      new URL("@/lib/regex/regex-worker.ts", import.meta.url)
    );

    workerRef.current.onmessage = (e) => {
      const { id, matches, error, executionTime } = e.data;
      // Ignore outdated responses
      if (id !== requestIdRef.current) return;

      clearTimeout(timeoutRef.current);
      setResults({
        matches: matches as MatchResult[],
        error,
        timedOut: false,
        executionTime,
      });
      setIsRunning(false);
    };

    return () => {
      workerRef.current?.terminate();
      clearTimeout(timeoutRef.current);
    };
  }, [setResults, setIsRunning]);

  const run = useCallback(
    (pattern: string, flags: string, text: string) => {
      if (!pattern || !text) {
        setResults({ matches: [], error: null, timedOut: false, executionTime: 0 });
        setIsRunning(false);
        return;
      }

      const id = ++requestIdRef.current;
      setIsRunning(true);

      // Clear previous timeout
      clearTimeout(timeoutRef.current);

      // Set timeout guard
      timeoutRef.current = setTimeout(() => {
        // Terminate and recreate worker on timeout
        workerRef.current?.terminate();
        workerRef.current = new Worker(
          new URL("@/lib/regex/regex-worker.ts", import.meta.url)
        );
        workerRef.current.onmessage = (e) => {
          const { id: respId, matches, error, executionTime } = e.data;
          if (respId !== requestIdRef.current) return;
          clearTimeout(timeoutRef.current);
          setResults({
            matches: matches as MatchResult[],
            error,
            timedOut: false,
            executionTime,
          });
          setIsRunning(false);
        };

        setResults({
          matches: [],
          error: null,
          timedOut: true,
          executionTime: TIMEOUT_MS,
        });
        setIsRunning(false);
      }, TIMEOUT_MS);

      workerRef.current?.postMessage({ id, pattern, flags, text });
    },
    [setResults, setIsRunning]
  );

  return { run };
}
