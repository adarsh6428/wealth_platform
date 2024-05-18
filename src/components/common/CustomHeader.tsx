import { differenceInYears } from 'date-fns'
import { useCustomerContext } from 'src/providers'
import { Header, IHeaderProps } from '.'

interface IProps extends IHeaderProps {
    showDetails?: boolean
}
export const CustomHeader = ({ showDetails = false, ...props }: IProps) => {
    const { customerData } = useCustomerContext()
    const subTitle = showDetails
        ? `${customerData?.fullName} - ${differenceInYears(
              new Date(),
              new Date(customerData?.dob ?? new Date())
          )}${customerData?.gender.toUpperCase()} - ${
              customerData?.smokingStatus ? 'Smoker' : 'Non Smoker'
          } `
        : customerData?.fullName
    return (
        <Header
            {...props}
            options={{
                ...props.options,
                text: {
                    title: props.options?.text?.title ?? '',
                    subtitle: subTitle,
                },
            }}
        />
    )
}
