import { Fragment } from 'react'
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

export const GenericGoalQuestions = ({ fields }: IGoalQuestionsProps) => (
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
                    />
                )}
                {['text', 'number'].includes(type) && (
                    <TextInput
                        name={name}
                        type={type}
                        label={label}
                        placeholder={placeHolder}
                        textOnly={type === 'text'}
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
