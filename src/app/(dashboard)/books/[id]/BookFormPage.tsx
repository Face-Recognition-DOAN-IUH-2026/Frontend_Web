"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { styled } from "@mui/material/styles";
import CloseIcon from "@mui/icons-material/Close";
import DoneIcon from "@mui/icons-material/Done";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlineOutlined";
import ContentCopyIcon from "@mui/icons-material/ContentCopyOutlined";
import { LIB_IUH_COLORS as C } from "@/constants/colors";
import api, { getErrorMessage } from "@/lib/api-client";
import { usePermission } from "@/lib/permission-context";
import { useToast } from "@/lib/toast-context";
import type { BookWithStats } from "@/lib/types";
import LibIuhDetailImage from "@/shared/LibIuhDetailImage";
import LibIuhEmptyState from "@/shared/LibIuhEmptyState";
import LibIuhLoadingOverlay from "@/shared/LibIuhLoadingOverlay";
import LibIuhPageBody from "@/shared/LibIuhPageBody";
import LibIuhPageHeader from "@/shared/LibIuhPageHeader";
import {
  LibIuhButton,
  LibIuhCircularProgress,
  LibIuhFormControlLabel,
  LibIuhIconButton,
  LibIuhStack,
  LibIuhSwitch,
  LibIuhTextField,
} from "@/shared/primitives";

const CancelButton = styled(LibIuhButton)(({ theme }) => ({
  backgroundColor: theme.palette.action.hover,
  color: theme.palette.text.primary,
}));

const EditForm = styled("form")(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr)",
  alignItems: "start",
  gap: 20,
  [theme.breakpoints.up("md")]: { gridTemplateColumns: "minmax(200px, 24%) minmax(0, 1fr)" },
}));

const Fields = styled("div")(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr)",
  gap: 12,
  [theme.breakpoints.up("sm")]: { gridTemplateColumns: "repeat(2, minmax(0, 1fr))" },
  [theme.breakpoints.up("lg")]: { gridTemplateColumns: "repeat(4, minmax(0, 1fr))" },
}));

const DescriptionField = styled(LibIuhTextField)({ gridColumn: "1 / -1" });
const CoverFrame = styled("div")({ position: "relative" });
const RemoveCover = styled(LibIuhIconButton)(({ theme }) => ({
  position: "absolute",
  top: 20,
  right: 20,
  color: theme.palette.error.main,
  backgroundColor: theme.palette.mode === "dark" ? theme.palette.background.paper : C.errorLight,
  "&&": { borderRadius: "50%" },
}));
const StatusField = styled(LibIuhFormControlLabel)(({ theme }) => ({
  margin: 0,
  padding: "8px 12px",
  justifyContent: "space-between",
  border: "1px solid " + theme.palette.divider,
  borderRadius: 4,
  "& .MuiFormControlLabel-label": { fontSize: 16 },
}));
const SectionTitle = styled("h2")({ margin: 0, fontSize: 16, lineHeight: "24px", fontWeight: 600 });
const BookIdentity = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: 4,
  color: theme.palette.text.secondary,
  fontSize: 14,
}));
const CopyIcon = styled(ContentCopyIcon)({ fontSize: 16 });

const fields = [
  { key: "title", label: "Tên sách" },
  { key: "author", label: "Tên tác giả" },
  { key: "categories", label: "Thể loại" },
  { key: "publisher", label: "NXB" },
  { key: "published_date", label: "Năm xuất bản" },
  { key: "quantity", label: "Tổng sách", numeric: true },
  { key: "page_count", label: "Số trang", numeric: true },
  { key: "price", label: "Giá bìa", numeric: true },
  { key: "subtitle", label: "Phụ đề" },
  { key: "language", label: "Ngôn ngữ" },
  { key: "shelf_location", label: "Vị trí" },
  { key: "average_rating", label: "Đánh giá", numeric: true },
] as const;

function initialForm(book?: BookWithStats) {
  return {
    isbn10: book?.isbn10 || (book?.isbn && normalizeIsbn(book.isbn).length === 10 ? book.isbn : ""),
    isbn13: book?.isbn13 || (book?.isbn && normalizeIsbn(book.isbn).length === 13 ? book.isbn : ""),
    title: book?.title || "",
    subtitle: book?.subtitle || "",
    author: book?.author || "",
    publisher: book?.publisher || "",
    published_date: book?.published_date || "",
    description: book?.description || "",
    page_count: String(book?.page_count ?? ""),
    categories: book?.categories || "",
    average_rating: String(book?.average_rating ?? ""),
    language: book?.language || "",
    shelf_location: book?.shelf_location || "",
    price: String(book?.price ?? ""),
    cover_url: book?.cover_url || "",
    quantity: String(book?.total_copies ?? 1),
    is_available: book?.is_available ?? true,
  };
}

type BookForm = ReturnType<typeof initialForm>;
type FieldErrors = Partial<Record<keyof BookForm, string>>;

function validate(form: BookForm, book: BookWithStats | null): FieldErrors {
  const errors: FieldErrors = {};
  if (!form.title.trim()) errors.title = "Tên sách không được để trống.";
  if (!book) {
    const isbn10 = normalizeIsbn(form.isbn10);
    const isbn13 = normalizeIsbn(form.isbn13);
    if (!isbn10 && !isbn13) errors.isbn13 = "Nhập ISBN-10 hoặc ISBN-13.";
    if (isbn10 && !/^[0-9]{9}[0-9X]$/.test(isbn10)) errors.isbn10 = "ISBN-10 không hợp lệ.";
    if (isbn13 && !/^97[89][0-9]{10}$/.test(isbn13)) errors.isbn13 = "ISBN-13 không hợp lệ.";
    if (isbn10 && isbn13 && !errors.isbn10 && !errors.isbn13 && isbn13From10(isbn10) !== isbn13) {
      errors.isbn13 = "ISBN-10 và ISBN-13 phải thuộc cùng một đầu sách.";
    }
  }
  const minQuantity = book ? Math.max(0, book.total_copies - book.available_copies) : 1;
  if (!form.quantity.trim() || !Number.isInteger(Number(form.quantity)) || Number(form.quantity) < minQuantity) {
    errors.quantity = "Số lượng phải là số nguyên từ " + minQuantity + " trở lên.";
  }
  for (const field of ["page_count", "price", "average_rating"] as const) {
    if (!form[field].trim()) continue;
    const value = Number(form[field]);
    if (!Number.isFinite(value) || value < 0 ||
      (field === "page_count" && !Number.isInteger(value)) ||
      (field === "average_rating" && value > 5)) {
      errors[field] = "Giá trị không hợp lệ.";
    }
  }
  if (form.cover_url.trim()) {
    try {
      const url = new URL(form.cover_url.trim());
      if (url.protocol !== "http:" && url.protocol !== "https:") throw new Error();
    } catch {
      errors.cover_url = "URL ảnh bìa phải bắt đầu bằng http:// hoặc https://.";
    }
  }
  return errors;
}

function normalizeIsbn(value: string) {
  return value.replace(/[\s-]/g, "").toUpperCase();
}

function isbn13From10(isbn10: string) {
  const prefix = "978" + isbn10.slice(0, 9);
  const sum = [...prefix].reduce((total, digit, index) => total + Number(digit) * (index % 2 === 0 ? 1 : 3), 0);
  return prefix + ((10 - sum % 10) % 10);
}

function formatBookDate(value?: string) {
  return value ? new Date(value).toLocaleDateString("vi-VN") : "—";
}

export default function BookFormPage({ bookId }: { bookId?: string }) {
  const isEditing = bookId !== undefined;
  const router = useRouter();
  const { toast } = useToast();
  const { can, loading: permissionLoading } = usePermission();
  const canSave = can("books", isEditing ? "update" : "create");
  const [book, setBook] = useState<BookWithStats | null>(null);
  const [form, setForm] = useState<BookForm | null>(() => isEditing ? null : initialForm());
  const [errors, setErrors] = useState<FieldErrors>({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);
  const savingRef = useRef(false);
  const returnHref = bookId ? "/books/" + bookId : "/books";
  const pageTitle = isEditing ? "Chỉnh sửa thông tin" : "Thêm mới đầu sách";

  useEffect(() => {
    if (!bookId || !canSave) return;
    let current = true;
    setLoading(true);
    setError("");
    setBook(null);
    setForm(null);
    setErrors({});
    api.getBookById(bookId)
      .then((result) => {
        if (!current) return;
        setBook(result);
        setForm(initialForm(result));
      })
      .catch((err) => { if (current) setError(getErrorMessage(err) || "Không thể tải thông tin sách."); })
      .finally(() => { if (current) setLoading(false); });
    return () => { current = false; };
  }, [bookId, canSave]);

  function change<K extends keyof BookForm>(field: K, value: BookForm[K]) {
    setForm((previous) => previous && { ...previous, [field]: value });
    setErrors((previous) => previous[field] ? { ...previous, [field]: undefined } : previous);
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form || !canSave || (isEditing && book?.id !== bookId) || savingRef.current) return;
    const issues = validate(form, book);
    setErrors(issues);
    if (Object.keys(issues).length) return;

    savingRef.current = true;
    setSaving(true);
    let metadataSaved = false;
    try {
      const { isbn10, isbn13, quantity, page_count, price, average_rating, is_available, ...textFields } = form;
      if (!book) {
        const ids = [normalizeIsbn(isbn10), normalizeIsbn(isbn13)].filter(Boolean);
        const isbnCode = normalizeIsbn(isbn13) || normalizeIsbn(isbn10);
        const matches = await Promise.all(ids.map((id) => api.searchBooks(id)));
        if (matches.flat().some((entry) => [entry.isbn, entry.isbn10, entry.isbn13]
          .some((value) => value && ids.includes(normalizeIsbn(value))))) {
          setErrors({ [isbn13 ? "isbn13" : "isbn10"]: "ISBN này đã có trong danh sách đầu sách." });
          return;
        }

        const result = await api.importBooksFiltered([{
          isbn: isbnCode,
          isbn10: normalizeIsbn(isbn10) || null,
          isbn13: normalizeIsbn(isbn13) || null,
          quantity: Number(quantity),
          title: textFields.title.trim(),
          subtitle: textFields.subtitle.trim() || null,
          author: textFields.author.trim() || null,
          publisher: textFields.publisher.trim() || null,
          published_date: textFields.published_date.trim() || null,
          categories: textFields.categories.trim() || null,
          cover_url: textFields.cover_url.trim() || null,
          shelf_location: textFields.shelf_location.trim() || null,
          description: textFields.description.trim() || null,
          language: textFields.language.trim() || null,
          page_count: page_count.trim() ? Number(page_count) : null,
          price: price.trim() ? Number(price) : null,
          average_rating: average_rating.trim() ? Number(average_rating) : null,
        }]);
        if (!result.imported || result.errors) {
          throw new Error(result.results[0]?.message || "Không thể thêm đầu sách.");
        }
        toast.success("Đã thêm đầu sách.");
        router.push(returnHref);
        return;
      }
      const baseline = initialForm(book);
      const metadata: Record<string, string | number | boolean | null> = {};
      for (const key of Object.keys(textFields) as Array<keyof typeof textFields>) {
        if (textFields[key] !== baseline[key]) metadata[key] = textFields[key].trim() || null;
      }
      for (const [key, value] of Object.entries({ page_count, price, average_rating })) {
        if (value !== baseline[key as "page_count" | "price" | "average_rating"]) {
          metadata[key] = value.trim() ? Number(value) : null;
        }
      }
      if (is_available !== baseline.is_available) metadata.is_available = is_available;
      if (Object.keys(metadata).length) {
        const updated = await api.updateBook(book.id, metadata);
        setBook(updated);
        metadataSaved = true;
      }
      if (Number(quantity) !== book.total_copies) {
        await api.updateBookQuantity(book.id, Number(quantity));
      }
      toast.success("Cập nhật sách thành công.");
      router.push(returnHref);
    } catch (err) {
      const message = getErrorMessage(err) || "Vui lòng thử lại.";
      toast.error(metadataSaved ? "Đã lưu thông tin sách, nhưng chưa cập nhật số lượng. " + message : message);
    } finally {
      savingRef.current = false;
      setSaving(false);
    }
  }

  if (permissionLoading || (canSave && loading)) {
    return <LibIuhLoadingOverlay loading message="Đang tải thông tin sách..." />;
  }

  if (!canSave || !form || (isEditing && book?.id !== bookId)) {
    return (
      <LibIuhEmptyState
        title={canSave ? error || "Không tìm thấy sách" : isEditing ? "Bạn không có quyền chỉnh sửa sách" : "Bạn không có quyền thêm sách"}
        action={<LibIuhButton onClick={() => router.push("/books")}>Quay lại danh sách</LibIuhButton>}
      />
    );
  }

  const isbn = form.isbn13 || form.isbn10 || book?.isbn || "";

  async function copyIsbn() {
    try {
      await navigator.clipboard.writeText(isbn);
      toast.success("Đã sao chép ISBN.");
    } catch {
      toast.error("Không thể sao chép ISBN.");
    }
  }

  return (
    <LibIuhStack spacing={2.5}>
      <LibIuhPageHeader
        title={pageTitle}
        breadcrumbLabel={pageTitle}
        breadcrumbLabels={book ? { [returnHref]: book.title || "Chi tiết đầu sách" } : undefined}
        actions={
          <>
            <CancelButton startIcon={<CloseIcon />} disabled={saving} onClick={() => router.push(returnHref)}>
              Hủy bỏ
            </CancelButton>
            <LibIuhButton
              variant="contained"
              data-appearance="solid"
              type="submit"
              form="book-form"
              disabled={saving}
              startIcon={saving ? <LibIuhCircularProgress size={18} color="inherit" /> : <DoneIcon />}
            >
              {saving ? "Đang lưu..." : isEditing ? "Lưu thay đổi" : "Thêm đầu sách"}
            </LibIuhButton>
          </>
        }
      />
      <LibIuhPageBody>
        <EditForm id="book-form" onSubmit={save} noValidate>
          <LibIuhStack spacing={1.5}>
            <CoverFrame>
              <LibIuhDetailImage src={form.cover_url} alt={form.title || book?.title || "Ảnh bìa sách"} />
              {form.cover_url && (
                <RemoveCover size="small" aria-label="Xóa ảnh bìa" disabled={saving} onClick={() => change("cover_url", "")}>
                  <DeleteOutlineIcon fontSize="small" />
                </RemoveCover>
              )}
            </CoverFrame>
            <LibIuhTextField
              label="URL ảnh bìa"
              type="url"
              size="small"
              value={form.cover_url}
              disabled={saving}
              error={Boolean(errors.cover_url)}
              helperText={errors.cover_url}
              onChange={(event) => change("cover_url", event.target.value)}
            />
            {isEditing && <StatusField
              label={form.is_available ? "Trạng thái: Còn hàng" : "Trạng thái: Hết hàng"}
              labelPlacement="start"
              control={
                <LibIuhSwitch
                  size="small"
                  checked={form.is_available}
                  disabled={saving}
                  onChange={(_, checked) => change("is_available", checked)}
                />
              }
            />}
          </LibIuhStack>
          <LibIuhStack spacing={2}>
            <div>
              <SectionTitle>Thông tin chung</SectionTitle>
              {isEditing && <BookIdentity>
                ISBN-{isbn}
                <LibIuhIconButton size="small" aria-label="Sao chép ISBN" onClick={copyIsbn}><CopyIcon /></LibIuhIconButton>
              </BookIdentity>}
            </div>
            <Fields>
              {(["isbn10", "isbn13"] as const).map((key) => (
                <LibIuhTextField
                  key={key}
                  label={key === "isbn10" ? "ISBN-10" : "ISBN-13"}
                  size="small"
                  value={form[key]}
                  disabled={saving}
                  slotProps={{ input: { readOnly: isEditing } }}
                  error={Boolean(errors[key])}
                  helperText={errors[key]}
                  onChange={(event) => change(key, event.target.value)}
                />
              ))}
              {fields.slice(0, 7).map((field) => (
                <LibIuhTextField
                  key={field.key}
                  label={field.label}
                  size="small"
                  required={field.key === "title" || field.key === "quantity"}
                  type={"numeric" in field ? "number" : "text"}
                  value={form[field.key]}
                  error={Boolean(errors[field.key])}
                  helperText={errors[field.key]}
                  disabled={saving}
                  onChange={(event) => change(field.key, event.target.value)}
                />
              ))}
              <DescriptionField
                label="Tóm tắt nội dung"
                multiline
                minRows={4}
                value={form.description}
                disabled={saving}
                onChange={(event) => change("description", event.target.value)}
              />
              {fields.slice(7).map((field) => (
                <LibIuhTextField
                  key={field.key}
                  label={field.label}
                  size="small"
                  type={"numeric" in field ? "number" : "text"}
                  value={form[field.key]}
                  error={Boolean(errors[field.key])}
                  helperText={errors[field.key]}
                  disabled={saving}
                  onChange={(event) => change(field.key, event.target.value)}
                />
              ))}
            </Fields>
            <SectionTitle>Thông tin hệ thống</SectionTitle>
            <Fields>
              {[
                { label: "Ngày tạo", value: formatBookDate(book?.created_at) },
                { label: "Ngày cập nhật", value: formatBookDate(book?.updated_at) },
                { label: "Đang mượn", value: book ? book.total_copies - book.available_copies : "—" },
                { label: "Sách sẵn sàng", value: book?.available_copies ?? "—" },
                ...(!isEditing ? [{ label: "Trạng thái", value: "—" }] : []),
              ].map(({ label, value }) => (
                <LibIuhTextField key={label} label={label} size="small" value={value} slotProps={{ input: { readOnly: true } }} />
              ))}
            </Fields>
          </LibIuhStack>
        </EditForm>
      </LibIuhPageBody>
    </LibIuhStack>
  );
}
