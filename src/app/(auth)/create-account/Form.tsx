"use client";
import { useState } from "react";

type ActiveForm = "Form1" | "Form2";

const Form = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [activeForm, setActiveForm] = useState<ActiveForm>("Form1");

  const togglePassword = (prev: boolean, name: string) => {
    if (name === "password") {
      setShowPassword(() => !prev);
    } else {
      setShowConfirmPassword(() => !prev);
    }
  };

  const buttonAction = () => {
    console.log("submitted");
  };

  const backButton = () => {
    setActiveForm("Form1");
  };

  return (
    <form action="" className="flex flex-col gap-4">
      {activeForm === "Form1" && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="fn" className="font-semibold">
                First name
              </label>
              <input
                type="text"
                id="fn"
                className="border border-line bg-surface rounded-input px-3.5 py-4"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="ln" className="font-semibold">
                Last name
              </label>
              <input
                type="text"
                id="ln"
                className="border border-line bg-surface rounded-input px-3.5 py-4"
              />
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="pn" className="font-semibold">
              Phone number
            </label>
            <input
              type="number"
              id="pn"
              className="border border-line bg-surface rounded-input px-3.5 py-4 appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:m-0 [&::-webkit-outer-spin-button]:m-0"
              placeholder="+237 600 000 000"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="dob" className="font-semibold">
              Date of birth
            </label>
            <input
              type="date"
              id="dob"
              className="border border-line bg-surface rounded-input px-3.5 py-4"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="font-semibold">Gender</span>
            <div className="grid grid-cols-3 gap-2 font-semibold">
              {["Male", "Female", "Other"].map((gender) => (
                <label key={gender} className="cursor-pointer">
                  <input
                    type="radio"
                    name="gender"
                    value={gender.toLowerCase()}
                    className="peer sr-only"
                  />

                  <span className="block rounded-input border border-line px-3.5 py-4 transition-colors peer-checked:border-2 peer-checked:border-forest peer-checked:bg-forest/9 text-center shadow-card box-border">
                    {gender}
                  </span>
                </label>
              ))}
            </div>
          </div>
        </>
      )}

      {activeForm === "Form2" && (
        <>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className="font-semibold">
              Email
            </label>
            <input
              type="email"
              id="email"
              className="border border-line bg-surface rounded-input px-3.5 py-4"
              placeholder="you@example.com"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="tag" className="font-semibold">
              Tag
            </label>
            <input
              type="text"
              id="tag"
              className="border border-line bg-surface rounded-input px-3.5 py-4"
              placeholder="@prince"
            />
          </div>

          <div className="flex flex-col gap-1.5 relative">
            <label htmlFor="password" className="text-foreground font-semibold">
              Password
            </label>
            <input
              id="password"
              name="password"
              defaultValue="{state?.formInput?.password}"
              type={showPassword ? "text" : "password"}
              className="px-3.5 py-4 rounded-input bg-surface border border-line focus:border-foreground"
              placeholder="At least 8 characters"
            />
            <p
              className="absolute bottom-0 right-0 px-3.5 py-4 font-bold text-muted cursor-pointer"
              onClick={() => togglePassword(showPassword, "password")}
            >
              {showPassword ? "Hide" : "Show"}
            </p>
          </div>

          <div className="flex flex-col gap-1.5 relative">
            <label
              htmlFor="confirm-password"
              className="text-foreground font-semibold"
            >
              Confirm password
            </label>
            <input
              id="password"
              name="confirm-password"
              defaultValue="{state?.formInput?.password}"
              type={showConfirmPassword ? "text" : "password"}
              className="px-3.5 py-4 rounded-input bg-surface border border-line focus:border-foreground"
              placeholder="At least 8 characters"
            />
            <p
              className="absolute bottom-0 right-0 px-3.5 py-4 font-bold text-muted cursor-pointer"
              onClick={() =>
                togglePassword(showConfirmPassword, "confirmPassword")
              }
            >
              {showConfirmPassword ? "Hide" : "Show"}
            </p>
          </div>
        </>
      )}

      {activeForm === "Form1" ? (
        <button
          type="button"
          className="font-bold bg-forest hover:bg-forest-2 hover:scale-[1.01] transition-all duration-250 text-white px-3.5 py-4 rounded-input hover:cursor-pointer disabled:opacity-70 dark:disabled:opacity-30 mt-4"
          onClick={() => {
            setActiveForm("Form2");
          }}
        >
          Continue
        </button>
      ) : (
        <div className="grid grid-cols-4 gap-2 mt-4">
          <button
            type="button"
            className={`font-bold hover:bg-line hover:scale-[1.01] transition-all duration-250 text-foreground border border-line px-3.5 py-4 rounded-input hover:cursor-pointer disabled:opacity-70 dark:disabled:opacity-30`}
            onClick={backButton}
          >
            Back
          </button>
          <button
            type="submit"
            className={`font-bold bg-forest hover:bg-forest-2 hover:scale-[1.01] transition-all duration-250 text-white px-3.5 py-4 rounded-input hover:cursor-pointer disabled:opacity-70 dark:disabled:opacity-30 col-span-3`}
            onClick={buttonAction}
          >
            Create account
          </button>
        </div>
      )}
    </form>
  );
};

export default Form;
