"use client";
import LibIuhPageBody from "@/shared/LibIuhPageBody";



import { LIB_IUH_COLORS, LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import { LibIuhAlert, LibIuhAvatar, LibIuhBox, LibIuhButton, LibIuhChip, LibIuhCircularProgress, LibIuhDialog, LibIuhDialogTitle, LibIuhDialogContent, LibIuhDialogActions, LibIuhDivider, LibIuhIconButton, LibIuhList, LibIuhListItem, LibIuhListItemIcon, LibIuhListItemText, LibIuhPaper, LibIuhStack, LibIuhTextField, LibIuhTooltip, LibIuhTypography, LibIuhCenteredStack, LibIuhFlexibleBox, LibIuhBoldText, LibIuhStartAlignedStack, LibIuhBlockText } from "@/shared/primitives";
import { useState, useRef, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { alpha, useTheme } from "@mui/material";
import SendIcon from "@mui/icons-material/SendOutlined";
import AssistantIcon from "@mui/icons-material/SupportAgentOutlined";
import WarningIcon from "@mui/icons-material/WarningAmberOutlined";
import GroupsIcon from "@mui/icons-material/GroupsOutlined";
import AccessTimeIcon from "@mui/icons-material/AccessTimeOutlined";
import RuleIcon from "@mui/icons-material/GavelOutlined";
import ScheduleIcon from "@mui/icons-material/CalendarTodayOutlined";
import SearchIcon from "@mui/icons-material/SearchOutlined";
import SmartToyIcon from "@mui/icons-material/SmartToyOutlined";
import AddCommentOutlinedIcon from "@mui/icons-material/AddCommentOutlined";
import CopyIcon from "@mui/icons-material/ContentCopyOutlined";
import CheckIcon from "@mui/icons-material/CheckOutlined";
import BuildOutlinedIcon from "@mui/icons-material/BuildOutlined";
import AutoStoriesOutlinedIcon from "@mui/icons-material/AutoStoriesOutlined";
import LightbulbOutlinedIcon from "@mui/icons-material/LightbulbOutlined";

import Markdown from "react-markdown";
import LibIuhPageHeader from "@/shared/LibIuhPageHeader";
import LibIuhDashboardCard from "@/shared/LibIuhDashboardCard";
import LibIuhEmptyState from "@/shared/LibIuhEmptyState";
import LibIuhLoadingOverlay from "@/shared/LibIuhLoadingOverlay";
import { staggerSx } from "@/lib/useStaggeredAnimation";
import api from "@/lib/api-client";
import { useAuth } from "@/lib/auth-context";
import BookCard, { parseBookCard } from "@/app/(dashboard)/_components/BookCard";
import LibraryHoursCard, { type LibraryScheduleData } from "@/app/(dashboard)/_components/LibraryHoursCard";
import { fadeInUp } from "@/lib/animations";
import type { AIToolSummary } from "@/lib/types";
import { styled } from "@mui/material/styles";

const typographyBody2FontWeightColorSx = { fontWeight: 700, color: LIB_IUH_LEGACY_COLORS["#10B981"] } as const;
const boxWidthBgcolorSx4 = { width: 4, bgcolor: LIB_IUH_LEGACY_COLORS["#EF4444"], flexShrink: 0 } as const;

const searchIconFontSizeSx = { fontSize: 16 } as const;
const stackHeightOverflowSx = { height: "100%", overflow: "hidden" } as const;
const chipOutlinedColorBorderColorSx = { color: "text.secondary", borderColor: "divider", fontWeight: 600, fontSize: "0.72rem" } as const;
const boxFlexDisplaySx = { flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", m: 0, borderRadius: 0 } as const;
const boxFlexOverflowYSx = { flex: 1, overflowY: "auto", px: 3, py: 2 } as const;
const avatarWidthHeightSx = { width: 72, height: 72, bgcolor: "rgba(48, 79, 254,0.12)", border: "2px solid rgba(48, 79, 254,0.25)" } as const;
const smartToyIconFontSizeColorSx = { fontSize: 36, color: "primary.main" } as const;
const boxDisplayFlexWrapSx = { display: "flex", flexWrap: "wrap", gap: 1, justifyContent: "center", maxWidth: 640, mx: "auto" } as const;
const boxPxPySx = { px: 3, py: 2, borderTop: 1, borderColor: "divider", bgcolor: "background.paper" } as const;
const alertMbBorderRadiusSx = { mb: 1.5, borderRadius: 2 } as const;
const boxDisplayGapSx = {
  display: "flex",
  gap: 1,
  overflowX: "auto",
  pb: 1.25,
  mb: 1,
  scrollbarWidth: "none",
  "&::-webkit-scrollbar": { display: "none" },
} as const;
const paperOutlinedPBorderRadiusSx = {
  p: 1,
  borderRadius: 1,
  borderColor: "divider",
  transition: "border-color 0.2s, box-shadow 0.2s",
  "&:focus-within": { borderColor: "primary.main", boxShadow: "0 0 0 2px rgba(48, 79, 254,0.12)" },
} as const;
const stackAlignItemsSx = { alignItems: "flex-end" } as const;
const textFieldStandardPxSx = {
  px: 1,
  "& .MuiInput-root": { borderBottom: "none" },
  "& .MuiInput-root:before": { borderBottom: "none" },
  "& .MuiInput-root:after": { borderBottom: "none" },
} as const;
const sendIconFontSizeSx = { fontSize: 20 } as const;
const typographyCaptionMtDisplaySx = { mt: 0.75, display: "block", textAlign: "center", fontSize: "0.7rem" } as const;
const dialogTitleLayoutSx = { fontWeight: 700, display: "flex", alignItems: "center", gap: 1.5 } as const;
const typographyBody2MbSx = { mb: 2 } as const;
const listPtSx = { pt: 0 } as const;
const smartToyIconFontSizeSx = { fontSize: 18 } as const;
const stackAlignItemsMbSx = { alignItems: "center", mb: 0.5 } as const;
const chipHeightFontSizeSx = { height: 20, fontSize: "0.68rem" } as const;
const typographyBody2TextAlignPySx = { textAlign: "center", py: 3 } as const;
const dialogActionsPxPySx = { px: 3, py: 1.5 } as const;
const paperOutlinedPBorderRadiusSx2 = { p: 2, borderRadius: 2, borderColor: "error.main", overflow: "hidden" } as const;
const boxDisplaySx = { display: "flex" } as const;
const boxWidthBgcolorSx = { width: 4, bgcolor: "error.main", flexShrink: 0 } as const;
const boxFlexPlSx = { flex: 1, pl: 1.5 } as const;
const avatarWidthHeightSx2 = { width: 32, height: 32, bgcolor: "error.main", fontSize: 14 } as const;
const chipFontWeightFontSizeSx = { fontWeight: 700, fontSize: 10, height: 20 } as const;
const typographyBody2FontSizeFontWeightSx = { fontSize: 12, fontWeight: 500, mt: 0.25 } as const;
const chipFontWeightFontSizeSx2 = { fontWeight: 700, fontSize: 11, mb: 1, height: 24 } as const;
const paperBorderRadiusOverflowSx = { borderRadius: 2, overflow: "hidden", border: "1px solid", borderColor: "divider" } as const;
const LibIuhPaperBorderRadiusOverflow = styled(LibIuhPaper)(({ theme }) => theme.unstable_sx(paperBorderRadiusOverflowSx)) as typeof LibIuhPaper;
const boxFlexPSx = { flex: 1, p: 1.5 } as const;
const typographyBody2FontWeightLineHeightSx = { fontWeight: 700, lineHeight: 1.3, fontSize: 13 } as const;
const typographyCaptionDisplayLineHeightSx = { display: "block", lineHeight: 1.4 } as const;
const stackMtFlexWrapSx = { mt: 0.75, flexWrap: "wrap", gap: 0.5 } as const;
const chipOutlinedFontSizeHeightSx = { fontSize: 10, height: 20, fontWeight: 600, borderRadius: 1.5 } as const;
const chipOutlinedFontSizeHeightSx2 = { fontSize: 10, height: 20, fontFamily: "monospace", borderRadius: 1.5 } as const;
const chipFontSizeHeightSx = { fontSize: 10, height: 20, fontWeight: 700, borderRadius: 1.5 } as const;
const chipOutlinedMtFontSizeSx = { mt: 0.5, fontSize: 10, height: 20, fontWeight: 700, fontFamily: "monospace", borderRadius: 1.5 } as const;
const paperBorderRadiusOverflowSx2 = { borderRadius: 2, overflow: "hidden", border: "1px solid", borderColor: "error.main" } as const;
const boxFlexSx = { flex: 1 } as const;
const typographyBody2FontWeightFontSizeSx = { fontWeight: 700, fontSize: 13 } as const;
const chipMtFontSizeSx = { mt: 0.5, fontSize: 10, height: 20, fontWeight: 700, borderRadius: 1.5 } as const;
const boxWidthBgcolorSx2 = { width: 4, bgcolor: "primary.main", flexShrink: 0 } as const;
const stackMtFlexWrapSx2 = { mt: 0.5, flexWrap: "wrap", gap: 0.5 } as const;
const chipOutlinedFontSizeHeightSx3 = { fontSize: 10, height: 20, borderRadius: 1.5 } as const;
const paperPBorderRadiusSx = { p: 2, borderRadius: 2, border: "1px solid", borderColor: "divider" } as const;
const chipHeightFontSizeSx2 = { height: 20, fontSize: 10, fontWeight: 700, borderRadius: 1.5 } as const;
const chipOutlinedHeightFontSizeSx = { height: 20, fontSize: 10, borderRadius: 1.5 } as const;
const boxWidthBgcolorSx3 = { width: 4, bgcolor: "secondary.main", flexShrink: 0 } as const;
const typographyBody2FontWeightMbSx = { fontWeight: 700, mb: 0.75, fontSize: 13 } as const;
const paperOutlinedPBorderRadiusSx3 = { p: 1, borderRadius: 1 } as const;
const typographyBody2FontWeightFontSizeSx2 = { fontWeight: 700, fontSize: 12 } as const;
const stackAlignItemsMbSx2 = { alignItems: "center", mb: 1 } as const;
const typographyCaptionFontWeightDisplaySx = { fontWeight: 700, display: "block", lineHeight: 1.3 } as const;
const typographyCaptionFontSizeSx = { fontSize: 10 } as const;
const chipFontSizeHeightSx2 = { fontSize: 9, height: 18, fontWeight: 600, borderRadius: 1.5 } as const;
const assistantIconFontSizeSx = { fontSize: { xs: 16, sm: 18 } } as const;
const boxDisplayFlexDirectionSx = { display: "flex", flexDirection: "column", gap: 0.5, flex: 1, minWidth: 0 } as const;
const typographyWhiteSpaceLineHeightSx = { whiteSpace: "pre-wrap", lineHeight: 1.65, fontSize: { xs: "0.875rem", sm: "0.925rem" } } as const;
const stackMaxWidthMtSx = { maxWidth: "100%", mt: 0.5 } as const;
const typographyCaptionFontSizeSx2 = { fontSize: "0.7rem" } as const;
const checkIconFontSizeSx = { fontSize: 14 } as const;

interface Message {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  toolResults?: ToolResult[];
  timestamp: Date;
}

interface ToolResult {
  name: string;
  result: { success: boolean; data?: any; error?: string };
}

const FRIENDLY_TOOL_NAMES: Record<string, string> = {
  search_books: "Tìm kiếm sách",
  get_shelf_location: "Tìm vị trí kệ sách",
  lookup_book: "Tra cứu chi tiết sách",
  get_library_hours: "Xem giờ mở cửa thư viện",
  get_patron_info: "Tra cứu thông tin thẻ bạn đọc",
  get_patron_borrows: "Xem sách đang mượn",
  get_patron_history: "Xem lịch sử mượn trả",
  recommend_books: "Gợi ý sách phù hợp",
  get_overdue_borrows: "Kiểm tra sách quá hạn",
  get_schedule_today: "Xem lịch trực hôm nay",
  get_all_schedules: "Xem toàn bộ lịch trực nhân viên",
  get_operations_summary: "Thống kê bạn đọc & hoạt động thư viện",
};

function getFriendlyToolName(name: string): string {
  return FRIENDLY_TOOL_NAMES[name] || name.replace(/_/g, " ");
}

function getFriendlyToolDescription(name: string, fallbackDesc: string): string {
  const map: Record<string, string> = {
    search_books: "Tìm nhanh tên sách, tác giả hoặc chủ đề trong kho thư viện.",
    get_shelf_location: "Chỉ dẫn tầng, dãy và vị trí kệ của cuốn sách bạn cần.",
    lookup_book: "Xem thông tin chi tiết và tình trạng còn/hết của đầu sách.",
    get_library_hours: "Kiểm tra khung giờ mở cửa phục vụ trong tuần.",
    get_patron_info: "Xem thông tin tài khoản và hạn sử dụng thẻ thư viện.",
    get_patron_borrows: "Kiểm tra danh sách các cuốn sách hiện đang mượn.",
    get_patron_history: "Xem lại lịch sử các lần mượn và trả sách trước đây.",
    recommend_books: "Đề xuất sách hay phù hợp với sở thích và lịch sử đọc.",
    get_overdue_borrows: "Liệt kê các phiếu mượn đã quá hạn cần xử lý.",
    get_schedule_today: "Xem ca trực trong ngày của nhân viên thư viện.",
    get_all_schedules: "Xem tổng hợp lịch trực của tất cả nhân viên hôm nay.",
    get_operations_summary: "Xem số bạn đọc đang ở trong thư viện, lượt ra vào và sách quá hạn hôm nay.",
  };
  return map[name] || fallbackDesc;
}

const STORAGE_KEY = "ai-assistant-session";

const SUGGESTIONS = [
  { label: "Tìm sách về AI", icon: <SearchIcon sx={searchIconFontSizeSx} />, color: LIB_IUH_COLORS.text },
  { label: "Lịch trực hôm nay", icon: <ScheduleIcon sx={searchIconFontSizeSx} />, color: LIB_IUH_COLORS.primary },
  { label: "Sách quá hạn", icon: <WarningIcon sx={searchIconFontSizeSx} />, color: LIB_IUH_LEGACY_COLORS["#DC2626"] },
  { label: "Giờ mở cửa", icon: <AccessTimeIcon sx={searchIconFontSizeSx} />, color: LIB_IUH_LEGACY_COLORS["#059669"] },
  { label: "Quy định mượn trả", icon: <RuleIcon sx={searchIconFontSizeSx} />, color: LIB_IUH_LEGACY_COLORS["#D97706"] },
  { label: "Độc giả trong thư viện", icon: <GroupsIcon sx={searchIconFontSizeSx} />, color: LIB_IUH_COLORS.textSecondary },
];

async function chat(message: string, sessionId?: string, role?: string) {
  // Endpoint theo role (staff -> /api/ai/staff/chat, admin -> /api/ai/admin/chat),
  // khop voi tool registry da tach theo role trong ai-service.
  // Doc gia (patron) khong dung trang nay — dung chatbot n8n.
  return api.askAiChat(message, sessionId, role);
}

function extractSchedule(text: string): {
  before: string;
  scheduleData: LibraryScheduleData | null;
  after: string;
} {
  const blockRegex = /```(?:json)?\s*(\{[\s\S]*?"schedule"\s*:\s*\[[\s\S]*?\][\s\S]*?\})\s*```/;
  const blockMatch = text.match(blockRegex);
  if (blockMatch) {
    try {
      const parsed = JSON.parse(blockMatch[1]);
      if (Array.isArray(parsed.schedule)) {
        const idx = text.indexOf(blockMatch[0]);
        return {
          before: text.substring(0, idx).trim(),
          scheduleData: parsed,
          after: text.substring(idx + blockMatch[0].length).trim(),
        };
      }
    } catch {}
  }

  const rawRegex = /\{[\s\S]*?"schedule"\s*:\s*\[[\s\S]*?\][\s\S]*?\}/;
  const rawMatch = text.match(rawRegex);
  if (rawMatch) {
    try {
      const parsed = JSON.parse(rawMatch[0]);
      if (Array.isArray(parsed.schedule)) {
        const idx = text.indexOf(rawMatch[0]);
        return {
          before: text.substring(0, idx).trim(),
          scheduleData: parsed,
          after: text.substring(idx + rawMatch[0].length).trim(),
        };
      }
    } catch {}
  }

  return { before: text, scheduleData: null, after: "" };
}

function parseAiSegments(content: string): Array<
  | { type: "text"; content: string }
  | { type: "book_card"; bookData: any }
  | { type: "library_hours"; scheduleData: LibraryScheduleData }
> {
  if (!content) return [];

  const sched = extractSchedule(content);
  if (sched.scheduleData) {
    const beforeSegments = sched.before ? parseAiSegments(sched.before) : [];
    const afterSegments = sched.after ? parseAiSegments(sched.after) : [];
    return [
      ...beforeSegments,
      { type: "library_hours", scheduleData: sched.scheduleData },
      ...afterSegments,
    ];
  }

  const parsedBook = parseBookCard(content);
  if (parsedBook.bookData) {
    const beforeSegments = parsedBook.before ? parseAiSegments(parsedBook.before) : [];
    const afterSegments = parsedBook.after ? parseAiSegments(parsedBook.after) : [];
    return [
      ...beforeSegments,
      { type: "book_card", bookData: parsedBook.bookData },
      ...afterSegments,
    ];
  }

  const trimmed = content.trim();
  return trimmed ? [{ type: "text", content: trimmed }] : [];
}

function MessageContent({ content }: { content: string }) {
  const segments = parseAiSegments(content);
  return (
    <>
      {segments.map((seg, idx) => {
        if (seg.type === "book_card") {
          return <BookCard key={idx} data={seg.bookData} />;
        }
        if (seg.type === "library_hours") {
          return <LibraryHoursCard key={idx} data={seg.scheduleData} />;
        }
        return <Markdown key={idx}>{seg.content}</Markdown>;
      })}
    </>
  );
}

export default function AiAssistantPage() {
  const theme = useTheme();
  const router = useRouter();
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sessionId, setSessionId] = useState<string>("");
  const [mounted, setMounted] = useState(false);
  const [tools, setTools] = useState<AIToolSummary[]>([]);
  const [toolsModalOpen, setToolsModalOpen] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    api.getAiTools().then(setTools).catch(() => {});
  }, [user?.role]);

  const roleSuggestions = useMemo(() => {
    const role = user?.role || "patron";
    if (role === "admin") {
      return [
        { label: "Tất cả ca trực hôm nay", icon: <ScheduleIcon sx={searchIconFontSizeSx} />, color: LIB_IUH_COLORS.primary, prompt: "Xem tất cả lịch trực của nhân viên hôm nay" },
        { label: "Sách quá hạn", icon: <WarningIcon sx={searchIconFontSizeSx} />, color: LIB_IUH_LEGACY_COLORS["#DC2626"], prompt: "Danh sách sách đang mượn quá hạn" },
        { label: "Độc giả trong thư viện", icon: <GroupsIcon sx={searchIconFontSizeSx} />, color: LIB_IUH_COLORS.textSecondary, prompt: "Hiện có bao nhiêu bạn đọc đang ở trong thư viện?" },
        { label: "Tìm sách AI", icon: <SearchIcon sx={searchIconFontSizeSx} />, color: LIB_IUH_COLORS.text, prompt: "Tìm sách về Trí tuệ nhân tạo và Machine Learning" },
        { label: "Quy định mượn trả", icon: <RuleIcon sx={searchIconFontSizeSx} />, color: LIB_IUH_LEGACY_COLORS["#D97706"], prompt: "Cho tôi biết quy định mượn trả sách và thời hạn tối đa" },
      ];
    }
    if (role === "staff") {
      return [
        { label: "Lịch trực của tôi hôm nay", icon: <ScheduleIcon sx={searchIconFontSizeSx} />, color: LIB_IUH_COLORS.primary, prompt: "Xem lịch trực của tôi hôm nay" },
        { label: "Sách quá hạn", icon: <WarningIcon sx={searchIconFontSizeSx} />, color: LIB_IUH_LEGACY_COLORS["#DC2626"], prompt: "Danh sách sách đang mượn quá hạn" },
        { label: "Giờ mở cửa", icon: <AccessTimeIcon sx={searchIconFontSizeSx} />, color: LIB_IUH_LEGACY_COLORS["#059669"], prompt: "Giờ mở cửa phục vụ của thư viện hôm nay" },
        { label: "Độc giả trong thư viện", icon: <GroupsIcon sx={searchIconFontSizeSx} />, color: LIB_IUH_COLORS.textSecondary, prompt: "Hiện có bao nhiêu bạn đọc đang ở trong thư viện?" },
        { label: "Tìm giáo trình CNTT", icon: <SearchIcon sx={searchIconFontSizeSx} />, color: LIB_IUH_COLORS.text, prompt: "Tìm sách giáo trình Công nghệ thông tin" },
      ];
    }
    return [
      { label: "Tìm sách Lập trình & AI", icon: <SearchIcon sx={searchIconFontSizeSx} />, color: LIB_IUH_COLORS.text, prompt: "Tìm cho tôi sách về Lập trình và Trí tuệ nhân tạo" },
      { label: "Giờ mở cửa thư viện", icon: <AccessTimeIcon sx={searchIconFontSizeSx} />, color: LIB_IUH_LEGACY_COLORS["#059669"], prompt: "Thư viện mở cửa vào những khung giờ nào?" },
      { label: "Quy định mượn sách", icon: <RuleIcon sx={searchIconFontSizeSx} />, color: LIB_IUH_LEGACY_COLORS["#D97706"], prompt: "Sinh viên được mượn tối đa bao nhiêu cuốn sách và trong bao lâu?" },
      { label: "Vị trí phòng đọc", icon: <GroupsIcon sx={searchIconFontSizeSx} />, color: LIB_IUH_COLORS.textSecondary, prompt: "Phòng đọc và các khu vực tự học nằm ở tầng mấy?" },
    ];
  }, [user?.role]);

  // Dynamic storage key isolated per user
  const currentStorageKey = useMemo(() => {
    return user?.id ? `ai-assistant-session_${user.id}` : "ai-assistant-session_guest";
  }, [user?.id]);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem(currentStorageKey);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.sessionId) setSessionId(parsed.sessionId);
        if (Array.isArray(parsed.messages) && parsed.messages.length) {
          setMessages(
            parsed.messages.map((m: any) => ({ ...m, timestamp: new Date(m.timestamp) })),
          );
        } else {
          initDefaultGreeting();
        }
      } catch {
        initDefaultGreeting();
      }
    } else {
      initDefaultGreeting();
    }
  }, [currentStorageKey]);

  const initDefaultGreeting = () => {
    setSessionId("");
    setMessages([
      {
        id: "1",
        role: "assistant",
        content:
          "Xin chào! Tôi là Trợ lý AI của Thư viện IUH. Tôi có thể hỗ trợ bạn:\n\n• Tìm kiếm sách và vị trí kệ\n• Trả lời câu hỏi về thư viện (giờ mở cửa, quy định mượn trả, chính sách phạt...)\n• Tra cứu thông tin độc giả và lịch sử mượn\n• Xem lịch trực nhân viên hôm nay\n• Đề xuất sách theo nhu cầu\n\nBạn cần tôi giúp gì?",
        timestamp: new Date(),
      },
    ]);
  };

  useEffect(() => {
    if (mounted && currentStorageKey) {
      localStorage.setItem(currentStorageKey, JSON.stringify({ sessionId, messages }));
    }
  }, [sessionId, messages, mounted, currentStorageKey]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (text?: string) => {
    const textToSend = (text || input).trim();
    if (!textToSend || loading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: textToSend,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);
    setError("");

    try {
      const data = await chat(textToSend, sessionId || undefined, user?.role);
      if (data.sessionId && !sessionId) setSessionId(data.sessionId);

      let responseText = data.response || "";
      if (!responseText.trim() && data.toolResults && data.toolResults.length > 0) {
        responseText = "Dưới đây là thông tin tôi vừa tra cứu được cho bạn:";
      }
      if (!responseText.trim()) {
        responseText = "Tôi không có phản hồi.";
      }

      const assistantMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: responseText,
        toolResults: data.toolResults,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (e: any) {
      const status = e?.response?.status;
      const detail = e?.response?.data?.message || e?.response?.data?.error;
      const isTimeout = e?.code === "ECONNABORTED" || e?.message?.includes("timeout");
      setError(
        status === 401
          ? "Phiên đăng nhập hết hạn. Vui lòng đăng nhập lại."
          : status === 403
            ? "Tài khoản của bạn không có quyền dùng kênh chat này."
            : status === 429
              ? "Hệ thống đang bận. Vui lòng thử lại sau vài giây."
              : status === 503
                ? "Dịch vụ AI tạm thời không khả dụng. Vui lòng thử lại sau."
                : isTimeout
                  ? "AI phản hồi quá lâu (quá 90s). Vui lòng thử lại câu hỏi ngắn hơn."
                  : (detail || "Không thể kết nối AI. Vui lòng thử lại."),
      );
      setMessages((prev) => prev.filter((m) => m.id !== userMsg.id));
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: Date.now().toString(),
        role: "assistant",
        content: "Đã bắt đầu cuộc trò chuyện mới. Tôi có thể giúp gì cho bạn hôm nay?",
        timestamp: new Date(),
      },
    ]);
    setSessionId("");
    if (currentStorageKey) {
      localStorage.removeItem(currentStorageKey);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const stats = [
    { key: "msg", label: "Tin nhắn", value: messages.length, gradient: `linear-gradient(135deg, ${LIB_IUH_COLORS.primary} 0%, ${LIB_IUH_COLORS.primaryDark} 100%)` },
    { key: "session", label: "Phiên", value: sessionId ? sessionId.slice(0, 6) : "Mới", gradient: `linear-gradient(135deg, ${LIB_IUH_LEGACY_COLORS["#059669"]} 0%, ${LIB_IUH_LEGACY_COLORS["#047857"]} 100%)` },
    { key: "status", label: "Trạng thái", value: loading ? "Xử lý..." : "Sẵn sàng", gradient: `linear-gradient(135deg, ${LIB_IUH_LEGACY_COLORS["#D97706"]} 0%, ${LIB_IUH_LEGACY_COLORS["#B45309"]} 100%)` },
  ];

  const showEmpty = messages.length <= 1 && messages[0]?.role === "assistant";

  const statBadges = stats
    .map((s) => `${s.label}: ${typeof s.value === "number" ? s.value.toLocaleString("vi-VN") : s.value}`)
    .join(" • ");

  return (
    <LibIuhStack spacing={3} sx={stackHeightOverflowSx}>
      <LibIuhPageHeader
        title="AI Trợ lý"
        icon={SmartToyIcon}
        statBadges={statBadges}
        onRefresh={clearChat}
        actions={
          <LibIuhCenteredStack direction="row" spacing={1.5}>
            <LibIuhButton
              variant="outlined"
              size="small"
              startIcon={<BuildOutlinedIcon />}
              onClick={() => setToolsModalOpen(true)}
            >
              Khả năng hỗ trợ ({tools.length})
            </LibIuhButton>

            {isAdmin && (
              <LibIuhButton
                variant="outlined"
                size="small"
                startIcon={<AutoStoriesOutlinedIcon />}
                onClick={() => router.push("/knowledge-base")}
                sx={{
                  textTransform: "none",
                  fontWeight: 700,
                  borderRadius: 1.5,
                  borderColor: LIB_IUH_COLORS.text,
                  color: LIB_IUH_COLORS.text,
                  bgcolor: alpha(LIB_IUH_COLORS.text, 0.04),
                  "&:hover": {
                    bgcolor: alpha(LIB_IUH_COLORS.text, 0.1),
                  },
                }}
              >
                Kho tài liệu thư viện
              </LibIuhButton>
            )}

            <LibIuhButton
              variant="outlined"
              size="small"
              startIcon={<AddCommentOutlinedIcon />}
              onClick={clearChat}
              sx={{
                textTransform: "none",
                fontWeight: 700,
                borderRadius: 1.5,
                borderColor: "primary.main",
                color: "primary.main",
                bgcolor: alpha(LIB_IUH_COLORS.primary, 0.04),
                "&:hover": {
                  bgcolor: alpha(LIB_IUH_COLORS.primary, 0.1),
                  borderColor: "primary.main",
                },
              }}
            >
              Đoạn chat mới
            </LibIuhButton>
            {sessionId ? (
              <LibIuhChip
                label={`Phiên: ${sessionId.slice(0, 8)}...`}
                size="small"
                sx={chipOutlinedColorBorderColorSx}
                variant="outlined"
              />
            ) : null}
          </LibIuhCenteredStack>
        }
      />
<LibIuhPageBody>

      <LibIuhBox sx={boxFlexDisplaySx}>
        <LibIuhDashboardCard noPadding>
        <LibIuhBox sx={boxFlexOverflowYSx}>
          <LibIuhStack spacing={2.5}>
            {showEmpty ? (
              <LibIuhEmptyState
                icon={
                  <LibIuhAvatar sx={avatarWidthHeightSx}>
                    <SmartToyIcon sx={smartToyIconFontSizeColorSx} />
                  </LibIuhAvatar>
                }
                title="Trợ lý AI Thư viện IUH"
                description="Hỏi tôi về sách, lịch trực, quy định thư viện, vị trí phòng đọc..."
                action={
                  <LibIuhBox sx={boxDisplayFlexWrapSx}>
                    {roleSuggestions.map((s) => (
                      <LibIuhButton
                        key={s.label}
                        startIcon={s.icon}
                        variant="outlined"
                        size="small"
                        onClick={() => sendMessage(s.prompt || s.label)}
                        sx={{
                          borderRadius: 99,
                          borderColor: alpha(s.color, 0.4),
                          color: s.color,
                          fontWeight: 600,
                          fontSize: "0.78rem",
                          textTransform: "none",
                          "&:hover": {
                            borderColor: s.color,
                            bgcolor: alpha(s.color, 0.08),
                          },
                        }}
                      >
                        {s.label}
                      </LibIuhButton>
                    ))}
                  </LibIuhBox>
                }
              />
            ) : (
              messages.map((msg) => <MessageBubble key={msg.id} msg={msg} />)
            )}

            <LibIuhLoadingOverlay loading={loading} message="AI đang suy nghĩ..." />

            <div ref={bottomRef} />
          </LibIuhStack>
        </LibIuhBox>

        <LibIuhBox sx={boxPxPySx}>
          {error ? (
            <LibIuhAlert severity="error" sx={alertMbBorderRadiusSx} onClose={() => setError("")}>
              {error}
            </LibIuhAlert>
          ) : null}

          {/* Quick Suggestions Chips Bar */}
          <LibIuhBox
            sx={boxDisplayGapSx}
          >
            {roleSuggestions.map((s) => (
              <LibIuhChip
                key={s.label}
                icon={s.icon}
                label={s.label}
                size="small"
                onClick={() => sendMessage(s.prompt || s.label)}
                clickable
                sx={{
                  borderRadius: 99,
                  borderColor: alpha(s.color, 0.35),
                  color: s.color,
                  fontWeight: 600,
                  fontSize: "0.75rem",
                  bgcolor: alpha(s.color, 0.04),
                  flexShrink: 0,
                  "&:hover": {
                    borderColor: s.color,
                    bgcolor: alpha(s.color, 0.1),
                  },
                }}
              />
            ))}
          </LibIuhBox>

          <LibIuhPaper
            variant="outlined"
            sx={paperOutlinedPBorderRadiusSx}
          >
            <LibIuhStack direction="row" spacing={1} sx={stackAlignItemsSx}>
              <LibIuhTextField
                inputRef={inputRef}
                placeholder="Hỏi tôi về thư viện, sách, lịch trực, chính sách..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                multiline
                maxRows={4}
                fullWidth
                disabled={loading}
                size="small"
                variant="standard"
                slotProps={{ inputLabel: { shrink: true } }}
                sx={textFieldStandardPxSx}
              />
              <LibIuhIconButton
                onClick={() => sendMessage()}
                disabled={loading || !input.trim()}
                sx={{
                  background: `linear-gradient(135deg, ${LIB_IUH_COLORS.primary} 0%, ${LIB_IUH_COLORS.primaryDark} 100%)`,
                  color: "white",
                  width: 40,
                  height: 40,
                  borderRadius: 2,
                  boxShadow: "0 4px 14px rgba(48, 79, 254,0.3)",
                  transition: "transform 0.2s, box-shadow 0.2s",
                  "&:hover": {
                    background: `linear-gradient(135deg, ${LIB_IUH_COLORS.primaryDark} 0%, ${LIB_IUH_LEGACY_COLORS["#500000"]} 100%)`,
                    transform: "scale(1.05)",
                    boxShadow: "0 6px 20px rgba(48, 79, 254,0.4)",
                  },
                  "&:disabled": {
                    background: "action.disabledBackground",
                    boxShadow: "none",
                    transform: "none",
                  },
                }}
              >
                {loading ? <LibIuhCircularProgress size={20} color="inherit" /> : <SendIcon sx={sendIconFontSizeSx} />}
              </LibIuhIconButton>
            </LibIuhStack>
          </LibIuhPaper>
          <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionMtDisplaySx}>
            AI có thể sai. Luôn kiểm tra thông tin trước khi hành động.
          </LibIuhTypography>
        </LibIuhBox>
      </LibIuhDashboardCard>
      </LibIuhBox>

      {/* AI Tools Dialog */}
      <LibIuhDialog
        open={toolsModalOpen}
        onClose={() => setToolsModalOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <LibIuhDialogTitle sx={dialogTitleLayoutSx}>
          <BuildOutlinedIcon color="primary" />
          Các Tính Năng Hỗ Trợ Của Trợ Lý
        </LibIuhDialogTitle>
        <LibIuhDialogContent dividers>
          <LibIuhTypography variant="body2" color="text.secondary" sx={typographyBody2MbSx}>
            Trợ lý thư viện có thể tự động tra cứu giúp bạn các thông tin sau:
          </LibIuhTypography>

          <LibIuhList sx={listPtSx}>
            {tools.map((t, idx) => (
              <LibIuhPaper
                key={t.name}
                variant="outlined"
                sx={{
                  p: 1.5,
                  mb: 1.5,
                  borderRadius: 2,
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 1.5,
                  bgcolor: alpha(theme.palette.primary.main, 0.02),
                }}
              >
                <LibIuhBox
                  sx={{
                    width: 32,
                    height: 32,
                    borderRadius: 1.5,
                    bgcolor: alpha(theme.palette.primary.main, 0.1),
                    color: "primary.main",
                    display: "grid",
                    placeItems: "center",
                    flexShrink: 0,
                    mt: 0.5,
                  }}
                >
                  <SmartToyIcon sx={smartToyIconFontSizeSx} />
                </LibIuhBox>
                <LibIuhFlexibleBox>
                  <LibIuhStack direction="row" spacing={1} sx={stackAlignItemsMbSx}>
                    <LibIuhBoldText variant="subtitle2">
                      {getFriendlyToolName(t.name)}
                    </LibIuhBoldText>
                    <LibIuhChip label={`#${idx + 1}`} size="small" sx={chipHeightFontSizeSx} />
                  </LibIuhStack>
                  <LibIuhTypography variant="body2" color="text.secondary">
                    {getFriendlyToolDescription(t.name, t.description)}
                  </LibIuhTypography>
                </LibIuhFlexibleBox>
              </LibIuhPaper>
            ))}

            {tools.length === 0 && (
              <LibIuhTypography variant="body2" color="text.secondary" sx={typographyBody2TextAlignPySx}>
                Đang tải danh sách tính năng...
              </LibIuhTypography>
            )}
          </LibIuhList>
        </LibIuhDialogContent>
        <LibIuhDialogActions sx={dialogActionsPxPySx}>
          <LibIuhButton onClick={() => setToolsModalOpen(false)}>
            Đóng
          </LibIuhButton>
        </LibIuhDialogActions>
      </LibIuhDialog>
    </LibIuhPageBody>
</LibIuhStack>
  );
}

function ToolResultCards({ tr }: { tr: ToolResult }) {
  const data = tr.result?.data ?? tr.result;
  const isError = !!tr.result?.error;

  if (isError) {
    return (
      <LibIuhPaper variant="outlined" sx={paperOutlinedPBorderRadiusSx2}>
        <LibIuhBox sx={boxDisplaySx}>
          <LibIuhBox sx={boxWidthBgcolorSx} />
          <LibIuhBox sx={boxFlexPlSx}>
            <LibIuhCenteredStack direction="row" spacing={1.5}>
              <LibIuhAvatar sx={avatarWidthHeightSx2}>✕</LibIuhAvatar>
              <LibIuhBox>
                <LibIuhChip label={tr.name} size="small" color="error" sx={chipFontWeightFontSizeSx} />
                <LibIuhTypography variant="body2" color="error.main" sx={typographyBody2FontSizeFontWeightSx}>
                  {tr.result.error}
                </LibIuhTypography>
              </LibIuhBox>
            </LibIuhCenteredStack>
          </LibIuhBox>
        </LibIuhBox>
      </LibIuhPaper>
    );
  }

  if (tr.name === "get_library_hours") {
    const sched = data?.schedule
      ? data
      : data?.data?.schedule
      ? data.data
      : null;
    if (sched) {
      return <LibraryHoursCard data={sched} />;
    }
  }

  if ((tr.name === "search_books" || tr.name === "lookup_book") && data) {
    const books = Array.isArray(data)
      ? data
      : data.book
      ? [data.book]
      : data.title
      ? [data]
      : [];
    if (books.length > 0) {
      return (
        <LibIuhBox>
          <LibIuhChip
            label={tr.name === "lookup_book" ? "📖 Chi tiết sách" : `📖 Tìm thấy ${books.length} cuốn sách`}
            size="small"
            color="primary"
            sx={chipFontWeightFontSizeSx2}
          />
          <LibIuhStack spacing={1}>
            {books.map((book: any, i: number) => (
              <LibIuhPaperBorderRadiusOverflow key={i} elevation={0}>
                <LibIuhBox sx={boxDisplaySx}>
                  <LibIuhBox sx={{ width: 4, bgcolor: book.is_available ? LIB_IUH_LEGACY_COLORS["#10B981"] : LIB_IUH_LEGACY_COLORS["#F59E0B"], flexShrink: 0 }} />
                  <LibIuhBox sx={boxFlexPSx}>
                    <LibIuhStartAlignedStack direction="row" spacing={1.5}>
                      <LibIuhAvatar sx={{ width: 40, height: 40, background: `linear-gradient(135deg, ${LIB_IUH_COLORS.primary} 0%, ${LIB_IUH_COLORS.primaryDark} 100%)`, fontSize: 18, flexShrink: 0, boxShadow: "0 2px 8px rgba(48, 79, 254,0.2)" }}>📖</LibIuhAvatar>
                      <LibIuhFlexibleBox>
                        <LibIuhTypography variant="body2" sx={typographyBody2FontWeightLineHeightSx}>{book.title}</LibIuhTypography>
                        <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionDisplayLineHeightSx}>{book.author}</LibIuhTypography>
                        <LibIuhStack direction="row" spacing={0.5} sx={stackMtFlexWrapSx}>
                          <LibIuhChip label={book.categories || "Sách"} size="small" variant="outlined" sx={chipOutlinedFontSizeHeightSx} />
                          {book.isbn && <LibIuhChip label={book.isbn} size="small" variant="outlined" sx={chipOutlinedFontSizeHeightSx2} />}
                          <LibIuhChip label={book.is_available !== false ? "Có sẵn" : "Đang mượn"} size="small" color={book.is_available !== false ? "success" : "warning"} sx={chipFontSizeHeightSx} />
                        </LibIuhStack>
                        {book.shelf_location ? (
                          <LibIuhChip label={`📍 ${book.shelf_location}`} size="small" color="primary" variant="outlined" sx={chipOutlinedMtFontSizeSx} />
                        ) : null}
                      </LibIuhFlexibleBox>
                    </LibIuhStartAlignedStack>
                  </LibIuhBox>
                </LibIuhBox>
              </LibIuhPaperBorderRadiusOverflow>
            ))}
          </LibIuhStack>
        </LibIuhBox>
      );
    }
  }

  if (tr.name === "get_overdue_borrows" && Array.isArray(data)) {
    if (data.length === 0) {
      return (
        <LibIuhPaper elevation={0} sx={{ p: 2, borderRadius: 2, border: "1px solid", borderColor: LIB_IUH_LEGACY_COLORS["#10B981"], bgcolor: alpha(LIB_IUH_LEGACY_COLORS["#10B981"], 0.04) }}>
          <LibIuhCenteredStack direction="row" spacing={1.5}>
            <LibIuhAvatar sx={{ width: 36, height: 36, background: `linear-gradient(135deg, ${LIB_IUH_LEGACY_COLORS["#10B981"]} 0%, ${LIB_IUH_LEGACY_COLORS["#059669"]} 100%)`, fontSize: 18 }}>✓</LibIuhAvatar>
            <LibIuhBox>
              <LibIuhTypography variant="body2" sx={typographyBody2FontWeightColorSx}>Không có sách quá hạn</LibIuhTypography>
              <LibIuhTypography variant="caption" color="text.secondary">Tất cả sách đều trong hạn trả</LibIuhTypography>
            </LibIuhBox>
          </LibIuhCenteredStack>
        </LibIuhPaper>
      );
    }
    return (
      <LibIuhBox>
        <LibIuhChip label={`⚠️ ${data.length} sách quá hạn`} size="small" color="error" sx={chipFontWeightFontSizeSx2} />
        <LibIuhStack spacing={1}>
          {data.map((item: any, i: number) => (
            <LibIuhPaper key={i} elevation={0} sx={paperBorderRadiusOverflowSx2}>
              <LibIuhBox sx={boxDisplaySx}>
                <LibIuhBox sx={boxWidthBgcolorSx4} />
                <LibIuhBox sx={{ flex: 1, p: 1.5, bgcolor: alpha(LIB_IUH_LEGACY_COLORS["#EF4444"], 0.04) }}>
                  <LibIuhStartAlignedStack direction="row" spacing={1.5}>
                    <LibIuhAvatar sx={{ width: 36, height: 36, background: `linear-gradient(135deg, ${LIB_IUH_LEGACY_COLORS["#EF4444"]} 0%, ${LIB_IUH_LEGACY_COLORS["#DC2626"]} 100%)`, fontSize: 16, flexShrink: 0 }}>⚠️</LibIuhAvatar>
                    <LibIuhBox sx={boxFlexSx}>
                      <LibIuhTypography variant="body2" sx={typographyBody2FontWeightFontSizeSx}>{item.book?.title || "N/A"}</LibIuhTypography>
                      <LibIuhTypography variant="caption" color="text.secondary">Độc giả: {item.patron_id?.slice(0, 8)}...</LibIuhTypography>
                      <LibIuhChip
                        label={`⏰ Quá hạn: ${item.due_at ? new Date(item.due_at).toLocaleDateString("vi-VN") : "N/A"}`}
                        size="small"
                        color="error"
                        sx={chipMtFontSizeSx}
                      />
                    </LibIuhBox>
                  </LibIuhStartAlignedStack>
                </LibIuhBox>
              </LibIuhBox>
            </LibIuhPaper>
          ))}
        </LibIuhStack>
      </LibIuhBox>
    );
  }

  if (
    (tr.name === "get_patron_borrows" ||
      tr.name === "get_my_borrows" ||
      tr.name === "get_my_history" ||
      tr.name === "get_patron_history_by_id") &&
    Array.isArray(data)
  ) {
    if (data.length === 0) {
      return (
        <LibIuhPaper elevation={0} sx={{ p: 2, borderRadius: 2, border: "1px solid", borderColor: LIB_IUH_LEGACY_COLORS["#10B981"], bgcolor: alpha(LIB_IUH_LEGACY_COLORS["#10B981"], 0.04) }}>
          <LibIuhCenteredStack direction="row" spacing={1.5}>
            <LibIuhAvatar sx={{ width: 36, height: 36, background: `linear-gradient(135deg, ${LIB_IUH_LEGACY_COLORS["#10B981"]} 0%, ${LIB_IUH_LEGACY_COLORS["#059669"]} 100%)`, fontSize: 18 }}>✓</LibIuhAvatar>
            <LibIuhBox>
              <LibIuhTypography variant="body2" sx={typographyBody2FontWeightColorSx}>Không có sách mượn / lịch sử</LibIuhTypography>
              <LibIuhTypography variant="caption" color="text.secondary">Độc giả chưa có bản ghi mượn trả</LibIuhTypography>
            </LibIuhBox>
          </LibIuhCenteredStack>
        </LibIuhPaper>
      );
    }
    return (
      <LibIuhBox>
        <LibIuhChip label={`📚 Danh sách sách (${data.length} cuốn)`} size="small" color="info" sx={chipFontWeightFontSizeSx2} />
        <LibIuhStack spacing={1}>
          {data.map((item: any, i: number) => (
            <LibIuhPaperBorderRadiusOverflow key={i} elevation={0}>
              <LibIuhBox sx={boxDisplaySx}>
                <LibIuhBox sx={boxWidthBgcolorSx2} />
                <LibIuhBox sx={boxFlexPSx}>
                  <LibIuhStartAlignedStack direction="row" spacing={1.5}>
                    <LibIuhAvatar sx={{ width: 36, height: 36, background: `linear-gradient(135deg, ${LIB_IUH_COLORS.primary} 0%, ${LIB_IUH_COLORS.text} 100%)`, fontSize: 16, flexShrink: 0 }}>📚</LibIuhAvatar>
                    <LibIuhBox sx={boxFlexSx}>
                      <LibIuhTypography variant="body2" sx={typographyBody2FontWeightFontSizeSx}>{item.book?.title || item.title || "N/A"}</LibIuhTypography>
                      <LibIuhTypography variant="caption" color="text.secondary">{item.book?.author || item.author || ""}</LibIuhTypography>
                      <LibIuhStack direction="row" spacing={0.5} sx={stackMtFlexWrapSx2}>
                        <LibIuhChip label={item.status === "borrowed" ? "Đang mượn" : "Đã trả"} size="small" color={item.status === "borrowed" ? "warning" : "success"} sx={chipFontSizeHeightSx} />
                        {item.due_at ? (
                          <LibIuhChip label={`Hạn: ${new Date(item.due_at).toLocaleDateString("vi-VN")}`} size="small" variant="outlined" sx={chipOutlinedFontSizeHeightSx3} />
                        ) : null}
                      </LibIuhStack>
                    </LibIuhBox>
                  </LibIuhStartAlignedStack>
                </LibIuhBox>
              </LibIuhBox>
            </LibIuhPaperBorderRadiusOverflow>
          ))}
        </LibIuhStack>
      </LibIuhBox>
    );
  }

  if (
    (tr.name === "get_my_patron_info" || tr.name === "get_patron_info_by_id") &&
    data &&
    (data.full_name || data.email || data.name)
  ) {
    return (
      <LibIuhPaper elevation={0} sx={paperPBorderRadiusSx}>
        <LibIuhCenteredStack direction="row" spacing={2}>
          <LibIuhAvatar sx={{ width: 42, height: 42, background: `linear-gradient(135deg, ${LIB_IUH_COLORS.text} 0%, ${LIB_IUH_COLORS.textSecondary} 100%)`, fontWeight: 700, fontSize: 16 }}>
            {(data.full_name || data.name || data.email || "ĐG").slice(0, 2).toUpperCase()}
          </LibIuhAvatar>
          <LibIuhFlexibleBox>
            <LibIuhBoldText variant="subtitle2">
              {data.full_name || data.name || "Thông tin độc giả"}
            </LibIuhBoldText>
            <LibIuhBlockText variant="caption" color="text.secondary">
              {data.email} {data.patron_code ? `• Mã SV: ${data.patron_code}` : ""}
            </LibIuhBlockText>
            <LibIuhStack direction="row" spacing={0.75} sx={stackMtFlexWrapSx2}>
              <LibIuhChip
                label={data.status === "active" ? "Đang hoạt động" : data.status || "Hoạt động"}
                size="small"
                color={data.status === "active" ? "success" : "default"}
                sx={chipHeightFontSizeSx2}
              />
              {data.membership_type && (
                <LibIuhChip label={`Hạng: ${data.membership_type}`} size="small" variant="outlined" sx={chipOutlinedHeightFontSizeSx} />
              )}
            </LibIuhStack>
          </LibIuhFlexibleBox>
        </LibIuhCenteredStack>
      </LibIuhPaper>
    );
  }

  if (tr.name === "get_shelf_location" && typeof data === "object" && data !== null && !Array.isArray(data)) {
    return (
      <LibIuhBox>
        <LibIuhChip label="📍 Vị trí sách trên kệ" size="small" color="primary" sx={chipFontWeightFontSizeSx2} />
        <LibIuhStack spacing={1}>
          {Object.entries(data).map(([shelf, books]: [string, any], i: number) => (
            <LibIuhPaperBorderRadiusOverflow key={i} elevation={0}>
              <LibIuhBox sx={boxDisplaySx}>
                <LibIuhBox sx={boxWidthBgcolorSx3} />
                <LibIuhBox sx={boxFlexPSx}>
                  <LibIuhTypography variant="body2" sx={typographyBody2FontWeightMbSx}>📍 {shelf}</LibIuhTypography>
                  <LibIuhStack spacing={0.5}>
                    {Array.isArray(books) ? books.map((book: any, j: number) => (
                      <LibIuhPaper key={j} variant="outlined" sx={paperOutlinedPBorderRadiusSx3}>
                        <LibIuhTypography variant="body2" sx={typographyBody2FontWeightFontSizeSx2}>{book.title}</LibIuhTypography>
                        <LibIuhTypography variant="caption" color="text.secondary">{book.author}</LibIuhTypography>
                      </LibIuhPaper>
                    )) : null}
                  </LibIuhStack>
                </LibIuhBox>
              </LibIuhBox>
            </LibIuhPaperBorderRadiusOverflow>
          ))}
        </LibIuhStack>
      </LibIuhBox>
    );
  }

  if (tr.name === "get_schedule_today") {
    const scheduleItems = data?.items || (Array.isArray(data) ? data : []);
    if (scheduleItems.length === 0) {
      return (
        <LibIuhPaper elevation={0} sx={{ p: 2, borderRadius: 2, border: "1px solid", borderColor: LIB_IUH_LEGACY_COLORS["#10B981"], bgcolor: alpha(LIB_IUH_LEGACY_COLORS["#10B981"], 0.04) }}>
          <LibIuhCenteredStack direction="row" spacing={1.5}>
            <LibIuhAvatar sx={{ width: 36, height: 36, background: `linear-gradient(135deg, ${LIB_IUH_LEGACY_COLORS["#10B981"]} 0%, ${LIB_IUH_LEGACY_COLORS["#059669"]} 100%)`, fontSize: 18 }}>✓</LibIuhAvatar>
            <LibIuhBox>
              <LibIuhTypography variant="body2" sx={typographyBody2FontWeightColorSx}>Hôm nay không có lịch trực</LibIuhTypography>
              <LibIuhTypography variant="caption" color="text.secondary">Chưa có nhân viên nào được xếp ca</LibIuhTypography>
            </LibIuhBox>
          </LibIuhCenteredStack>
        </LibIuhPaper>
      );
    }

    const groupedByShift: Record<string, any[]> = {};
    scheduleItems.forEach((item: any) => {
      const shiftName = item.shift?.name || "Ca khác";
      if (!groupedByShift[shiftName]) groupedByShift[shiftName] = [];
      groupedByShift[shiftName].push(item);
    });

    const shiftMeta: Record<string, { icon: string; gradient: string }> = {
      "Ca sáng": { icon: "🌅", gradient: `linear-gradient(135deg, ${LIB_IUH_COLORS.warning} 0%, ${LIB_IUH_COLORS.warning} 100%)` },
      "Ca chiều": { icon: "🌤️", gradient: `linear-gradient(135deg, ${LIB_IUH_COLORS.text} 0%, ${LIB_IUH_COLORS.textSecondary} 100%)` },
      "Ca tối": { icon: "🌙", gradient: `linear-gradient(135deg, ${LIB_IUH_COLORS.primary} 0%, ${LIB_IUH_COLORS.primaryDark} 100%)` },
      "Sáng": { icon: "🌅", gradient: `linear-gradient(135deg, ${LIB_IUH_COLORS.warning} 0%, ${LIB_IUH_COLORS.warning} 100%)` },
      "Chiều": { icon: "🌤️", gradient: `linear-gradient(135deg, ${LIB_IUH_COLORS.text} 0%, ${LIB_IUH_COLORS.textSecondary} 100%)` },
      "Tối": { icon: "🌙", gradient: `linear-gradient(135deg, ${LIB_IUH_COLORS.primary} 0%, ${LIB_IUH_COLORS.primaryDark} 100%)` },
    };

    return (
      <LibIuhBox>
        <LibIuhChip label={`📅 Lịch trực hôm nay: ${scheduleItems.length} ca`} size="small" color="primary" sx={chipFontWeightFontSizeSx2} />
        <LibIuhStack spacing={1.5}>
          {Object.entries(groupedByShift).map(([shiftName, items], i) => {
            const meta = shiftMeta[shiftName] || { icon: "📋", gradient: `linear-gradient(135deg, ${LIB_IUH_LEGACY_COLORS["#6B7280"]} 0%, ${LIB_IUH_LEGACY_COLORS["#4B5563"]} 100%)` };
            const shiftTime = items[0]?.shift ? `${items[0].shift.startTime?.slice(0, 5)} - ${items[0].shift.endTime?.slice(0, 5)}` : "";
            return (
              <LibIuhPaperBorderRadiusOverflow key={i} elevation={0}>
                <LibIuhBox sx={boxDisplaySx}>
                  <LibIuhBox sx={{ width: 4, background: meta.gradient, flexShrink: 0 }} />
                  <LibIuhBox sx={boxFlexPSx}>
                    <LibIuhStack direction="row" spacing={1} sx={stackAlignItemsMbSx2}>
                      <LibIuhAvatar sx={{ width: 30, height: 30, background: meta.gradient, fontSize: 14 }}>{meta.icon}</LibIuhAvatar>
                      <LibIuhBox>
                        <LibIuhTypography variant="body2" sx={typographyBody2FontWeightFontSizeSx}>{shiftName}</LibIuhTypography>
                        {shiftTime ? <LibIuhTypography variant="caption" color="text.secondary">{shiftTime}</LibIuhTypography> : null}
                      </LibIuhBox>
                    </LibIuhStack>
                    <LibIuhStack spacing={0.75}>
                      {items.map((item: any, j: number) => {
                        const staffName = item.staff?.fullName || item.staff?.email || item.staffId?.slice(0, 8) || "N/A";
                        const zoneName = item.zone?.zoneName || (item.zone?.floor ? `Tầng ${item.zone.floor}` : "");
                        const isCheckedIn = item.staff?.currentStatus === "inside" || !!item.attendance?.checkInAt;
                        return (
                          <LibIuhPaper key={j} variant="outlined" sx={{ p: 1, borderRadius: 1.5, display: "flex", alignItems: "center", gap: 1, transition: "background 0.15s", "&:hover": { bgcolor: (t) => alpha(t.palette.primary.main, 0.04) } }}>
                            <LibIuhAvatar sx={{ width: 26, height: 26, background: isCheckedIn ? `linear-gradient(135deg, ${LIB_IUH_LEGACY_COLORS["#10B981"]} 0%, ${LIB_IUH_LEGACY_COLORS["#059669"]} 100%)` : "grey.300", fontSize: 11 }}>{isCheckedIn ? "✓" : "👤"}</LibIuhAvatar>
                            <LibIuhFlexibleBox>
                              <LibIuhTypography variant="caption" sx={typographyCaptionFontWeightDisplaySx}>{staffName}</LibIuhTypography>
                              {zoneName ? (
                                <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionFontSizeSx}>📍 {zoneName}</LibIuhTypography>
                              ) : null}
                            </LibIuhFlexibleBox>
                            <LibIuhChip
                              label={isCheckedIn ? "Đang trực" : item.status === "scheduled" ? "Đã xếp" : item.status}
                              size="small"
                              color={isCheckedIn ? "success" : "default"}
                              sx={chipFontSizeHeightSx2}
                            />
                          </LibIuhPaper>
                        );
                      })}
                    </LibIuhStack>
                  </LibIuhBox>
                </LibIuhBox>
              </LibIuhPaperBorderRadiusOverflow>
            );
          })}
        </LibIuhStack>
      </LibIuhBox>
    );
  }

  // An raw tool payload — chi hien thi curated cards (BookCard, LibraryHoursCard,
  // lich truc, qua han, thong tin doc gia). Khong do JSON tho ra UI.
  return null;
}

function MessageBubble({ msg }: { msg: Message }) {
  const isUser = msg.role === "user";
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(msg.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <LibIuhBox sx={{ display: "flex", justifyContent: isUser ? "flex-end" : "flex-start", animation: `${fadeInUp} 0.3s ease-out` }}>
      <LibIuhBox
        sx={{
          display: "flex",
          gap: { xs: 1, sm: 1.5 },
          maxWidth: { xs: "96%", sm: "88%", md: "82%" },
          flexDirection: isUser ? "row-reverse" : "row",
          alignItems: "flex-start",
        }}
      >
        <LibIuhAvatar
          sx={{
            width: { xs: 32, sm: 36 },
            height: { xs: 32, sm: 36 },
            background: isUser
              ? `linear-gradient(135deg, ${LIB_IUH_COLORS.text} 0%, ${LIB_IUH_COLORS.textSecondary} 100%)`
              : `linear-gradient(135deg, ${LIB_IUH_COLORS.primary} 0%, ${LIB_IUH_COLORS.primaryDark} 100%)`,
            fontSize: 14,
            mt: 0.25,
            boxShadow: "0 2px 8px rgba(0,0,0,0.12)",
            flexShrink: 0,
          }}
        >
          {isUser ? "👤" : <AssistantIcon sx={assistantIconFontSizeSx} />}
        </LibIuhAvatar>
        <LibIuhBox sx={boxDisplayFlexDirectionSx}>
          <LibIuhPaper
            elevation={0}
            sx={{
              px: { xs: 1.75, sm: 2.25 },
              py: { xs: 1.25, sm: 1.75 },
              bgcolor: isUser
                ? "primary.main"
                : (theme) => (theme.palette.mode === "dark" ? LIB_IUH_LEGACY_COLORS["#1E293B"] : LIB_IUH_COLORS.white),
              background: isUser
                ? `linear-gradient(135deg, ${LIB_IUH_COLORS.primary} 0%, ${LIB_IUH_COLORS.primaryDark} 100%)`
                : undefined,
              color: isUser ? LIB_IUH_COLORS.white : "text.primary",
              border: isUser ? "none" : "1px solid",
              borderColor: isUser
                ? "transparent"
                : (theme) => (theme.palette.mode === "dark" ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)"),
              borderRadius: isUser ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
              boxShadow: isUser
                ? "0 3px 12px rgba(48, 79, 254,0.22)"
                : (theme) =>
                    theme.palette.mode === "dark"
                      ? "0 2px 8px rgba(0,0,0,0.3)"
                      : "0 2px 8px rgba(15,23,42,0.04)",
              maxWidth: "100%",
              overflow: "hidden",
              wordBreak: "break-word",
              "& h1, & h2, & h3, & h4": { fontWeight: 700, mt: 1.5, mb: 0.75, lineHeight: 1.35 },
              "& h1": { fontSize: { xs: "1.15rem", sm: "1.25rem" } },
              "& h2": { fontSize: { xs: "1.05rem", sm: "1.15rem" } },
              "& h3": { fontSize: { xs: "0.95rem", sm: "1.05rem" } },
              "& p": { mt: 0.5, mb: 0.5, lineHeight: 1.7, fontSize: { xs: "0.875rem", sm: "0.925rem" } },
              "& ul, & ol": { pl: 2.5, mt: 0.5, mb: 0.5 },
              "& li": { mb: 0.35, lineHeight: 1.6, fontSize: { xs: "0.875rem", sm: "0.925rem" } },
              "& strong": { fontWeight: 700 },
              "& em": { fontStyle: "italic" },
              "& code": {
                fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
                bgcolor: isUser
                  ? "rgba(255,255,255,0.18)"
                  : (theme) => (theme.palette.mode === "dark" ? "rgba(255,255,255,0.08)" : LIB_IUH_LEGACY_COLORS["#F1F5F9"]),
                color: isUser ? LIB_IUH_COLORS.white : "primary.main",
                px: 0.6,
                py: 0.2,
                borderRadius: 1,
                fontSize: "0.85em",
                fontWeight: 600,
              },
              "& pre": {
                bgcolor: isUser
                  ? "rgba(255,255,255,0.1)"
                  : (theme) => (theme.palette.mode === "dark" ? LIB_IUH_LEGACY_COLORS["#0F172A"] : LIB_IUH_LEGACY_COLORS["#F8FAFC"]),
                p: 1.5,
                borderRadius: 2,
                border: isUser ? "none" : "1px solid",
                borderColor: (theme) => (theme.palette.mode === "dark" ? "rgba(255,255,255,0.08)" : "divider"),
                overflowX: "auto",
                maxWidth: "100%",
                my: 1.5,
              },
              "& pre code": {
                bgcolor: "transparent",
                color: "inherit",
                p: 0,
                fontWeight: 400,
              },
              "& table": {
                display: "block",
                width: "100%",
                maxWidth: "100%",
                overflowX: "auto",
                WebkitOverflowScrolling: "touch",
                borderCollapse: "collapse",
                my: 1.5,
                fontSize: { xs: "0.8rem", sm: "0.875rem" },
                borderRadius: 1.5,
                border: "1px solid",
                borderColor: "divider",
              },
              "& th": {
                bgcolor: isUser
                  ? "rgba(255,255,255,0.12)"
                  : (theme) => (theme.palette.mode === "dark" ? "rgba(255,255,255,0.06)" : LIB_IUH_LEGACY_COLORS["#F8FAFC"]),
                fontWeight: 700,
                textAlign: "left",
                px: 1.5,
                py: 1,
                borderBottom: "1px solid",
                borderColor: "divider",
                whiteSpace: "nowrap",
              },
              "& td": {
                px: 1.5,
                py: 0.85,
                borderBottom: "1px solid",
                borderColor: (theme) =>
                  theme.palette.mode === "dark" ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)",
              },
              "& tr:last-child td": {
                borderBottom: "none",
              },
              "& blockquote": {
                borderLeft: "3px solid",
                borderColor: isUser ? "rgba(255,255,255,0.6)" : "primary.main",
                pl: 1.5,
                ml: 0,
                my: 1,
                color: isUser ? "rgba(255,255,255,0.85)" : "text.secondary",
                fontStyle: "italic",
              },
              "& hr": {
                border: "none",
                borderTop: `1px solid ${isUser ? "rgba(255,255,255,0.2)" : "divider"}`,
                my: 1.5,
              },
              "& a": {
                color: isUser ? "white" : "primary.main",
                textDecoration: "none",
                fontWeight: 600,
                "&:hover": { textDecoration: "underline" },
              },
            }}
          >
            {isUser ? (
              <LibIuhTypography sx={typographyWhiteSpaceLineHeightSx}>
                {msg.content}
              </LibIuhTypography>
            ) : (
              <MessageContent content={msg.content} />
            )}
          </LibIuhPaper>

          {msg.toolResults && msg.toolResults.length > 0 ? (
            <LibIuhStack spacing={1} sx={stackMaxWidthMtSx}>
              {msg.toolResults.map((tr, i) => (
                <ToolResultCards key={i} tr={tr} />
              ))}
            </LibIuhStack>
          ) : null}

          <LibIuhStack
            direction="row"
            spacing={1}
            sx={{
              alignItems: "center",
              justifyContent: isUser ? "flex-end" : "space-between",
              px: 0.75,
              mt: 0.25,
            }}
          >
            <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionFontSizeSx2}>
              {msg.timestamp.toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" })}
            </LibIuhTypography>
            {!isUser && (
              <LibIuhTooltip title={copied ? "Đã sao chép!" : "Sao chép câu trả lời"} placement="top">
                <LibIuhIconButton
                  size="small"
                  onClick={handleCopy}
                  sx={{
                    p: 0.5,
                    color: copied ? "success.main" : "text.secondary",
                    transition: "color 0.2s, background-color 0.2s",
                    "&:hover": {
                      color: copied ? "success.dark" : "primary.main",
                      bgcolor: "action.hover",
                    },
                  }}
                >
                  {copied ? <CheckIcon sx={checkIconFontSizeSx} /> : <CopyIcon sx={checkIconFontSizeSx} />}
                </LibIuhIconButton>
              </LibIuhTooltip>
            )}
          </LibIuhStack>
        </LibIuhBox>
      </LibIuhBox>
    </LibIuhBox>
  );
}
