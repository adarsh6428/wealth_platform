import { BorderColor } from '@mui/icons-material'
import { Chip, Divider, IconButton, Stack, Typography } from '@mui/material'
import { FormProvider } from 'react-hook-form'
import { IFamilyDetails, useClientFamily } from '../hooks'

// interface IAddFamilyMemberForm {
//     open: boolean
//     setOpen: (value: boolean) => void
// }
// const AddFamilyMemberForm = () => {
//     const handleSave = () => {}
// }

const FamilyMemberCard = ({
    familyDetails,
}: {
    familyDetails: IFamilyDetails
}) => {
    const handleEditFamilyMember = () => {}
    return (
        <Stack
            p={2}
            gap={2}
            bgcolor="primary.dark"
            borderRadius={4}
            direction="column"
        >
            <Stack direction="row" justifyContent="space-between">
                <Stack direction="column" gap={1}>
                    <Typography variant="h6">{familyDetails.name}</Typography>
                    <Typography variant="h6" fontSize={11}>
                        {familyDetails.relationship}
                    </Typography>
                </Stack>
                <IconButton
                    sx={{ alignItems: 'center' }}
                    onClick={handleEditFamilyMember}
                    color="info"
                >
                    <BorderColor />
                </IconButton>
            </Stack>
            <Divider />
            <Stack direction="column" gap={1}>
                <Typography variant="body2">
                    {familyDetails.appliedPolicy}
                </Typography>
                <Stack direction="row" justifyContent="space-between">
                    <Chip
                        label={familyDetails.type}
                        sx={{ backgroundColor: 'info.dark' }}
                    />
                    <Typography variant="body2">
                        {familyDetails.share} % Share
                    </Typography>
                </Stack>
            </Stack>
        </Stack>
    )
}
export const ClientFamilyDetails = () => {
    const { addNewMemberForm, fetchedFamilyDetails } = useClientFamily()
    return (
        <Stack>
            <FormProvider {...addNewMemberForm}>
                <Stack direction="column" gap={2}>
                    {fetchedFamilyDetails?.map((familyDetails) => (
                        <FamilyMemberCard
                            key={familyDetails.name}
                            familyDetails={familyDetails}
                        />
                    ))}
                </Stack>
            </FormProvider>
        </Stack>
    )
}
