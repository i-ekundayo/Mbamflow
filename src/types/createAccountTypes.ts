type Errors = {
  firstName?: string[];
  lastName?: string[];
  phoneNumber?: string[];
  dob?: string[];
  gender?: string[];
  email?: string[];
  tag?: string[];
  password?: string[];
  confirmPassword?: string[];
};

type Inputs = {
  firstName?: string;
  lastName?: string;
  phoneNumber?: string;
  dob?: string;
  gender?: string;
  email?: string;
  tag?: string;
  password?: string;
  confirmPassword?: string;
};

export type FormState = {
  error: Errors;
  input: Inputs;
};
