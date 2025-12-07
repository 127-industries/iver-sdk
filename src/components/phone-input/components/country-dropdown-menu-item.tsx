import { h } from '@stencil/core'
import { JSXBase } from '@stencil/core/internal'
import { CountryInfo } from '@/components/phone-input/types/phone-input.types'
import LiHTMLAttributes = JSXBase.LiHTMLAttributes

interface CountryDropdownMenuItemProps extends CountryInfo, LiHTMLAttributes<HTMLLIElement> {
  isSelected: boolean
}

export function CountryDropdownMenuItem(props: Readonly<CountryDropdownMenuItemProps>) {
  return (
    <li
      class={{
        'country-dropdown__item': true,
        'country-dropdown__item--selected': props.isSelected
      }}
      role="option"
      aria-selected={props.isSelected.toString()}
      tabIndex={0}
      {...props}
    >
      <div class="country-dropdown__item-cell-code-container">
        <span class="country-dropdown__cell">{props.code}</span>
      </div>

      <span class="country-dropdown__cell-lg">{props.name}</span>
      <span class="country-dropdown__cell-calling-code">{props.callingCode}</span>
    </li>
  )
}
