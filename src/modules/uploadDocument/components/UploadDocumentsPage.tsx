import { Share } from '@mui/icons-material'
import { Container, IconButton, Stack, Typography } from '@mui/material'
import { useMemo, useState } from 'react'
import { toast } from 'react-toastify'
import { FormCard } from 'src/modules/proposalForm/components'
import { useProposalContext } from 'src/providers/proposal'
import { ControlTypeEnum, IPForm } from 'src/providers/proposal/types'

export const UploadDocumentsPage = () => {
    const [expandedControls, setExpandedControls] = useState<string[]>([])

    const { allPFControls } = useProposalContext()

    const { documentUploadPages, documentUploadGroupsByPageId } =
        useMemo(() => {
            const documentUploadPages = (
                allPFControls?.filter(
                    (control) =>
                        control.StepGroupName === 'DOCUMENT COLLECTION' &&
                        control.ControlType === ControlTypeEnum.Page
                ) ?? []
            ).sort((a, b) => a.Sequence - b.Sequence)

            const documentUploadGroupsByPageId = documentUploadPages.reduce(
                (acc, page) => {
                    const groups = (
                        allPFControls?.filter(
                            (control) =>
                                control.ParentId === page.ControlId &&
                                control.ControlType !== ControlTypeEnum.Page
                        ) ?? []
                    ).sort((a, b) => a.Sequence - b.Sequence)
                    return { ...acc, [page.ControlId]: groups }
                },
                {} as Record<string, IPForm[]>
            )

            // * documentControlsByGroupId is of no use as of now
            // const documentControlsByGroupId = Object.values(
            //     documentUploadGroupsByPageId
            // )
            //     ?.flat()
            //     .reduce(
            //         (acc, group) => {
            //             const controls =
            //                 allPFControls?.filter(
            //                     (control) =>
            //                         control.ParentId === group.ControlId
            //                 ) ?? []

            //             return { ...acc, [group.ControlId]: controls }
            //         },
            //         {} as Record<string, IPForm[]>
            //     )

            return {
                documentUploadPages,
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

    const handleCopyUrl = () => {
        const url = window.location.href
        navigator.clipboard.writeText(url)
        toast.success('URL copied to clipboard')
    }

    return (
        <Container
            sx={{
                height: '100%',
                p: 0,
                display: 'flex',
                flexDirection: 'column',
            }}
        >
            <IconButton sx={{ alignSelf: 'end' }} onClick={handleCopyUrl}>
                <Share />
            </IconButton>
            <Stack gap={2}>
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
