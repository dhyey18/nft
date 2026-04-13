import * as yup from "yup";

export const myTokensSchema = yup.object({
  title: yup.string(),
  first_name: yup.string(),
  middle_name: yup.string(),
  last_name: yup.string(),
  include_in_searches: yup.bool(),
});
