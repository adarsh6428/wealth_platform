import {
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
} from '@mui/material'
import { Fragment } from 'react'
import { useFormContext } from 'react-hook-form'
import { useProposalContext } from 'src/providers/proposal'
import { ILocalPForm } from 'src/providers/proposal/types'

export const Repeater = ({ ControlId, Caption }: ILocalPForm) => {
    const { fieldsByParentId } = useProposalContext()
    const repeaterFields = fieldsByParentId?.[ControlId]
    const form = useFormContext()
    if (!repeaterFields) return

    return (
        <TableContainer component={Paper} title={Caption ?? ''}>
            <Table aria-label="simple table">
                <TableHead>
                    <TableRow>
                        {repeaterFields.map(({ ControlId, Caption }) => (
                            <TableCell key={ControlId}>{Caption}</TableCell>
                        ))}
                    </TableRow>
                </TableHead>
                <TableBody>
                    <TableRow
                        sx={{
                            '&:last-child td, &:last-child th': {
                                border: 0,
                            },
                        }}
                    >
                        {repeaterFields.map((field) => (
                            <Fragment key={field.ControlId}>
                                <TableCell>{field.Caption}</TableCell>
                                <TableCell>{form.watch(ControlId)}</TableCell>
                            </Fragment>
                        ))}
                    </TableRow>
                </TableBody>
            </Table>
        </TableContainer>
    )
}
