// jsdom には TextEncoder / TextDecoder がないため補う（react-router が使用）
import { TextDecoder, TextEncoder } from 'node:util'

Object.assign(globalThis, { TextEncoder, TextDecoder })
