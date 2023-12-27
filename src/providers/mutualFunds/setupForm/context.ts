import { createContext, useContext } from 'react'
import { IClientInfo } from 'src/providers'
import { IBseClientDetails, IMinorClientDetails, Nullable } from 'src/utilities'

interface IMFSetupForm {
    bseClientDetails: IBseClientDetails | undefined
    minorDetails: Nullable<IMinorClientDetails>
    setMinorDetails: React.Dispatch<
        React.SetStateAction<Nullable<IMinorClientDetails>>
    >
    jointAccountHolderDetails: Nullable<IClientInfo>[] | undefined
    setJointAccountHolderDetails: React.Dispatch<
        React.SetStateAction<Nullable<IClientInfo>[] | undefined>
    >
}

export const MFSetupFormContext = createContext<IMFSetupForm>({
    bseClientDetails: undefined,
    minorDetails: null,
    setMinorDetails: () => {},
    jointAccountHolderDetails: undefined,
    setJointAccountHolderDetails: () => {},
})
export const useMFSetupFormContext = () => useContext(MFSetupFormContext)
