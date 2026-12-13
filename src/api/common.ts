import { apiGet } from './client'
import type { Meta, Options } from './types'

export const fetchOptions = () => apiGet<Options>('/options')

export const fetchMeta = () => apiGet<Meta>('/meta')
