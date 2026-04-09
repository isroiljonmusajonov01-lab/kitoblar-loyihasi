export const genreClass = (genre) => {
  const genreLower = genre.toLowerCase();
  switch(true) {
    case genreLower.includes("hikoya"): {
      return "g-hikoya";
    }
    case genreLower.includes("roman"): {
      return "g-roman";
  }
  case genreLower.includes("tarixiy roman"): {
    return "g-tarixiy";
  }
  case genreLower.includes("qissa"): {
    return "g-qissa";
  }
  default: {
    return "g-default";
  }
}
};