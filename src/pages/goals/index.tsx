import {
    GoalToIntiatePlaning,
    LifeStagePage,
} from 'src/modules/goals/components'
import {
    EAddLifeSteps,
    useAddLife,
} from 'src/modules/goals/components/useAddLife'

export default function Goals() {
    const { activeStep, setActiveStep } = useAddLife()
    return activeStep === EAddLifeSteps.riskProfile ? (
        <GoalToIntiatePlaning />
    ) : (
        <LifeStagePage />
    )
}
// export default function Goalss() {
//     return <GoalToIntiatePlaning />
// }
