import { useState } from "react";
import { EXAMPLES } from "../data";
import Section from "./section";
import TabButton from "./tabButton";
import Tabs from "./tabs";

export default function ExamplesSection() {
  const [selectedTopic, setSelectedTopic] = useState();

  let tabC = <p>Please select a button.</p>;

  if (selectedTopic) {
    tabC = (
      <div id="tab-content">
        <h3>{EXAMPLES[selectedTopic].title}</h3>
        <p>{EXAMPLES[selectedTopic].description}</p>
        <pre>
          <code>{EXAMPLES[selectedTopic].code}</code>
        </pre>
      </div>
    );
  }

  function handleClick(selectedOpt) {
    setSelectedTopic(selectedOpt);
    console.log(selectedOpt);
  }
  return (
    <Section title="Examples" id="examples">
      <Tabs
        Container="menu"
        buttons={
          <>
            <TabButton
              isSelected={selectedTopic === "components"}
              onSelect={() => handleClick("components")}
            >
              Components
            </TabButton>
            <TabButton
              isSelected={selectedTopic === "jsx"}
              onSelect={() => handleClick("jsx")}
            >
              JSX
            </TabButton>
            <TabButton
              isSelected={selectedTopic === "props"}
              onSelect={() => handleClick("props")}
            >
              Props
            </TabButton>
            <TabButton
              isSelected={selectedTopic === "state"}
              onSelect={() => handleClick("state")}
            >
              State
            </TabButton>
          </>
        }
      >
        {tabC}
      </Tabs>
    </Section>
  );
}
