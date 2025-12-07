import { h } from '@stencil/core'
import { JSXBase } from '@stencil/core/internal'
import InputHTMLAttributes = JSXBase.InputHTMLAttributes

interface FormInputGroupProps {
  label: string
  required?: boolean
  error?: string
  input: InputHTMLAttributes<HTMLInputElement>
}

export default function FormInputGroup(props: Readonly<FormInputGroupProps>) {
  return (
    <div class="form-group">
      <label htmlFor={props.input.id} class="form-label">
        {props.label} {props.required && <span class="required">*</span>}
      </label>
      <input
        class={{
          'form-input': true,
          'error': !!props.error,
        }}
        {...props.input}
      />
      {props.error && (
        <span class="error-message">{props.error}</span>
      )}
    </div>
  )
}
