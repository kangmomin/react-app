import React from "react"

function TOC(props) {
    const [data] = React.useState(props.data.content)
    
    
    return (
        <nav>
            <ul>
            {rendering(data)}
            </ul>
        </nav>
    )
}

export default TOC

function rendering(data) {
    let result = []
    data.forEach(val => {
        result.push(<li><a href={val.title}>{val.title}</a></li>)
    })
    
    return result
}