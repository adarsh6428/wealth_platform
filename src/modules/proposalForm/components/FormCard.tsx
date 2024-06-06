import { ExpandMore } from '@mui/icons-material'
import { Card, Collapse, IconButton, Stack, Typography } from '@mui/material'
import { useProposalContext } from 'src/providers/proposal'
import { ControlTypeEnum, IPForm } from 'src/providers/proposal/types'
import { GenericProposalField } from './GenericProposalField'
import { RepeaterCard } from './RepeaterCard'

interface IFormCardProps {
    group: IPForm
    isExpanded: boolean
    onToggleExpand: (toggle?: boolean) => void
}

export const FormCard = ({
    group,
    isExpanded,
    onToggleExpand,
}: IFormCardProps) => {
    const { fieldsByParentId } = useProposalContext()
    // const form = useFormContext()
    // const isValid = useMemo(() => {
    //     const isValid = (fieldsByParentId?.[group.ControlId] ?? [])
    //         ?.filter(({ RequiredFieldCondition }) => RequiredFieldCondition)
    //         .some(
    //             ({ ControlId }) => form.formState?.errors?.[ControlId]?.message
    //         )

    //     return isValid
    // }, [fieldsByParentId, form, group.ControlId])
    if (!group.VisibleCondition) return
    // extracting the fields of particular group
    const currentFields = fieldsByParentId?.[group.ControlId] ?? []

    // console.log({ currentFields })

    return (
        <Card
            sx={{
                p: 2,
                pb: 3,
                borderRadius: 4,
            }}
            key={group.ControlId}
        >
            <Stack
                onClick={() => onToggleExpand()}
                direction="row"
                justifyContent="space-between"
            >
                <Typography my={1} fontSize={18} variant="h6">
                    {/* {`${group.Caption} (${group.ControlId})`} */}
                    {group.Caption}
                </Typography>
                <IconButton>
                    <ExpandMore
                        sx={{
                            color: 'info.light',
                            transform: isExpanded ? 'rotateX(180deg)' : '',
                            transition: '0.1s ease',
                        }}
                    />
                </IconButton>
            </Stack>
            <Collapse in={isExpanded}>
                <Stack>
                    <Typography variant="body2">
                        {group.MainDescription}
                    </Typography>
                    {currentFields.map((field) =>
                        field.ControlType ===
                        ControlTypeEnum.RepeaterInGroup ? (
                            <RepeaterCard
                                key={field.ControlId}
                                repeater={field}
                                isExpanded
                            />
                        ) : (
                            <GenericProposalField
                                key={field.ControlId}
                                {...field}
                            />
                        )
                    )}
                </Stack>
            </Collapse>
        </Card>
    )
}
