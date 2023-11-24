import { Stack, StackProps } from '@mui/material'
import { FC, PropsWithChildren, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'

interface IUpdateParamWrapperProps extends StackProps {
    selectedOptions: string[]
    setSelectedOptions: React.Dispatch<React.SetStateAction<string[]>>
    label: string
}
export const UpdateParamWrapper: FC<
    PropsWithChildren<IUpdateParamWrapperProps>
> = ({ selectedOptions, setSelectedOptions, label, children, ...props }) => {
    const [searchParams, setSearchParams] = useSearchParams()

    // useEffect(() => {
    //     const np = new URLSearchParams(searchParams)
    //     np.set(label, selectedOptions.join(','))
    //     setSearchParams(np)
    // }, [label, searchParams, selectedOptions, setSearchParams])

    return (
        <Stack
            onChange={(event) => {
                const np = new URLSearchParams(searchParams)
                np.set(label, selectedOptions.join(','))
                setSearchParams(np)
            }}
            {...props}
        >
            {children}
        </Stack>
    )
}
