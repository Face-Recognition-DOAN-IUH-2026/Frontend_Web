"use client";

import React, { useEffect, useRef, useState } from "react";
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import SendOutlinedIcon from "@mui/icons-material/SendOutlined";
import {
  LibIuhBox,
  LibIuhButton,
  LibIuhChip,
  LibIuhCircularProgress,
  LibIuhGrid,
  LibIuhPaper,
  LibIuhStack,
  LibIuhTextField,
  LibIuhTypography,
  LibIuhSpacedStack,
} from "@/shared/primitives";
import api, { getErrorMessage } from "@/lib/api-client";

interface ChatMsg {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const KIOSK_QUICK_PROMPTS = [
  "Sách lập trình nào đang phổ biến trong thư viện?",
  "Giờ mở cửa của thư viện IUH là khi nào?",
  "Mỗi độc giả được mượn tối đa bao nhiêu cuốn sách?",
  "Quy định phạt trễ hạn và hư hỏng sách như thế nào?",
  "Làm thế nào để tự mượn sách tại trạm này?",
];

const WELCOME_MESSAGE: ChatMsg = {
  id: "welcome",
  role: "assistant",
  content:
    "Chào bạn! Đây là Trợ lý AI dành cho độc giả tại Trạm tự mượn (chế độ ẩn danh bảo vệ quyền riêng tư). Bạn có thể hỏi về sách hay, vị trí kệ, giờ mở cửa hoặc quy định mượn trả.",
};

export function KioskPatronChatbot({ resetToken = 0 }: { resetToken?: number }) {
  const [messages, setMessages] = useState<ChatMsg[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | undefined>(undefined);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMessages([WELCOME_MESSAGE]);
    setSessionId(undefined);
    setInput("");
  }, [resetToken]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendQuestion = async (raw: string) => {
    const text = raw.trim();
    if (!text || loading) return;
    setInput("");
    const userMsg: ChatMsg = { id: `u-${Date.now()}`, role: "user", content: text };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);
    try {
      const res = await api.askAiChat(text, sessionId, "patron");
      if (res?.sessionId) setSessionId(res.sessionId);
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content: res?.response || "Xin lỗi, mình chưa tìm thấy thông tin phù hợp.",
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: "assistant",
          content: `Không thể kết nối trợ lý AI: ${getErrorMessage(err) || "Vui lòng thử lại."}`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setMessages([WELCOME_MESSAGE]);
    setSessionId(undefined);
    setInput("");
  };

  return (
    <LibIuhGrid container spacing={2.5} sx={{ minHeight: 500 }}>
      <LibIuhGrid size={{ xs: 12, md: 4 }}>
        <LibIuhPaper variant="outlined" sx={{ p: 2.5, borderRadius: 2.5, height: "100%" }}>
          <LibIuhStack spacing={2}>
            <LibIuhStack direction="row" spacing={1} sx={{ alignItems: "center" }}>
              <AutoAwesomeOutlinedIcon color="primary" />
              <LibIuhTypography variant="subtitle1" sx={{ fontWeight: 800 }}>
                Câu hỏi nhanh 1 chạm
              </LibIuhTypography>
            </LibIuhStack>
            <LibIuhTypography variant="caption" color="text.secondary">
              Chế độ máy trạm ẩn danh: không lưu hoặc hiển thị dữ liệu mượn trả cá nhân.
            </LibIuhTypography>
            <LibIuhStack spacing={1}>
              {KIOSK_QUICK_PROMPTS.map((q) => (
                <LibIuhButton
                  key={q}
                  variant="outlined"
                  onClick={() => void sendQuestion(q)}
                  disabled={loading}
                  sx={{
                    justifyContent: "flex-start",
                    textAlign: "left",
                    textTransform: "none",
                    borderRadius: 2,
                    py: 1.2,
                  }}
                >
                  {q}
                </LibIuhButton>
              ))}
            </LibIuhStack>
          </LibIuhStack>
        </LibIuhPaper>
      </LibIuhGrid>

      <LibIuhGrid size={{ xs: 12, md: 8 }}>
        <LibIuhPaper
          variant="outlined"
          sx={{ p: 2.5, borderRadius: 2.5, height: "100%", display: "flex", flexDirection: "column", minHeight: 500 }}
        >
          <LibIuhSpacedStack direction="row" sx={{ pb: 1.5, mb: 1.5, borderBottom: 1, borderColor: "divider", alignItems: "center" }}>
            <LibIuhStack direction="row" spacing={1} sx={{ alignItems: "center" }}>
              <LibIuhTypography variant="subtitle1" sx={{ fontWeight: 800 }}>
                Trợ lý AI Thư viện IUH
              </LibIuhTypography>
              <LibIuhChip size="small" color="info" variant="outlined" label="Phiên ẩn danh" />
            </LibIuhStack>
            <LibIuhButton
              size="small"
              variant="text"
              color="inherit"
              startIcon={<DeleteOutlineOutlinedIcon />}
              onClick={handleReset}
              sx={{ textTransform: "none" }}
            >
              Làm mới hội thoại
            </LibIuhButton>
          </LibIuhSpacedStack>

          <LibIuhStack spacing={1.5} sx={{ flex: 1, overflowY: "auto", pr: 0.5, maxHeight: 380 }}>
            {messages.map((m) => (
              <LibIuhBox
                key={m.id}
                sx={{
                  alignSelf: m.role === "user" ? "flex-end" : "flex-start",
                  maxWidth: "85%",
                  px: 2,
                  py: 1.25,
                  borderRadius: 2,
                  bgcolor: m.role === "user" ? "primary.main" : "action.hover",
                  color: m.role === "user" ? "primary.contrastText" : "text.primary",
                  whiteSpace: "pre-wrap",
                  fontSize: "0.95rem",
                  lineHeight: 1.5,
                }}
              >
                {m.content}
              </LibIuhBox>
            ))}
            {loading && (
              <LibIuhStack direction="row" spacing={1} sx={{ alignItems: "center", px: 1 }}>
                <LibIuhCircularProgress size={16} />
                <LibIuhTypography variant="caption" color="text.secondary">
                  Trợ lý AI đang tìm câu trả lời...
                </LibIuhTypography>
              </LibIuhStack>
            )}
            <div ref={endRef} />
          </LibIuhStack>

          <LibIuhStack direction="row" spacing={1.25} sx={{ pt: 2, mt: "auto" }}>
            <LibIuhTextField
              fullWidth
              placeholder="Nhập câu hỏi về sách, vị trí kệ, quy định thư viện..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  void sendQuestion(input);
                }
              }}
              disabled={loading}
              size="small"
            />
            <LibIuhButton
              variant="contained"
              endIcon={<SendOutlinedIcon />}
              onClick={() => void sendQuestion(input)}
              disabled={loading || !input.trim()}
              sx={{ textTransform: "none", fontWeight: 700, whiteSpace: "nowrap", px: 2.5 }}
            >
              Gửi
            </LibIuhButton>
          </LibIuhStack>
        </LibIuhPaper>
      </LibIuhGrid>
    </LibIuhGrid>
  );
}
