export function removeTags(str) {
  if (str === null || str === "") {
    return false;
  }

  return str?.toString()?.replace(/(<([^>]+)>)/gi, "");
}
