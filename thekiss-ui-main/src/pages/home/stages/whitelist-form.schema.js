import * as yup from "yup";

export const registerSchema = yup
  .object({
    desired_nr_drops: yup
      .number()
      .min(1, "You have to select at lease one piece")
      .max(5, "Maximum five pieces!")
      .required("This field is required"),
    email: yup
      .string()
      .email("Please use a valid email")
      .required("This field is required"),
    accept_marketing_emails: yup.bool(),
  })
  .required();
