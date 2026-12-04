"use client";


import { LibIuhAlert, LibIuhBox, LibIuhButton, LibIuhLinearProgress, LibIuhStack, LibIuhTypography, LibIuhBoldText } from "@/shared/primitives";
import React, { useEffect, useRef, useState } from "react";

import { api, getErrorMessage } from "@/lib/api-client";

const stackMaxWidthMxSx = { maxWidth: 420, mx: "auto", textAlign: "center" } as const;
const alertTextAlignSx = { textAlign: "left" } as const;
const linearProgressDeterminateMtSx = { mt: 1 } as const;
const buttonContainedMtSx = { mt: 2 } as const;

export interface ChallengeStepProps {
  studentCode: string;
  patronId?: string | null;
  captureFrame: () => Promise<File>;
  frameCount?: number;
  intervalMs?: number;
  maxAttempts?: number;
  onLive: (frames: File[]) => void;
  onSpoof: (detail: string) => void;
  onDisabled: () => void;
  onCancel: () => void;
}

const INSTRUCTIONS = [
  "Quay đầu nhẹ sang trái rồi sang phải",
  "Gật đầu nhẹ lên xuống",
];

const COUNTDOWN_SECONDS = 3;
const RETRY_PAUSE_MS = 1000;

const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

type Phase = "countdown" | "capturing" | "submitting" | "error";

export default function ChallengeStep({
  studentCode,
  patronId = null,
  captureFrame,
  frameCount = 3,
  intervalMs = 1500,
  maxAttempts = 3,
  onLive,
  onSpoof,
  onDisabled,
  onCancel,
}: ChallengeStepProps) {
  const [instruction] = useState(
    () => INSTRUCTIONS[Math.floor(Math.random() * INSTRUCTIONS.length)],
  );
  const [countdown, setCountdown] = useState(COUNTDOWN_SECONDS);
  const [phase, setPhase] = useState<Phase>("countdown");
  const [attempts, setAttempts] = useState(1);
  const [errorMsg, setErrorMsg] = useState("");
  const cancelledRef = useRef(false);
  const attemptsRef = useRef(1);
  const handlersRef = useRef({
    captureFrame,
    frameCount,
    intervalMs,
    maxAttempts,
    onLive,
    onSpoof,
    onDisabled,
    studentCode,
    patronId,
  });
  handlersRef.current = {
    captureFrame,
    frameCount,
    intervalMs,
    maxAttempts,
    onLive,
    onSpoof,
    onDisabled,
    studentCode,
    patronId,
  };

  const runRound = async (withCountdown: boolean): Promise<void> => {
    const h = handlersRef.current;
    if (withCountdown) {
      setPhase("countdown");
      for (let c = COUNTDOWN_SECONDS; c > 0; c -= 1) {
        if (cancelledRef.current) return;
        setCountdown(c);
        await sleep(1000);
      }
    }
    if (cancelledRef.current) return;
    setPhase("capturing");
    const frames: File[] = [];
    for (let i = 0; i < h.frameCount; i += 1) {
      if (cancelledRef.current) return;
      frames.push(await h.captureFrame());
      if (i < h.frameCount - 1) {
        await sleep(h.intervalMs);
      }
    }
    if (cancelledRef.current) return;
    setPhase("submitting");
    let result;
    try {
      result = await api.kioskLivenessActive(frames, h.studentCode, h.patronId ?? undefined);
    } catch (err) {
      if (cancelledRef.current) return;
      const msg = getErrorMessage(err);
      if (/disabled/i.test(msg)) {
        h.onDisabled();
        return;
      }
      setErrorMsg(msg);
      setPhase("error");
      return;
    }
    if (cancelledRef.current) return;
    if (result.verdict === "live") {
      h.onLive(frames);
      return;
    }
    if (result.verdict === "spoof") {
      h.onSpoof(result.detail || "Khuôn mặt không vượt qua kiểm tra sống.");
      return;
    }
    if (attemptsRef.current >= h.maxAttempts) {
      h.onSpoof(`Không xác định được khuôn mặt thật sau ${h.maxAttempts} lần thử.`);
      return;
    }
    attemptsRef.current += 1;
    setAttempts(attemptsRef.current);
    await sleep(RETRY_PAUSE_MS);
    await runRound(false);
  };

  useEffect(() => {
    cancelledRef.current = false;
    void runRound(true);
    return () => {
      cancelledRef.current = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleRetry = () => {
    attemptsRef.current = 1;
    setAttempts(1);
    setErrorMsg("");
    cancelledRef.current = false;
    void runRound(true);
  };

  const handleCancel = () => {
    cancelledRef.current = true;
    onCancel();
  };

  return (
    <LibIuhStack spacing={2} sx={stackMaxWidthMxSx}>
      <LibIuhBoldText variant="h6">
        Kiểm tra khuôn mặt thật
      </LibIuhBoldText>
      <LibIuhAlert severity="info" sx={alertTextAlignSx}>
        Vui lòng thực hiện: <strong>{instruction}</strong>
      </LibIuhAlert>

      {phase === "countdown" && (
        <LibIuhBox>
          <LibIuhTypography variant="body1">Bắt đầu sau: {countdown}s</LibIuhTypography>
          <LibIuhLinearProgress
            variant="determinate"
            value={((COUNTDOWN_SECONDS - countdown) / COUNTDOWN_SECONDS) * 100}
            sx={linearProgressDeterminateMtSx}
          />
        </LibIuhBox>
      )}

      {phase === "capturing" && (
        <LibIuhBox>
          <LibIuhTypography variant="body1">
            Đang chụp {frameCount} ảnh… giữ nguyên tư thế
          </LibIuhTypography>
          <LibIuhLinearProgress sx={linearProgressDeterminateMtSx} />
        </LibIuhBox>
      )}

      {phase === "submitting" && (
        <LibIuhBox>
          <LibIuhTypography variant="body1">Đang kiểm tra…</LibIuhTypography>
          <LibIuhLinearProgress sx={linearProgressDeterminateMtSx} />
          {attempts > 1 && (
            <LibIuhTypography variant="body2" color="text.secondary" sx={linearProgressDeterminateMtSx}>
              Lần thử {attempts}/{maxAttempts} — ảnh chưa rõ, vui lòng giữ yên
            </LibIuhTypography>
          )}
        </LibIuhBox>
      )}

      {phase === "error" && (
        <LibIuhBox>
          <LibIuhAlert severity="error" sx={alertTextAlignSx}>
            {errorMsg || "Có lỗi xảy ra."} Vui lòng thử lại.
          </LibIuhAlert>
          <LibIuhButton variant="contained" onClick={handleRetry} sx={buttonContainedMtSx}>
            Thử lại
          </LibIuhButton>
        </LibIuhBox>
      )}

      <LibIuhButton variant="text" color="inherit" onClick={handleCancel}>
        Hủy
      </LibIuhButton>
    </LibIuhStack>
  );
}
