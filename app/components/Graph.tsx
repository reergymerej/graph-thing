'use client'

import Point from "./Point"
import useWave from '../hooks/wave'

const Graph = () => {
    const { value: x } = useWave({
        stepTime: 50,
        stepSize: 0.1,
    })
    const { value: y } = useWave({
        stepTime: 20,
        stepSize: 0.1,
    })

    const size = 100;
    const style = {
        width: size * 2,
        height: size * 2,
    }
    return (
        <div className="Graph" style={style}>
            <Point
                size={size}
                x={x}
                y={y}
            />
        </div>
    )
}

export default Graph