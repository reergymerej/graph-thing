import Point from "./Point"


const Graph = () => {
    const size = 100;
    const style = {
        width: size * 2,
        height: size * 2,
    }
    return (
        <div className="Graph" style={style}>
            <Point
                size={size}
                x={0}
                y={0}
            />
        </div>
    )
}

export default Graph