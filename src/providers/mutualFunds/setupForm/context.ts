import { AxiosResponse } from 'axios'
import { createContext, useContext } from 'react'
import { UseMutationResult, UseQueryResult } from 'react-query'
import { IAddMandate } from 'src/modules/mutualFunds'
import { EFundSetupSteps, IClientInfo } from 'src/providers'
import {
    IAddMandateSignedForm,
    IBseClientDetails,
    IBseClientOption,
    IMinorClientDetails,
    Nullable,
    TMandateFormSchema,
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
        additionalParams?: Record<string, string>,
        options?: {
            replace?: boolean
        }
    ) => void
    toggleIsSetupStatusOpen: (
        toggle?: boolean,
        additionalParams?: Record<string, string>,
        options?: { replace?: boolean }
    ) => void
    toggleEditInvestingAccount: (
        toggle?: boolean,
        options?: {
            replace?: boolean
        }
    ) => void
    isEditInvestingAccount: boolean
    getBseClientDetails?: UseQueryResult<AxiosResponse>
    setBseClientDetails: React.Dispatch<
        React.SetStateAction<IBseClientDetails | undefined>
    >
    openNomineeAuthentication: boolean
    setOpenNomineeAuthentication: React.Dispatch<React.SetStateAction<boolean>>
    bseClientOptions: Nullable<IBseClientOption[]>
    availableJointHolders: Record<string, IClientInfo>
    availableMinorHolders: Record<string, IClientInfo>
    setAvailableJointHolders: React.Dispatch<
        React.SetStateAction<Record<string, IClientInfo>>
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
    toggleIsSetupStatusOpen: () => {},
    toggleEditInvestingAccount: () => {},
    isEditInvestingAccount: false,
    setBseClientDetails: () => {},
    openNomineeAuthentication: false,
    setOpenNomineeAuthentication: () => {},
    bseClientOptions: null,
    availableJointHolders: {},
    availableMinorHolders: {},
    setAvailableJointHolders: () => {},
})
export const useMFSetupFormContext = () => useContext(MFSetupFormContext)
