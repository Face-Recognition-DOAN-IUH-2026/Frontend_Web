"use client";
import type { BookCopy, BookWithStats } from "@/interface/Ibooks";
import { styled } from "@mui/material/styles";
import { LIB_IUH_ASSETS } from "@/constants/figma-assets";
import LibIuhEditButton from "@/shared/LibIuhEditButton";
import LibIuhFilterTabs from "@/shared/LibIuhFilterTabs";
import LibIuhDetailImage from "@/shared/LibIuhDetailImage";
import LibIuhDetailSectionHeader from "@/shared/LibIuhDetailSectionHeader";
import LibIuhQuickInfo from "@/shared/LibIuhQuickInfo";
import LibIuhPageBody from "@/shared/LibIuhPageBody"
import { LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import { LibIuhBox, LibIuhButton, LibIuhCircularProgress, LibIuhDialog, LibIuhDialogContent, LibIuhDialogTitle, LibIuhIconButton, LibIuhStack, LibIuhTextField, LibIuhTooltip, LibIuhTypography } from "@/shared/primitives";
import dynamic from "next/dynamic";
import { Suspense, useCallback, useEffect, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import MenuBookIcon from "@mui/icons-material/MenuBookOutlined";
import CloseIcon from "@mui/icons-material/Close";
import ExpandIcon from "@mui/icons-material/ExpandMoreOutlined";
import LocationOnIcon from "@mui/icons-material/LocationOnOutlined";
import DeleteIcon from "@mui/icons-material/DeleteOutlineOutlined";
import ViewInArIcon from "@mui/icons-material/ViewInArOutlined";
import api, { getErrorMessage } from "@/lib/api-client";
import { useAuth } from "@/lib/auth-context";
import { usePermission } from "@/lib/permission-context";
import { useToast } from "@/lib/toast-context";
import LibIuhPageHeader from "@/shared/LibIuhPageHeader";
import LibIuhEmptyState from "@/shared/LibIuhEmptyState";
import LibIuhLoadingOverlay from "@/shared/LibIuhLoadingOverlay";
import { LibIuhBookCopiesTable } from "@/shared/LibIuhBookCopiesTable";
import BookFormPage from "./BookFormPage";

const Book3DViewer = dynamic(
  () => import("@/app/(dashboard)/_components/Book3DViewer"),
  { ssr: false, loading: () => <LibIuhBookModelLoading><LibIuhCircularProgress /></LibIuhBookModelLoading> }
);

const LibIuhVRViewer = dynamic(
  () => import("@/shared/LibIuhVRViewer"),
  { ssr: false, loading: () => <LibIuhBookTourLoading><LibIuhCircularProgress /></LibIuhBookTourLoading> }
);

const LibIuhBookGeneralRow = styled(LibIuhBox)(({ theme }) => ({
  display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: 20, alignItems: "start", minWidth: 0,
  [theme.breakpoints.up("lg")]: { gridTemplateColumns: "300px minmax(0, 1fr)" },
}));
const LibIuhBookInformation = styled(LibIuhBox)({ display: "flex", flexDirection: "column", gap: 32, minWidth: 0, flex: 1 });
const LibIuhBookInformationColumns = styled(LibIuhBox)(({ theme }) => ({
  display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: 32, minWidth: 0, alignItems: "start",
  [theme.breakpoints.up("sm")]: { gridTemplateColumns: "repeat(2, minmax(0, 1fr))" },
  [theme.breakpoints.up("lg")]: { gridTemplateColumns: "repeat(3, minmax(0, 1fr))" },
  [theme.breakpoints.up("xl")]: { gridTemplateColumns: "repeat(2, minmax(0, 300px)) minmax(0, 1fr)" },
}));
const LibIuhBookInformationColumn = styled(LibIuhBox)({ display: "flex", flexDirection: "column", gap: 20, minWidth: 0 });
const LibIuhBookSectionTitle = styled("h3")(({ theme }) => ({ margin: 0, fontSize: 16, fontWeight: 600, lineHeight: "24px", color: theme.palette.text.primary }));
const LibIuhBookSectionText = styled("div")(({ theme }) => ({ fontSize: 16, fontWeight: 400, lineHeight: "24px", color: theme.palette.text.primary, whiteSpace: "pre-wrap", overflowWrap: "anywhere" }));
const LibIuhBookFieldValue = styled("span")({ display: "block", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" });

const LibIuhBookModelLoading = styled(LibIuhBox)(({ theme }) =>
  theme.unstable_sx({ height: 300, display: "flex", alignItems: "center", justifyContent: "center", background: "grey.100", borderRadius: 2 }),
);

const LibIuhBookTourLoading = styled(LibIuhBox)(({ theme }) =>
  theme.unstable_sx({ height: 400, display: "flex", alignItems: "center", justifyContent: "center" }),
);

const LibIuhBookActionRow = styled(LibIuhStack)(({ theme }) =>
  theme.unstable_sx({ flexWrap: "wrap", gap: 1 }),
);

const LibIuhBookMissingIcon = styled(MenuBookIcon)(({ theme }) =>
  theme.unstable_sx({ fontSize: 56 }),
);

const LibIuhBookCoverColumn = styled(LibIuhStack)(({ theme }) =>
  theme.unstable_sx({ width: 300, maxWidth: "100%", minWidth: 0 }),
);

const LibIuhBookSummary = styled(LibIuhBox)(({ theme }) =>
  theme.unstable_sx({ pl: { xs: 0, xl: 1 }, minWidth: 0 }),
) as typeof LibIuhBox;

const LibIuhBookSummaryBody = styled(LibIuhBox)(({ theme }) =>
  theme.unstable_sx({ overflow: "hidden", '&[data-expanded="false"]': { maxHeight: 200 } }),
);

const LibIuhBookViewerDialogTitle = styled(LibIuhDialogTitle)(({ theme }) =>
  theme.unstable_sx({ m: 0, p: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }),
);

const LibIuhBookViewerDialogContent = styled(LibIuhDialogContent)(({ theme }) =>
  theme.unstable_sx({ p: 0, overflow: "hidden" }),
);

const LibIuhBookTourDialogTitle = styled(LibIuhDialogTitle)(({ theme }) =>
  theme.unstable_sx({ m: 0, p: 2, display: "flex", justifyContent: "space-between", alignItems: "center", bgcolor: LIB_IUH_LEGACY_COLORS["#0F172A"], color: "white" }),
);

const LibIuhBookTourCloseButton = styled(LibIuhIconButton)(({ theme }) =>
  theme.unstable_sx({ color: "white" }),
);

const LibIuhBookDialogActions = styled(LibIuhBox)(({ theme }) =>
  theme.unstable_sx({ px: 3, py: 2, display: "flex", justifyContent: "flex-end", gap: 1.5 }),
);

export default function BookPage() {
  return (
    <Suspense fallback={<LibIuhLoadingOverlay loading message="Đang tải thông tin sách..." />}>
      <BookRoute />
    </Suspense>
  );
}

function BookRoute() {
  const { id } = useParams<{ id: string }>();
  const mode = useSearchParams().get("mode");

  if (id === "new") return <BookFormPage key="new" />;
  if (mode === "edit") return <BookFormPage key={id} bookId={id} />;
  return <BookDetailPage key={id} bookId={id} />;
}

function BookDetailPage({ bookId }: { bookId: string }) {
  const { toast } = useToast();
  const { user } = useAuth();
  const { can } = usePermission();
  const isPatron = String(user?.role || "").toLowerCase() === "patron";
  const canSelfBorrow = isPatron && can("borrows", "create");
  const router = useRouter();
  const [detailTab, setDetailTab] = useState("general");
  useEffect(() => { setDetailTab("general"); }, [bookId]);

  const [book, setBook] = useState<BookWithStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [descExpanded, setDescExpanded] = useState(false);
  const [show3D, setShow3D] = useState(false);
  const [showVR, setShowVR] = useState(false);

  const [copies, setCopies] = useState<BookCopy[]>([]);
  const [copiesLoading, setCopiesLoading] = useState(false);

  const [showDelete, setShowDelete] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState("");
  const [showSelfBorrow, setShowSelfBorrow] = useState(false);
  const [selfBorrowBarcode, setSelfBorrowBarcode] = useState("");
  const [selfBorrowing, setSelfBorrowing] = useState(false);

  const handleSelfBorrow = async () => {
    const code = selfBorrowBarcode.trim();
    if (!code) {
      toast("Vui lòng nhập hoặc quét mã vạch bản sao sách (LIB-...).", "warning");
      return;
    }
    setSelfBorrowing(true);
    try {
      const res = await api.borrowBook(code);
      toast(res.message || "Tự mượn sách thành công!", "success");
      setShowSelfBorrow(false);
      setSelfBorrowBarcode("");
      void fetchCopies();
      api.getBookById(bookId).then(setBook).catch(() => {});
    } catch (err) {
      toast(getErrorMessage(err) || "Không thể tự mượn sách.", "error");
    } finally {
      setSelfBorrowing(false);
    }
  };

  const showNotice = useCallback((type: "success" | "warning" | "error" | "info", msg: string) => {
    toast(msg, type);
  }, [toast]);

  const fetchCopies = async () => {
    if (!bookId) return;
    setCopiesLoading(true);
    try {
      const data = await api.getBookCopies(bookId);
      const copyList = Array.isArray(data)
        ? data
        : Array.isArray((data as any)?.items)
        ? (data as any).items
        : Array.isArray((data as any)?.data)
        ? (data as any).data
        : [];
      setCopies(copyList);
    } catch (err) {
      console.error("Failed to load copies", err);
      toast.error(getErrorMessage(err) || "Không thể tải danh sách bản sao sách");
      setCopies([]);
    } finally {
      setCopiesLoading(false);
    }
  };

  useEffect(() => {
    if (!bookId) return;
    setLoading(true);
    setError(null);
    api.getBookById(bookId).then(setBook).catch((err) => setError(getErrorMessage(err))).finally(() => setLoading(false));
    fetchCopies();
  }, [bookId]);

  const handleDelete = async () => {
    if (!book || deleteConfirmText !== "XÓA") return;
    try {
      await api.bulkDeleteBooks([book.id]);
      toast.success(`Đã xóa sách ${book.title}`);
      router.push("/books");
    } catch (err: any) {
      if (err?.response?.status === 404) {
        toast.error("Sách không tồn tại hoặc đã bị xóa.");
        router.push("/books");
      } else {
        toast.error(`Xóa thất bại: ${getErrorMessage(err) || "Lỗi không xác định"}`);
      }
    }
  };

  const headerActions = book ? (
    <LibIuhBookActionRow direction="row" spacing={1}>
      <LibIuhButton variant="contained" startIcon={<MenuBookIcon />} onClick={() => router.push("/borrow?barcode=" + book.isbn)}>Mượn sách</LibIuhButton>
      <LibIuhEditButton disabled={!can("books", "update")} onClick={() => router.push("/books/" + book.id + "?mode=edit")} />
      <LibIuhButton color="error" variant="outlined" startIcon={<DeleteIcon />} onClick={() => setShowDelete(true)}>
        Xóa
      </LibIuhButton>
    </LibIuhBookActionRow>
  ) : null;

  const borrowed = book ? book.total_copies - book.available_copies : 0;
  const isLongDescription = book?.description ? book.description.length > 300 : false;

  return (
    <LibIuhLoadingOverlay loading={loading} message="Đang tải thông tin sách...">
      {error || !book ? (
        <LibIuhEmptyState
          icon={<LibIuhBookMissingIcon />}
          title={error || "Không tìm thấy sách"}
          description="Sách có thể đã bị xóa hoặc ID không hợp lệ."
          action={
            <LibIuhButton variant="contained" startIcon={<MenuBookIcon />} onClick={() => router.push("/books")}>
              Quay lại danh sách
            </LibIuhButton>
          }
        />
      ) : (
        <LibIuhStack spacing={3}>
          <LibIuhPageHeader
            backHref="/books"
            title="Chi tiết đầu sách"
            icon={MenuBookIcon}
            actions={headerActions}
          />
<LibIuhPageBody>

          <LibIuhFilterTabs value={detailTab} onChange={setDetailTab} uppercase={false} label="Chi tiết sách" options={[
            { value: "general", label: "Thông tin chung" },
            { value: "copies", label: "Danh sách bản sao" },
          ]} />
          {detailTab === "general" ? (
            <LibIuhStack role="tabpanel" aria-label="Thông tin chung" spacing={2.5}>
              <LibIuhDetailSectionHeader heading="Thông tin chung" subtitle={book.subtitle || "ISBN-" + (book.isbn13 || book.isbn)} />
              <LibIuhBookGeneralRow>
                <LibIuhBookCoverColumn spacing={2.5}>
                  <LibIuhDetailImage src={book.cover_url} alt={book.title} fit="contain" />
                  <LibIuhBookActionRow direction="row" spacing={1}>
                    {canSelfBorrow && (book.available_copies ?? 0) > 0 && (
                      <LibIuhButton variant="contained" startIcon={<MenuBookIcon />} onClick={() => setShowSelfBorrow(true)}>
                        Tự mượn sách
                      </LibIuhButton>
                    )}
                    <LibIuhButton variant="outlined" startIcon={<ViewInArIcon />} onClick={() => setShow3D(true)}>Góc nhìn 3D</LibIuhButton>
                    {book.shelf_location && <LibIuhButton variant="outlined" startIcon={<LocationOnIcon />} onClick={() => setShowVR(true)}>Chỉ đường đến kệ</LibIuhButton>}
                  </LibIuhBookActionRow>
                </LibIuhBookCoverColumn>
                <LibIuhBookInformation data-component="book-general-information">
                  <LibIuhBookInformationColumns data-component="book-quick-info-grid">
                    {[
                      [
                        { label: "Tên sách", value: book.title, asset: LIB_IUH_ASSETS.bookDetailBook },
                        { label: "Tên tác giả", value: book.author, asset: LIB_IUH_ASSETS.bookDetailPerson },
                        { label: "Thể loại", value: book.categories, asset: LIB_IUH_ASSETS.bookDetailLabel },
                        { label: "ISBN-10", value: book.isbn10, asset: LIB_IUH_ASSETS.bookDetailInfo },
                        { label: "ISBN-13", value: book.isbn13 || book.isbn, asset: LIB_IUH_ASSETS.bookDetailInfo },
                        { label: "Phụ đề", value: book.subtitle, asset: LIB_IUH_ASSETS.bookDetailInfo },
                        { label: "Ngày tạo", value: book.created_at ? new Date(book.created_at).toLocaleDateString("vi-VN") : null, asset: LIB_IUH_ASSETS.bookDetailInfo },

                      ],
                      [
                        { label: "NXB", value: book.publisher, asset: LIB_IUH_ASSETS.bookDetailPublisher },
                        { label: "Năm xuất bản", value: book.published_date?.match(/^\d{4}/)?.[0] || book.published_date, asset: LIB_IUH_ASSETS.bookDetailYear },
                        { label: "Số trang", value: book.page_count, asset: LIB_IUH_ASSETS.bookDetailInfo },
                        { label: "Ngôn ngữ", value: book.language, asset: LIB_IUH_ASSETS.bookDetailInfo },
                        { label: "Giá bìa", value: book.price != null ? Number(book.price).toLocaleString("vi-VN") + " đ" : null, asset: LIB_IUH_ASSETS.bookDetailInfo },
                        { label: "Đánh giá", value: book.average_rating != null ? String(book.average_rating) + "/5" : null, asset: LIB_IUH_ASSETS.bookDetailInfo },
                       { label: "Ngày cập nhật", value: book.updated_at ? new Date(book.updated_at).toLocaleDateString("vi-VN") : null, asset: LIB_IUH_ASSETS.bookDetailInfo },

                      ],
                      [
                        { label: "Tổng sách", value: book.total_copies, asset: LIB_IUH_ASSETS.bookDetailInfo },
                        { label: "Đang mượn", value: borrowed, asset: LIB_IUH_ASSETS.bookDetailInfo },
                        { label: "Trạng thái", value: book.is_available ? "Còn hàng" : "Hết hàng", asset: LIB_IUH_ASSETS.bookDetailInfo },
                        { label: "Sách sẵn sàng", value: book.available_copies, asset: LIB_IUH_ASSETS.bookDetailInfo },
                        { label: "Vị trí", value: book.shelf_location, asset: LIB_IUH_ASSETS.bookDetailInfo },
                      ],
                    ].map((column, index) => <LibIuhBookInformationColumn key={index} data-component="book-quick-info-column">
                      {column.map(field => {
                        const value = field.value === "" || field.value == null ? "Chưa cập nhật" : field.value;
                        return <LibIuhQuickInfo key={field.label} icon={<img src={field.asset} alt="" />} label={field.label} value={<LibIuhBookFieldValue title={String(value)}>{value}</LibIuhBookFieldValue>} />;
                      })}
                    </LibIuhBookInformationColumn>)}
                  </LibIuhBookInformationColumns>
                  <LibIuhBookSummary component="section" aria-label="Tóm tắt nội dung">
                    <LibIuhBookSectionTitle>Tóm tắt nội dung</LibIuhBookSectionTitle>
                    <LibIuhBookSummaryBody data-expanded={descExpanded}>
                      <LibIuhBookSectionText>{book.description || "Chưa cập nhật"}</LibIuhBookSectionText>
                    </LibIuhBookSummaryBody>
                    {isLongDescription && <LibIuhButton size="small" onClick={() => setDescExpanded(!descExpanded)} endIcon={descExpanded ? <CloseIcon /> : <ExpandIcon />}>{descExpanded ? "Thu gọn" : "Xem thêm"}</LibIuhButton>}
                  </LibIuhBookSummary>
                </LibIuhBookInformation>
              </LibIuhBookGeneralRow>
            </LibIuhStack>
          ) : (
            <LibIuhBox role="tabpanel" aria-label="Danh sách bản sao">
              <LibIuhBookCopiesTable
                renderHeader={(actions) => <LibIuhDetailSectionHeader heading="Danh sách bản sao" title={book.title} subtitle={book.isbn13 || book.isbn} actions={actions} />}
                bookId={book.id}
                isbn={book.isbn13 || book.isbn}
                copies={copies}
                loading={copiesLoading}
                onRefresh={() => { fetchCopies(); api.getBookById(bookId).then(setBook); }}
                showNotice={showNotice}
              />
            </LibIuhBox>
          )}

          <LibIuhDialog open={show3D} onClose={() => setShow3D(false)} maxWidth="sm" fullWidth>
            <LibIuhBookViewerDialogTitle>
              <LibIuhTypography variant="h6">Góc nhìn 3D</LibIuhTypography>
              <LibIuhIconButton onClick={() => setShow3D(false)}>
                <CloseIcon />
              </LibIuhIconButton>
            </LibIuhBookViewerDialogTitle>
            <LibIuhBookViewerDialogContent dividers>
              {show3D ? <Book3DViewer coverUrl={book.cover_url || "https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/1-2-3-go-book-cover.jpg/2560px-1-2-3-go-book-cover.jpg"} /> : null}
            </LibIuhBookViewerDialogContent>
          </LibIuhDialog>

          <LibIuhDialog open={showVR} onClose={() => setShowVR(false)} maxWidth="lg" fullWidth fullScreen>
            <LibIuhBookTourDialogTitle>
              <LibIuhTypography variant="h6">Chỉ đường đến kệ — {book.shelf_location}</LibIuhTypography>
              <LibIuhBookTourCloseButton onClick={() => setShowVR(false)}>
                <CloseIcon />
              </LibIuhBookTourCloseButton>
            </LibIuhBookTourDialogTitle>
            <LibIuhBookViewerDialogContent dividers>
              {showVR ? <LibIuhVRViewer /> : null}
            </LibIuhBookViewerDialogContent>
          </LibIuhDialog>

          <LibIuhDialog open={showSelfBorrow} onClose={() => { setShowSelfBorrow(false); setSelfBorrowBarcode(""); }} fullWidth maxWidth="xs">
            <LibIuhDialogTitle>Tự mượn sách</LibIuhDialogTitle>
            <LibIuhDialogContent>
              <LibIuhStack spacing={2} sx={{ pt: 1 }}>
                <LibIuhTypography variant="body2" color="text.secondary">
                  Nhập hoặc quét <strong>mã vạch bản sao</strong> (<code>LIB-...</code>) bạn đang cầm trên tay cho sách <strong>{book.title}</strong>.
                  Hệ thống sẽ kiểm tra hiện diện tại thư viện và hạn mức mượn của bạn.
                </LibIuhTypography>
                <LibIuhTextField
                  label="Mã vạch bản sao (bắt buộc)"
                  placeholder="VD: LIB-978604...-001"
                  value={selfBorrowBarcode}
                  onChange={(e) => setSelfBorrowBarcode(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && selfBorrowBarcode.trim() && !selfBorrowing) {
                      void handleSelfBorrow();
                    }
                  }}
                  autoFocus
                  fullWidth
                  size="small"
                />
              </LibIuhStack>
            </LibIuhDialogContent>
            <LibIuhBookDialogActions>
              <LibIuhButton onClick={() => { setShowSelfBorrow(false); setSelfBorrowBarcode(""); }} disabled={selfBorrowing}>
                Hủy
              </LibIuhButton>
              <LibIuhButton variant="contained" onClick={() => void handleSelfBorrow()} disabled={selfBorrowing || !selfBorrowBarcode.trim()}>
                {selfBorrowing ? "Đang xử lý..." : "Xác nhận mượn"}
              </LibIuhButton>
            </LibIuhBookDialogActions>
          </LibIuhDialog>

          <LibIuhDialog open={showDelete} onClose={() => { setShowDelete(false); setDeleteConfirmText(""); }} fullWidth maxWidth="xs">
            <LibIuhDialogTitle>Xóa sách?</LibIuhDialogTitle>
            <LibIuhDialogContent>
              <LibIuhStack spacing={2}>
                <LibIuhTypography color="text.secondary">
                  Sách <strong>{book.title}</strong> sẽ bị xóa khỏi hệ thống. Hành động này không thể hoàn tác.
                </LibIuhTypography>
                <LibIuhTypography variant="body2" color="text.secondary">
                  Nhập <strong>XÓA</strong> để xác nhận:
                </LibIuhTypography>
                <LibIuhTextField
                  value={deleteConfirmText}
                  onChange={(e) => setDeleteConfirmText(e.target.value)}
                  placeholder="Nhập XÓA"
                  size="small"
                  autoFocus
                  fullWidth
                />
              </LibIuhStack>
            </LibIuhDialogContent>
            <LibIuhBookDialogActions>
              <LibIuhButton onClick={() => { setShowDelete(false); setDeleteConfirmText(""); }}>Hủy</LibIuhButton>
              <LibIuhButton color="error" variant="contained" onClick={handleDelete} disabled={deleteConfirmText !== "XÓA"}>
                Xóa vĩnh viễn
              </LibIuhButton>
            </LibIuhBookDialogActions>
          </LibIuhDialog>
        </LibIuhPageBody>
</LibIuhStack>
      )}
    </LibIuhLoadingOverlay>
  );
}
