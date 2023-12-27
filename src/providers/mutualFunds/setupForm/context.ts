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
    setUserType: React.Dispatch<React.SetStateAction<string>>
    userType: string
}

export const MFSetupFormContext = createContext<IMFSetupForm>({
    bseClientDetails: undefined,
    minorDetails: null,
    setMinorDetails: () => {},
    jointAccountHolderDetails: undefined,
    setJointAccountHolderDetails: () => {},
    userType: '',
    setUserType: () => {},
})
export const useMFSetupFormContext = () => useContext(MFSetupFormContext)
