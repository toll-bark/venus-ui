import Contact from "./contact/contact";
import Headshot from "./headshot/headshot";
import Intro from "./intro/intro";
import Name from "./name/name";
import Summary from "./summary/summary";
import { Work } from "./work/work";
import "./landing.css"

const Landing = () => {
  return (
    <main>
      <Headshot />
      <Summary />
      <Name />
      <Intro />
      <Work />
      <Contact />
    </main>
  );
}

export default Landing;