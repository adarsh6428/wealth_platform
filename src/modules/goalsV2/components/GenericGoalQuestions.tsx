import { Fragment } from 'react'
import { useFormContext } from 'react-hook-form'
import {
    CurrencyInput,
    DateInput,
    DropDown,
    RadioButtons,
    TextInput,
} from 'src/components'

interface IGoalQuestionsProps {
    fields: (
        | {
              label: string
              placeHolder: string
              type: string
              name: string
              options?: undefined
          }
        | {
              label: string
              type: string
              name: string
              options: {
                  label: string
                  value: string | number
              }[]
              placeHolder?: string
          }
    )[]
}

export const GenericGoalQuestions = ({ fields }: IGoalQuestionsProps) => {
    const { register, clearErrors, watch } = useFormContext()
    const currentDate = new Date()
    const currentYear = currentDate.getFullYear()
    return (
        <>
            {fields.map(({ label, placeHolder, name, type, options }) => (
                <Fragment key={name}>
                    {type === 'radio' && (
                        <RadioButtons
                            sx={{ p: 0 }}
                            label={label}
                            name={name}
                            row
                            options={options}
                        />
                    )}
                    {type === 'dropDown' && (
                        <DropDown
                            variant="dark"
                            label={label}
                            name={name}
                            options={options}
                            placeholder={placeHolder}
                            onChange={(e) => {
                                register(name).onChange(e)
                                if (name === 'CM.count') {
                                    clearErrors('CM')
                                }
                                if (name === 'CE.count') {
                                    clearErrors('CE')
                                }
                            }}
                        />
                    )}
                    {type === 'date' && (
                        <DateInput
                            label={label}
                            name={name}
                            views={['year']}
                            format="yyyy"
                            closeOnSelect
                            placeholder={placeHolder}
                            disablePast
                            minDate={
                                name.split('.')[0] === 'DH' ||
                                name.split('.')[0] === 'DC'
                                    ? new Date(currentYear + 1, 0, 1)
                                    : new Date()
                            }
                        />
                    )}
                    {['text', 'number'].includes(type) && (
                        <TextInput
                            name={name}
                            type={type}
                            label={label}
                            placeholder={placeHolder}
                            alphabetsOnly={type === 'text'}
                        />
                    )}
                    {type === 'currency' && (
                        <CurrencyInput
                            name={name}
                            label={label}
                            placeholder={placeHolder}
                        />
                    )}
                </Fragment>
            ))}
        </>
    )
}
