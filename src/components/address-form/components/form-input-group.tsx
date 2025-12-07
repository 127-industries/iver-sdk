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
    <div class="iver-form-group">
      <label htmlFor={props.input.id} class="iver-form-label">
        {props.label} {props.required && <span class="iver-required">*</span>}
      </label>
      <input
        class={{
          'iver-form-input': true,
          'iver-error': !!props.error,
        }}
        {...props.input}
      />
      {props.error && (
        <span class="iver-error">{props.error}</span>
      )}
    </div>
  )
}
