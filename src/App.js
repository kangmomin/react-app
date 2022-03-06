import './App.css';

function App() {
    return (
        <div className="App">
            <Subject></Subject>
            <TOC></TOC>
            <Content></Content>
        </div>
    );
}

function TOC() {
    return (
        <nav>
            <ul>
                <li><a href="html">HTML</a></li>
                <li><a href="CSS">CSS</a></li>
                <li><a href="JS">JS</a></li>
            </ul>
        </nav>
    )
}

function Content() {
    return (
        <article>
            <h2>html</h2>
            html is hyper text markup language
        </article>
    )
}

function Subject() {
    return (
        <header>
            <h1>WEB</h1>
            hello world!
        </header>
    )
}

export default App;
