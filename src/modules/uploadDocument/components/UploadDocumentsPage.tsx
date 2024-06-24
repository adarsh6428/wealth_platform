import { Container, Stack, Typography } from '@mui/material'
import { useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { FormCard } from 'src/modules/proposalForm/components'
import { useCustomerContext } from 'src/providers'
import { useProposalContext } from 'src/providers/proposal'
import { ControlTypeEnum, IPForm } from 'src/providers/proposal/types'

export const UploadDocumentsPage = () => {
    const { customerData } = useCustomerContext()
    const { proposalId } = useParams()
    const [expandedControls, setExpandedControls] = useState<string[]>([])

    const { allPFControls } = useProposalContext()

    const {
        documentUploadPages,
        documentControlsByGroupId,
        documentUploadGroupsByPageId,
    } = useMemo(() => {
        const documentUploadPages =
            allPFControls?.filter(
                (control) =>
                    control.StepGroupName === 'DOCUMENT COLLECTION' &&
                    control.ControlType === ControlTypeEnum.Page
            ) ?? []

        const documentUploadGroupsByPageId = documentUploadPages.reduce(
            (acc, page) => {
                const groups =
                    allPFControls?.filter(
                        (control) =>
                            control.ParentId === page.ControlId &&
                            control.ControlType !== ControlTypeEnum.Page
                    ) ?? []
                return { ...acc, [page.ControlId]: groups }
            },
            {} as Record<string, IPForm[]>
        )

        // console.log({ documentUploadGroupsByPageId })
        const documentControlsByGroupId = Object.values(
            documentUploadGroupsByPageId
        )
            ?.flat()
            .reduce(
                (acc, group) => {
                    const controls =
                        allPFControls?.filter(
                            (control) => control.ParentId === group.ControlId
                        ) ?? []

                    return { ...acc, [group.ControlId]: controls }
                },
                {} as Record<string, IPForm[]>
            )
        // console.log({ documentControlsByGroupId })

        return {
            documentUploadPages,
            documentControlsByGroupId,
            documentUploadGroupsByPageId,
        }
    }, [allPFControls])

    const toggleExpandedControls = (ControlId: string) => {
        setExpandedControls((prev) =>
            prev.includes(ControlId)
                ? prev.filter((id) => id !== ControlId)
                : [...prev, ControlId]
        )
    }

    return (
        <Container
            sx={{
                height: '100%',
                p: 0,
            }}
        >
            <Stack p={2} gap={2}>
                {documentUploadPages.map((page) => {
                    const groups = documentUploadGroupsByPageId[page.ControlId]
                    return (
                        <Stack key={page.ControlId} gap={2}>
                            <Typography variant="h5" textAlign="center">
                                {`---${page.Caption}---`}
                            </Typography>
                            <Stack gap={2}>
                                {groups.map((group) => {
                                    const isExpanded =
                                        expandedControls.includes(
                                            group.ControlId
                                        )
                                    return (
                                        <FormCard
                                            isExpanded={isExpanded}
                                            onToggleExpand={(
                                                toggle?: boolean
                                            ) =>
                                                toggleExpandedControls?.(
                                                    group.ControlId
                                                )
                                            }
                                            key={group.ControlId}
                                            group={group}
                                        />
                                    )
                                })}
                            </Stack>
                        </Stack>
                    )
                })}
            </Stack>
        </Container>
    )
}
