# IVer SDK

Identity verification SDK built with StencilJS for framework-agnostic web component integration.

## Why StencilJS?

The goal was framework-agnostic components as close to vanilla JS as possible. While Svelte 5's minimal build size was attractive, it's designed for apps - using it would require wrapper containers and custom constructors around Svelte's rendering functions.

Web Components provide native browser support with excellent stability. After evaluating Lit and StencilJS, I chose StencilJS for superior DX and faster implementation within project constraints.

## Architecture

**Challenge**: Enable `getIdentityData()` to aggregate data from all 3 components without tight coupling.

**Solution**: Controller pattern with component registry instead of shared store.

- Each component registers on init, providing its ID and `getData()` reference
- Controller instance passed from outside, giving consumers manual lifecycle control (inspired by React Hook Form)
- Handles multi-step forms where components mount/unmount frequently
- Components auto-unregister on unmount, but manual control available to preserve data flow across form steps

## Installation

```bash
npm i @jez.luka/iver-sdk
```

## Setup

### 1. TypeScript definitions (`global.d.ts`)

```typescript
import { IVerComponentController } from '@jez.luka/iver-sdk'

type SDKComponent = React.DetailedHTMLProps
  React.HTMLAttributes<HTMLElement> & { controller: IVerComponentController }, 
  HTMLElement
>

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'address-form': SDKComponent
      'phone-input': SDKComponent
      'selfie-capture': SDKComponent
    }
  }
}

export {}
```

### 2. Register components (`iver-sdk.ts`)

```typescript
import { defineCustomElement as defineAddressForm } from '@jez.luka/iver-sdk/address-form'
import { defineCustomElement as definePhoneInput } from '@jez.luka/iver-sdk/phone-input'
import { defineCustomElement as defineSelfieCapture } from '@jez.luka/iver-sdk/selfie-capture'
import { IVerComponentController } from '@jez.luka/iver-sdk'

defineSelfieCapture()
definePhoneInput()
defineAddressForm()

export const iVerGlobalController = new IVerComponentController('global-controller')
```

### 3. Import in `main.tsx`

```typescript
import './toolkit/iver-sdk/iver-sdk.ts'
```

## Usage

### Component usage (no imports needed)

```tsx
<div className="flex flex-col mx-auto min-h-screen w-full gap-5">
  <selfie-capture controller={iVerGlobalController} />
  
  <div className="flex flex-col flex-1 gap-4 max-w-[350px] mx-auto w-full">
    <phone-input controller={iVerGlobalController} />
    <address-form controller={iVerGlobalController} />
    
    <Button className="mt-4" onClick={handleSubmit}>Submit</Button>
  </div>
</div>
```

### Controller usage

```typescript
import { iVerGlobalController } from '@/toolkit/iver-sdk/iver-sdk.ts'

const data = iVerGlobalController.getIdentityData<VerificationResult>()
```

## Development

```bash
pnpm install
pnpm start
```