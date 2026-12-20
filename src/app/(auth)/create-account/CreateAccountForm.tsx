"use client";
import Link from "next/link";
import { useRef, useState, useActionState } from "react";
import {
  personalInfoSchema,
  createAccountForm as submitForm,
} from "@/utils/auth/submitForm";
import { FormState } from "@/types/createAccountTypes";

type ActiveForm = "Form1" | "Form2";

const initialState: FormState = {
  error: {},
  input: {
    firstName: "",
    lastName: "",
    phoneNumber: "",
    dob: "",
    gender: "",
    email: "",
    tag: "",
    password: "",
    confirmPassword: "",
  },
};

const CreateAccountForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [activeForm, setActiveForm] = useState<ActiveForm>("Form1");
  const [stepErrors, setStepErrors] = useState<Record<string, string>>({});

  const formRef = useRef<HTMLFormElement>(null);

  const [state, formAction, isPending] = useActionState(
    submitForm,
    initialState,
  );

  const togglePassword = (prev: boolean, name: string) => {
    if (name === "password") {
      setShowPassword(() => !prev);
    } else {
      setShowConfirmPassword(() => !prev);
    }
  };

  const continueButton = () => {
    if (!formRef.current) return;

    const formData = new FormData(formRef.current);

    const formInput = {
      firstName: formData.get("firstName"),
      lastName: formData.get("lastName"),
      phoneNumber: formData.get("phoneNumber"),
      dob: formData.get("dob"),
      gender: formData.get("gender"),
    };

    const result = personalInfoSchema.safeParse(formInput);

    if (!result.success) {
      const errors = result.error.flatten().fieldErrors;

      setStepErrors(
        Object.fromEntries(
          Object.entries(errors).map(([key, messages]) => [
            key,
            messages?.[0] ?? "",
          ]),
        ),
      );

      return;
    }

    setStepErrors({});
    setActiveForm("Form2");
  };

  const createAccount = () => {
    if (Object.keys(state.error ?? {}).length > 0) {
      console.log("Not submitted");
      console.log(state.error);
    }
  };

  const backButton = () => {
    setActiveForm("Form1");
  };

  return (
    <section className="flex justify-center p-10 overflow-auto">
      <div className="flex flex-col gap-5.5 w-120">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl md:text-4xl font-bold">
            Create your account
          </h1>
          <p className="text-muted font-bold">Step 1 of 2: About you</p>
          <div className="flex flex-col gap-1">
            <p className="text-muted">It takes about 2 minutes.</p>
            <div className="grid grid-cols-2 gap-2">
              <div className="h-1.25 rounded-[9px] bg-primary"></div>
              <div
                className={`h-1.25 rounded-[9px] ${activeForm === "Form2" ? "bg-primary" : "bg-line"} transition-colors duration-100`}
              ></div>
            </div>
          </div>
        </div>

        {/* Form */}
        <form
          ref={formRef}
          action={formAction}
          noValidate
          className="flex flex-col gap-4"
        >
          <div hidden={activeForm !== "Form1"} className="flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="fn" className="font-semibold">
                  First name
                </label>
                <input
                  type="text"
                  name="firstName"
                  id="fn"
                  className="border border-line bg-surface rounded-input px-3.5 py-3"
                  defaultValue={String(state.input?.firstName ?? "")}
                />
                <div
                  className={`${stepErrors?.firstName ? "flex" : "hidden"} text-danger font-semibold text-sm`}
                >
                  {stepErrors?.firstName}
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="ln" className="font-semibold">
                  Last name
                </label>
                <input
                  type="text"
                  name="lastName"
                  id="ln"
                  className="border border-line bg-surface rounded-input px-3.5 py-3"
                  defaultValue={String(state.input?.lastName ?? "")}
                />
                <div
                  className={`${stepErrors?.lastName ? "flex" : "hidden"} text-danger font-semibold text-sm`}
                >
                  {stepErrors?.lastName}
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="pn" className="font-semibold">
                Phone number
              </label>
              <input
                type="tel"
                name="phoneNumber"
                id="pn"
                className="border border-line bg-surface rounded-input px-3.5 py-3 appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:m-0 [&::-webkit-outer-spin-button]:m-0"
                placeholder="+237 600 000 000"
                defaultValue={String(state.input?.phoneNumber ?? "")}
              />
              <div
                className={`${stepErrors?.phoneNumber ? "flex" : "hidden"} text-danger font-semibold text-sm`}
              >
                {stepErrors?.phoneNumber}
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="dob" className="font-semibold">
                Date of birth
              </label>
              <input
                type="date"
                name="dob"
                id="dob"
                className="border border-line bg-surface rounded-input px-3.5 py-3"
                defaultValue={String(state.input?.dob ?? "")}
              />
              <div
                className={`${stepErrors?.dob ? "flex" : "hidden"} text-danger font-semibold text-sm`}
              >
                {stepErrors?.dob}
              </div>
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
                      defaultChecked={
                        state.input?.gender === gender.toLowerCase()
                      }
                    />
                    <span className="block rounded-input border border-line px-3.5 py-3 transition-colors peer-checked:border-2 peer-checked:border-forest peer-checked:bg-forest/9 text-center shadow-card box-border">
                      {gender}
                    </span>
                  </label>
                ))}
              </div>
              <div
                className={`${stepErrors?.gender ? "flex" : "hidden"} text-danger font-semibold text-sm`}
              >
                {stepErrors?.gender}
              </div>
            </div>
          </div>

          <div hidden={activeForm !== "Form2"} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="font-semibold">
                Email
              </label>
              <input
                type="email"
                name="email"
                id="email"
                className="border border-line bg-surface rounded-input px-3.5 py-3"
                placeholder="you@example.com"
                defaultValue={String(state.input?.email ?? "")}
              />
              <div
                className={`${state.error?.email ? "flex" : "hidden"} text-danger font-semibold text-sm`}
              >
                {state.error?.email}
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="tag" className="font-semibold">
                Tag
              </label>
              <input
                type="text"
                name="tag"
                id="tag"
                className="border border-line bg-surface rounded-input px-3.5 py-3"
                placeholder="@prince"
                defaultValue={String(state.input?.tag ?? "")}
              />
              <div
                className={`${state.error?.tag ? "text-danger font-semibold" : "text-muted"} flex text-sm`}
              >
                {state.error?.tag ??
                  "Friends can find you by this. 3 to 20 letters, numbers or underscores."}
              </div>
            </div>

            <div className="flex flex-col gap-1.5 relative">
              <label
                htmlFor="password"
                className="text-foreground font-semibold"
              >
                Password
              </label>
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                className="px-3.5 py-3 rounded-input bg-surface border border-line focus:border-foreground"
                placeholder="At least 8 characters"
              />
              <p
                className="absolute bottom-0 right-0 px-3.5 py-3 font-bold text-muted cursor-pointer"
                onClick={() => togglePassword(showPassword, "password")}
              >
                {showPassword ? "Hide" : "Show"}
              </p>
            </div>
            <div
              className={`${state.error?.password ? "flex" : "hidden"} text-danger font-semibold text-sm -mt-2.5`}
            >
              {state.error?.password}
            </div>

            <div className="flex flex-col gap-1.5 relative">
              <label
                htmlFor="confirmPassword"
                className="text-foreground font-semibold"
              >
                Confirm password
              </label>
              <input
                id="password"
                name="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                className="px-3.5 py-3 rounded-input bg-surface border border-line focus:border-foreground"
                placeholder="At least 8 characters"
              />
              <p
                className="absolute bottom-0 right-0 px-3.5 py-3 font-bold text-muted cursor-pointer"
                onClick={() =>
                  togglePassword(showConfirmPassword, "confirmPassword")
                }
              >
                {showConfirmPassword ? "Hide" : "Show"}
              </p>
            </div>
            <div
              className={`${state.error?.confirmPassword ? "flex" : "hidden"} text-danger font-semibold text-sm -mt-2.5`}
            >
              {state.error?.confirmPassword}
            </div>
          </div>

          {activeForm === "Form1" ? (
            <button
              type="button"
              className="font-bold bg-forest hover:bg-forest-2 hover:scale-[1.01] transition-all duration-250 text-white px-3.5 py-4 rounded-input hover:cursor-pointer disabled:opacity-70 dark:disabled:opacity-30 mt-4"
              onClick={continueButton}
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
                onClick={createAccount}
                disabled={isPending}
              >
                {isPending ? "Creating account..." : "Create account"}
              </button>
            </div>
          )}
        </form>

        <p className="text-muted text-center">
          Already have an account?{" "}
          <span className="underline text-foreground font-semibold">
            <Link href={"/login"}>Log in</Link>
          </span>
        </p>
      </div>
    </section>
  );
};

export default CreateAccountForm;
