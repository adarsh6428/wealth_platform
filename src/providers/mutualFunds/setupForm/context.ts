import { AxiosResponse } from 'axios'
import { createContext, useContext } from 'react'
import { UseMutationResult } from 'react-query'
import { IAddMandate } from 'src/modules/mutualFunds'
import { IClientInfo } from 'src/providers'
import {
    IAddMandateSignedForm,
    IBseClientDetails,
    IMinorClientDetails,
    Nullable,
} from 'src/utilities'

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
    addMandate: UseMutationResult<AxiosResponse, unknown, IAddMandate, unknown>
    uploadPhysicalMandate: UseMutationResult<
        AxiosResponse,
        unknown,
        IAddMandateSignedForm,
        unknown
    >
}

export const MFSetupFormContext = createContext<IMFSetupForm>({
    bseClientDetails: undefined,
    minorDetails: null,
    setMinorDetails: () => {},
    jointAccountHolderDetails: undefined,
    setJointAccountHolderDetails: () => {},
    addMandate: {} as UseMutationResult<
        AxiosResponse,
        unknown,
        IAddMandate,
        unknown
    >,
    uploadPhysicalMandate: {} as UseMutationResult<
        AxiosResponse,
        unknown,
        IAddMandateSignedForm,
        unknown
    >,
})
export const useMFSetupFormContext = () => useContext(MFSetupFormContext)
