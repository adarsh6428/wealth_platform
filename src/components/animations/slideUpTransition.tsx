import { Slide } from '@mui/material'
import { TransitionProps } from '@mui/material/transitions'
import React, { ReactElement } from 'react'

export const SlideUpTransition = React.forwardRef(
    (
        props: TransitionProps & {
            children: ReactElement
        },
        ref: React.Ref<unknown>
    ) => <Slide direction="up" ref={ref} {...props} />
)
