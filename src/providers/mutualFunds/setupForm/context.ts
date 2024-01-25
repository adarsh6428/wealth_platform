import { AxiosResponse } from 'axios'
import { createContext, useContext } from 'react'
import { UseMutationResult, UseQueryResult } from 'react-query'
import { IAddMandate } from 'src/modules/mutualFunds'
import { EFundSetupSteps, IClientInfo, TMandateFormSchema } from 'src/providers'
import {
    IAddMandateSignedForm,
    IBseClientDetails,
    IMinorClientDetails,
    Nullable,
} from 'src/utilities'

interface IMFSetupForm {
    mandateDetails: TMandateFormSchema
    setMandateDetails: React.Dispatch<React.SetStateAction<TMandateFormSchema>>
    showMandateResult: boolean
    setShowMandateResult: React.Dispatch<boolean>
    bseClientDetails: IBseClientDetails | undefined
    minorDetails: Nullable<IMinorClientDetails>
    setMinorDetails: React.Dispatch<
        React.SetStateAction<Nullable<IMinorClientDetails>>
    >
    jointAccountHolderDetails: Nullable<IClientInfo[]>
    setJointAccountHolderDetails: React.Dispatch<
        React.SetStateAction<Nullable<IClientInfo[]>>
    >
    addMandate: UseMutationResult<AxiosResponse, unknown, IAddMandate, unknown>
    uploadPhysicalMandate: UseMutationResult<
        AxiosResponse,
        unknown,
        IAddMandateSignedForm,
        unknown
    >
    getMinorCustomer?: UseQueryResult<AxiosResponse>
    activeFundSetupStep: EFundSetupSteps
    setActiveFundSetupStep: (
        step: EFundSetupSteps,
        additionalParams?: Record<string, string>
    ) => void
    isFundSetupStatusOpen: boolean
    setIsFundSetupStatusOpen: React.Dispatch<React.SetStateAction<boolean>>
    toggleEditInvestingAccount: (toggle?: boolean) => void
    isEditInvestingAccount: boolean
    getBseClientDetails?: UseQueryResult<AxiosResponse>
    setBseClientDetails: React.Dispatch<
        React.SetStateAction<IBseClientDetails | undefined>
    >
}

export const MFSetupFormContext = createContext<IMFSetupForm>({
    mandateDetails: {} as TMandateFormSchema,
    setMandateDetails: () => {},
    showMandateResult: false,
    setShowMandateResult: () => {},
    bseClientDetails: undefined,
    minorDetails: null,
    setMinorDetails: () => {},
    jointAccountHolderDetails: null,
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
    activeFundSetupStep: EFundSetupSteps.accountSetup,
    setActiveFundSetupStep: () => {},
    isFundSetupStatusOpen: true,
    setIsFundSetupStatusOpen: () => {},
    toggleEditInvestingAccount: () => {},
    isEditInvestingAccount: false,
    setBseClientDetails: () => {},
})
export const useMFSetupFormContext = () => useContext(MFSetupFormContext)
