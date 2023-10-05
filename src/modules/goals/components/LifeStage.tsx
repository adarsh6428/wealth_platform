import React from 'react'
import { GoalsProvider } from 'src/providers'

import { AddLifeDialog } from './AddLifeDialog'

export const LifeStagePage: React.FC = () => (
    <GoalsProvider>
        <AddLifeDialog />
    </GoalsProvider>
)

export default LifeStagePage
