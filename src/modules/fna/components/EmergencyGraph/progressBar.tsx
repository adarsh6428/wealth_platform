import { FC } from 'react'

interface ProgressBarProps {
    bgcolor: string
    progress: number
    height: number
}

const ProgressBar: FC<ProgressBarProps> = ({ bgcolor, progress, height }) => {
    const parentDivStyle = {
        height,
        width: '100%',
        backgroundColor: 'whitesmoke',
        margin: 5,
    }

    const childDivStyle = {
        height: '100%',
        width: `${progress}%`,
        backgroundColor: bgcolor,
        // textAlign: 'right' as 'right',
    }

    return (
        <div style={parentDivStyle}>
            <div style={childDivStyle} />
        </div>
    )
}

export default ProgressBar
