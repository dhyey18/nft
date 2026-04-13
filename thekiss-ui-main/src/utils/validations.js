import { string, addMethod } from "yup";

const phoneRegExp =
  /^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/;

function phoneNumber(type, message = "This field is not a valid phone number") {
  return type.test({
    name: "phoneNumber",
    exclusive: true,
    message,
    test(value) {
      return !value || phoneRegExp.test(value);
    },
  });
}

export const addValidations = () => {
  addMethod(string, "phoneNumber", phoneNumber);
};
