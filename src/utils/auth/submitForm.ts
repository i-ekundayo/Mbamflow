import { redirect } from "next/navigation";
import z from "zod";
import { FormState as CreateAccountFormState } from "@/types/createAccountTypes";
import { FormState } from "@/types/loginTypes";

// Login Form
export const loginForm = async (prevState: FormState, formData: FormData) => {
  await new Promise((resolve) => {
    setTimeout(resolve, 2000);
  });

  const formSchema = z.object({
    email: z
      .string()
      .trim()
      .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Enter a valid email address"),
    password: z
      .string()
      .trim()
      .min(8, "Enter a password of at least 8 characters."),
  });

  type FormSchema = z.infer<typeof formSchema>;

  const formInput: FormSchema = {
    email: formData.get("email") as string,
    password: formData.get("password") as string,
  };

  const result = formSchema.safeParse(formInput);

  if (!result.success) {
    return {
      error: result.error.flatten().fieldErrors,
      input: formInput,
    };
  } else {
    console.log(formInput.email, formInput.password);
    return {
      error: {},
      input: result.data,
    };
    // redirect("/create-account");
  }
};

// Create Account Form
export const personalInfoSchema = z.object({
  firstName: z.string().trim().min(1, "Enter your first name."),
  lastName: z.string().trim().min(1, "Enter your first name."),
  phoneNumber: z
    .string()
    .trim()
    .regex(
      /^\+[1-9]\d{1,3}\d{6,14}$/,
      "Enter a phone number with its country code, like +237 600 000 000.",
    ),
  dob: z.iso.date({ error: "Enter your date of birth" }),
  gender: z.enum(["male", "female", "other"], {
    error: "Choose one option.",
  }),
});

export const accountInfoSchema = z.object({
  email: z
    .string()
    .trim()
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Enter a valid email address"),
  tag: z
    .string()
    .trim()
    .min(3, "Use 3 to 20 letters, numbers or underscores.")
    .max(20, "Use 3 to 20 letters, numbers or underscores.")
    .regex(
      /^[a-zA-Z0-9_]+$/,
      "Only letters, numbers and underscores are allowed.",
    ),
  password: z.string().trim().min(8, "Use at least 8 characters."),
  confirmPassword: z.string().trim().min(1, "Please confirm your password"),
});

export const createAccountSchema = personalInfoSchema
  .extend(accountInfoSchema.shape)
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export const createAccountForm = (
  prevState: CreateAccountFormState,
  formData: FormData,
) => {
  const formInput = Object.fromEntries(formData.entries());

  const result = createAccountSchema.safeParse(formInput);

  if (!result.success) {
    return {
      error: result.error.flatten().fieldErrors,
      input: formInput,
    };
  }

  console.log("submitted");
  console.log(result.data);
  return {
    error: {},
    input: formInput,
  };
};
