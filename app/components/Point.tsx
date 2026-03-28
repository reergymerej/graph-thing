import { FC } from "react"

type Props = {
    x: number
    y: number
    size: number,
}
const Point: FC<Props> = ({ x, y, size }) => {
    const style = {
        left: size * x + (size),
        top: size * -y + (size),
    }
    return (
        <div className="Point" style={style}>
        </div>
    )
}

export default Point