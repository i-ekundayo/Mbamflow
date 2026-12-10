type Errors = {
  firstName?: string;
  lastName?: string;
  phoneNumber?: string;
  dob?: Date;
  gender?: string;
  email?: string;
  tag?: string;
  password?: string;
  confirmPassword?: string;
};

export type FormState = {
  error: Errors;
  input: Errors;
};
