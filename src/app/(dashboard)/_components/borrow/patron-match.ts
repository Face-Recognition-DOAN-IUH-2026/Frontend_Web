export interface FaceMatchCandidate {
  user_id?: string;
  score?: number;
  votes?: number;
  email?: string | null;
  full_name?: string | null;
  student_code?: string | null;
  role?: string | null;
}

export type PatronMatchResult =
  | { status: "matched"; match: FaceMatchCandidate; studentCode: string }
  | { status: "non_patron"; match: FaceMatchCandidate }
  | { status: "not_found" };

/**
 * Lọc kết quả nhận diện khuôn mặt 1:N để chỉ chấp nhận tài khoản độc giả
 * (`role === "patron"` và có `student_code` khác rỗng, điểm >= `minScore`).
 */
export function pickPatronMatch(
  taskResult: Record<string, any> | null | undefined,
  minScore = 0.65,
): PatronMatchResult {
  const matchesList: FaceMatchCandidate[] = Array.isArray(taskResult?.matches)
    ? taskResult.matches
    : [];
  const bestMatch: FaceMatchCandidate | null = taskResult?.best_match || null;

  const isPatron = (m: FaceMatchCandidate | null | undefined): boolean => {
    if (!m) return false;
    const role = String(m.role || "").trim().toLowerCase();
    const code = String(m.student_code || "").trim();
    const score = Number(m.score ?? 0);
    return score >= minScore && role === "patron" && Boolean(code);
  };

  if (bestMatch && isPatron(bestMatch)) {
    return {
      status: "matched",
      match: bestMatch,
      studentCode: String(bestMatch.student_code).trim(),
    };
  }

  const patronFromList = matchesList.find((m) => isPatron(m));
  if (patronFromList) {
    return {
      status: "matched",
      match: patronFromList,
      studentCode: String(patronFromList.student_code).trim(),
    };
  }

  const anyHighMatch =
    (bestMatch && Number(bestMatch.score ?? 0) >= minScore ? bestMatch : null) ||
    matchesList.find((m) => Number(m.score ?? 0) >= minScore) ||
    null;

  if (anyHighMatch) {
    return { status: "non_patron", match: anyHighMatch };
  }

  return { status: "not_found" };
}

export const NON_PATRON_FACE_MESSAGE =
  "Khuôn mặt này thuộc tài khoản nhân sự/quản trị viên (không phải độc giả). Vui lòng quét khuôn mặt độc giả đã đăng ký hoặc nhập MSSV.";
