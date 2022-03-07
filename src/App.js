import './App.css'
import Subject from './component/subject';
import TOC from './component/toc';
import Content from './component/content';

function App() {
    return (
        <div className="App">
            <Subject></Subject>
            <TOC></TOC>
            <Content></Content>
        </div>
    );
}

export default App;
