type Errors = {
  email?: string[];
  password?: string[];
};

type Inputs = {
  email: string;
  password: string;
};

export type FormState = {
  error: Errors;
  input: Inputs;
};
