import { cats } from "../utils/constants.js";

export default function Cat({ selectedCat }) {
  const cat = cats.find((item) => item.name === selectedCat);

  if (!cat) return <p>Cat not found</p>;
  return <img src={cat.image} alt={cat.name} />;
}
