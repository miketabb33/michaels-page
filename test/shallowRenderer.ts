import { ReactElement } from 'react'

type FunctionComponentLike = (props: unknown) => ReactElement | null

export const shallowRenderer = (component: ReactElement) => {
  if (typeof component.type !== 'function') return component
  return (component.type as FunctionComponentLike)(component.props)
}
