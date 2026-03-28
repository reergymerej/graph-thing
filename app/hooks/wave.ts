import { useEffect, useState } from "react"

type Options = {
    stepTime: number
    stepSize: number
}
const useWave = ({
    stepTime: intervalTime,
    stepSize,
}: Options) => {
    const [value, setValue] = useState(0)

    useEffect(() => {
        const intervalId = setInterval(() => {
            setValue(value + stepSize)
        }, intervalTime);

        return () => {
            clearInterval(intervalId);
        };
    }, [value]);

    return {
        value: Math.sin(value)
    }
}

export default useWave