import { MoreVert } from '@mui/icons-material'
import { Box, Container, Stack, Typography } from '@mui/material'
import { AxiosResponse } from 'axios'
import { useMemo, useState } from 'react'
import { useQuery } from 'react-query'
import { useParams } from 'react-router-dom'
import { Header } from 'src/components'
import { authAxios, getApiUrl } from 'src/http'
import { useCustomerContext } from 'src/providers'
import { useProposalContext } from 'src/providers/proposal'
import { ControlTypeEnum, IPForm } from 'src/providers/proposal/types'
import { DocumentCard } from './DocumentCard'

export const UploadDocumentsPage = () => {
    const { customerData } = useCustomerContext()
    const { proposalId } = useParams()
    const [expandedControls, setExpandedControls] = useState<string[]>([])

    const { allPFControls } = useProposalContext()

    const { data: uploadedDocs } = useQuery(
        ['getUploadedDocsForProposalForm'],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getDocsByRefId', {
                    refId: proposalId ?? '',
                })
            ),
        {
            select: (res) => res.data.response,
            onError: (err) => console.log(err),
            enabled: !!proposalId,
        }
    )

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

        console.log({ documentUploadGroupsByPageId })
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
        console.log({ documentControlsByGroupId })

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
            <Header
                variant="secondary"
                options={{
                    text: {
                        title: 'Proposal Form',
                        subtitle: `#${customerData?.mobileNo} | ${customerData?.fullName}`,
                    },
                    icon: {
                        primary: (
                            <Box component="img" src="/assets/icons/save.svg" />
                        ),
                        secondary: <MoreVert />,
                    },
                }}
            />
            <Stack p={2} gap={2}>
                <Typography variant="h4">Documents</Typography>
                <Stack gap={2}>
                    {documentUploadPages.map((page) => {
                        const groups =
                            documentUploadGroupsByPageId[page.ControlId]
                        return (
                            <Stack key={page.ControlId} gap={2}>
                                <Typography variant="h5" textAlign="center">
                                    {`---${page.Caption}---`}
                                </Typography>
                                <Stack gap={2}>
                                    {groups.map((group) => {
                                        const controls =
                                            documentControlsByGroupId[
                                                group.ControlId
                                            ]
                                        return (
                                            <Stack
                                                gap={2}
                                                key={group.ControlId}
                                                border="2px solid #1A2A30"
                                                borderRadius={4}
                                                padding={2}
                                            >
                                                <Typography>
                                                    {group.ControlId}
                                                </Typography>
                                                <Stack gap={2}>
                                                    {controls.map((control) => {
                                                        const isExpanded =
                                                            true ||
                                                            expandedControls.includes(
                                                                control.ControlId
                                                            )
                                                        return (
                                                            <DocumentCard
                                                                key={
                                                                    control.ControlId
                                                                }
                                                                control={
                                                                    control
                                                                }
                                                                proposerType={
                                                                    page.Caption ??
                                                                    'personType'
                                                                }
                                                                isExpanded={
                                                                    isExpanded
                                                                }
                                                                toggleExpandedControls={
                                                                    toggleExpandedControls
                                                                }
                                                            />
                                                        )
                                                    })}
                                                </Stack>
                                            </Stack>
                                        )
                                    })}
                                </Stack>
                            </Stack>
                        )
                    })}
                </Stack>
            </Stack>
        </Container>
    )
}
