import Header from "./components/Header.jsx"
import Section from "./components/Section.jsx"
import HelpfulResource from "./components/HelpfulResource.jsx"
import AboutMe from "./components/AboutMe.jsx"
import Footer from "./components/Footer.jsx"

function App() {
  return (
  <div className="app">
    <Header />

    <Section title="What is react?">
      <p>
        React is a free, open-source JavaScript library created by Meta for
        building user interfaces. Instead of updating the page by hand, you
        break the UI into small, reusable pieces called components and
        describe what each one should look like using JSX, a syntax that
        looks like HTML inside JavaScript. When a component&apos;s data
        (its props or state) changes, React figures out what is different and
        efficiently updates only those parts of the page, which makes it easy
        to build fast, interactive single-page applications.
      </p>
    </Section>

    <Section title="Benefits of react">
      <ul>
        <li>Reusable components save time and keep code consistent</li>
        <li>JSX makes UI code readable by combining markup and logic</li>
        <li>Efficient updates only re-render what actually changed</li>
        <li>One-way data flow makes apps predictable and easier to debug</li>
        <li>Huge community, ecosystem, and support for React Native</li>
      </ul>
    </Section>

    <Section title="Helpful resources">
      <HelpfulResource
        label="React Docs: Quick Start"
        link="https://react.dev/learn"
      />
      <HelpfulResource
        label="React Docs: Thinking in React"
        link="https://react.dev/learn/thinking-in-react"
      />
      <HelpfulResource
        label="freeCodeCamp.org: Learn React JS - Full Beginner's Tutorial & Practice Projects"
        link="https://www.youtube.com/watch?v=x4rFhThSX04"
      />
    </Section>

    <AboutMe />
    <Footer />
  </div>
  )
}

export default App
