import React from "react";
import { render, screen } from "@testing-library/react";
import LoginFormPassword from "@/app/login/_components/LoginFormPassword";

describe("LoginFormPassword modern web guidance", () => {
  it("uses username autocomplete, disables spellcheck on email, and sets enterKeyHint", () => {
    render(
      <LoginFormPassword
        email=""
        setEmail={jest.fn()}
        password=""
        setPassword={jest.fn()}
        showPassword={false}
        setShowPassword={jest.fn()}
        onSubmit={jest.fn()}
        onForgotClick={jest.fn()}
        isLoading={false}
      />
    );

    const emailInput = screen.getByLabelText(/email/i);
    expect(emailInput).toHaveAttribute("name", "email");
    expect(emailInput.closest("form")).toHaveAttribute("method", "post");
    expect(emailInput).toHaveAttribute("autocomplete", "username");
    expect(emailInput).toHaveAttribute("spellcheck", "false");
    expect(emailInput).toHaveAttribute("enterkeyhint", "next");

    const passwordInput = screen.getByLabelText(/mật khẩu/i, { selector: "input" });
    expect(passwordInput).toHaveAttribute("name", "password");
    expect(passwordInput).toHaveAttribute("autocomplete", "current-password");
    expect(passwordInput).toHaveAttribute("enterkeyhint", "done");
  });
});
