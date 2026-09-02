import ConceptsSection from "./components/conceptsSection";
import ExamplesSection from "./components/examplesSection";
import Header from "./components/header";
function App() {
  return (
    <>
      <Header />
      <main>
        <ConceptsSection></ConceptsSection>
        <ExamplesSection></ExamplesSection>
      </main>
    </>
  );
}

export default App;
