import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import LibIuhDetailImage from "@/shared/LibIuhDetailImage";

test("uses the original Figma illustration when there is no image", () => {
  render(<LibIuhDetailImage alt="Ảnh độc giả" />);
  expect(screen.getByRole("img", { name: "Chưa có ảnh" })).toHaveAttribute("src", "/figma/detail-image-placeholder.svg");
  expect(screen.queryByRole("img", { name: "Ảnh độc giả" })).not.toBeInTheDocument();
});
test("shows the supplied image and falls back safely if it fails", () => {
  render(<LibIuhDetailImage src="/reader-photo.jpg" alt="Ảnh độc giả" />);
  const photo = screen.getByRole("img", { name: "Ảnh độc giả" });
  expect(photo).toHaveAttribute("src", "/reader-photo.jpg");
  fireEvent.error(photo);
  expect(screen.getByRole("img", { name: "Chưa có ảnh" })).toBeInTheDocument();
});
test("shows a new image after a previous image failed", () => {
  const { rerender } = render(<LibIuhDetailImage src="/broken.jpg" alt="Ảnh độc giả" />);
  fireEvent.error(screen.getByRole("img", { name: "Ảnh độc giả" }));
  rerender(<LibIuhDetailImage src="/updated.jpg" alt="Ảnh độc giả" />);
  expect(screen.getByRole("img", { name: "Ảnh độc giả" })).toHaveAttribute("src", "/updated.jpg");
});
