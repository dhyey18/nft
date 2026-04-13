import * as yup from "yup";

export const dedicationSchema = yup.object({
  from: yup.string().required("This field is required"),
  to: yup.string().required("This field is required"),
  email: yup.string().email().required("Email is required"),
  message: yup
    .string()
    .test("len", "Must be less than 600 characters", (val) => val.length <= 600)
    .required("This field is required"),
  title: yup.string(),
  first_name: yup.string(),
  middle_name: yup.string(),
  last_name: yup.string(),
  include_in_searches: yup.bool(),
});
