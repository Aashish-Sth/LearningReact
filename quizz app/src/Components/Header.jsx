import quizLogo from "../assets/quiz-logo.png";
export default function Header() {
  return (
    <header>
      <img src={quizLogo} alt="" />
      <h1>Quizz App</h1>
    </header>
  );
}
