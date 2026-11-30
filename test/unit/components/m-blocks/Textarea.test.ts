import { act, renderHook } from '@testing-library/react'
import { useWithTextarea } from '../../../../src/components/m-blocks/Textarea'
import { ChangeEvent } from 'react'

describe('Use With Textarea', () => {
  it('should return initial bind', () => {
    const PLACEHOLDER = 'PLACEHOLDER'
    const { result } = renderHook(() => useWithTextarea({ placeholder: PLACEHOLDER }))
    expect(result.current.bind.placeholder).toEqual(PLACEHOLDER)
    expect(result.current.value).toEqual('')
  })
  it('should change value on change', () => {
    const VALUE = 'VALUE'
    const { result } = renderHook(() => useWithTextarea({}))
    const event = { target: { value: VALUE } } as ChangeEvent<HTMLTextAreaElement>
    act(() => result.current.bind.onChange(event))
    expect(result.current.value).toEqual(VALUE)
  })
  it('should NOT change value on change when validation fails', () => {
    const VALUE = 'VALUE'
    const { result } = renderHook(() => useWithTextarea({ validationOnChange: () => false }))
    const event = { target: { value: VALUE } } as ChangeEvent<HTMLTextAreaElement>
    act(() => result.current.bind.onChange(event))
    expect(result.current.value).toEqual('')
  })
  it('should clear value', () => {
    const VALUE = 'VALUE'
    const { result } = renderHook(() => useWithTextarea({}))
    const event = { target: { value: VALUE } } as ChangeEvent<HTMLTextAreaElement>
    act(() => result.current.bind.onChange(event))
    act(() => result.current.clear())
    expect(result.current.value).toEqual('')
  })
})
