import { redirect } from "next/navigation";
import z from "zod";

export type FormState = {
  error: string;
  formInput: { email: string; password: string };
};

export const loginForm = async (prevState: FormState, formData: FormData) => {
  console.log(prevState);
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
      formInput,
    };
  } else {
    console.log(formInput.email, formInput.password);
    // redirect("/create-account");
  }
};
