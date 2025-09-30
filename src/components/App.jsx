import "./App.css";
import Header from "./Header";
import Main from "./Main";
import Cat from "./Cat";

export default function App() {
  return (
    <>
      <Header />
      <Main />
      <Cat selectedCat="cat" />
    </>
  );
}
