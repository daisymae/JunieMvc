import '@testing-library/jest-dom'
// Polyfill TextEncoder/TextDecoder for libraries relying on Web APIs in Node test env
import { TextEncoder, TextDecoder } from 'node:util'
// @ts-ignore
if (typeof global.TextEncoder === 'undefined') {
  // @ts-ignore
  global.TextEncoder = TextEncoder
}
// @ts-ignore
if (typeof global.TextDecoder === 'undefined') {
  // @ts-ignore
  global.TextDecoder = TextDecoder as unknown as typeof global.TextDecoder
}
