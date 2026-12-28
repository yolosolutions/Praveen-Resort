import { smooth } from './stay'

/** When each of the four night lamps starts to warm. The canvas and the words both read this. */
export const lampStart = (i: number) => 0.1 + i * 0.165
/** Lamp i of four at night progress p. Once on, it stays on. */
export const lampAt = (i: number, p: number) => smooth(lampStart(i), lampStart(i) + 0.1, p)
