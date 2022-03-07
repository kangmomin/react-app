import './App.css'
import Subject from './component/subject';
import TOC from './component/toc';
import Content from './component/content';

function App() {
    const data = {
        mode: "view",
        content: [
            {id: 0, title: "HTML", desc: "HTML is hyper text markup language"},
            {id: 1, title: "CSS", desc: "CSS for design"},
            {id: 2, title: "Javascript", desc: "Javascript for the function on website"}
        ]
    }

    return (
        <div className="App">
            <Subject></Subject>
            <TOC data={data}></TOC>
            <Content></Content>
        </div>
    );
}

export default App;
