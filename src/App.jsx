// import Accordion from "./components/Accordion";
// import { accordionData } from "./utils/content";
import Form from "./components/Form";



const App = () => {
  return (
    <div>
      {/* <div className="accordion">
        {accordionData.map(({ title, content }) => (
          <Accordion title={title} content={content} />
        ))}
      </div> */}
      <Form/>
    </div>
  );
};

export default App;